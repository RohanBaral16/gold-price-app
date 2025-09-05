import {EventEmitter} from 'node:events'
import {updatePrice} from '../utils/updatePrice.js'
import { privateEncrypt } from 'node:crypto'

export const priceEvent = new EventEmitter()
priceEvent.on('price-update', updatePrice)