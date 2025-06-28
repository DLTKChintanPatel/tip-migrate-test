import { ChildBUDTO } from '../dto/childBUDTO.model';
export interface MasterBUDTO {
    businessUnit?: string;
    parentBu?: string;
    businessUnitDesc?: string;
    buIsMasterBu?: string;
    defaultBU?: string;
    childBU?: ChildBUDTO[];
}