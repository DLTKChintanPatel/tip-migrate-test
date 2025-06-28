import { CalineD } from '../domain/calineD.model';
export interface CalineDDTO extends CalineD {
    discrepSourceMtsn?: number;
    discrepSourceModule?: string;
    discrepSourceBU?: string;
    closureComments?: string;
    closureCommentsEdited?: boolean;
    clsAttachmentGrp?: number;
}