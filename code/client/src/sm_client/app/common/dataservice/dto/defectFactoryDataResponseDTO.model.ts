import { BaseDTO } from '../dto/baseDTO.model';
import { DefectFactoryRelDTO } from '../dto/defectFactoryRelDTO.model';
export interface DefectFactoryDataResponseDTO extends BaseDTO {
    defectFactoryData?: DefectFactoryRelDTO[];
}