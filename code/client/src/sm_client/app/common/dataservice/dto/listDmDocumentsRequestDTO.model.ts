import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface ListDMDocumentsRequestDTO extends BaseRequestDTO {
    loginId?: string;
    dmsn?: number;
    title?: string;
    dmType?: string;
    dmCategoryCode?: string;
    referenceDocument?: string;
    factoryCode?: string;
    locationCode?: string;
    keyword?: string;
    findFillInTemplates?: boolean;
    identifier?: string;
    departmentNumber?: string;
    programCode?: string;
    customer?: string;
    partNumber?: string;
    assignedTo?: string;
    owner?: string;
    author?: string;
    contract?: string;
    project?: string;
    priorityRating?: string;
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    datePeriodicReviewFrom?: string;
    datePeriodicReviewTo?: string;
    dateReleasedFrom?: string;
    dateReleasedTo?: string;
    useCase?: string;
}