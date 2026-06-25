import { QueryChoiceDTO } from "src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model";
import { TipGridConfig, TipGridColumn } from "../grid/grid.types";
import { RowUpdatingEvent } from "devextreme/ui/data_grid";
import { TipAttachmentSettings } from "../tip-attachment-bar/tip-attachment-bar.component";
import { GridComponent } from "../grid/grid.component";
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { EditorStyle } from "devextreme/ui/html_editor_types";

export type TipQaUiEvent = (event?: Event, element?: TipQaUiElement) => void;
export type TipQaUiDateChangeEvent = (event?: Event, element?: TipQaUiElement, fromCalenderTool?: boolean) => void;
export type TipQaUiElementId = number | string;

export type TipPopupGrid = {
    resultsPropertyName: string;
    getGridColumns: (lang: Map<string, string>) => TipGridColumn[];
    height?: number;
    editable?: boolean;
    showCrudButtons?: boolean;
    enableNavigation?: boolean;
    selectedIndex?: number;
    originalGridData?: any[];
    currentGridData?: any[];
    gridDataEdited?: boolean;
    newGridRecord?: boolean;
    saveDataDisable?: boolean;
    selectedRecord?: any;
    gridBackup?: any[];
    editedRecordIndex?: number;
    templates?: { templateName: string; template: string }[];
    createNewRecord?: (context?: any) => any;
    personnelIdFieldMapping?: { [gridField: string]: string };
    jobCodeFieldMapping?: { [gridField: string]: string };
    pkFieldName?: string;
    fieldTransformations?: {[fieldName: string]: (value: any) => any};
    fieldCssClasses?: {[fieldName: string]: string};
};

