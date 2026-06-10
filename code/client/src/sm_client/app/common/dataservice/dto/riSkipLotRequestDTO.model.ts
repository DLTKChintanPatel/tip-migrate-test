import { RequestDTO } from '../dto/requestDTO.model';
import { RiTransact } from '../domain/riTransact.model';
export interface RiSkipLotRequestDTO extends RequestDTO {
    risn?: number;
    businessUnit?: string;
    lotResultText?: string;
    attachmentGrp?: number;
    labelPrint?: boolean;
    transactList?: RiTransact[];
    userAcceptedAllWarnings?: boolean;
    partRevision?: string;
    manufacturer?: string;
    factoryCode?: string;
    location?: string;
    supplier?: string;
    siteCode?: string;
    iitype?: string;
    reinspect?: string;
    faiIncomplete?: string;
    programCode?: string;
    skipUsingSourceInspection?: boolean;
    skipUsingCertifiedSupPart?: boolean;
    sourceInspectionUsed?: string;
    userAcceptedWarnings?: string[];
}