import { BaseDTO } from '../dto/baseDTO.model';
import { TcApprovePassFailResponseDTO } from '../dto/tcApprovePassFailResponseDTO.model';
export interface TcMassApproveCompleteResponseDTO extends BaseDTO {
    tcApproveList?: TcApprovePassFailResponseDTO[];
}