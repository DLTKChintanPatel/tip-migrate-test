import { GPnToOperation } from '../domain/gPnToOperation.model';
export interface CreateOrUpdateOpportunityCountRequestDTO {
    gPnToOperationList?: GPnToOperation[];
    businessUnit?: string;
    partNumber?: string;
    operationCode?: string;
    processCode?: string;
}