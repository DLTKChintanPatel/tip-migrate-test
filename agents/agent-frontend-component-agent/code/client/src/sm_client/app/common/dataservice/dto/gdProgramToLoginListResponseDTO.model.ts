import { BaseDTO } from '../dto/baseDTO.model';
import { GdProgramToLoginDTO } from '../dto/gdProgramToLoginDTO.model';
export interface GdProgramToLoginListResponseDTO extends BaseDTO {
    gdProgrmaToLoginList?: GdProgramToLoginDTO[];
}