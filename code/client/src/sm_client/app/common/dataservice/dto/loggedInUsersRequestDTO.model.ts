
export interface LoggedInUsersRequestDTO {
    loginId?: string;
    businessUnit?: string;
    api?: string;
    showAllBu?: boolean;
    workflow?: string;
    readOnly?: string;
    lastActivity?: boolean;
}