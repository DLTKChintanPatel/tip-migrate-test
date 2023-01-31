import { DmTypeToCatRel } from '../domain/dmTypeToCatRel.model';
export interface DmTypeToCatRelRequestDTO {
    dmTypeCode?: string;
    businessUnit?: string;
    dmTypeToCatRelList?: DmTypeToCatRel[];
}