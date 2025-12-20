import { BaseDTO } from './baseDTO.model';
import { DmType } from '../domain/dmType.model';

export interface FindFormDmTypeResponseDTO extends BaseDTO{
    dmTypeList?: DmType [];
}