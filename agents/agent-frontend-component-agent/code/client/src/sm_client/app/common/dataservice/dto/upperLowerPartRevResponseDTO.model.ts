import { BaseDTO } from '../dto/baseDTO.model';
import { SnBomUpper } from '../domain/snBomUpper.model';
export interface UpperLowerPartRevResponseDTO extends BaseDTO {
    partRev?: string;
    SnBomUpperHasNA?: boolean;
    snBOMUpperList?: SnBomUpper[];
}