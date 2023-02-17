import { BaseDTO } from '../dto/baseDTO.model';
import { GPnToOperation } from '../domain/gPnToOperation.model';
export interface GetPnToOpeationRelListResponseDTO extends BaseDTO {
    pnToOperationList?: GPnToOperation[];
}