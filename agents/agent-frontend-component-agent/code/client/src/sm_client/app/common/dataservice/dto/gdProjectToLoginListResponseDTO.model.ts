import { BaseDTO } from '../dto/baseDTO.model';
import { GdProjectToLoginDTO } from '../dto/gdProjectToLoginDTO.model';
export interface GdProjectToLoginListResponseDTO extends BaseDTO {
    gdProjectToLoginList?: GdProjectToLoginDTO[];
}