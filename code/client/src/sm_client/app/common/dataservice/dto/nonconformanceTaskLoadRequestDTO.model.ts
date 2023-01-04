
export interface NonconformanceTaskLoadRequestDTO {
    businessUnit?: string;
    masterBusinessUnit?: string;
    loginId?: string;
    ncsn?: number;
    ncLetter?: string;
    ncLetterList?: string[];
    fromSQM?: string;
    lineNumber?: number[];
}