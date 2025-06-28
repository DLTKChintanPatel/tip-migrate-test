import { BaseDTO } from '../dto/baseDTO.model';
import { WOIPRecordsDTO } from '../dto/wOIPRecordsDTO.model';
import { WONCRecordsDTO } from '../dto/wONCRecordsDTO.model';
import { WOTCRecordsDTO } from '../dto/wOTCRecordsDTO.model';
import { WOTIRecordsDTO } from '../dto/wOTIRecordsDTO.model';
export interface WOStatusResponseDTO extends BaseDTO {
    ip?: WOIPRecordsDTO[];
    nc?: WONCRecordsDTO[];
    tc?: WOTCRecordsDTO[];
    ti?: WOTIRecordsDTO[];
    partIsOnHold?: boolean;
}