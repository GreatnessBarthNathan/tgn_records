import RC from '../models/RCModel.js'
import User from '../models/UserModel.js'
import { StatusCodes } from 'http-status-codes'
import {
  UnAuthorizedError,
  BadRequestError,
  NotFoundError,
} from '../errors/customErrors.js'

export const getAllRCs = async (req, res) => {
  if (req.user.role !== 'admin') {
    throw new UnAuthorizedError('not authorized to access this route')
  }

  const rcs = await RC.find().sort({ name: 1 })
  res.status(StatusCodes.OK).json({ count: rcs.length, rcs })
}

export const createRC = async (req, res) => {
  if (req.user.role !== 'admin') {
    throw new UnAuthorizedError('not authorized to access this route')
  }
  const { name, handler } = req.body
  const existingRC = await RC.findOne({ name })

  if (existingRC) {
    throw new BadRequestError('RC with this name already exists')
  }

  const alreadyHandler = await RC.findOne({ handler: handler })
  if (alreadyHandler) {
    throw new BadRequestError('This user is already a handler')
  }

  const rc = await RC.create(req.body)

  const user = await User.findById(handler)
  if (!user) throw new NotFoundError('user not found')
  if (user.role === 'admin')
    throw new BadRequestError('admin cannot be handler')

  await User.findByIdAndUpdate(
    handler,
    { rc: rc._id, royalChapter: rc.name, role: 'rcHead' },
    { runValidators: true, new: true },
  )

  res.status(StatusCodes.CREATED).json({ rc })
}

export const getSingleRC = async (req, res) => {
  const rc = await RC.findById(req.params.id)
  res.status(StatusCodes.OK).json({ rc })
}

export const updateRC = async (req, res) => {
  const { handler } = req.body

  if (req.user.role !== 'admin') {
    throw new UnAuthorizedError('not authorized to access this route')
  }

  const rc = await RC.findById(req.params.id)
  if (!rc) throw new NotFoundError('royal chapter not found')

  const prevHandler = await User.findById(rc.handler)
  if (!prevHandler)
    throw new BadRequestError('could not fetch previous handler')

  // check if prospective handler is already a handler in another RC
  const alreadyHandler = await RC.findOne({
    _id: { $ne: rc._id },
    handler: handler,
  })

  if (alreadyHandler)
    throw new BadRequestError(
      'user already a handler... Please select another user',
    )

  // update RC
  const updatedRC = await RC.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })

  // as long as previous RC handler is not same as prospective handler
  if (prevHandler._id !== handler) {
    await User.findByIdAndUpdate(handler, {
      royalChapter: updatedRC.name,
      rc: updatedRC._id,
      role: 'rcHead',
    })

    await User.findByIdAndUpdate(prevHandler._id, {
      royalChapter: '',
      rc: null,
      role: 'user',
    })
  }

  res.status(StatusCodes.OK).json({ msg: 'RC updated successfully' })
}

export const deleteRC = async (req, res) => {
  if (req.user.role !== 'admin') {
    throw new UnAuthorizedError('not authorized to access this route')
  }

  const rc = await RC.findById(req.params.id)
  if (!rc) {
    throw new BadRequestError('RC not found')
  }

  await RC.findByIdAndDelete(req.params.id)

  res.status(StatusCodes.OK).json({ msg: 'RC deleted successfully' })
}

export const getHandler = async (req, res) => {
  if (req.user.role !== 'admin') {
    throw new UnAuthorizedError('not authorized to access this route')
  }

  const rc = await RC.findOne({ handler: req.params.id })
  if (!rc) throw new NotFoundError('royal chapter not found')

  const handler = await User.findOne({ _id: rc.handler })

  if (!handler) throw new NotFoundError('handler not found')

  res.status(StatusCodes.OK).json({ handler })
}
