
export interface GetContractRequestDTO {
    loginId?: string;
    project?: string;
    contract?: string;
    priorityRating?: string;
    RStatus?: string;
    useProjMrbAppr?: string;
    businessUnit?: string;
    appliesToFracas?: string;
    projectDesc?: string;
    contractType?: string;
    queryLbu?: boolean;
}