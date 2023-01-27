
export interface DmDocumentCheckInOutRequestDTO {
    dmsn?: number;
    businessUnit?: string;
    loginId?: string;
    agingComments?: string;
    checkIn?: boolean;
    checkOut?: boolean;
    unCheckOut?: boolean;
    filename?: string;
    attachment?: number[];
}