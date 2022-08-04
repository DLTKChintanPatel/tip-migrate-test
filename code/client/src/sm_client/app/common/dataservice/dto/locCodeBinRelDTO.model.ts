import { GLocToBinLocRel } from '../domain/gLocToBinLocRel.model';
export interface LocCodeBinRelDTO extends GLocToBinLocRel {
    description?: string;
}