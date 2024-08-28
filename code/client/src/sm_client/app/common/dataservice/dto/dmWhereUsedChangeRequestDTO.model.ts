import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DmWhereUsedChangeRequestDTO extends BaseRequestDTO {
    moduleType?: string;
    seqSuppNum?: string;
    prevSeqSuppNum?: string;
    partAssetNum?: string;
}