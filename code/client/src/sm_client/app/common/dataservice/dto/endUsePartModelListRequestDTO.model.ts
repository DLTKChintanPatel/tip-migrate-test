import { BaseRequestDTO } from './baseRequestDTO.model';
import { GModelNumber } from '../domain/gModelNumber.model';

export interface EndUsePartModelListRequestDTO extends BaseRequestDTO{
    modelNumber?: string;
    modelDesc?: string;
    loginid?: string;
}