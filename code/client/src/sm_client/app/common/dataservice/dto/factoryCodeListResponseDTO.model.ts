import { GFactoryCode } from '../domain/gFactoryCode.model';
import { BaseDTO } from "./baseDTO.model";

export interface FactoryCodeListResponseDTO extends BaseDTO {
    gFactoryCodesList: (GFactoryCode)[]
    factoryCodesStringList: string[];
    message?: string;
    messageType?: string;
}