import { SpPoRate } from '../domain/spPoRate.model';
import { SpxDelivery } from '../domain/spxDelivery.model';
import {BaseInterface} from "./baseInterface.model";
export interface SpPoDelivery extends SpPoRate , BaseInterface{
    deliveryPieces?: SpxDelivery;
}