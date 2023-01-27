
export interface DmDocumentReverseRequestDTO {
    businessUnit?: string;
    dmsn?: number;
    toState?: string;
    comments?: string;
    dependancyVal?: boolean;
    updateChildren?: boolean;
    parentVal?: boolean;
    reqLevel?: number;
}