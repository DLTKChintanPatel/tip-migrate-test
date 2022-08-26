import { RequestDTO } from '../dto/requestDTO.model';
import { RiTransact } from '../domain/riTransact.model';
import { RiModifyKeyDataUpdateDTO } from '../dto/riModifyKeyDataUpdateDTO.model';
export interface RITransactListRequestDTO extends RequestDTO {
    risn?: number;
    businessUnit?: string;
    transactList?: RiTransact[];
    userAcceptedWarnings?: string[];
    serialOnly?: boolean;
    deleteMissing?: boolean;
    riModifyKeyDataUpdateDTOList?: RiModifyKeyDataUpdateDTO[];
    doValidation?: boolean;
    userAcceptedAllWarnings?: boolean;
}