export type TipQaUiElement = {
    cssClassParent?: string,
    cssStyleParent?: any;
    cssStyle?: any;
    cssStyleLabel?: any;
    cssStyleTipQaUiLabel?: any;
    cssOptionsClass?: any;
    cssOptionsStyle?: any;
    isDataModified?: boolean;
    dataCaptureLevel?: string;
    customGrid?: any;
    recordAssetGroupsGrid?: any;
    id?: TipQaUiElementId;
    elementId?: number | string;
    guiElementsPk?: number;
    elementType?: string;
    isVisible?: boolean;
    isRequired?: boolean | string;
    displayLabelID?: string;
    label?: string;
    defaultSegmentLabel?: string;
    segmentLabel?: string;
    segmentLabelEditEnabled?: boolean;
    onSegmentLabelEdit?: (newLabel: string) => void;
    drawRedBorder?: boolean;
    drawRedBackGround?: boolean;
    isReadOnly?: boolean;
    isLookupReadOnly?: boolean;
    savedReadOnly?: boolean;
    embeddedHtml?: boolean;
    isLockIconVisible?: boolean;
    isRequiredIconVisible?: boolean;
    isLookupIconVisible?: boolean;
    isNullIconVisible?: boolean;
    isValidationIconVisible?: boolean;
    labelEditEnabled?: boolean;
    localizationService?: any;
    isMachineCapable?: boolean;
    isInPollingMode?: boolean;
    isDrilldown?: boolean;
    canDelete?: boolean;
    isDownload?: boolean;
    showSearch?: boolean;
    isLocked?: boolean | string;
    isValidationIconDisabled?: boolean;
    forceRequired?: boolean;
    canFlowOver?: boolean | string;
    isFlowOverIconDisabled?: boolean;
    appliesToSi?: boolean;
    isAppliesToSiIconVisible?: boolean;
    isViewOnlyUser?: boolean;
    typeCodeSetup?: boolean;
    showLabel?: boolean;
    showCheckbox?: boolean;
    showRemove?: boolean;
    isAddButtonEnable?: boolean;
    disableResize?: boolean;
    showStampUnStampButton?: boolean;
    isAvailableForMtbfReportingEnabled?: boolean;
    isDeleteEnabled?: boolean;
    isAddEnabled?: boolean;
    showSpcDataEntryGrid?: boolean;
    updateElement?: boolean;
    isRequiredCheckboxDisabled?: boolean;
    isImportant?: boolean;
    mruCapable?: boolean | string;
    moduleName?: string;
    moduleFk?: number;
    moduleRev?: number;
    loginId?: string;
    maxlength?: number;
    numMinValue?: number;
    numMaxValue?: number;
    tempNumMinValue?: number;
    tempNumMaxValue?: number;
    integerLen?: number;
    floatLen?: number;
    dataSource?: object;
    bindValue?: string | number;
    bindValue2?: string;
    bindValue3?: string;
    inputBindValue?: string;
    optionValues?: string;
    cssClass?: string;
    cssClassLabel?: string;
    helpdoc_key?: string;
    validationType?: string;
    codePropertyName?: string;
    descriptionPropertyName?: string;
    trueValue?: string;
    falseValue?: string;
    assetInputType?: string;
    max?: string;
    min?: string;
    defaultSelectedOption?: string;
    duration?: number;
    minDuration?: number;
    maxDuration?: number;
    minimum?: number;
    maximum?: number;
    target?: number;
    sampleQty?: number;
    sampleSize?: number;
    spcCritSn?: number;
    methodDesc?: string;
    measure?: string;
    bindCheckboxValue?: string;
    hasValidInput?: boolean;
    isFlowOverIconVisible?: boolean;
    isSummaryElement?: boolean;
    multi?: boolean;
    groupNo?: number;
    stylingMode?: EditorStyle;
    /**
     * dropdownselection can be a list of type TipQaDropDownSelectOptions
     * or
     * dropdownselection can be the string key which key gets the dropdown list option from DataSource
     */
    dropdownselection?: string | TipQaDropDownSelectOptions[];
    /**
     * radioGroupOptions can be a list of type TipQaRadioGroupOptions
     * or
     * radioGroupOptions can be a list of strings containing the options
     */
    radioGroupOptions?: string[] | TipQaRadioGroupOptions[];
    checkBoxGroupOptions?:  TipQaUiElement[];
    className?: string;
    displayCheckBoxLabelID?: string;
    displayButtonID?: string;
    gridContainer?: string;
    genericName?: string;
    labelOrig?: string;
    gridConfig?: TipGridConfig<any>;
    gridPopup?: TipPopupGrid;
    spcDataEntryListContainer?: string;
    spcDataEntryGenericName?: string;
    height?: string;
    width?: string;
    spcDataEntryListConfig?: TipGridConfig<any>;
    spcDataEntryList?: any[];
    attachmentSettings?: TipAttachmentSettings;
    subElements?: TipQaUiElement[];
    results?: any[];
    attributes?: any; // need to update type after data segment is migrated.
    groupName?: string;
    message?: string;
    messageType?: string;
    revision?: number;
    whoModified?: string;
    dateModified?: Date|string;
    businessUnit?: string;
    defaultValue?: any;
    defaultValue2?: any;
    iconPosition?: string;
    codeTypeSn?: number;
    selectList?: QueryChoiceDTO[];
    ngClickEvent?: TipQaUiEvent;
    ngEnterEvent?: TipQaUiEvent;
    ngTabEvent?: TipQaUiEvent;
    machineEvent?: TipQaUiEvent;
    disableMachineEvent?: (element?: TipQaUiElement) => boolean;
    acceptPolingValueEvent?: TipQaUiEvent;
    ngChangeEvent?: TipQaUiEvent;
    ngBlurEvent?: TipQaUiEvent;
    drilldownClickEvent?: TipQaUiEvent;
    ngDownloadEvent?: TipQaUiEvent;
    externalLinkEvent?: TipQaUiEvent;
    addClickEvent?: TipQaUiEvent;
    deleteClickEvent?: TipQaUiEvent;
    labelMouseEnterEvent?: TipQaUiEvent;
    labelMouseLeaveEvent?: TipQaUiEvent;
    typeCodeChangeEvent?: TipQaUiEvent;
    ngClickEvent2?: TipQaUiEvent;
    ngChangeCheckboxEvent?: TipQaUiEvent;
    removeEvent?: TipQaUiEvent;
    clearEvent?: TipQaUiEvent;
    zoomMemoEvent?: TipQaUiEvent;
    onZoomClose?: (newValue: string) => void;
    getCurrentHtml?: () => string;  // Returns inline editor's raw DOM HTML at call time (captures raw-DOM tables invisible to getSemanticHTML)
    updateDataSignal?: (key: string, val: any) => void;  // Bug #2599197: Updates the backing signal (e.g. customElementData) so syncUiElementsWithDomainData re-reads the clean value
    allOpenEvent?: TipQaUiEvent;
    ngFocusEvent?: TipQaUiEvent;
    startStampClickEvent?: TipQaUiEvent;
    stopStampClickEvent?: TipQaUiEvent;
    startSessionEvent?: TipQaUiEvent;
    viewPastResultsEvent?: TipQaUiEvent;
    attachmentSaveEvent?: TipQaUiEvent;
    ngMouseDownEvent?: TipQaUiEvent;
    startDateFieldChangeEvent?: TipQaUiDateChangeEvent;
    stopDateFieldChangeEvent?: TipQaUiDateChangeEvent;
    isCustomElement?: boolean;
    memoTextOriginal?: any; // for custom element
    carryForwardData?: boolean | string;
    orignalIsLocked?: boolean | string;
    orignalCanFlowOver?: boolean | string;
    startStampClickEventName?: string;
    minLimitTc?: any;
    maxLimitTc?: any;
    textMtsn?: number;
    isAssociatedAddDeleteEnable?: boolean;
    isHidden?: boolean;
    dataSourceName?: string;
    isDisabled?: boolean;
    immovable?: boolean;
    dataGrid?: GridComponent;
    isGridCanEdit?: boolean;
    displayLabelID_2?: string;
    attachmentBarComponent?: TipAttachmentBarComponent;
    canPrint?: boolean;
    isPrintIconVisible?: boolean;
    canEditWithoutReversing?: boolean;
    isEditWithoutReversingIconVisible?: boolean;
    showSeconds?: boolean;
    title?: string;
    displayGrouBoxTitle?: string;
    tabTitle?: string;
    isTabActive?: boolean;
    isCapitalized?: boolean;
    displayRadioGroupTitle?: string;
    cssClassFieldset?: string;
    isAboveAuditGrid?: boolean;
}

export type TipQaDropDownSelectOptions = {
    id?: string|number;
    name?: string;
    disabled?: boolean;
    group?: string;
};

export type GroupedSelectionOptions = {
    groupName?: string;
    values?: TipQaDropDownSelectOptions[];
};

export type TipQaRadioGroupOptions = {
    displayValue?: string;
    displayKey?: string;
    cssClass?: string;
    cssStyle?: any;
};
