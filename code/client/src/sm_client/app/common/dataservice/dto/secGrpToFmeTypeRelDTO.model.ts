import { GSecToFmeType } from '../domain/gSecToFmeType.model';
export interface SecGrpToFmeTypeRelDTO extends GSecToFmeType {
    fmeTypeDesc?: string;
}