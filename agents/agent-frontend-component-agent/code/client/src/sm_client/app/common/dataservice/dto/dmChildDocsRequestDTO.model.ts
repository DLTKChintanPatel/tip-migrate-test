import { DmChildDocs } from '../domain/dmChildDocs.model';
export interface DmChildDocsRequestDTO {
    dmsn?: number;
    businessUnit?: string;
    dmChildDocsList?: DmChildDocs[];
}