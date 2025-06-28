import { SpRIRate } from '../domain/spRIRate.model';
import { SpDelivery } from '../domain/spDelivery.model';
import {BaseInterface} from "./baseInterface.model";
export interface SpRIDelivery extends SpRIRate , BaseInterface {
    deliveryPieces?: SpDelivery;
    deliveryLots?: SpDelivery;
}