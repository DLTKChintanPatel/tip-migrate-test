import { DmWhereUsed } from '../domain/dmWhereUsed.model';
export interface DmWhereUsedDTO extends DmWhereUsed {
    prevAttachGrp?: number;
    whereUsedModule?: string;
}
