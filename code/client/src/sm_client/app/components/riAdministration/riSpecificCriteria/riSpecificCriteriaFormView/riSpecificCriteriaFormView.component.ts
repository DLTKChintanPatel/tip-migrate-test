import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { Router } from '@angular/router';
import { AfterViewInit, Component, OnDestroy, OnInit, output, signal, viewChild, ChangeDetectionStrategy, effect } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiSpecificCriteriaFormViewService } from './riSpecificCriteriaFormView.service';
import { RiSpecificCriteriaDomain } from '../riSpecificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { isObjectNullOrEmpty, objectIsEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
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
import { RiSpecificCriteriaCommonController } from '../riSpecificCriteriaCommon.controller';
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
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { RiCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/riCritRequiredTools.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import { StateTransitionInfo } from '../../../baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { RiSpecificCriteriaHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecificCriteriaHistoryRequestDTO.model';
import { CharManagementFormView } from '../../../charManagement/charManagementFormView/charManagementFormView.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxSelectBoxModule } from 'devextreme-angular/ui/select-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { CadGlbService } from 'src/sm_client/app/components/common/cadViewer/cadGlb.service';

@Component({
    selector: 'ri-specific-criteria-form-view',
    templateUrl: './riSpecificCriteriaFormView.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldComponent,
        FormsModule,
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        DxSelectBoxModule,
        TipAttachmentBarComponent,
        GridComponent,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        PartNumberFindFormComponent,
        TipInfoDrilldownComponent,
        TipAttributeDirectivesModule
    ]
})
export class RiSpecificCriteriaFormView extends RiSpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    riSpecificCriteriaFormViewService: RiSpecificCriteriaFormViewService;
    messageDialogBoxService: MessageDialogBoxService;
    domain: RiSpecificCriteriaDomain;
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
    classCodeOrMethodToggling: boolean;
    assetNumberFindFormViewChild = viewChild(AssetNumberFindFormComponent);
    assetFamilyFindFormViewChild = viewChild(AssetFamilyFindFormComponent);
    partNumberFindFormViewChild = viewChild(PartNumberFindFormComponent);
    codeMaintenanceFormViewComponent = viewChild.required(GenericCodeMaintenanceFormViewComponent);
    instructionAttachmentBar = viewChild<TipAttachmentBarComponent>("instructionAttachment");
    dmTemplateAttachmentBar = viewChild<TipAttachmentBarComponent>("dmTemplateAttachment");
    visibleAttachmentBar = viewChild<TipAttachmentBarComponent>("visibleAttachment");
    auditMemoTextContainer = viewChild.required<DxHtmlEditorComponent>("auditMemoTextContainer");
    htmlEditorContainer = viewChild.required<DxHtmlEditorComponent>("htmlEditorContainer");
    tipInfoDrilldownComponent = viewChild(TipInfoDrilldownComponent);
    auditDataGrid = viewChild.required<GridComponent>('riSpecificCriteriaHistoryGrid');
    requiredToolDataGrid = viewChild.required<GridComponent>('requiredToolGrid');
    customDataGrid = viewChild.required<GridComponent>('customDataCalcGrid');
    instructionAttachSettings: TipAttachmentSettings;
    visibleAttachmentSettings: TipAttachmentSettings;
    dmTemplateAttachSettings: TipAttachmentSettings;

    glbParts    = signal<string[]>([]);
    glbPartEnabled = signal(false);
    selectedGlbPart = signal<string | null>(null);

    get threeDModelEnabled(): boolean {
        return this.featureFlagService.isEnabled(FeatureFlagKeys.THREE_D_MODEL_VIEWER);
    }
    auditTextAttachSettings: TipAttachmentSettings;
    gdtPrimaryList: string[];
    frequencyTypeList: string[];
    qtyTypeList: string[];
    accountabilityValues: { label: string; value: string; }[];
    riSpecificCriteriaHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riSpecificCriteriaHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    requiredToolsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    requiredToolsGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    customDataCalcGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    customDataCalcGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riSpecificCriteriaHistoryListGridHelper: GridHelper;
    requiredToolsGridConfig: TipGridConfig<RiCritRequiredTools>;
    classCodeList: GClassCode[];
    skillLevelList: GInspSkillLevel[];
    defectLocationList: GDefectLocation[];
    methodList: GSamplePlans[];
    levelList: GSampleLevels[];
    aqlArrayList: {aql: number[], order: number}[];
    auditMemoText: string;
    riSpecificCriteriaHistoryList = signal<RiCriteria[]>([]);
    riSpecificCriteriaHistoryListGridConfig = signal<TipGridConfig<RiCriteria>>(null);
    requiredToolsGridHelper: GridHelper;
    customDataCaptureView: CustomElementDTO;
    customDataCalcGridData: any[];
    currentCustomGrid: any[];
    retrievalMethods: { method: string; }[];
    customDataCalcGridHelper: GridHelper;
    customDataCalcGridConfig: TipGridConfig<any>;
    editCustomDataRow: boolean;
    assetRecordType: string;
    selectedRequiredTool: RiCritRequiredTools;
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
    dataLoading: boolean;
    onContentReady = output<{ childScope: any }>();
    constructor(riSpecificCriteriaFormViewService: RiSpecificCriteriaFormViewService, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService, router: Router, private featureFlagService: FeatureFlagService, private cadGlbService: CadGlbService) {
        super("riSpecificCriteriaFormView", riSpecificCriteriaDomain, tipSharedService, riSpecificCriteriaFormViewService, router)
        this.riSpecificCriteriaFormViewService = riSpecificCriteriaFormViewService;
        this.domain = riSpecificCriteriaDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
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
        this.riSpecificCriteriaHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.riSpecificCriteriaHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GENERIC_NAME;
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_CONTAINER;
        this.customDataCalcGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_GENERIC_NAME;
        this.riSpecificCriteriaHistoryList.set([]);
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
        this.domain.charDimProperties.set({});
        this.customDataCalcGridData = [];
        this.editCustomDataRow = false;
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
        this.domain.disableCopyHeader.set(false);
        this.toolNumberBtnDisable = {};
        this.selectedRequiredTool = {};

        effect(() => {
            const component = this.assetNumberFindFormViewChild();
            if (component) this.assetNumberFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.assetFamilyFindFormViewChild();
            if (component) this.assetFamilyFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.partNumberFindFormViewChild();
            if (component) this.partNumberFindForm.componentSetter(component);
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            TipAttachmentBarComponent.cancelAttachmentBars([this.domain.instructionAttachmentBarCommon, this.domain.dmTemplateAttachmentBarCommon])
                .then(() => {
                    this.changeRecordTo(this.domain.getCurrentSelectedRecord());
                    this.setMemoAndAttachment();
                    this.getAttachmentSettings();
                    this.domain.customDataEdited.set(false);
                });
        });
        this.subscribeToEventQueueService(this.domain, "COPY_HEADER", () => {
            this.setMemoAndAttachment()
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.getAttachmentSettings();
        this.riSpecificCriteriaHistoryListGridHelper = new GridHelper(this.angularDataService, this.riSpecificCriteriaHistoryListGridContainer,
            this.riSpecificCriteriaHistoryListGenericName, this.auditDataGrid().getGridInstance());
        this.requiredToolsGridHelper = new GridHelper(this.angularDataService, this.requiredToolsGridContainer,
            this.requiredToolsGenericName, this.requiredToolDataGrid().getGridInstance());
        this.customDataCalcGridHelper = new GridHelper(this.angularDataService, this.customDataCalcGridContainer,
            this.customDataCalcGridGenericName, this.customDataGrid().getGridInstance());
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig();
        this.setAuditEditorConfig();
        this.setEditorConfig();
        this.refreshDataOnFormView();
        this.onContentReady.emit({ "childScope": this });
    }

    refreshDataOnFormView() {
        this.getAttachmentSettings();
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
        setHtmlConfigToComponent(this.auditMemoTextContainer(), editorConfig);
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
        setHtmlConfigToComponent(this.htmlEditorContainer(), editorConfig);
    }

    instTextEdited() {
        this.domain.record.update(r => ({
            ...r,
            isInstTextRevised: 'T'
        }));
        this.dataChanged();
    }

    setMemoAndAttachment() : void {
        this.instructionAttachSettings.attachmentGrp = lodash.get(this.domain.record(), 'attachmentGrp', 0);
        this.instructionAttachSettings.isViewOnly = this.readOnly;
        this.dmTemplateAttachSettings.attachmentGrp = lodash.get(this.domain.record(), 'attachmentGrpTemplate', 0);
        this.dmTemplateAttachSettings.isViewOnly = this.readOnly;
        this.visibleAttachmentSettings.attachmentGrp = lodash.get(this.domain.record(), 'attachmentGrpViewable', 0);
        this.visibleAttachmentSettings.isViewOnly = this.readOnly;
        this.selectedGlbPart.set(this.domain.record()?.crit3dPartName ?? null);
        this.loadInstructionMemoText();
    }

    getAttachmentSettings() {
        this.visibleAttachmentSettings = {
            isViewOnly:             this.readOnly || (!this.domain.isNewRecord() && (isObjectNullOrEmpty(this.domain.currentSelectedRecord()) ||
                                    this.domain.record().businessUnit != this.userData.businessUnit ||
                                    (!isNullOrUndefined(this.domain.record().rstatus) && this.domain.record().rstatus != 'A'))),
            moduleType:             "RI",
            canInsertAttachment:    true,
            maxAttachmentSize:      0,
            allowProprietary:       false,
            canShowProprietary:     false,
            businessUnit:           lodash.get(this.domain.record(), 'businessUnit', ''),
            attachmentGrp:          lodash.get(this.domain.record(), 'attachmentGrpViewable', 0),
            viewingDoc:             false,
            maxNumberOfAttachments: 1,
            allowedFileTypes:           [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "bmp", ...(this.threeDModelEnabled ? [ "glb" ] : []) ],
            fileOpenOverrideExtensions: this.threeDModelEnabled ? [ "glb" ] : [],
            insertFileOnly:         true,
        };
        this.instructionAttachSettings = {
            isViewOnly:             this.readOnly || (!this.domain.isNewRecord() && (isObjectNullOrEmpty(this.domain.currentSelectedRecord()) ||
                                    this.domain.record().businessUnit != this.userData.businessUnit ||
                                    (!isNullOrUndefined(this.domain.record().rstatus) && this.domain.record().rstatus != 'A'))),
            moduleType:             "RI",
            canInsertAttachment:    true,
            maxAttachmentSize:      0,
            allowProprietary:       false,
            canShowProprietary:     false,
            businessUnit:           lodash.get(this.domain.record(), 'businessUnit', ''),
            attachmentGrp:          lodash.get(this.domain.record(), 'attachmentGrp', 0),
            viewingDoc:             false,
            excludeDocRev:          true,
        };
        this.dmTemplateAttachSettings = {
            isViewOnly:             this.readOnly || (!this.domain.isNewRecord() && (isObjectNullOrEmpty(this.domain.currentSelectedRecord()) ||
                                    this.domain.record().businessUnit != this.userData.businessUnit ||
                                    (!isNullOrUndefined(this.domain.record().rstatus) && this.domain.record().rstatus != 'A'))),
            moduleType:             "RI",
            canInsertAttachment:    false,
            maxAttachmentSize:      0,
            allowProprietary:       false,
            canShowProprietary:     false,
            businessUnit:           lodash.get(this.domain.record(), 'businessUnit', ''),
            attachmentGrp:          lodash.get(this.domain.record(), 'attachmentGrpTemplate', 0),
            viewingDoc:             false,
            useDmTemplate:          true,
            excludeDocRev:          true            
        };
        this.auditTextAttachSettings = {
            isViewOnly:             true,
            moduleType:             "RI",
            canInsertAttachment:    false,
            maxAttachmentSize:      0,
            allowProprietary:       false,
            canShowProprietary:     false,
            businessUnit:           '',
            attachmentGrp:          0,
            viewingDoc:             false
        };
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.dmTemplateAttachSettings);
        this.setupAttachBars(this.auditTextAttachSettings);
        this.setupAttachBars(this.visibleAttachmentSettings);
        const dmTemplate = this.dmTemplateAttachmentBar();
        const visible = this.visibleAttachmentBar();
        const instruction = this.instructionAttachmentBar();
        if (dmTemplate && visible && instruction) {
            this.domain.allAttachmentBarComponents = [dmTemplate, visible, instruction];
            this.domain.setAttachmentBarsInCommon(instruction, dmTemplate, visible);
        }
    }

    openAssetNumberFindForm(index?: number) {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    onAssetNumberValueChanged(event?: ValueChangedEvent) {
        this.selectedRequiredTool.assetName = event.value;
        this.domain.requiredToolChanged.set(true);
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        if (rows.selectedRows && rows.selectedRows.length > 0) {
            if (this.domain.requiredToolsList().filter((data)=> {
                return data.assetName === rows.selectedRows[0].toolNum;}).length > 0) {
                    let warningMessage = this.lang().THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
            }
            this.selectedRequiredTool.assetName = rows.selectedRows[0].toolNum;
            this.selectedRequiredTool.assetType = 'N';
            this.assetRecordType = 'N';
            this.domain.requiredToolChanged.set(true);
        }
    }

    openAssetFamilyFindForm(index?: number) {
        this.assetFamilyFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(rows: AssetFamilyFindFormEvent) {
        if (rows && rows.length > 0) {
            if (this.domain.requiredToolsList().filter((data)=> {
                return data.assetName === rows[0].toolFamily;}).length > 0) {
                    let warningMessage = this.lang().THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
            }
            this.selectedRequiredTool.assetName = rows[0].toolFamily;
            this.selectedRequiredTool.assetType = 'F';
            this.assetRecordType = 'F';
            this.domain.requiredToolChanged.set(true);
        }
    }

    openSearchOnTypeFindForm(showOrHide: string) {
        if (showOrHide == "hideOkay") {
            if (this.searchOnAssetType == "assetNumber") {
                this.openAssetNumberFindForm();
            } else {
                this.openAssetFamilyFindForm();
            }
            hideModal('#assetTypeModal');
        } else {
            if(showOrHide == 'show') {
                showModal("#assetTypeModal");
            } else {
                hideModal("#assetTypeModal");
            }
        }
    }

    loadDataOnScreen (fromExternal?: boolean) {
        if ( this.domain.record() ) {
            let self = this;
            this.dataLoading = true;
            this.domain.record.update(r => ({
                ...r,
                specMin: this.convertToDecimalPlaces(r.specMin),
                specMax: this.convertToDecimalPlaces(r.specMax),
                bilateralTolerance: this.convertToDecimalPlaces(r.bilateralTolerance),
                target: this.convertToDecimalPlaces(r.target)
            }));
            this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection(true);
            this.pepareCharDimProperties();
            this.isToleranceControlCustom = this.domain.record().toleranceType == "C";
            this.classCodeOrMethodChanged();
            if (!this.domain.isRecordEdited()) {
                if (!this.domain.record().isInstTextRevised || this.domain.record().isInstTextRevised == "F") {
                    this.loadInstructionMemoText();
                }
            }
            if (!fromExternal) {
                this.getRequiredToolsGridList(this.domain.record());
            }
            if (fromExternal) {
                if (!this.domain.isNewRecord() && this.externalScope && this.externalScope.charDimEnabled) {
                    this.readOnly = false;
                }
            }
            setTimeout(() => {
                self.dataLoading = false;
                this.calculateToleranceFieldValues(true);
            }, 300);
        }
    }

    classCodeOrMethodChanged(field = 'planCode'): void {
        if (field == 'planCode') {
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
        }
        this.dependentListPopulateDefault();
    }

    scheduleTypeToggle() {
        this.dataChanged();
        this.enableDisableFrequencyFields();
    }

    enableDisableFrequencyFields () {
        const periodType = this.domain.record().periodType;

        if ( periodType == "N" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = true;
            this.quantityTypeDisable = true;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;
            this.domain.record.update(r => ({
                ...r,
                dateExpires: null,
                quantity: null,
                quantityType: "",
                frequency: null,
                frequencyType: ""
            }));
        } else if ( periodType == "S" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = true;
            this.quantityTypeDisable = true;
            this.frequencyDisable = false;
            this.frequencyTypeDisable = false;
            this.domain.record.update(r => ({
                ...r,
                dateExpires: null,
                quantity: null,
                quantityType: "",
                ...((!this.dataLoading) && { frequency: null, frequencyType: "" })
            }));
        } else if ( periodType == "Q" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = false;
            this.quantityTypeDisable = false;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;
            this.domain.record.update(r => ({
                ...r,
                dateExpires: null,
                ...((!this.dataLoading) && { quantity: null, quantityType: "" }),
                frequency: null,
                frequencyType: ""
            }));
        } else if ( periodType == "E" ) {
            this.dateExpiresDisable = false;
            this.quantityDisable = false;
            this.quantityTypeDisable = false;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;
            this.domain.record.update(r => ({
                ...r,
                ...((!this.dataLoading) && { dateExpires: null, quantity: null, quantityType: "" }),
                frequency: null,
                frequencyType: ""
            }));
        }
    }

    measurementTypeChanged(): void {
        this.dataChanged();
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.domain.record.update(r => ({
            ...r,
            numberRowsPerPiece: null
        }));
    }

    enableDisableMeasurmentReq () {
        const record = this.domain.record();
        this.measurementReqDisable = record.measurementType == 'A';
        this.domain.record.update(r => ({
            ...r,
            measurementReq: r.measurementType == 'A' ? "F" : r.measurementReq
        }));
    }

    measurementRequiredToggle() {
        this.dataChanged();
        this.changeMeasurementReq();
    }

    changeMeasurementReq () {
        const record = this.domain.record();
        if (record.measurementReq == "T" || record.allowAttributeSpecs == "T") {
            this.toleranceControlDisable = false;
            if ( !this.dataLoading ) {
                this.domain.record.update(r => ({
                    ...r,
                    minimumDecimalPrecision: null,
                    gdtPrimary: null,
                    units2: null
                }));
            }
        } else {
            this.toleranceControlDisable = true;
            if ( !this.dataLoading ) {
                const updatedRecord = {
                    ...record,
                    gdtPrimary: null,
                    units2: null,
                    allowAttributeSpecs: 'F',
                    minimumDecimalPrecision: null,
                    machineCapable: 'F'
                };
                this.resetMachineData(updatedRecord);
                this.domain.record.set(updatedRecord);
            }
        }
    }

    resetMachineData(rec: RiCriteria) {
        rec.machineDataTestName = null;
        rec.machineDataRetrievalMethod = "S";
        rec.machineDataDeviceId = null;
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
            appliesToModule: "RI"
        };
        return firstValueFrom(this.riSpecificCriteriaFormViewService.getDescriptionListsData(params)).then( data =>{
            if ( data.message ) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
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
                return true;
            }
        } );
    }

    classCodeOrMethodToggle(field: string): void {
        this.classCodeOrMethodToggling = true;
        if (field == "planCode") {
            this.domain.record.update(r => ({
                ...r,
                inspectionLevel: null
            }));
        }
        this.validateClassCode();
        this.classCodeOrMethodChanged(field);
        this.dataChanged();
        this.classCodeOrMethodToggling = false;
    }

    validateClassCode(): boolean {
        const record = this.domain.record();
        if (record.planCode != "1916") {
            return true;
        }
        if (!lodash.size(record.classification)) {
            this.domain.record.update(r => ({
                ...r,
                inspectionLevel: null
            }));
            this.showMessageBox("CLASSCODE_REQUIRED_1916", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("classification");
            });
            return false;
        }
        let criticalityCode = this.getFieldValue("classCriticalityCode", record.classification, "classification", this.classCodeList)
        if (!lodash.size(criticalityCode)) {
            this.domain.record.update(r => ({
                ...r,
                classification: null
            }));
            this.showMessageBox("CRIT_CODE_BLANK_IN_CLASSIFICATION", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus("classification");
            });
            return false;
        }
        return true;
    }

    dependentListPopulateDefault(): void {
        let cls = this.domain.record().classification;
        let criticalityCode = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.domain.record().planCode;
        let tarr;
        switch ( pcode ) {
            case "1916": {
                let tempArray = this.classCodeList.filter(item => item.classCriticalityCode);
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );

                switch (criticalityCode) {
                    case 'Minor':
                        if (this.classCodeOrMethodToggling) {
                            this.domain.record.update(r => ({
                                ...r,
                                inspectionLevel: this.domain.riSetup().initMinorSampLvl1916
                            }));
                        }
                        break;
                    case 'Major':
                        if (this.classCodeOrMethodToggling) {
                            this.domain.record.update(r => ({
                                ...r,
                                inspectionLevel: this.domain.riSetup().initMajorSampLvl1916
                            }));
                        }
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                        this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                        this.domain.record.update(r => ({
                            ...r,
                            inspectionLevel: "1916-VII"
                        }));
                        break;
                    default:
                        break;
                }
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == pcode || !this.isPlanCodeSpecial());
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );
                break;
        }
    }

    enableDisableBasedOnPlanCode () {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        if ( this.domain.record().planCode == "%" || this.domain.record().planCode == "F" ) {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
        } else if ( this.domain.record().planCode == "Z14" ) {
            if ( this.domain.riSetup().lockoutZCritAql == "T" ) {
                this.aqlDisable = true;
            } else {
                this.aqlDisable = false;
            }

            if ( this.domain.riSetup().lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else if ( this.domain.record().planCode == "1916" ) {
            this.aqlDisable = true;
        }

        if ( this.domain.record().planCode == "%" || this.domain.record().planCode == "F" ) {
            this.percentQtyDisable = false;
        } else {
            this.percentQtyDisable = true;
            this.domain.record.update(r => ({
                ...r,
                percentQty: null
            }));
        }
    }

    defaultPreloadDataCaptureInfo () {
        const measurementType = this.domain.record().measurementType;
        if ( measurementType == "A" ) {
            this.domain.record.update(r => ({
                ...r,
                preloadQtyType: "1"
            }));
        } else if ( measurementType == "V" ) {
            this.domain.record.update(r => ({
                ...r,
                preloadQtyType: "M"
            }));
        }
    }

    requiredAssetToggle() {
        this.dataChanged();
        this.handleRequiredToolChanged();
    }

    handleRequiredToolChanged () {
        if ( this.domain.record().toolNumbersRequired == "T" ) {
            this.domain.record.update(r => ({
                ...r,
                minimumNumberToolsRequired: 1
            }));
            this.isToolNumberDisable = this.readOnly;
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.domain.record.update(r => ({
                ...r,
                minimumNumberToolsRequired: 0
            }));
            this.isToolNumberDisable = true;
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
    }

    loadInstructionMemoText () {
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         this.domain.record().instMtsn,
            "businessUnit": this.domain.record().businessUnit
        };
        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.riSpecificCriteriaFormViewService.getMemoText(memoTextReqDto)
                .subscribe(data => {
                    if (data && data.memoHtml !== null && data.memoHtml !== "") {
                        this.domain.memoText.set(data.memoHtml);
                        this.dataLoading = true;
                        const record = this.domain.record();
                        record.instText = data.memoHtml;
                        this.domain.record.set(record);
                    } else {
                        this.domain.memoText.set("");
                        const record = this.domain.record();
                        record.instText = "";
                        this.domain.record.set(record);
                    }
                    this.dataLoading = false;
                });
        } else {
            this.domain.memoText.set("");
            const record = this.domain.record();
            record.instText = "";
            this.domain.record.set(record);
        }
    }

    getAqlSampleListByPlanCode () {
        if ( this.domain.record() && this.domain.record().planCode && this.domain.record().businessUnit ) {
            let params: GetAQLListRequestDTO = {
                businessUnit: this.domain.record().businessUnit,
                planCode:     this.domain.record().planCode
            };
            this.riSpecificCriteriaFormViewService.getAqlSampleList( params ).subscribe( data =>{
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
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
        this.domain.record.update(r => ({
            ...r,
            attachmentGrpViewable: event
        }));
        this.dataChanged();
    }

    onGlbPartSelected(value: string | null) {
        this.selectedGlbPart.set(value);
        this.domain.record.update(r => ({ ...r, crit3dPartName: value }));
        this.dataChanged();
    }

    onVisibleAttachmentsChanged(attachments: any[]) {
        if (!this.threeDModelEnabled) {
            this.glbParts.set([]);
            this.glbPartEnabled.set(false);
            return;
        }
        const glb = attachments.find(a =>
            (a.filename || a.filenameShort || '').toLowerCase().endsWith('.glb')
        );
        if (glb) {
            this.loadGlbParts(glb);
        } else {
            this.glbParts.set([]);
            this.glbPartEnabled.set(false);
            this.selectedGlbPart.set(null);
        }
    }

    private async loadGlbParts(attachment: any) {
        const moduleType = this.visibleAttachmentSettings?.moduleType ?? 'RI';
        const parts = await this.cadGlbService.getPartNames(moduleType, attachment);
        this.glbParts.set(parts);
        this.glbPartEnabled.set(parts.length > 0);
    }

    dmTemplateAttachmentSaveEvent (event: number) {
        this.domain.record.update(r => ({
            ...r,
            attachmentGrpTemplate: event
        }));
        this.dataChanged();
    }

    instAttachmentSaveEvent (event: number) {
        this.domain.record.update(r => ({
            ...r,
            attachmentGrp: event
        }));
        this.dataChanged();
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.domain.record() ) {
            if ( this.domain.isRecordEdited() && !this.readOnly ) {
                const record = this.domain.record();
                if (record.toolNumbersRequired == "T"  && record.minimumNumberToolsRequired == 0) {
                    this.domain.record.update(r => ({
                        ...r,
                        minimumNumberToolsRequired: 1
                    }));
                }
                else if (record.toolNumbersRequired == "T" && this.domain.requiredToolsList().length > record.minimumNumberToolsRequired) {
                    this.domain.record.update(r => ({
                        ...r,
                        minimumNumberToolsRequired: this.domain.requiredToolsList().length
                    }));
                }
            }
        }
    }

    setDfltMachineDataTestName() {
        if (this.domain.record()) {
            const record = this.domain.record();
            if (isNullOrEmpty(record.machineDataTestName) && record.machineCapable == "T") {
                this.domain.record.update(r => ({
                    ...r,
                    machineDataTestName: ( !isNullOrEmpty(r.critCode) && !isNullOrEmpty(r.critSn) ) ? r.critCode + " - " + r.critSn : ""
                }));
            } else if (record.machineCapable != "T") {
                const updatedRecord = {...record};
                this.resetMachineData(updatedRecord);
                this.domain.record.set(updatedRecord);
            }
        }
        this.dataChanged();
    }

    toleranceTypeToggle() {
        this.dataChanged();
        this.handleTolearenceTypeSelection();
    }

    handleTolearenceTypeSelection (preventToEmptyCharecteristicFields?: boolean) {
        if (this.domain.record()) {
            if ( this.domain.record().toleranceType == "T" ) {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = false;
                this.positionDimEnabled = true;
            } else if ( this.domain.record().toleranceType == "D" ) {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if ( this.domain.record().toleranceType == "B" ) {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = false;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = false;
                this.positionDimEnabled = true;
            } else if ( this.domain.record().toleranceType == "U" ) {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = false;
                this.negativeToleranceDisable = false;
                this.targetDisable = false;
                this.positionDimEnabled = true;
            } else if ( this.domain.record().toleranceType == "N" ) {
                this.specMinDisable = false;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if ( this.domain.record().toleranceType == "X" ) {
                this.specMinDisable = true;
                this.specMaxDisable = false;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if ( this.domain.record().toleranceType == "M" ) {
                this.specMinDisable = false;
                this.specMaxDisable = false;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = true;
            } else if (this.domain.record().toleranceType == "C") {
                this.specMinDisable = false;
                this.specMaxDisable = false;
                this.bilateralToleranceDisable = false;
                this.positiveToleranceDisable = false;
                this.negativeToleranceDisable = false;
                this.targetDisable = false;
                this.positionDimEnabled = true;
            } else if (this.domain.record().toleranceType == "P") {
                this.specMinDisable = true;
                this.specMaxDisable = true;
                this.bilateralToleranceDisable = true;
                this.positiveToleranceDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.positionDimEnabled = false;
                this.domain.record.update(r => ({
                    ...r,
                    gdtPrimary: "#"
                }));
            }
            this.emptyCharecteristicFields(preventToEmptyCharecteristicFields);
        }
    }

    calculateToleranceFieldValues(isLoadingInitialData: boolean = false) {
        if (!this.dataLoading && this.domain.record()) {
            const record = this.domain.record();
            switch ( record.toleranceType ) {
                case "B":
                    const target = record.target ?? 0;
                    const bilateralTolerance = record.bilateralTolerance ?? 0;
                    if (isNaN(bilateralTolerance)) {
                        break;
                    }
                    this.domain.record.update(r => ({
                        ...r,
                        target: this.convertToDecimalPlaces(target),
                        bilateralTolerance: this.convertToDecimalPlaces(bilateralTolerance),
                        specMin: this.convertToDecimalPlaces((+target) - (+bilateralTolerance)),
                        specMax: this.convertToDecimalPlaces((+target) + (+bilateralTolerance))
                    }));
                    break;
                case "U":
                    const targetU = record.target ?? 0;
                    const negativeTolerance = record.negativeTolerance ?? 0;
                    const positiveTolerance = record.positiveTolerance ?? 0;
                    if (isNaN(negativeTolerance) || isNaN(positiveTolerance)) {
                        break;
                    }
                    this.domain.record.update(r => ({
                        ...r,
                        target: this.convertToDecimalPlaces(targetU),
                        negativeTolerance: this.convertToDecimalPlaces(negativeTolerance),
                        positiveTolerance: this.convertToDecimalPlaces(positiveTolerance),
                        specMin: this.convertToDecimalPlaces((+targetU) - (+negativeTolerance)),
                        specMax: this.convertToDecimalPlaces((+targetU) + (+positiveTolerance))
                    }));
                    break;
                default:
                    break;
            }
            if(!isLoadingInitialData) {
                this.dataChanged();
            }
        }
    }

    emptyCharecteristicFields(preventToEmptyCharecteristicFields: boolean) {
        if (!preventToEmptyCharecteristicFields) {
            this.domain.record.update(r => ({
                ...r,
                specMin: null,
                specMax: null,
                negativeTolerance: null,
                positiveTolerance: null,
                bilateralTolerance: null,
                target: null
            }));
            this.domain.charDimProperties.update(props => ({
                ...props,
                dimXMax: null,
                dimXMin: null,
                dimYMax: null,
                dimYMin: null
            }));
        }
    }

    convertToDecimalPlaces(fieldValue: number) {
        let precision = this.domain.record().minimumDecimalPrecision ? this.domain.record().minimumDecimalPrecision : 0;
        let newValue = fieldValue;
        if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision > 0) {
            let power = Math.pow(10, precision);
            //fieldValue = parseFloat(fieldValue).toFixed(this.domain.record().minimumDecimalPrecision);
            newValue = parseFloat( (Math.round(newValue * power) / power).toFixed(precision) );
        } else if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision == 0) {
            let power = Math.pow(10, 6);
            newValue = parseFloat( (Math.round(newValue * power) / power).toFixed(6) );
        }
        return Number(newValue);
    }

    precisionChanged() {
        if (this.domain.record().minimumDecimalPrecision > 0) {
            this.stepVal = 1.0 / Math.pow(10, this.domain.record().minimumDecimalPrecision);
        } else {
            this.stepVal = 1;
        }
        this.dataChanged();
    }

    isPlanCodeSpecial () {
        switch (this.domain.record().planCode) {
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

    openRiCriteriaHistory() {
        if (this.domain.record() && this.domain.record().critSn > 0) {
            let params: RiSpecificCriteriaHistoryRequestDTO = {
                critSn:       this.domain.record().critSn,
                businessUnit: this.domain.record().businessUnit
            };
            this.riSpecificCriteriaFormViewService.getRiSpecificCriteriaHistory(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal('#criteriaAuditTrailModal');
                    this.auditMemoText = "";
                    this.riSpecificCriteriaHistoryListGridConfig.set(this.getRiSpecificCriteriaHistoryGridConfig());
                    if (data.riCriteriaRecords) {
                        this.riSpecificCriteriaHistoryList.set(data.riCriteriaRecords);
                    } else {
                        this.riSpecificCriteriaHistoryList.set([]);
                    }
                }
            });
        }
    }

    getRiSpecificCriteriaHistoryGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riSpecificCriteriaHistoryListGridContainer);
        gridConfig.columns = this.riSpecificCriteriaFormViewService.getListGridColumns( this.lang() );
        gridConfig.height = 300;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 && this.riSpecificCriteriaHistoryList() && this.riSpecificCriteriaHistoryList().length > 0 ) {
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
        gridConfig.stateStoring = this.riSpecificCriteriaHistoryListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riSpecificCriteriaHistoryListGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    loadAuditInstructionMemoText (rowData: RiCriteria) {
        let memoTextReqDto: MemoRequestDTO = {
            moduleType:   "RI",
            rStatus:      "A",
            mtsn:         rowData.instMtsn,
            businessUnit: rowData.businessUnit
        };
        this.auditTextAttachSettings.attachmentGrp = rowData.attachmentGrp;
        this.auditTextAttachSettings.businessUnit = rowData.businessUnit;
        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            this.riSpecificCriteriaFormViewService.getMemoHistText( memoTextReqDto )
                .subscribe( data => {
                    this.auditMemoText = data.text;
            } );
        } else {
            this.auditMemoText = "";
        }
    }

    toggleSpcCriteria() {
        showModal('#specCriteriaSpcCritModal');
    }

    createSpcCriteria() {
        this.domain.record.update(r => ({
            ...r,
            spcCritSn: -1
        }));
        this.dataChanged();
    }

    showInfoDrilldownFrom (spcCritSn: string) {
        const comp = this.tipInfoDrilldownComponent();
        if (comp) comp.viewInfoDrilldown(spcCritSn, this.lang().SPC_CRITERIA_SN, INFO_DRILLDOWN_TYPE.SPCCRITERIA);
    }

    requiredToolsListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer);
        gridConfig.columns = this.riSpecificCriteriaFormViewService.getrequiredToolsGridColumns( this.lang() );
        gridConfig.height = 300;
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                if (this.domain.record().toolNumbersRequired === 'F') return;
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
        this.domain.requiredToolChanged.set(true);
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
        this.domain.requiredToolsList.update(list => [...list, this.selectedRequiredTool]);
        this.dataChanged();
    }

    deleteRequiredTool() {
        this.requiredToolsEdit = false;
        this.domain.requiredToolsList.update(list => {
            const newList = [...list];
            newList.splice(this.reToolsEditRowIndex, 1);
            return newList;
        });
        if (this.domain.requiredToolsList().length == 0) this.toolNumberBtnDisable.delete = true;
        const currentMin = this.domain.record().minimumNumberToolsRequired;
        if (currentMin > 0) {
            this.domain.record.update(r => ({
                ...r,
                minimumNumberToolsRequired: currentMin - 1
            }));
        }
        this.dataChanged();
    }

    saveRequiredToolRecord() {
        if (!this.selectedRequiredTool.assetName) {
            return;
        }
        if (!this.requiredToolsEdit) {
            const currentMin = this.domain.record().minimumNumberToolsRequired;
            if (currentMin < this.domain.requiredToolsList().length) {
                this.domain.record.update(r => ({
                    ...r,
                    minimumNumberToolsRequired: currentMin + 1
                }));
            }
        } else {
            this.requiredToolsEdit = false;
            this.domain.requiredToolsList.update(list => {
                const newList = [...list];
                newList[this.reToolsEditRowIndex].assetName = this.selectedRequiredTool.assetName;
                newList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
                return newList;
            });
        }
        this.cancelEdit(true);
        this.dataChanged();
    }

    cancelEdit(fromSave?: boolean) {
        let datagrid = this.requiredToolDataGrid().getGridInstance();
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
        this.domain.requiredToolChanged.set(false);
        if (!fromSave) {
            this.domain.requiredToolsList.update(list => {
                const newList = [...list];
                newList.pop();
                return newList;
            });
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK (rowData: PartNumberFindFormEvent) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].partNumber) {
            this.domain.record.update(r => ({
                ...r,
                componentPartNumber: rowData[0].partNumber
            }));
            this.dataChanged();
        }
    }

    disableCustomFunction() {
        return (this.domain.record) ? this.domain.record().toleranceType == 'C' ? (this.readOnly  ? true : false) : true : true;
    }

    loadCustomElements() {
        this.editCustomDataRow = false;
        let params: CustomElementGetRequestDTO = {
            "moduleFk":   this.domain.record().riCriteriaPk,
            "moduleRev":  this.domain.record().critRev,
            "moduleName": "RIS",
        };
        this.customDataCaptureView = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            if (this.domain.customDataEdited()) {
                showModal("#customDataCalcModal");
                return;
            }
            this.customDataCalcGridData = [];
            this.domain.segmentRecord = {};
            this.riSpecificCriteriaFormViewService.getAllCustomElements(params).subscribe(data => {
                showModal('#customDataCalcModal');
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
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
            label:              this.domain.record().critCode + " - " + this.domain.record().critSn,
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
        gridConfig.columns = this.riSpecificCriteriaFormViewService.getCustomDataCalcGridColumns(this.lang(), this.retrievalMethods);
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
        let rowKeys = this.customDataGrid().getGridInstance().getSelectedRowKeys();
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
        let customDataCalcDataGrid = this.customDataGrid().getGridInstance();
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
            this.domain.customDataEdited.set(true);
            this.dataChanged();
        });
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        const editor = this.htmlEditorContainer();
        if (this.expanded) {
            editor.height = 1000;
        } else {
            editor.height = 250;
        }
    }

    testConnection() {
        if (this.lang().GET_REQUEST_URL_PREFIX && this.lang().GET_REQUEST_URL_PREFIX != null) {
            let url = this.lang().GET_REQUEST_URL_PREFIX;
            let params: any = {
                deviceId:      this.domain.record().machineDataDeviceId ?? "",
                testName:      this.domain.record().machineDataTestName ?? "",
                orderNumber:   "",
                operationCode: ""
            };
            this.riSpecificCriteriaFormViewService.getInspectMachineFuncResponse(url, params).then(data=>{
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
        let charDimProperties: { dimXMax?: any; dimXMin?: any; dimYMax?: any; dimYMin?: any; };
        if (isNullOrEmpty(this.domain.record().charDimensionProperties)) {
            charDimProperties = {};
        } else {
            charDimProperties = JSON.parse(this.domain.record().charDimensionProperties);
        }
        this.domain.charDimProperties.set(charDimProperties);
    }

    charDimPropertiesChanged() {
        this.domain.charDimPropertiesChanged.set(true);
        this.dataChanged();
    }

    updateCharDimProperty(property: 'dimXMax' | 'dimXMin' | 'dimYMax' | 'dimYMin', value: any) {
        this.domain.charDimProperties.update(props => ({
            ...props,
            [property]: value
        }));
        this.charDimPropertiesChanged();
    }

    recordChanged(record: RiCriteria) {
        this.domain.record.set(record ?? {});
        this.readOnly =
            this.domain.isViewOnly()
            || (objectIsEmpty(record) && !this.domain.isNewRecord())
            || (!this.domain.isNewRecord() && !objectIsEmpty(record) && record.rstatus != 'A')
            || this.domain.record().businessUnit != this.userData.businessUnit;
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
        this.domain.record.set(critRecord);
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
        this.editCustomDataRow = false;
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();
        this.numOfCurrentCustomRows = this.customDataCalcGridData.length;
        this.currentCustomGrid = null;
        this.domain.segmentRecord = {};
        this.domain.customDataEdited.set(false);
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    clearFlags() {
        this.domain.recordEdited.set(false);
        this.domain.requiredToolChanged.set(false);
        this.domain.customDataEdited.set(false);
        this.initializeCustomDataVariables();
        this.emptyDescriptionFields();
    }

    dataChanged() {
        if ( !this.dataLoading ) {
            this.codeMaintenanceFormViewComponent().valueChanged();
            if (this.externalScope) {
                this.externalScope.critRecordEdited = true;
            }
        }
    }

    preloadQtyTypeChanged(): void {
        if (this.domain.record().preloadQtyType != "S") {
            this.domain.record.update(r => ({
                ...r,
                numberRowsPerPiece: null
            }));
        }
        this.dataChanged();
    }

    saveRecord(): void {
        if (this.validateClassCode()) {
            super.saveRecord();
        }
    }

    // Signal update helper methods
    updateRecordProperty(property: string, value: any): void {
        this.domain.record.update(r => ({
            ...r,
            [property]: value
        }));
        this.dataChanged();
    }

    // Wrappers for fields with special handlers
    onClassificationChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            classification: value
        }));
        this.classCodeOrMethodToggle('classification');
    }

    onPlanCodeChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            planCode: value
        }));
        this.classCodeOrMethodToggle('planCode');
    }

    onToolNumbersRequiredChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            toolNumbersRequired: value
        }));
        this.requiredAssetToggle();
    }

    onMeasurementTypeChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            measurementType: value
        }));
        this.measurementTypeChanged();
    }

    onMeasurementReqChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            measurementReq: value
        }));
        this.measurementRequiredToggle();
    }

    onAllowAttributeSpecsChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            allowAttributeSpecs: value
        }));
        this.measurementRequiredToggle();
    }

    onMachineCapableChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            machineCapable: value
        }));
        this.setDfltMachineDataTestName();
    }

    onToleranceTypeChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            toleranceType: value
        }));
        this.toleranceTypeToggle();
    }

    onMinimumDecimalPrecisionChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            minimumDecimalPrecision: value
        }));
        this.precisionChanged();
    }

    onSpecMinChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            specMin: value
        }));
        this.dataChanged();
    }

    onSpecMaxChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            specMax: value
        }));
        this.dataChanged();
    }

    onTargetChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            target: value
        }));
        this.dataChanged();
    }

    onNegativeToleranceChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            negativeTolerance: value
        }));
        this.dataChanged();
    }

    onPositiveToleranceChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            positiveTolerance: value
        }));
        this.dataChanged();
    }

    onBilateralToleranceChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            bilateralTolerance: value
        }));
        this.dataChanged();
    }

    onPeriodTypeChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            periodType: value
        }));
        this.scheduleTypeToggle();
    }

    onPreloadQtyTypeChange(value: any): void {
        this.domain.record.update(r => ({
            ...r,
            preloadQtyType: value
        }));
        this.preloadQtyTypeChanged();
    }
}
