import { AfterViewInit, Component, EventEmitter, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SpecificCriteriaFormViewService } from './specificCriteriaFormView.service';
import { SpecificCriteriaDomain } from '../specificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import * as lodash from 'lodash';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { hideModal, showModal } from './../../../../utils/htmlComponentUtils';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { SpecificCriteriaCommonController } from '../specificCriteriaCommon.controller';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { AssetFamilyFindFormComponent, AssetFamilyFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { GDefectLocation } from 'src/sm_client/app/common/dataservice/domain/gDefectLocation.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/gSamplePlans.model';
import { GSampleLevels } from 'src/sm_client/app/common/dataservice/domain/gSampleLevels.model';
import { IpCriteriaBaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaBaseRequestDTO.model';
import { IpCriteriaHist } from 'src/sm_client/app/common/dataservice/domain/ipCriteriaHist.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { IpCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/ipCritRequiredTools.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/ipCriteria.model';
import { StateTransitionInfo } from '../../../baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CharManagementFormView } from '../../../charManagement/charManagementFormView/charManagementFormView.component';
import { WorkInstructionDomain } from '../../../workInstruction/workInstruction.domain';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'specific-criteria-form-view',
    templateUrl: './specificCriteriaFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    TipDateFieldComponent,
    DxHtmlEditorModule,
    DxTextBoxModule,
    TipAttachmentBarComponent,
    GridComponent,
    AssetNumberFindFormComponent,
    AssetFamilyFindFormComponent,
    PartNumberFindFormComponent,
    TipInfoDrilldownComponent,
    TipAttributeDirectivesModule
  ]
})
export class SpecificCriteriaFormView extends SpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    specificCriteriaFormViewService: SpecificCriteriaFormViewService;
    messageDialogBoxService: MessageDialogBoxService;
    domain: SpecificCriteriaDomain;
    navigationService: NavigationService;
    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    critRecord: any;
    numOfCurrentCustomRows: number;
    methodDesc: string;
    classificationCodeDesc: string;
    skillLevelDesc: string;
    inspectionLevelDesc: string;
	@ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(e: AssetFamilyFindFormComponent) {
        this.assetFamilyFindForm.componentSetter(e);
    }
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("instructionAttachment") instructionAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("dmTemplateAttachment") dmTemplateAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("visibleAttachment") visibleAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("auditMemoTextContainer") auditMemoTextContainer: DxHtmlEditorComponent;
    @ViewChild("htmlEditorContainer") htmlEditorContainer: DxHtmlEditorComponent;
    @ViewChild(TipInfoDrilldownComponent) tipInfoDrilldownComponent: TipInfoDrilldownComponent;
    @ViewChild('specificCriteriaHistoryGrid') auditDataGrid: GridComponent;
    @ViewChild('requiredToolGrid') requiredToolDataGrid: GridComponent;
    @ViewChild('customDataCalcGrid') customDataGrid: GridComponent;
    instructionAttachSettings: TipAttachmentSettings;
    visibleAttachmentSettings: TipAttachmentSettings;
    dmTemplateAttachSettings: TipAttachmentSettings;
    auditTextAttachSettings: TipAttachmentSettings;
    gdtPrimaryList: string[];
    frequencyTypeList: string[];
    qtyTypeList: string[];
    accountabilityValues: { label: string; value: string; }[];
    specificCriteriaHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specificCriteriaHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    requiredToolsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    requiredToolsGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    customDataCalcGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    customDataCalcGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    specificCriteriaHistoryListGridHelper: GridHelper;
    requiredToolsGridConfig: TipGridConfig<IpCritRequiredTools>;
    classCodeList: GClassCode[];
    skillLevelList: GInspSkillLevel[];
    defectLocationList: GDefectLocation[];
    methodList: GSamplePlans[];
    levelList: GSampleLevels[];
    aqlArrayList: {aql: number[], order: number}[];
    auditMemoText: string;
    specificCriteriaHistoryList: IpCriteriaHist[];
    specificCriteriaHistoryListGridConfig: TipGridConfig<IpCriteriaHist>;
    requiredToolsGridHelper: GridHelper;
    customDataCaptureView: CustomElementDTO;
    customDataCalcGridData: any[];
    currentCustomGrid: any[];
    retrievalMethods: { method: string; }[];
    customDataCalcGridHelper: GridHelper;
    customDataCalcGridConfig: TipGridConfig<any>;
    editCustomDataRow: boolean;
    assetRecordType: string;
    selectedRequiredTool: IpCritRequiredTools;
    searchOnAssetType: string;
    isToleranceControlCustom: boolean;
    dateExpiresDisable: boolean;
    quantityDisable: boolean;
    quantityTypeDisable: boolean;
    frequencyDisable: boolean;
    frequencyTypeDisable: boolean;
    measurementReqDisable: boolean;
    toleranceControlDisable: boolean;
    classCodeElementArrayList: {value?: string, label?: string}[];
    skillLevelElementArrayList: { value?: string; label?: string; }[];
    defectLocationElementArrayList: { value?: string; label?: string; }[];
    methodElementArrayList: { value?: string; label?: string; }[];
    levelElementArrayList: { value?: string; label?: string; }[];
    aqlDisable: boolean;
    classCodeOrMethodToggling: boolean;
   
    percentQtyDisable: boolean;
    isToolNumberDisable: boolean;
    toolNumberBtnDisable: {add?: boolean, delete?: boolean, save?: boolean, cancel?: boolean};
    specMinDisable: boolean;
    bilateralToleranceDisable: boolean;
    positiveToleranceDisable: boolean;
    negativeToleranceDisable: boolean;
    targetDisable: boolean;
    positionDimEnabled: boolean;
    specMaxDisable: boolean;
    stepVal: number;
    reToolsEditRowIndex: number;
    requiredToolsEdit: boolean;
    externalScope: CharManagementFormView;
    expanded: boolean;
    isRequired: boolean;
    @Output() onContentReady = new EventEmitter();
    
    constructor(specificCriteriaFormViewService: SpecificCriteriaFormViewService, specificCriteriaDomain: SpecificCriteriaDomain, 
            tipSharedService: TipSharedService, private workInstructionDomain: WorkInstructionDomain, protected router: Router) {
        super("specificCriteriaFormView", specificCriteriaDomain, tipSharedService, specificCriteriaFormViewService, router)
        this.specificCriteriaFormViewService = specificCriteriaFormViewService;
        this.domain = specificCriteriaDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.setAttachmentBarsInCommon(this.instructionAttachmentBar, this.dmTemplateAttachmentBar, this.visibleAttachmentBar);
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.qtyTypeList = [ "", "P", "L" ];
        this.accountabilityValues = [
            { "label": "", "value": "" },
            { "label": "A - Acceptance Report", "value": "A" },
            { "label": "C - Characteristic", "value": "C" },
            { "label": "F - Functional Test", "value": "F" },
            { "label": "P - Product", "value": "P" }
        ];
        this.specificCriteriaHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER;;
        this.specificCriteriaHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GENERIC_NAME;
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_CONTAINER;
        this.customDataCalcGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_GENERIC_NAME;
        this.specificCriteriaHistoryList = [];
        this.retrievalMethods = [
            {
                method: "Entry"
            },
            {
                method: "Formula"
            },
            {
                method: "Polling"
            },
            {
                method: "Static"
            },
            {
                method: "Text"
            }
        ];
        this.searchOnAssetType = "assetNumber";
        this.domain.charDimProperties = {};
        this.customDataCalcGridData = [];
        this.editCustomDataRow = false;
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
        this.domain.disableCopyHeader = false;
        this.toolNumberBtnDisable = {};
        this.selectedRequiredTool = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            TipAttachmentBarComponent.cancelAttachmentBars([this.instructionAttachmentBar, this.dmTemplateAttachmentBar])
                .then(() => {
                    this.changeRecordTo(this.domain.getCurrentSelectedRecord());
                    this.setMemoAndAttachment();
                });
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.updateDmWhereUsedList();
        });
        this.subscribeToEventQueueService(this.domain, "COPY_HEADER", () => {
            this.setMemoAndAttachment()
        });
        this.getAttachmentSettings();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.specificCriteriaHistoryListGridHelper = new GridHelper(this.angularDataService, this.specificCriteriaHistoryListGridContainer, 
            this.specificCriteriaHistoryListGenericName, this.auditDataGrid.getGridInstance());
        this.requiredToolsGridHelper = new GridHelper(this.angularDataService, this.requiredToolsGridContainer, 
            this.requiredToolsGenericName, this.requiredToolDataGrid.getGridInstance());
        this.customDataCalcGridHelper = new GridHelper(this.angularDataService, this.customDataCalcGridContainer, 
            this.customDataCalcGridGenericName, this.customDataGrid.getGridInstance());
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig();
        this.setAuditEditorConfig();
        this.setEditorConfig();
        this.refreshDataOnFormView();
        if (this.onContentReady) {
            this.onContentReady.emit({ "childScope": this });
        }
    }

    refreshDataOnFormView() {
        this.setMemoAndAttachment();
        this.loadDescriptionListsData().then(success => {
            if (success) {
                this.loadDataOnScreen();
            }
        });
        this.handleRequiredToolChanged();
    }

    setAuditEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.auditMemoTextContainer, editorConfig);
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = this.readOnly;
        editorConfig.width = '100%';
        editorConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let instance = e.component;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.instTextEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstance);
        };
        setHtmlConfigToComponent(this.htmlEditorContainer, editorConfig);
    }

    instTextEdited() {
        this.domain.record.isInstTextRevised = 'T';
        this.dataChanged();
    }

    setMemoAndAttachment() : void {
        const isAttachmentReadOnly = 
            this.readOnly || this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) 
            || this.domain.record.businessUnit != this.userData.businessUnit;
            
        this.instructionAttachSettings.attachmentGrp = lodash.get(this.domain.record, 'attachmentGrp', 0);
        this.instructionAttachSettings.isViewOnly = isAttachmentReadOnly;
        this.dmTemplateAttachSettings.attachmentGrp = lodash.get(this.domain.record, 'attachmentGrpTemplate', 0);
        this.dmTemplateAttachSettings.isViewOnly = isAttachmentReadOnly;
        this.visibleAttachmentSettings.attachmentGrp = lodash.get(this.domain.record, 'attachmentGrpViewable', 0);
        this.visibleAttachmentSettings.isViewOnly = isAttachmentReadOnly;
        this.loadInstructionMemoText(this.domain.record.rStatus == 'I');
    }

    getAttachmentSettings() {
        this.visibleAttachmentSettings = {
            isViewOnly:             this.readOnly || this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) || this.domain.record.businessUnit != this.userData.businessUnit,
            moduleType:             "IP",
            canInsertAttachment:    false,
            maxAttachmentSize:      0,
            allowProprietary:       false,
            canShowProprietary:     false,
            businessUnit:           lodash.get(this.domain.record, 'businessUnit', ''),
            attachmentGrp:          lodash.get(this.domain.record, 'attachmentGrpViewable', 0),
            viewingDoc:             false,
            maxNumberOfAttachments: 1,
            allowedFileTypes:       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "bmp" ],
            insertFileOnly:         true,
        };
        this.instructionAttachSettings = {
            isViewOnly:          this.readOnly || this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) || this.domain.record.businessUnit != this.userData.businessUnit,
            moduleType:          "IP",
            canInsertAttachment: false,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        lodash.get(this.domain.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.domain.record, 'attachmentGrp', 0),
            viewingDoc:          false
        };
        this.dmTemplateAttachSettings = {
            isViewOnly:          this.readOnly || this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) || this.domain.record.businessUnit != this.userData.businessUnit,
            moduleType:          "IP",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        lodash.get(this.domain.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.domain.record, 'attachmentGrpTemplate', 0),
            viewingDoc:          false,
            useDmTemplate:       true,
            excludeDocRev:       true
        };
        this.auditTextAttachSettings = {
            isViewOnly:          true,
            moduleType:          "IP",
            canInsertAttachment: false,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  false,
            businessUnit:        '',
            attachmentGrp:       0,
            viewingDoc:          false
        };
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.dmTemplateAttachSettings);
        this.setupAttachBars(this.auditTextAttachSettings);
        this.setupAttachBars(this.visibleAttachmentSettings);
    }

    openAssetNumberFindForm(index?: number) {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    onAssetNumberValueChanged(event?: ValueChangedEvent) {
        this.selectedRequiredTool.assetName = event.value;
        this.domain.requiredToolChanged = true;
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        if (rows.selectedRows && rows.selectedRows.length > 0) {
            if (this.domain.requiredToolsList.filter((data)=> {
                return data.assetName === rows.selectedRows[0].toolNum;}).length > 0) {
                    let warningMessage = this.lang().THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
            }
            this.selectedRequiredTool.assetName = rows.selectedRows[0].toolNum;
            this.selectedRequiredTool.assetType = 'N';
            this.assetRecordType = 'N';
            this.domain.requiredToolChanged = true;
        }
    }

    openAssetFamilyFindForm(index?: number) {
        this.assetFamilyFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(rows: AssetFamilyFindFormEvent) {
        if (rows && rows.length > 0) {
            if (this.domain.requiredToolsList.filter((data)=> {
                return data.assetName === rows[0].toolFamily;}).length > 0) {
                    let warningMessage = this.lang().THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
            }
            this.selectedRequiredTool.assetName = rows[0].toolFamily;
            this.selectedRequiredTool.assetType = 'F';
            this.assetRecordType = 'F';
            this.domain.requiredToolChanged = true;
        }
    }

    openSearchOnTypeFindForm(showOrHide: string) {
        if (showOrHide == "hideOkay") {
            if (this.searchOnAssetType == "assetNumber") {
                this.openAssetNumberFindForm();
            } else {
                this.openAssetFamilyFindForm();
            }
        } else {
            showModal("#assetTypeModal");
        }
    }

    loadDataOnScreen (fromExternal?: boolean) {
        if ( this.domain.record ) {
            this.domain.record.specMin = this.convertToDecimalPlaces(this.domain.record.specMin);
            this.domain.record.specMax = this.convertToDecimalPlaces(this.domain.record.specMax);
            this.domain.record.bilateralTolerance = this.convertToDecimalPlaces(this.domain.record.bilateralTolerance);
            this.domain.record.bilateralTolerance = this.convertToDecimalPlaces(this.domain.record.bilateralTolerance);
            this.domain.record.target = this.convertToDecimalPlaces(this.domain.record.target);
            this.classCodeChanged();
            this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection(true);
            this.pepareCharDimProperties();
            this.isToleranceControlCustom = this.domain.record.toleranceType == "C";
            this.methodChanged();
            if (!this.domain.isRecordEdited()) {
                if (!this.domain.record.isInstTextRevised || this.domain.record.isInstTextRevised == "F") {
                    this.loadInstructionMemoText(this.domain.record.rStatus == 'I');
                }
            }
            if (!fromExternal) {
                this.getRequiredToolsGridList(this.domain.record);
            }
            if (fromExternal) {
                if (!this.domain.isNewRecord() && this.externalScope && this.externalScope.charDimEnabled) {
                    this.readOnly = false;
                }
            }
            this.calculateToleranceFieldValues(true);
        }
    }

    scheduleTypeToggle() {
        this.dataChanged();
        this.enableDisableFrequencyFields();
    }

    enableDisableFrequencyFields () {
        if ( this.domain.record.periodType == "N" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = true;
            this.quantityTypeDisable = true;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;
            this.domain.record.dateExpires = null;
            this.domain.record.quantity = null;
            this.domain.record.quantityType = "";
            this.domain.record.frequency = null;
            this.domain.record.frequencyType = "";
        } else if ( this.domain.record.periodType == "S" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = true;
            this.quantityTypeDisable = true;
            this.frequencyDisable = false;
            this.frequencyTypeDisable = false;
            this.domain.record.dateExpires = null;
            this.domain.record.quantity = null;
            this.domain.record.quantityType = "";
            this.domain.record.frequency = null;
            this.domain.record.frequencyType = "";
        } else if ( this.domain.record.periodType == "Q" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = false;
            this.quantityTypeDisable = false;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;
            this.domain.record.dateExpires = null;
            this.domain.record.quantity = null;
            this.domain.record.quantityType = "";
            this.domain.record.frequency = null;
            this.domain.record.frequencyType = "";
        } else if ( this.domain.record.periodType == "E" ) {
            this.dateExpiresDisable = false;
            this.quantityDisable = false;
            this.quantityTypeDisable = false;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;
            this.domain.record.dateExpires = null;
            this.domain.record.quantity = null;
            this.domain.record.quantityType = "";
            this.domain.record.frequency = null;
            this.domain.record.frequencyType = "";
        }
    }

    measurementTypeChanged(): void {
        this.dataChanged();
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.domain.record.numberRowsPerPiece = null;
    }

    enableDisableMeasurmentReq(): void {
        this.measurementReqDisable = this.domain.record.measurementType == 'A';
        this.domain.record.measurementReq = this.domain.record.measurementType == 'A' ? "F" : this.domain.record.measurementReq;
    }

    measurementRequiredToggle() {
        this.dataChanged();
        this.changeMeasurementReq();
    }

    changeMeasurementReq () {
        if (this.domain.record.measurementReq == "T" || this.domain.record.allowAttributeSpecs == "T") {
            this.toleranceControlDisable = false;
        } else {
            this.toleranceControlDisable = true;
            this.domain.record.units2 = null;
            this.domain.record.allowAttributeSpecs = 'F';
            this.domain.record.machineCapable = 'F';
            this.resetMachineData(this.domain.record);
        }
    }

    loadDescriptionListsData () {
        this.skillLevelElementArrayList = [];
        this.skillLevelList = [];
        this.classCodeElementArrayList = [];
        this.classCodeList = [];
        this.defectLocationList = [];
        this.defectLocationElementArrayList = [];
        this.methodList = [];
        this.methodElementArrayList = [];
        this.levelList = [];
        this.levelElementArrayList = [];
        let params: DefaultListsForCriteriaRequestDTO = {
            appliesToModule: "IP"
        };
        return firstValueFrom(this.specificCriteriaFormViewService.getDescriptionListsData(params)).then( data =>{
            if ( (data as any).message ) {
                let warningMessage = this.lang()[(data as any).message] ? this.lang()[(data as any).message] : (data as any).message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification", "description" );
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel", "skillDesc" );
                this.generateElementArrayFromObjects( this.defectLocationList, this.defectLocationElementArrayList, "defectLocation", "defectLocDesc" );
                this.generateElementArrayFromObjects( this.methodList, this.methodElementArrayList, "planCode", "planName", false );
                if (this.domain.record && this.domain.record.planCode) {
                    this.dependentListPopulateDefault();
                }
                return true;
            }
        } );
    }

    classificationCodeToggle() {
        this.dataChanged();
        if ( this.domain.record.planCode == "1916" ) {
            this.domain.record.inspectionLevel = null;  
        }
        this.classCodeOrMethodToggling = true;
        this.classCodeChanged();
        this.classCodeOrMethodToggling = false;
    }

    classCodeChanged () {
        if ( this.domain.record.planCode == "1916" ) {
            this.dependentListPopulateDefault();
        }
    }

    methodToggle() {
        this.classCodeOrMethodToggling = true;
        this.domain.record.inspectionLevel = null;
        this.dataChanged();
        this.methodChanged();
        this.classCodeOrMethodToggling = false;
    }

    methodChanged () {
        if ( this.domain.record.planCode == "1916" ) {
            if ( !this.domain.record.classification || !this.getFieldValue( "classification", this.domain.record.classification, "classification", this.classCodeList ) ) {
                let warningMessage = this.lang().CLASSCODE_REQUIRED_1916;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
    }

    resetMethod () {
        let sampMethod = this.domain.ipSetup.sampMthdDflt ? this.domain.ipSetup.sampMthdDflt : "";
        // TODO: Fix hlog usage - $log.info( "resetMethod: ", sampMethod );
        this.domain.record.planCode = sampMethod;
    }

    dependentListPopulateDefault () {
        let cls = this.domain.record.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.domain.record.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916": {
                let tempArray = this.classCodeList.filter( item => item.classification );
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );

                // if (!tarr.map(item => item.inspectionLevel).includes(this.domain.record.inspectionLevel)) {
                switch (level) {
                    case 'Minor':
                        if (this.classCodeOrMethodToggling) {
                            this.domain.record.inspectionLevel = this.domain.ipSetup.initMinorSampLvl1916;
                        }
                        break;
                    case 'Major':
                        if (this.classCodeOrMethodToggling) {
                            this.domain.record.inspectionLevel = this.domain.ipSetup.initMajorSampLvl1916;
                        }
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                        this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                        this.domain.record.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == pcode || !this.isPlanCodeSpecial() );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );
                break;
        }
    }

    enableDisableBasedOnPlanCode () {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        if ( this.domain.record.planCode == "%" || this.domain.record.planCode == "F" ) {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
        } else if ( this.domain.record.planCode == "Z14" ) {
            if ( this.domain.ipSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable = true;
            } else {
                this.aqlDisable = false;
            }

            if ( this.domain.ipSetup.lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else if ( this.domain.record.planCode == "1916" ) {
            this.aqlDisable = true;
            // let cls = this.domain.record.classification;
            // let level = this.getFieldValue( "classification", cls, "classification", this.classCodeList );
            // switch ( level ) {
            //     case 'Minor':
            //     case 'Major':
            //     case 'Critical':
            //         this.percentQtyDisable = true;
            //         break;
            //     default:
            //         this.percentQtyDisable = false;
            //         break;
            // }
        }

        if ( this.domain.record.planCode == "%" || this.domain.record.planCode == "F" ) {
            this.percentQtyDisable = false;
        } else {
            this.percentQtyDisable = true;
            this.domain.record.percentQty = null;
        }
    }

    defaultPreloadDataCaptureInfo () {
        if ( this.domain.record.measurementType == "A" ) {
            this.domain.record.preloadQtyType = "1";
        } else if ( this.domain.record.measurementType == "V" ) {
            this.domain.record.preloadQtyType = "M";
        }
    }

    requiredAssetToggle() {
        this.dataChanged();
        this.handleRequiredToolChanged();
    }

    handleRequiredToolChanged () {
        if ( this.domain.record.toolNumbersRequired == "T" ) {
            this.domain.record.minimumNumberToolsRequired = 1;
            this.isToolNumberDisable = this.readOnly;
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.domain.record.minimumNumberToolsRequired = 0;
            this.isToolNumberDisable = true;
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
    }

    loadInstructionMemoText (useHistory?: boolean) {
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "IP",
            "rStatus":      "A",
			"useHistory":   useHistory ? "T" : "F",
            "mtsn":         this.domain.record.instMtsn,
            "businessUnit": this.domain.record.businessUnit
        };
        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.specificCriteriaFormViewService.getMemoText(memoTextReqDto)
                .subscribe(data => {
                    if (data && data.memoHtml !== null && data.memoHtml !== "") {
                        this.domain.memoText = data.memoHtml;
                        this.domain.record.instText = this.domain.memoText;
                    } else {
                        this.domain.memoText = "";
                        this.domain.record.instText = "";
                    }
                });
        } else {
            this.domain.memoText = "";
            this.domain.record.instText = "";
        }
    }

    getAqlSampleListByPlanCode () {
        if ( this.domain.record && this.domain.record.planCode && this.domain.record.businessUnit ) {
            let params: GetAQLListRequestDTO = {
                "businessUnit": this.domain.record.businessUnit,
                "planCode":     this.domain.record.planCode
            };
            this.specificCriteriaFormViewService.getAqlSampleList( params ).subscribe( data =>{
                if ( (data as any).message ) {
                    let warningMessage = this.lang()[(data as any).message] ? this.lang()[(data as any).message] : (data as any).message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.aqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.aqlArrayList.push({
                            aql:   item,
                            order: index++
                        });
                    }
                    this.aqlArrayList.sort((aqlA, aqlB) => aqlA.order - aqlB.order);
                }
            } );
        }
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted: GClassCode[], resultElementArrayList: {value?: string, label?: string}[], fieldName: string, fieldDesc: string, includeBlank: boolean = true ) {
        if ( objectArrayToBeConverted ) {
            if (fieldDesc) {
                resultElementArrayList.length = 0;
                if (includeBlank  && fieldName !== 'inspectionLevel') {
                    resultElementArrayList.push({ value: '', label: '' });
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push( {
                        value: objectArrayToBeConverted[i][fieldName],
                        label: objectArrayToBeConverted[i][fieldName] + ' - ' + objectArrayToBeConverted[i][fieldDesc]
                    } );
                }
                resultElementArrayList.sort((a, b) => (a.label > b.label) ? 1 : -1);
            } else {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push({value: ""});
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push({value: objectArrayToBeConverted[i][fieldName]});
                }
                resultElementArrayList.sort();
            }
        }
    }

    getFieldValue ( fieldName: string, value: string, indexField: string, listOfObjects: GClassCode[] ) {
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( function ( item ) {
                return item[indexField] == value;
            } );
            if ( row ) {
                val = row[ fieldName ];
            }
        }
        // TODO: Fix hlog usage - $log.info( "getFieldValue: ", val );
        return val;
    }

    visibleAttachmentSaveEvent(event: number) {
        this.domain.record.attachmentGrpViewable = event;
        this.domain.record.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent (event: number) {
        this.domain.record.attachmentGrpTemplate = event;
        this.dataChanged();
    }

    instAttachmentSaveEvent (event: number) {
        this.domain.record.attachmentGrp = event;
        this.dataChanged();
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.domain.record ) {
            if ( this.domain.isRecordEdited() && !this.readOnly ) {
                if (this.domain.record.toolNumbersRequired == "T"  && this.domain.record.minimumNumberToolsRequired == 0) {
                    this.domain.record.minimumNumberToolsRequired = 1;
                }
                if (this.domain.record.toolNumbersRequired == "T" && this.domain.requiredToolsList.length > this.domain.record.minimumNumberToolsRequired) {
                    this.domain.record.minimumNumberToolsRequired = this.domain.requiredToolsList.length;
                }
            }
        }
    }

    setDfltMachineDataTestName() {
        if (this.domain.record && isNullOrEmpty(this.domain.record.machineDataTestName) && this.domain.record.machineCapable == "T") {
            this.domain.record.machineDataTestName = ( !isNullOrEmpty(this.domain.record.critCode) && !isNullOrEmpty(this.domain.record.critSn) ) ? this.domain.record.critCode + " - " + this.domain.record.critSn : "";
        } else if (this.domain.record && this.domain.record.machineCapable != "T") {
            this.resetMachineData(this.domain.record);
        }
        this.dataChanged();
    }

    resetMachineData(rec: IpCriteria) {
        rec.machineDataTestName = null;
        rec.machineDataRetrievalMethod = "S";
        rec.machineDataDeviceId = null;
    }

    toleranceTypeToggle() {
        this.dataChanged();
        this.handleTolearenceTypeSelection();
    }

    handleTolearenceTypeSelection (preventToEmptyCharecteristicFields?: boolean) {
        if (this.domain.record) {
            if ( this.domain.record.toleranceType == "T" ) {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = false;
                this.positionDimEnabled = true;
            } else if ( this.domain.record.toleranceType == "D" ) {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if ( this.domain.record.toleranceType == "B" ) {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = false;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = false;
                this.positionDimEnabled = true;
            } else if ( this.domain.record.toleranceType == "U" ) {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = false;
                this.negativeToleranceDisable = false;
                this.targetDisable = false;
                this.positionDimEnabled = true;
            } else if ( this.domain.record.toleranceType == "N" ) {
                this.specMinDisable = false;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if ( this.domain.record.toleranceType == "X" ) {
                this.specMinDisable = true;
                this.specMaxDisable = false;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if ( this.domain.record.toleranceType == "M" ) {
                this.specMinDisable = false;
                this.specMaxDisable = false;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if (this.domain.record.toleranceType == "C") {
                this.specMinDisable = false;
                this.specMaxDisable = false;
                this.bilateralToleranceDisable = false;
                this.positiveToleranceDisable = false;
                this.negativeToleranceDisable = false;
                this.targetDisable = false;
                this.positionDimEnabled = true;
            } else if (this.domain.record.toleranceType == "A") {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if (this.domain.record.toleranceType == "K") {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if (this.domain.record.toleranceType == "P") {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = false;
                this.domain.record.gdtPrimary = "#";
            }
            this.emptyCharecteristicFields(preventToEmptyCharecteristicFields);
        }
    }

    calculateToleranceFieldValues(isLoadingInitialData: boolean = false) {
        if (this.domain.record) {
            switch ( this.domain.record.toleranceType ) {
                case "B":
                    this.domain.record.target = this.domain.record.target ?? 0;
                    this.domain.record.bilateralTolerance = this.domain.record.bilateralTolerance ?? 0;
                    if (isNaN(this.domain.record.bilateralTolerance)) {
                        break;
                    }
                    this.domain.record.specMin = (+this.domain.record.target) - (+this.domain.record.bilateralTolerance);
                    this.domain.record.specMax = (+this.domain.record.target) + (+this.domain.record.bilateralTolerance);
                    this.domain.record.specMin = this.convertToDecimalPlaces(this.domain.record.specMin);
                    this.domain.record.specMax = this.convertToDecimalPlaces(this.domain.record.specMax);
                    this.domain.record.bilateralTolerance = this.convertToDecimalPlaces(this.domain.record.bilateralTolerance);
                    this.domain.record.target = this.convertToDecimalPlaces(this.domain.record.target);
                    break;
                case "U":
                    this.domain.record.target = this.domain.record.target ?? 0;
                    this.domain.record.bilateralTolerance = this.domain.record.bilateralTolerance ?? 0;
                    if (isNaN(this.domain.record.bilateralTolerance)) {
                        break;
                    }
                    this.domain.record.specMin = (+this.domain.record.target) - (+this.domain.record.negativeTolerance);
                    this.domain.record.specMax = (+this.domain.record.target) + (+this.domain.record.positiveTolerance);
                    this.domain.record.specMin = this.convertToDecimalPlaces(this.domain.record.specMin);
                    this.domain.record.specMax = this.convertToDecimalPlaces(this.domain.record.specMax);
                    this.domain.record.negativeTolerance = this.convertToDecimalPlaces(this.domain.record.negativeTolerance);
                    this.domain.record.positiveTolerance = this.convertToDecimalPlaces(this.domain.record.positiveTolerance);
                    this.domain.record.target = this.convertToDecimalPlaces(this.domain.record.target);
                    break;
                case "X":
                    this.domain.record.specMax = this.convertToDecimalPlaces(this.domain.record.specMax);
                    break;
                case "N":
                    this.domain.record.specMin = this.convertToDecimalPlaces(this.domain.record.specMin);
                    break;
                case "M":
                    this.domain.record.specMin = this.convertToDecimalPlaces(this.domain.record.specMin);
                    this.domain.record.specMax = this.convertToDecimalPlaces(this.domain.record.specMax);
                    break;
                case "T":
                    this.domain.record.target = this.convertToDecimalPlaces(this.domain.record.target);
                    break;
                default:
                    if (isNaN(this.domain.record.bilateralTolerance)) {
                        break;
                    }
                    this.domain.record.specMin = this.convertToDecimalPlaces(this.domain.record.specMin);
                    this.domain.record.specMax = this.convertToDecimalPlaces(this.domain.record.specMax);
                    this.domain.record.bilateralTolerance = this.convertToDecimalPlaces(this.domain.record.bilateralTolerance);
                    this.domain.record.target = this.convertToDecimalPlaces(this.domain.record.target);
                    this.domain.record.negativeTolerance = this.convertToDecimalPlaces(this.domain.record.negativeTolerance);
                    this.domain.record.positiveTolerance = this.convertToDecimalPlaces(this.domain.record.positiveTolerance);
                    break;
            }
            if(!isLoadingInitialData) {
                this.dataChanged();
            }
        }
    }

    emptyCharecteristicFields(preventToEmptyCharecteristicFields: boolean) {
        if (!preventToEmptyCharecteristicFields) {
            this.domain.record.specMin = null;
            this.domain.record.specMax = null;
            this.domain.record.negativeTolerance = null;
            this.domain.record.positiveTolerance = null;
            this.domain.record.bilateralTolerance = null;
            this.domain.record.target = null;
            this.domain.record.validateAlphanumVal = 'F';
            this.domain.record.alphaNumericTarget = null;
            this.domain.charDimProperties.dimXMax = null;
            this.domain.charDimProperties.dimXMin = null;
            this.domain.charDimProperties.dimYMax = null;
            this.domain.charDimProperties.dimYMin = null;
        }
    }

    convertToDecimalPlaces(fieldValue: number) {
        let precision = this.domain.record.minimumDecimalPrecision ? this.domain.record.minimumDecimalPrecision : 0;
        let newValue = fieldValue;
        if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision > 0) {
            let power = Math.pow(10, precision);
            //fieldValue = parseFloat(fieldValue).toFixed(this.domain.record.minimumDecimalPrecision);
            newValue = parseFloat( (Math.round(newValue * power) / power).toFixed(precision) );
        } else if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision == 0) {
            let power = Math.pow(10, 6);
            newValue = parseFloat( (Math.round(newValue * power) / power).toFixed(6) );
        }
        return Number(newValue);
    }

    precisionChanged() {
        if (this.domain.record.minimumDecimalPrecision > 0) {
            this.stepVal = 1.0 / Math.pow(10, this.domain.record.minimumDecimalPrecision);
        } else {
            this.stepVal = 1;
        }
        this.dataChanged();
    }

    isPlanCodeSpecial () {
        switch (this.domain.record.planCode) {
            case "F":
                return true;
            case "%":
                return true;
            case "AUTO":
                return true;
            case "Z14":
                return true;
            case "1916":
                return true;
            default:
                return false;
        }
    }

    loadAuditInstructionMemoText (rowData: IpCriteriaHist) {
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "IP",
            "useHistory":    "T",
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.businessUnit
        };
        this.auditTextAttachSettings.attachmentGrp = rowData.attachmentGrp;
        this.auditTextAttachSettings.businessUnit = rowData.businessUnit;
        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            this.specificCriteriaFormViewService.getMemoHistText( memoTextReqDto )
                .subscribe( data => {
                    this.auditMemoText = data.text;
            } );
        } else {
            this.auditMemoText = "";
        }
    }

    openIpCriteriaHistory() {
        if (this.domain.record && this.domain.record.critSn > 0) {
            let params: IpCriteriaBaseRequestDTO = {
                "critSn":       this.domain.record.critSn,
                "businessUnit": this.domain.record.businessUnit
            };
            this.specificCriteriaFormViewService.getIpCriteriaHistory(params).subscribe(data =>{
                if ((data as any).message) {
                    let warningMessage = this.lang()[(data as any).message] ? this.lang()[(data as any).message] : (data as any).message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal('#criteriaAuditTrailModal');
                    this.auditMemoText = "";
                    this.specificCriteriaHistoryListGridConfig = this.getSpecificCriteriaHistoryGridConfig();
                    this.specificCriteriaHistoryList = [];
                    if (data.ipCriteriaHistList) {
                        this.specificCriteriaHistoryList = data.ipCriteriaHistList;
                    }
                }
            });
        }
    }

    getSpecificCriteriaHistoryGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.specificCriteriaHistoryListGridContainer);
        gridConfig.columns = this.specificCriteriaFormViewService.getListGridColumns( this.lang() );
        gridConfig.height = 300;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 && this.specificCriteriaHistoryList && this.specificCriteriaHistoryList.length > 0 ) {
                e.component.selectRowsByIndexes( [0] );
                let rowdata = e.component.getSelectedRowsData()[0];
                if (rowdata) {
                    this.loadAuditInstructionMemoText(rowdata);
                }
            } else {
                this.loadAuditInstructionMemoText(keys[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadAuditInstructionMemoText(e.data);
            }
        };
        gridConfig.stateStoring = this.specificCriteriaHistoryListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.specificCriteriaHistoryListGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    toggleSpcCriteria() {
        showModal('#specCriteriaSpcCritModal');
    }

    createSpcCriteria() {
        this.domain.record.spcCritSn = -1;
        this.dataChanged();
    }

    showInfoDrilldownFrom (spcCritSn: string) {
        this.tipInfoDrilldownComponent.viewInfoDrilldown(spcCritSn, this.lang().SPC_CRITERIA_SN, INFO_DRILLDOWN_TYPE.SPCCRITERIA);
    }

    requiredToolsListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer);
        gridConfig.columns = this.specificCriteriaFormViewService.getrequiredToolsGridColumns( this.lang() );
        gridConfig.height = 300;
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                if (this.domain.record.toolNumbersRequired === 'F') return;
                if (gridDoubleClick(e)) {
                    this.requiredToolsEdit = true;
                    this.selectedRequiredTool.assetName = e.data.assetName;
                    e.component.editRow(e.rowIndex);
                    this.toolNumberBtnDisable.add = true;
                    this.toolNumberBtnDisable.delete = true;
                    this.toolNumberBtnDisable.save = false;
                    this.toolNumberBtnDisable.cancel = false;
                }
            }
        };
        return gridConfig;
    }

    addNewRequiredTool() {
        this.domain.requiredToolChanged = true;
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.selectedRequiredTool = {
            assetName: "",
            assetType: "",
        };
        // let datagrid = this.requiredToolDataGrid.getGridInstance();
        // datagrid.addRow();
        this.domain.requiredToolsList.push(this.selectedRequiredTool);
        this.dataChanged();
    }

    deleteRequiredTool() {
        this.requiredToolsEdit = false;
        this.domain.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.domain.requiredToolsList.length == 0) this.toolNumberBtnDisable.delete = true;
        if (this.domain.record.minimumNumberToolsRequired > 0) {
            this.domain.record.minimumNumberToolsRequired = this.domain.record.minimumNumberToolsRequired - 1;
        }
        this.dataChanged();
    }

    saveRequiredToolRecord() {
        if (!this.selectedRequiredTool.assetName) {
            return;
        }
        if (!this.requiredToolsEdit) {
            if (this.domain.record.minimumNumberToolsRequired < this.domain.requiredToolsList.length) {
                this.domain.record.minimumNumberToolsRequired = this.domain.record.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            this.domain.requiredToolsList[this.reToolsEditRowIndex].assetName = this.selectedRequiredTool.assetName;
            this.domain.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
        }

        if (this.externalScope) {
            this.domain.record.requiredToolsList = this.domain.requiredToolsList;
        }

        this.cancelEdit(true);
        this.dataChanged();
    }

    cancelEdit(fromSave?: boolean) {
        let datagrid = this.requiredToolDataGrid.getGridInstance();
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
        this.domain.requiredToolChanged = false;
        if (!fromSave) {
            this.domain.requiredToolsList.pop();
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK (rowData: PartNumberFindFormEvent) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].partNumber) {
            this.domain.record.componentPartNumber = rowData[0].partNumber;
            this.dataChanged();
        }
    }

    disableCustomFunction() {
        return (this.domain.record) ? this.domain.record.toleranceType == 'C' ? (this.readOnly  ? true : false) : true : true;
    }

    loadCustomElements() {
        this.editCustomDataRow = false;
        let params: CustomElementGetRequestDTO = {
            "moduleFk":   this.domain.record.ipCriteriaPk,
            "moduleRev":  this.domain.record.critRev,
            "moduleName": "IPS",
        };
        this.customDataCaptureView = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            this.specificCriteriaFormViewService.getAllCustomElements(params).subscribe(data => {
                showModal('#customDataCalcModal');
                if (this.domain.customDataEdited) {
                    showModal("#customDataCalcModal");
                    return;
                } 
                this.domain.segmentRecord = {};
                this.customDataCalcGridData = [];
                if ((data as any).message) {
                    let warningMessage = this.lang()[(data as any).message] ? this.lang()[(data as any).message] : (data as any).message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.customDataCaptureView = data.elements[0];
                        this.customDataCaptureView.elementId = this.customDataCaptureView.elementId;
                        if (this.customDataCaptureView.attributes) {
                            let lData = JSON.parse(this.customDataCaptureView.attributes);
                            lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                            lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                            lData.numMaxValue = null;
                            lData.numMinValue = null;
                            for (let key in lData) {
                                this.customDataCaptureView[key] = lData[key];
                            }
                        }
                        if (this.customDataCaptureView.elementType === 'customDataCalculation') {
                            this.customDataCalcGridData = this.customDataCaptureView.customGrid ? this.customDataCaptureView.customGrid : [];
                            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
                            this.domain.segmentRecord = this.customDataCaptureView;
                        }
                    } else {
                        this.createNewCustomElement();
                    }
                }
            });
        }
    }

    createNewCustomElement() {
        this.domain.segmentRecord = {
            guiElementsPk:      0,
            businessUnit:       this.userData.businessUnit,
            screenName:         "PIS",
            elementType:        "customDataCalculation",
            label:              this.domain.record.critCode + " - " + this.domain.record.critSn,
            mruCapable:         'F',
            appliesToOperation: 'F',
            appliesToAM:        'F',
            appliesToDM:        'F',
            appliesToGT:        'F',
            appliesToSN:        'F',
            appliesToCA:        'F',
            appliesToNC:        'F',
            appliesToCH:        'F',
            appliesToRI:        'F',
            appliesToIP:        'T',
            appliesToSR:        "F",
            dataCaptureLevel:   'O'
        };
    }

    getCustomDataCalcGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer);
        gridConfig.columns = this.specificCriteriaFormViewService.getCustomDataCalcGridColumns(this.lang(), this.retrievalMethods);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.filterRow = {
            visible: false
        };
        gridConfig.groupPanel = {
            visible: false
        };
        gridConfig.sorting = {
            mode: "none"
        };
        gridConfig.headerFilter =  {
            visible:     false,
            allowSearch: false
        };
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.rowIndex ]);
                if (e.row.data.finalChekbox == "F") {
                    if (e.dataField == "retrievalMethod") {
                        e.editorOptions.readOnly = false;
                    } else if (e.dataField == "deviceId") {
                        if (e.row.data.retrievalMethod == "Entry" || e.row.data.retrievalMethod == "Formula") {
                            e.editorOptions.readOnly = true;
                        } else {
                            e.editorOptions.readOnly = false;
                        }
                    } else if (e.dataField == "formula") {
                        if (e.row.data.retrievalMethod != "Formula") {
                            e.editorOptions.readOnly = true;
                        }
                    }
                } else {
                    e.row.data.retrievalMethod = "Formula";
                    if (e.dataField == "retrievalMethod" || e.dataField == "deviceId") {
                        e.editorOptions.readOnly = true;
                    } else if (e.dataField == "formula") {
                        e.editorOptions.readOnly = false;
                    }
                }
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.editCustomDataRow = true;
        };
        gridConfig.stateStoring = this.customDataCalcGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.customDataCalcGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    customModalClickOk() {
        if (this.editCustomDataRow) {
            let warningMessage = this.lang().SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal('#customDataCalcModal');
        }
    }

    addNewRowToCustomDataCalc() {
        let newCustomRowData:any = {};
        var gridData = this.customDataCalcGridData;
        var highestIdentifier = 0;
        if (gridData && gridData.length > 0) {
            gridData.sort((a, b)=>{
                if (Number(a.identifier.substring(2)) < Number(b.identifier.substring(2))) {
                    return -1;
                }
                if (Number(a.identifier.substring(2)) > Number(b.identifier.substring(2))) {
                    return 1;
                }
                return 0;
            });
            highestIdentifier = gridData[gridData.length - 1].identifier.substring(2);
            this.customDataCalcGridData[this.customDataCalcGridData.length - 1].finalChekbox = "F";
            this.customDataCalcGridData[this.customDataCalcGridData.length - 1].valueDesc = "";
        }
        highestIdentifier = Number(highestIdentifier) + 1;
        newCustomRowData.identifier = "CH" + highestIdentifier;
        newCustomRowData.displayOrder = highestIdentifier;
        newCustomRowData.finalChekbox = "T";
        newCustomRowData.retrievalMethod = "Formula";
        newCustomRowData.valueDesc = "Custom Data Calculation";
        this.editCustomDataRow = true;
        newCustomRowData.formula = "";
        newCustomRowData.testName = "";
        this.customDataCalcGridData.push(newCustomRowData);
    }

    clickDelete() {
        let rowKeys = this.customDataGrid.getGridInstance().getSelectedRowKeys();
        let self = this;
        if (rowKeys.length > 0) {
            let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        rowKeys.forEach(row => {
                            // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                            let index = this.customDataCalcGridData.indexOf(row);
                            if (index == this.customDataCalcGridData.length - 1 && this.customDataCalcGridData.length > 1) {
                                this.customDataCalcGridData[this.customDataCalcGridData.length - 2].finalChekbox = "T";
                                this.customDataCalcGridData[this.customDataCalcGridData.length - 2].retrievalMethod = "Formula";
                                this.customDataCalcGridData[this.customDataCalcGridData.length - 2].valueDesc = "Custom Data Calculation";
                            }
                            this.customDataCalcGridData.splice(index, 1);
                            this.editCustomDataRow = true;
                        });
                    }
                });
        }
    }

    cancelCustomDataChanges() {
        this.customDataCalcGridData = lodash.cloneDeep(this.currentCustomGrid);
        this.editCustomDataRow = false;
    }

    saveCustomDataChanges() {
        //Attributes for custom data calculation
        let customDataCalcDataGrid = this.customDataGrid.getGridInstance();
        customDataCalcDataGrid.saveEditData().then(() => {
            let customAttributes: any = {};
            if (this.customDataCalcGridData && this.customDataCalcGridData.length > 0) {
                let index = 0;
                for (; index < this.customDataCalcGridData.length ;) {
                    let row = this.customDataCalcGridData[index];
                    if (row.retrievalMethod == "Formula" && row.formula == "") {
                        let warningMessage = this.lang().A_FORMULA_IS_MISSING_ON_THE_CUSTOM_DATA_COLLECTION_RECORD;
                        warningMessage = warningMessage.replace("%1%", this.domain.segmentRecord.label);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else if ((row.retrievalMethod == "Static" || row.retrievalMethod == "Polling") && row.testName == "") {
                        let warningMessage = this.lang().PLEASE_ENTER_A_TEST_NAME_BEFORE_CONTINUING;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            let rowIndex = customDataCalcDataGrid.getRowIndexByKey(row);
                            if (rowIndex != -1) {
                                customDataCalcDataGrid.editRow(rowIndex);
                                customDataCalcDataGrid.focus(customDataCalcDataGrid.getCellElement(rowIndex, 'testName'));
                            }
                        });
                        return;
                    } else {
                        index++;
                    }
                }
                customAttributes.customGrid = this.customDataCalcGridData;
            }

            this.domain.segmentRecord.attributes = JSON.stringify(customAttributes);
            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
            this.editCustomDataRow = false;
            this.domain.customDataEdited = true;
            this.dataChanged();
        });
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditorContainer.height = 1000;
        } else {
            this.htmlEditorContainer.height = 250;
        }
    }

    testConnection() {
        if (this.lang().GET_REQUEST_URL_PREFIX && this.lang().GET_REQUEST_URL_PREFIX != null) {
            let url = this.lang().GET_REQUEST_URL_PREFIX;
            let params: any = {
                "deviceId":      this.domain.record.machineDataDeviceId ? this.domain.record.machineDataDeviceId : "",
                "testName":      this.domain.record.machineDataTestName ? this.domain.record.machineDataTestName : "",
                "orderNumber":   "",
                "operationCode": ""
            };
            this.specificCriteriaFormViewService.getInspectMachineFuncResponse(url, params).then(data=>{
                if ((data as any).message) {
                    this.messageDialogBoxService.show(this.lang().CONNECTION_FAILED + "\n " + (data as any).message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.messageDialogBoxService.show(this.lang().CONNECTION_SUCCESS, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }, response => {
                this.messageDialogBoxService.show(this.lang().CONNECTION_FAILED, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }
    }

    pepareCharDimProperties() {
        this.domain.charDimProperties = {};
        let charDimProperties: { dimXMax?: any; dimXMin?: any; dimYMax?: any; dimYMin?: any; };
        if (isNullOrEmpty(this.domain.record.charDimensionProperties)) {
            charDimProperties = {};
        } else {
            charDimProperties = JSON.parse(this.domain.record.charDimensionProperties);
            this.domain.charDimProperties.dimXMax = charDimProperties.dimXMax;
            this.domain.charDimProperties.dimXMin = charDimProperties.dimXMin;
            this.domain.charDimProperties.dimYMax = charDimProperties.dimYMax;
            this.domain.charDimProperties.dimYMin = charDimProperties.dimYMin;
        }
    }

    charDimPropertiesChanged() {
        this.domain.charDimPropertiesChanged = true;
        this.dataChanged();
    }

    recordChanged(record: IpCriteria) {
        this.domain.record = record ?? {};
        this.readOnly = 
            this.domain.isViewOnly() 
            || (objectIsEmpty(record) && !this.domain.isNewRecord())
            || (!this.domain.newRecord && !objectIsEmpty(record) && record.rStatus == 'I')
            || this.domain.record.businessUnit !== this.userData.businessUnit;
        if (this.domain.isNewRecord() && this.workInstructionDomain && this.workInstructionDomain.workInstructions) {
            let currentRecord = this.workInstructionDomain.workInstructions().queryType == "routing" ? this.workInstructionDomain.workInstructions().selectedRouting  : this.workInstructionDomain.workInstructions().selectedWo;
            let selectedOperationStep = this.workInstructionDomain.workInstructions().selectedOperationStep;
            this.domain.record.operationCode = selectedOperationStep ? selectedOperationStep.operationCode : null;
            this.domain.record.stepOrderSub = selectedOperationStep ? selectedOperationStep.stepOrderSub : null;
            this.domain.record.stepOrder = selectedOperationStep ? selectedOperationStep.stepOrder : null;
            this.domain.record.partNumber = currentRecord ? currentRecord.partNumber : "";
        }
        this.refreshDataOnFormView();
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.isRecordEdited() && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    setDatafromExternal(scope, critRecord) {
        this.externalScope = scope;
        this.domain.record = critRecord;
    }

    initializeCustomDataVariables() {
        this.retrievalMethods = [
            {
                "method": "Entry"
            },
            {
                "method": "Formula"
            },
            {
                "method": "Polling"
            },
            {
                "method": "Static"
            },
            {
                "method": "Text"
            }
        ];
        this.customDataCalcGridData = [];
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_CONTAINER;
        this.editCustomDataRow = false;
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();
        this.numOfCurrentCustomRows = this.customDataCalcGridData.length;
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
        this.domain.customDataEdited = false;
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.requiredToolChanged = false;
        this.domain.customDataEdited = false;
        this.cancelEdit();
        this.emptyDescriptionFields();
    }

    dataChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        if (this.externalScope) {
            this.externalScope.critRecordEdited = true;
        }
    }

    preloadQtyTypeChanged(): void {
        if (this.domain.record.preloadQtyType != "S") {
            this.domain.record.numberRowsPerPiece = null;
        }
        this.dataChanged();
    }

     updateDmWhereUsedList(): void {
        const instructionSettings = this.instructionAttachmentBar.settings();
        this.instructionAttachSettings = {
            ...instructionSettings,
            prevAttachGrp: instructionSettings.attachmentGrp,
            attachmentGrp: this.domain.record.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, this.domain.record.critCode, "Criteria Instructions", null)
        };

        const templateSettings = this.dmTemplateAttachmentBar.settings();
        this.dmTemplateAttachSettings = {
            ...templateSettings,
            prevAttachGrp: templateSettings.attachmentGrp,
            attachmentGrp: this.domain.record.attachmentGrpTemplate,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, this.domain.record.critCode, "DM Template Toolbar", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.instructionAttachSettings, this.dmTemplateAttachSettings],
            this.instructionAttachmentBar.attachmentService,
            this.instructionAttachmentBar.lang()
        );
    }
}
