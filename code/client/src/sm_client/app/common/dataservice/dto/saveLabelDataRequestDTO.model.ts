import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IPInspectResultCSVGenerateRequestDTO } from '../dto/iPInspectResultCSVGenerateRequestDTO.model';
import { RiResultCSVGenerateRequestDTO } from '../dto/riResultCSVGenerateRequestDTO.model';
import { GtTransactionOutCvsDTO } from '../dto/gtTransactionOutCvsDTO.model';
import { GtCalCSVGenerateRequestDTO } from '../dto/gtCalCSVGenerateRequestDTO.model';
import { NcDfctCSVGenerateRequestDTO } from '../dto/ncDfctCSVGenerateRequestDTO.model';
export interface SaveLabelDataRequestDTO extends BaseRequestDTO {
    ipInspectCSVData?: IPInspectResultCSVGenerateRequestDTO;
    riResultCSVData?: RiResultCSVGenerateRequestDTO;
    gtTransactionCSVData?: GtTransactionOutCvsDTO;
    gtCalCSVData?: GtCalCSVGenerateRequestDTO;
    ncDfctCSVData?: NcDfctCSVGenerateRequestDTO;
}