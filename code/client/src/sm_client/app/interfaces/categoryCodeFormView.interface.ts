export interface CategoryCodeFormViewData {
    category?: string;
    categoryDesc?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
    RStatus?: string;
    appliesToCa?: string;
    appliesToApq?: string;
    appliesToFme?: string;
    appliesToRsk?: string;
    appliesToCm?: string;
    appliesToSfe?: string;
}

export interface CategoryCodeFormViewState {
    formData: CategoryCodeFormViewData | null;
    viewOnly: boolean;
    screenIsViewOnly: boolean;
    isNew: boolean;
    currentUserBusinessUnit: string;
}
