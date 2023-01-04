import { Nonconform } from '../domain/nonconform.model';
import {BaseDTO} from './baseDTO.model';

export interface NonconformListResponseDTO extends BaseDTO {
    ncList?: (Nonconform) [];
}