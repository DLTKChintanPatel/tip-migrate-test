import LocalizationService from "src/sm_client/app/common/localizationService/localizationService";

export type TipQaUiEvent = (event?: Event, element?: TipQaUiElement) => void;

export type TipQaUiElement = {
    id?: number | string;
    guiElementsPk?: number;
    elementType?: string;
    isVisible?: boolean;
    isRequired?: boolean;
    displayLabelID?: string;
    label?: string;
    drawRedBorder?: boolean;
    drawRedBackGround?: boolean;
    isReadOnly?: boolean;
    embeddedHtml?: boolean;
    isLockIconVisible?: boolean;
    isRequiredIconVisible?: boolean;
    isLookupIconVisible?: boolean;
    isNullIconVisible?: boolean;
    isValidationIconVisible?: boolean;
    labelEditEnabled?: boolean;
    localizationService?: LocalizationService;
    isMachineCapable?: boolean;
    isInPollingMode?: boolean;
    isDrilldown?: boolean;
    canDelete?: boolean;
    isDownload?: boolean;
    showSearch?: boolean;
    isLocked?: boolean;
    isValidationIconDisabled?: boolean;
    forceRequired?: boolean;
    canFlowOver?: boolean;
    isFlowOverIconDisabled?: boolean;
    appliesToSi?: boolean; 
    isAppliesToSiIconVisible?: boolean; 
    isViewOnlyUser?: boolean; 
    typeCodeSetup?: boolean; 
    showLabel?: boolean; 
    showCheckbox?: boolean; 
    maxlength?: number;
    numMinValue?: number;
    numMaxValue?: number;
    tempNumMinValue?: number;
    tempNumMaxValue?: number;
    integerLen?: number;
    floatLen?: number;
    dataSource?: object;
    bindValue?: string;
    optionValues?: string;
    cssClass?: string;
    helpdoc_key?: string;
    validationType?: string;
    bindCheckboxValue?: boolean;
    dropdownselection?: string; 
    className?: string; 
    displayCheckBoxLabelID?: string; 
    uniqueGroups?: string[]; 
    groupedSelectionOptions?: GroupedSelectionOptions[]; 
    ngClickEvent?: TipQaUiEvent;
    ngEnterEvent?: TipQaUiEvent;   
    machineEvent?: TipQaUiEvent; 
    disableMachineEvent?: TipQaUiEvent;   
    acceptPolingValueEvent?: TipQaUiEvent;   
    ngChangeEvent?: TipQaUiEvent;   
    ngBlurEvent?: TipQaUiEvent;   
    drilldownClickEvent?: TipQaUiEvent;   
    ngDownloadEvent?: TipQaUiEvent;   
    deleteClickEvent?: TipQaUiEvent;   
    externalLinkEvent?: TipQaUiEvent;   
    labelMouseEnterEvent?: TipQaUiEvent;   
    labelMouseLeaveEvent?: TipQaUiEvent;   
    typeCodeChangeEvent?: TipQaUiEvent;   
    ngClickEvent2?: TipQaUiEvent;  
    ngChangeCheckboxEvent?: TipQaUiEvent;  
}

export type TipQaDropDownSelectOptions = {
    id?: string|number;
    name?: string;
    disabled?: boolean;
    group?: string;
    [key: string]: any;
};

export type GroupedSelectionOptions = {
    groupName?: string;
    values?: TipQaDropDownSelectOptions[]; 
};