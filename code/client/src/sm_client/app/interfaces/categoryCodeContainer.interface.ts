export interface CategoryCodeContainerState {
    allowPrev: boolean;
    allowNext: boolean;
    createNewDisabled: boolean;
    deleteDisabled: boolean;
    saveDisabled: boolean;
    isInactive: boolean;
    canReactivate: boolean;
    screenIsViewOnly: boolean;
    active: boolean;
    currentSelectedRecord: any;
    currentUserBusinessUnit: string;
}
