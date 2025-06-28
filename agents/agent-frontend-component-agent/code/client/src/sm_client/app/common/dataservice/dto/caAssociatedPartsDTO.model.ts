import { CaAssociatedParts } from '../domain/caAssociatedParts.model';
export interface CaAssociatedPartsDTO {
    partRevision?: string;
    partDescription?: string;
    caAssociatedParts?: CaAssociatedParts;
}