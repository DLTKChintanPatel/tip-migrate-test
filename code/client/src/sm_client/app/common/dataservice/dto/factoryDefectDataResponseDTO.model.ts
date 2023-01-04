import { BaseDTO } from '../dto/baseDTO.model';
import { DefectFactoryRelDTO } from '../dto/defectFactoryRelDTO.model';
export interface FactoryDefectDataResponseDTO extends BaseDTO {
    factoryDefectData?: DefectFactoryRelDTO[];
}