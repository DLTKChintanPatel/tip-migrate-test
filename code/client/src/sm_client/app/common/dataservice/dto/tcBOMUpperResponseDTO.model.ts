import { BaseDTO } from '../dto/baseDTO.model';
import { SnBomUpper } from '../domain/snBomUpper.model';
export interface TcBOMUpperResponseDTO extends BaseDTO {
    snBOMUpperList?: SnBomUpper[];
}