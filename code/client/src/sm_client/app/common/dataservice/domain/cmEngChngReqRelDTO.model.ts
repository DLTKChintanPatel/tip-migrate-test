import { CmEngChngReqRel } from '../domain/cmEngChngReqRel.model';
import { CmCustomData } from './cmCustomData.model';
export interface CmEngChngReqRelDTO extends CmEngChngReqRel {
    caStatus?: string;
    chStatus?: string;
    cmStatus?: string;
    ncStatus?: string;
    partDesc?: string;
    customElementDataMap?: Map<number, CmCustomData>;
}