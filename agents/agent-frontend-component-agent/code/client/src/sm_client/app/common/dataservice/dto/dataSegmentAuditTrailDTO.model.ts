import { BaseDTO } from '../dto/baseDTO.model';
import { CustomElementDTO } from '../dto/customElementDTO.model';
export interface DataSegmentAuditTrailDTO extends BaseDTO {
    customElements?: CustomElementDTO[];
}