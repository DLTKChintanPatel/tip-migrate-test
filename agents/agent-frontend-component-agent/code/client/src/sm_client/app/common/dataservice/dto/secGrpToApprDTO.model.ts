import { GSecToApprGrp } from '../domain/gSecToApprGrp.model';
export interface SecGrpToApprDTO extends GSecToApprGrp {
    approvalGroupDesc?: string;
}