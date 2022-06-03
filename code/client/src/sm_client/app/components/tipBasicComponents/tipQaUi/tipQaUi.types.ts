import LocalizationService from "src/sm_client/app/common/localizationService/localizationService";

export type TipQaUiEvent = (event?: Event, element?: TipQaUiElement) => void;

export type TipQaUiElement = {
    id?: number | string;
    elementType?: string;
    isVisible?: boolean;
    isRequired?: boolean;
    displayLabelID?: string;
    label?: string;
    drawRedBorder?: boolean;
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
    maxlength?: number;
    dataSource?: object;
    bindValue?: string;
    cssClass?: string;
    helpdoc_key?: string;
    validationType?: string;
    dataSourceName?: string; // for testing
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
}