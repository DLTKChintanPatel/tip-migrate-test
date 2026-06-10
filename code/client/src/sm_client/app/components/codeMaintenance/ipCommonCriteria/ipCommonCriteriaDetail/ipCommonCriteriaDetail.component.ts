import { Component, OnInit, OnDestroy, viewChild, signal, computed, effect, ChangeDetectionStrategy } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { AssetFamilyFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { IpCommonCriteriaController } from "../ipCommonCriteriaController";
import { IpCommonCriteriaDetailService } from "./ipCommonCriteriaDetail.service";
import $log from 'hlog'
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { IpCommonCriteriaDomain } from "../ipCommonCriteria.domain";
import { IpCommonCriteriaService } from "../ipCommonCriteria.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GInspSkillLevel } from "src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model";
import { GClassCode } from "src/sm_client/app/common/dataservice/domain/gClassCode.model";
import { GDefectLocation } from "src/sm_client/app/common/dataservice/domain/gDefectLocation.model";
import { GSamplePlans } from "src/sm_client/app/common/dataservice/domain/gSamplePlans.model";
import { GSampleLevels } from "src/sm_client/app/common/dataservice/domain/gSampleLevels.model";
import { IpCommCritHist } from "src/sm_client/app/common/dataservice/domain/ipCommCritHist.model";
import dxHtmlEditor from "devextreme/ui/html_editor";
import { GtToolFamilyResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { CommonCriteriaValidationInterface } from "src/sm_client/app/interfaces/commonCriteriaValidation.interface";
import { ExtendedIpCommCrit } from "src/sm_client/app/common/dataservice/domain/ipCommCrit.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'ip-common-criteria-detail',
    templateUrl: './ipCommonCriteriaDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        DxTextBoxModule,
        GridComponent,
        FormsModule,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        TipInfoDrilldownComponent,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IpCommonCriteriaDetail extends IpCommonCriteriaController implements OnInit, OnDestroy, CommonCriteriaValidationInterface<ExtendedIpCommCrit> {

    // ===== SIGNALS (Template-bound reactive properties) =====

    // Dropdown arrays (used in *ngFor)
    readonly gdtPrimaryList = signal<string[]>([]);
    readonly accountabilityValues = signal<selectType[]>([]);
    readonly skillLevelElementArrayList = signal<selectType[]>([]);
    readonly classCodeElementArrayList = signal<selectType[]>([]);
    readonly defectLocationElementArrayList = signal<selectType[]>([]);
    readonly methodElementArrayList = signal<selectType[]>([]);
    readonly levelElementArrayList = signal<selectType[]>([]);
    readonly aqlArrayList = signal<aqlType[]>([]);
    readonly qtyTypeList = signal<string[]>([]);

    // Form field values (used in [(ngModel)] or template bindings)
    readonly searchOnAssetType = signal<string>('assetNumber');
    readonly ipCritInst = signal<string>('');
    readonly searchOnAssetNumber = signal<boolean>(false);
    readonly searchOnAssetFamily = signal<boolean>(false);

    // UI state flags (used in template conditionals/styling)
    readonly isToleranceTypeCustom = signal<boolean>(false);
    readonly isToolNumberDisable = signal<boolean>(false);
    readonly isScreenReadOnly = signal<boolean>(false);
    readonly expanded = signal<boolean>(false);
    readonly drawRedBorder = signal<boolean>(false);
    readonly isRequired = signal<boolean>(false);

    // Disable flags (used in [disabled] bindings)
    readonly measurementReqDisable = signal<boolean>(false);
    readonly toleranceControlDisable = signal<boolean>(false);
    readonly aqlDisable = signal<boolean>(false);
    readonly inspectionLevelDisable = signal<boolean>(false);
    readonly percentQtyDisable = signal<boolean>(false);
    readonly specMinDisable = signal<boolean>(false);
    readonly specMaxDisable = signal<boolean>(false);
    readonly bilateralToleranceDisable = signal<boolean>(false);
    readonly positiveToleranceDisable = signal<boolean>(false);
    readonly negativeToleranceDisable = signal<boolean>(false);
    readonly targetDisable = signal<boolean>(false);

    // Grid configurations and data (passed to child grid components)
    readonly requiredToolsGridConfig = signal<TipGridConfig<any>>(null);
    readonly ipCommonCriteriaHistoryList = signal<IpCommCritHist[]>([]);
    readonly ipCommonCriteriaHistoryListGridConfig = signal<TipGridConfig<IpCommCritHist>>(null);
    readonly customDataCalcGridData = signal<any[]>([]);
    readonly customDataCalcGridConfig = signal<any>(null);
    readonly ipCommonCritHistGridHelper = signal<GridHelper>(null);
    readonly requiredToolsGridHelper = signal<GridHelper>(null);
    readonly customDataCalcGridHelper = signal<GridHelper>(null);

    // Grid container/generic names (passed to child components)
    readonly ipCommonCriteriaHistoryListGridContainer = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER);
    readonly ipCommonCriteriaHistoryListGenericName = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME);
    readonly requiredToolsGridContainer = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GRID_CONTAINER);
    readonly requiredToolsGenericName = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GENERIC_NAME);
    readonly customDataCalcGridContainer = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_CUSTOM_GRID_CONTAINER);
    readonly customDataCalcGridGenericName = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_GRID_GENERIC_NAME);

    // Attachment settings (passed to child attachment components)
    readonly dmTemplateAttachmentSettings = signal<TipAttachmentSettings>(null);
    readonly visibleAttachmentSettings = signal<TipAttachmentSettings>(null);
    readonly instructionAttachSettings = signal<TipAttachmentSettings>(null);
    readonly auditTrailAttachmentSettings = signal<TipAttachmentSettings>(null);

    // ===== PROPERTIES (Non-reactive complex DTOs and internal state) =====
    ipCommonCriteriaDetailService : IpCommonCriteriaDetailService;
    ipCommonCriteriaDomain : IpCommonCriteriaDomain;
    critRecord: any;  // Complex DTO
    dataLoading: boolean;
    isDataModified: boolean;
    requiredToolsEdit: boolean;
    editCustomDataRow: boolean;
    customEditField = signal<customEditFieldType>({});
    toolNumberBtnDisable: toolNumberBtnDisableType;
    reqToolsDuplicateWarning: string;
    assetRecordType: string;
    reToolsEditRowIndex: number;
    instructionMemoText: string;
    methodDesc : string;
    classificationCodeDesc : string;
    skillLevelDesc : string;
    inspectionLevelDesc : string;
    okExecute: string;
    currentCustomGrid : any;
    retrievalMethods: retrievalMethodsType[];
    customDataCaptureView: any;
    newCustomRowData: any;
    currentCommCritHistRecord: IpCommCritHist;
    htmlEditor: dxHtmlEditor;

    // Source data arrays (not directly bound to template)
    skillLevelList: GInspSkillLevel[];
    classCodeList: GClassCode[];
    defectLocationList: GDefectLocation[];
    methodList: GSamplePlans[];
    levelList: GSampleLevels[];

    // ===== ViewChild as signals =====
    ipCommonCritHistDataGrid = viewChild<GridComponent>('ipCommonCritHistDataGrid');
    requiredToolsDataGrid = viewChild<GridComponent>('requiredToolsDataGrid');
    customDataCalcDataGrid = viewChild<GridComponent>('customDataCalcDataGrid');
    commentsHtmlEditorComponent = viewChild<DxHtmlEditorComponent>('commentsHtmlEditor');
    instructionAttachmentBar = viewChild<TipAttachmentBarComponent>('instructionAttachment');
    dmTemplateAttachmentBar = viewChild<TipAttachmentBarComponent>('dmTemplateAttachment');
    visibleAttachmentBar = viewChild<TipAttachmentBarComponent>('visibleAttachment');
    auditTrailAttachmentBar = viewChild<TipAttachmentBarComponent>('auditTrailAttachment');
    memoTextHtmlEditorComponent = viewChild<DxHtmlEditorComponent>('memoTextContainer');

    // Lazy-loaded children (keep as-is, use effect for initialization)
    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormElement = viewChild(AssetNumberFindFormComponent);

    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    assetFamilyFindFormElement = viewChild(AssetFamilyFindFormComponent);

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    infoDrillDownElement = viewChild(TipInfoDrilldownComponent);

    constructor(ipCommonCriteriaDetailService: IpCommonCriteriaDetailService, angularDataService: AngularDataService,
        navigationService: NavigationService, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService, router: Router) {
        super("ipCommonCriteriaDetail", angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService, router);

        this.ipCommonCriteriaDetailService  = ipCommonCriteriaDetailService;
        this.ipCommonCriteriaDomain = ipCommonCriteriaDomain;
        this.gdtPrimaryList.set(this.getGdPrimaryList());
        this.reqToolsDuplicateWarning = "";
        this.ipCommonCriteriaDomain.setRequiredToolsList([]);
        this.requiredToolsEdit = false;
        this.ipCommonCriteriaDomain.setRequiredToolChanged(false);
        this.customEditField.set({});
        this.toolNumberBtnDisable = this.getToolNumberBtnDisable();
        this.critRecord = {};

        this.qtyTypeList.set(this.getGtTypeList());
        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            if (this.ipCommonCriteriaDomain.getDoCreateNew()) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        } );

        this.ipCommonCriteriaDomain.setCreateNewDisable(false);
        this.ipCommonCriteriaDomain.setDeleteDisable(false);
        this.updateButtons();

        this.initializeCustomDataVariables();

        // Add effects for lazy-loaded children
        effect(() => {
            const assetNumberElement = this.assetNumberFindFormElement();
            if (assetNumberElement) {
                this.assetNumberFindForm.componentSetter(assetNumberElement);
            }
        });

        effect(() => {
            const assetFamilyElement = this.assetFamilyFindFormElement();
            if (assetFamilyElement) {
                this.assetFamilyFindForm.componentSetter(assetFamilyElement);
            }
        });

        effect(() => {
            const infoDrillDownElem = this.infoDrillDownElement();
            if (infoDrillDownElem) {
                this.infoDrillDown.componentSetter(infoDrillDownElem);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain,'UPDATE_DOMAIN_OBJ', () => {
            this.updateDomainCritObjectOnTabChange();
        })

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain,'CREATE_NEW_CRIT', () => {
            this.createNewCrit();
        })

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain,'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.isDataModified = false;
            this.ipCommonCriteriaDomain.setRequiredToolChanged(false);
            this.ipCommonCriteriaDomain.setCustomDataEdited(false);
            this.cancelEdit();
            this.emptyDescriptionFields();
            this.loadDataOnScreen();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        const histDataGrid = this.ipCommonCritHistDataGrid();
        if (histDataGrid) {
            this.ipCommonCritHistGridHelper.set(new GridHelper(this.angularDataService, this.ipCommonCriteriaHistoryListGridContainer(), this.ipCommonCriteriaHistoryListGenericName(), histDataGrid.getGridInstance()));
            this.ipCommonCriteriaHistoryListGridConfig.set(this.listGetGridConfig());
        }

        const reqToolsGrid = this.requiredToolsDataGrid();
        if (reqToolsGrid) {
            this.requiredToolsGridHelper.set(new GridHelper(this.angularDataService, this.requiredToolsGridContainer(), this.requiredToolsGenericName(), reqToolsGrid.getGridInstance()));
            this.requiredToolsGridConfig.set(this.requiredToolsListGridConfig());
        }

        const customDataGrid = this.customDataCalcDataGrid();
        if (customDataGrid) {
            this.customDataCalcGridHelper.set(new GridHelper(this.angularDataService, this.customDataCalcGridContainer(), this.customDataCalcGridGenericName(), customDataGrid.getGridInstance()));
            this.customDataCalcGridConfig.set(this.getCustomDataCalcGridConfig());
        }

        this.initAttachmentBars();
        this.setEditorConfig();
        this.setAuditEditorConfig();

        // Ensure button states and checkbox visual state are correct after view initialization
        setTimeout(() => {
            // Check and fix checkbox visual state
            const checkbox = document.getElementById('ipCommonCriteriaDetail26') as HTMLInputElement;
            if (checkbox) {
                const shouldBeChecked = this.critRecord.toolNumbersRequired === "T" || this.critRecord.toolNumbersRequired === true;

                // Force checkbox visual state to match data
                if (checkbox.checked !== shouldBeChecked) {
                    checkbox.checked = shouldBeChecked;
                }
            }

            this.handleRequiredToolChanged(false);
        }, 500);
    }

    getGdPrimaryList() {
        return [ "", "~", "!", "#", "$", "%", "^", "&",
         "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
    }

    getGtTypeList() {
        return [ "", "P", "L" ];
    }

    getToolNumberBtnDisable() {
       return {
        "add":    true,
        "delete": true,
        "save":   true,
        "cancel": true
       }
    }

    onKeyPress(e) {
        if(e.target.value.length === 1 || e.charCode <48 || e.charCode > 57) {
            return false;
        }
        return true;
    }

    initAttachmentBars() {
        this.dmTemplateAttachmentSettings.set({
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true,
            "excludeDocRev":       true
        });

        this.visibleAttachmentSettings.set({
            "isViewOnly":             false,
            "moduleType":             "IP",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "bmp" ],
            "insertFileOnly":         true
        });

        this.instructionAttachSettings.set({
            "isViewOnly":          this.isScreenReadOnly(),
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        });

        this.auditTrailAttachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        });

        this.setupAttachBars( this.dmTemplateAttachmentSettings() );
        this.setupAttachBars( this.visibleAttachmentSettings() );
        this.setupAttachBars( this.instructionAttachSettings() );

        const dmBar = this.dmTemplateAttachmentBar();
        const visBar = this.visibleAttachmentBar();
        const instBar = this.instructionAttachmentBar();

        this.ipCommonCriteriaDomain.setAllAttachmentBarComponents([dmBar, visBar, instBar]);
        this.ipCommonCriteriaDomain.instructionAttachmentBar.set(instBar);
        this.ipCommonCriteriaDomain.dmTemplateAttachmentBar.set(dmBar);
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.isDataModified = false;
        this.isToleranceTypeCustom.set(false);
        // Reset custom data edited flag and clear segment record when loading a new/different record
        this.ipCommonCriteriaDomain.setCustomDataEdited(false);
        this.ipCommonCriteriaDomain.setSegmentRecord({});
        this.customDataCalcGridData.set([]);
        this.currentCustomGrid = [];
        this.accountabilityValues.set([
            { "label": "", "value": "" },
            { "label": "A - Acceptance Report", "value": "A" },
            { "label": "C - Characteristic", "value": "C" },
            { "label": "F - Functional Test", "value": "F" },
            { "label": "P - Product", "value": "P" }
        ]);

        if(!this.ipCommonCriteriaDomain.getIsReactivating()) {
            this.critRecord = !this.objectIsEmpty(this.ipCommonCriteriaDomain.getModifiedCritRecord())
                                ? lodash.cloneDeep( this.ipCommonCriteriaDomain.getModifiedCritRecord() )
                                : lodash.cloneDeep( this.ipCommonCriteriaDomain.getSelectedListRow() );
        }

        if ( this.critRecord.ipCommCritPk || this.ipCommonCriteriaDomain.getIsReactivating() ) {
            this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
            this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
            this.critRecord.critDate = dateToFrmtDate( this.critRecord.critDate );
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
            this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );

            const dmSettings = this.dmTemplateAttachmentSettings();
            if (dmSettings) {
                this.dmTemplateAttachmentSettings.set({
                    ...dmSettings,
                    attachmentGrp: this.critRecord.attachmentGrpTemplate,
                    businessUnit: this.critRecord.businessUnit
                });
            }

            const instSettings = this.instructionAttachSettings();
            if (instSettings) {
                this.instructionAttachSettings.set({
                    ...instSettings,
                    attachmentGrp: this.critRecord.attachmentGrp,
                    businessUnit: this.critRecord.businessUnit
                });
            }

            const visSettings = this.visibleAttachmentSettings();
            if (visSettings) {
                this.visibleAttachmentSettings.set({
                    ...visSettings,
                    attachmentGrp: this.critRecord.attachmentGrpViewable,
                    businessUnit: this.critRecord.businessUnit
                });
            }

            this.classCodeChanged();
            this.skillLevelChanged();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection();
            this.isToleranceTypeCustom.set(this.critRecord.toleranceType == "C");
            this.methodChanged();
            this.inspectLevelChanged();
            if ( !this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F" ) {
                this.loadInstructionMemoText(this.ipCommonCriteriaDomain.getIsReactivating() ? "T" : "F").then(() => {
					if (this.critRecord.instMtsn != null && this.critRecord.instMtsn != 0
						&& !isNullOrEmptyString(this.instructionMemoText) && this.ipCommonCriteriaDomain.getIsReactivating()) {
						this.critRecord.isInstTextRevised = 'T';
					}
				});
            }
            this.updateHeaderInfo( this.critRecord );
            this.getRequiredToolsGridList(this.critRecord);
        } else {
            this.ipCommonCriteriaDomain.setDeleteDisable(true);
            this.updateHeaderInfo();
        }
        this.manageScreenAccess();
        this.handleRequiredToolChanged(false);
        setTimeout( () => {
            this.dataLoading = false;

            // Check and fix checkbox visual state
            const checkbox = document.getElementById('ipCommonCriteriaDetail26') as HTMLInputElement;
            if (checkbox) {
                const shouldBeChecked = this.critRecord.toolNumbersRequired === "T" || this.critRecord.toolNumbersRequired === true;

                // Force checkbox visual state to match data
                if (checkbox.checked !== shouldBeChecked) {
                    checkbox.checked = shouldBeChecked;
                }
            }

            this.handleRequiredToolChanged(false);
        }, 300 );
    }

    manageScreenAccess () {
        this.isToolNumberDisable.set(false);
        this.isScreenReadOnly.set(false);
        this.ipCommonCriteriaDomain.setSaveDataDisable(!this.objectIsEmpty(this.ipCommonCriteriaDomain.getModifiedCritRecord()) || this.isDataModified ? false : true);
        if ( this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E' || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) || this.objectIsEmpty(this.ipCommonCriteriaDomain.getSelectedListRow())) {
            this.isScreenReadOnly.set(true);
            this.ipCommonCriteriaDomain.setDeleteDisable(true);
            if ( this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E' ) {
                this.ipCommonCriteriaDomain.setCreateNewDisable(true);
            }
        } else if ( !this.objectIsEmpty(this.ipCommonCriteriaDomain.getModifiedCritRecord()) || this.isDataModified ) {
            this.ipCommonCriteriaDomain.setCreateNewDisable(true);
            this.ipCommonCriteriaDomain.setDeleteDisable(true);
        } else if ( !this.objectIsEmpty(this.ipCommonCriteriaDomain.getSelectedListRow()) ) {
            this.ipCommonCriteriaDomain.setCreateNewDisable(false);
            this.ipCommonCriteriaDomain.setDeleteDisable(false);
        }
        const isReadOnly = this.isScreenReadOnly();
        const dmSettings = this.dmTemplateAttachmentSettings();
        const visSettings = this.visibleAttachmentSettings();
        const instSettings = this.instructionAttachSettings();
        if (dmSettings) {
            dmSettings.isViewOnly = isReadOnly;
            dmSettings.canInsertAttachment = !isReadOnly;
            this.dmTemplateAttachmentSettings.set(dmSettings);
        }
        if (visSettings) {
            visSettings.isViewOnly = isReadOnly;
            visSettings.canInsertAttachment = !isReadOnly;
            this.visibleAttachmentSettings.set(visSettings);
        }
        if (instSettings) {
            instSettings.isViewOnly = isReadOnly;
            instSettings.canInsertAttachment = !isReadOnly;
            this.instructionAttachSettings.set(instSettings);
        }
        this.updateButtons();
    }

    convertStringToBoolean ( property: string ) {
        return property == "T" ? true : false;
    }

    assetNumberFindFormGridClickOK(selectedRows: any) {
        let selectedAsset = null;

        // Handle multi-select mode (selectedRows.selectedRows array)
        if (selectedRows && selectedRows.selectedRows && selectedRows.selectedRows.length > 0) {
            selectedAsset = selectedRows.selectedRows[0].toolNum;
        }
        // Handle single-select mode (selectedRows might be an array directly)
        else if (Array.isArray(selectedRows) && selectedRows.length > 0) {
            selectedAsset = selectedRows[0].toolNum;
        }
        // Handle single-select mode (selectedRows might be a single object)
        else if (selectedRows && selectedRows.toolNum) {
            selectedAsset = selectedRows.toolNum;
        }

        if (selectedAsset) {
            if (this.checkAssetName(selectedAsset)) {
                this.reqToolsDuplicateWarning = this.lang().THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                this.tipSharedService.messageDialogBoxService.show(this.reqToolsDuplicateWarning, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                return;
            }
            // Update signal to trigger change detection
            this.customEditField.set({ ...this.customEditField(), assetName: selectedAsset });
            this.assetRecordType = 'N';
            this.ipCommonCriteriaDomain.setRequiredToolChanged(true);
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows: any) {
        let selectedFamily = null;

        // Handle array response (typical for find forms)
        if (Array.isArray(selectedRows) && selectedRows.length > 0) {
            selectedFamily = selectedRows[0].toolFamily;
        }
        // Handle single object response
        else if (selectedRows && selectedRows.toolFamily) {
            selectedFamily = selectedRows.toolFamily;
        }

        if (selectedFamily) {
            if (this.checkAssetName(selectedFamily)) {
                this.tipSharedService.messageDialogBoxService.show(this.reqToolsDuplicateWarning, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            // Update signal to trigger change detection
            this.customEditField.set({ ...this.customEditField(), assetName: selectedFamily });
            this.assetRecordType = 'F';
            this.ipCommonCriteriaDomain.setRequiredToolChanged(true);
        }
    }

    checkAssetName(value: string) {
        let index = lodash.findIndex(this.ipCommonCriteriaDomain.getRequiredToolsList(), (data => {
            return data.assetName === value;
        }));

        return index != -1;
    }

    openSearchOnTypeFindForm(showOrHide: string) {
        if (showOrHide == "hideOkay") {
            // After user selects asset type in modal, open the appropriate find form
            // Pass false (or no parameter) for multiSelect to disable checkboxes - we only want single selection
            if (this.searchOnAssetType() == "assetNumber") {
                this.assetNumberFindForm.loadComponent().then(element => {
                    element.showFindForm(false); // false = single select mode, no checkboxes
                });
            } else {
                this.assetFamilyFindForm.loadComponent().then(element => {
                    element.showFindForm(false); // false = single select mode, no checkboxes
                })
            }
        } else if (showOrHide == "hide") {
            // Close the asset type modal without opening find form
            hideModal("#assetTypeModal");
        } else {
            // Show the asset type selection modal
            showModal("#assetTypeModal");
        }
    }

    handleAssetType() {
        if (this.searchOnAssetType() == "assetNumber") {
            this.searchOnAssetNumber.set(true);
            this.searchOnAssetFamily.set(false);
        } else if (this.searchOnAssetType() == "assetFamily") {
            this.searchOnAssetFamily.set(true);
            this.searchOnAssetNumber.set(false);
        }
    }

    requiredToolsListGridConfig() {

        let gridConfig = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer()); //Load default config from Grid Component
        gridConfig.columns = this.ipCommonCriteriaDetailService.getRequiredToolsGridColumns( this.lang() );
        gridConfig.height = 300;
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
              // TODO: Fix hlog usage - $log.info('onContentReady', e);
              superOnContentReady(e);
          };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                if (this.critRecord.toolNumbersRequired === 'F') return;
                if (gridDoubleClick(e)) {
                    this.requiredToolsEdit = true;
                    this.customEditField.set({ ...this.customEditField(), assetName: e.data.assetName });
                    e.component.editRow(e.rowIndex);
                    this.toolNumberBtnDisable.add = true;
                    this.toolNumberBtnDisable.delete = true;
                    this.toolNumberBtnDisable.save = false;
                    this.toolNumberBtnDisable.cancel = false;
                    this.ipCommonCriteriaDomain.setRequiredToolChanged(true);
                }
            }
        };
        return gridConfig;
    }

    onAssetNameValueChanged(val: string) {
        this.customEditField.set({ ...this.customEditField(), assetName: val });
    }

    addNewRequiredTool() {
        this.ipCommonCriteriaDomain.setRequiredToolChanged(true);
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.customEditField.set({ ...this.customEditField(), assetName: "" });
        const datagrid = this.requiredToolsDataGrid();
        if (datagrid) {
            datagrid.getGridInstance().addRow();
        }
        this.ipCommonCriteriaDomain.setSaveDataDisable(true);
    }

    deleteRequiredTool() {
        this.ipCommonCriteriaDomain.setRequiredToolChanged(false);
        const toolsList = this.ipCommonCriteriaDomain.getRequiredToolsList();
        toolsList.splice(this.reToolsEditRowIndex, 1);
        this.ipCommonCriteriaDomain.setRequiredToolsList(toolsList);
        if (toolsList.length == 0) this.toolNumberBtnDisable.delete = true;
        if (this.critRecord.minimumNumberToolsRequired > 0) {
            this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired - 1;
        }
        this.dataChanged();
    }

    saveRequiredToolRecord() {
        if (!this.requiredToolsEdit) {
            let NewRecord: any = {};
            NewRecord.assetName = this.customEditField().assetName;
            NewRecord.assetType = this.assetRecordType;
            const toolsList = this.ipCommonCriteriaDomain.getRequiredToolsList();
            toolsList.push(lodash.cloneDeep(NewRecord));
            this.ipCommonCriteriaDomain.setRequiredToolsList(toolsList);
            this.customEditField.set({ ...this.customEditField(), assetName: '' });
            this.assetRecordType = '';
            if (this.critRecord.minimumNumberToolsRequired < toolsList.length) {
                this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            const toolsList = this.ipCommonCriteriaDomain.getRequiredToolsList();
            toolsList[this.reToolsEditRowIndex].assetName = this.customEditField().assetName;
            toolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
            this.ipCommonCriteriaDomain.setRequiredToolsList(toolsList);
        }
        this.cancelEdit();
        this.dataChanged();
    }

    cancelEdit() {
        let datagrid = this.requiredToolsDataGrid()?.getGridInstance();
        datagrid?.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
        this.ipCommonCriteriaDomain.setRequiredToolChanged(false);
    }

    enableDisableMeasurmentReq () {
        this.measurementReqDisable.set(this.critRecord.measurementType == 'A');
        this.critRecord.measurementReq = this.critRecord.measurementType == 'A' ? "F" : this.critRecord.measurementReq;
    }

    measurementTypeChanged(): void {
        if (!this.dataLoading) {
            this.dataChanged();
        }
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.critRecord.numberRowsPerPiece = null;

        // When switching to Variable, automatically check Measurement Required to enable tolerance types
        if (this.critRecord.measurementType === 'V' && this.critRecord.measurementReq !== 'T') {
            this.critRecord.measurementReq = 'T';
        }

        // Update tolerance control state to reflect current measurement settings
        this.changeMeasurementReq();
    }

    changeMeasurementReq () {
        // Handle both boolean and string values for tipTrueFalseValue directive compatibility
        const measurementReqEnabled = this.critRecord.measurementReq === "T" || this.critRecord.measurementReq === true;
        const allowAttributeSpecsEnabled = this.critRecord.allowAttributeSpecs === "T" || this.critRecord.allowAttributeSpecs === true;

        if (measurementReqEnabled || allowAttributeSpecsEnabled) {
            this.toleranceControlDisable.set(false);
            if ( !this.dataLoading ) {
                this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
        } else {
            this.toleranceControlDisable.set(true);
            if ( !this.dataLoading ) {
                this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
                this.critRecord.allowAttributeSpecs = 'F';
                this.critRecord.machineCapable = 'F';
                this.resetMachineData(this.critRecord);
            }
        }

        this.dataChanged();
    }

    loadDescriptionListsData () {
        this.skillLevelElementArrayList.set([]);
        this.skillLevelList = [];
        this.classCodeElementArrayList.set([]);
        this.classCodeList = [];
        this.defectLocationList = [];
        this.defectLocationElementArrayList.set([]);
        this.methodList = [];
        this.methodElementArrayList.set([]);
        this.levelList = [];
        this.levelElementArrayList.set([]);
        let params = {
            "appliesToModule": "IP"
        };
        return firstValueFrom(this.ipCommonCriteriaDetailService.getDescriptionListsData(params)).then( data =>{
            if ( (data as any).message ) {
                let warningMessage = (data as any).message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warnClickOK();
                })
                return Promise.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;

                const classCodeArray: selectType[] = this.generateElementArrayFromObjects( this.classCodeList, null, "classification", "description" );
                const skillLevelArray: selectType[] = this.generateElementArrayFromObjects( this.skillLevelList, null, "skillLevel", "skillDesc" );
                const defectLocationArray: selectType[] = this.generateElementArrayFromObjects( this.defectLocationList, null, "defectLocation", "defectLocDesc" );
                const methodArray: selectType[] = this.generateElementArrayFromObjects( this.methodList, null, "planCode", "planName", false );

                this.classCodeElementArrayList.set(classCodeArray);
                this.skillLevelElementArrayList.set(skillLevelArray);
                this.defectLocationElementArrayList.set(defectLocationArray);
                this.methodElementArrayList.set(methodArray);
                if (this.critRecord && this.critRecord.planCode) {
                    this.dependentListPopulateDefault();
                }
                return Promise.resolve();
            }
        } );
        
    }

    classCodeChanged () {
        if ( this.critRecord.planCode == "1916" ) {
            this.dependentListPopulateDefault();
        }
        if (!this.dataLoading) {
            this.dataChanged();
        }
    }

    skillLevelChanged () {
        if (!this.dataLoading) {
            this.dataChanged();
        }
    }

    methodChanged () {
        if ( this.critRecord.planCode == "1916" ) {
            if ( !this.critRecord.classification || !this.getFieldValue( "classification", this.critRecord.classification, "classification", this.classCodeList ) ) {
                let warningMessage = this.lang().CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warnClickOK();
                })
                return;
            }
        }
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        if (!this.dataLoading) {
            this.dataChanged();
        }
    }

    resetMethod () {
        let sampMethod = this.ipCommonCriteriaDomain.ipSetup.sampMthdDflt ? this.ipCommonCriteriaDomain.ipSetup.sampMthdDflt : "";
        // TODO: Fix hlog usage - $log.info( "resetMethod: ", sampMethod );
        this.critRecord.planCode = sampMethod;
    }

    inspectLevelChanged () {
        if (!this.dataLoading) {
            this.dataChanged();
        }
    }

    dependentListPopulateDefault () {
        let cls = this.critRecord.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.critRecord.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916":
                let tempArray = this.classCodeList.filter( item => item.classification );
                this.classCodeElementArrayList.set(
                    this.generateElementArrayFromObjects( tempArray, null, "classification", "description" )
                );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.levelElementArrayList.set(
                    this.generateElementArrayFromObjects( tarr, null, "inspectionLevel", "inspLevelName" )
                );

                // if (!tarr.map(item => item.inspectionLevel).includes(this.critRecord.inspectionLevel)) {
                switch (level) {
                    case 'Minor':
                        this.critRecord.inspectionLevel = this.ipCommonCriteriaDomain.ipSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.ipCommonCriteriaDomain.ipSetup.initMajorSampLvl1916;
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                        this.levelElementArrayList.set(
                            this.generateElementArrayFromObjects(tarr, null, "inspectionLevel", "inspLevelName")
                        );
                        this.critRecord.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }
                break;
            case "Z14":
            default:
                this.classCodeElementArrayList.set(
                    this.generateElementArrayFromObjects( this.classCodeList, null, "classification", "description" )
                );
                tarr = this.levelList.filter( item => item.planCode == pcode || (!this.isPlanCodeSpecial() && !item.planCode) );
                this.levelElementArrayList.set(
                    this.generateElementArrayFromObjects( tarr, null, "inspectionLevel", "inspLevelName" )
                );
                break;
        }
    }

    enableDisableBasedOnPlanCode () {
        this.aqlDisable.set(false);
        this.inspectionLevelDisable.set(false);
        if ( this.critRecord.planCode == "%" || this.critRecord.planCode == "F" ) {
            this.aqlDisable.set(true);
            this.inspectionLevelDisable.set(true);
        } else if ( this.critRecord.planCode == "Z14" ) {
            if ( this.ipCommonCriteriaDomain.ipSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable.set(true);
            } else {
                this.aqlDisable.set(false);
            }

            if ( this.ipCommonCriteriaDomain.ipSetup.lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable.set(true);
            } else {
                this.inspectionLevelDisable.set(false);
            }

        } else if ( this.critRecord.planCode == "1916" ) {
            this.aqlDisable.set(true);
            // let cls = this.critRecord.classification;
            // let level = this.getFieldValue( "classification", cls, "classification", this.classCodeList );
            // switch ( level ) {
            //     case 'Minor':
            //     case 'Major':
            //     case 'Critical':
            //         this.percentQtyDisable.set(true);
            //         break;
            //     default:
            //         this.percentQtyDisable.set(false);
            //         break;
            // }
        }

        if ( this.critRecord.planCode == "%" || this.critRecord.planCode == "F" ) {
            this.percentQtyDisable.set(false);
        } else {
            this.percentQtyDisable.set(true);
            this.critRecord.percentQty = null;
        }
    }

    defaultPreloadDataCaptureInfo () {
        if ( this.critRecord.measurementType == "A" ) {
            this.critRecord.preloadQtyType = "1";
        } else if ( this.critRecord.measurementType == "V" ) {
            this.critRecord.preloadQtyType = "M";
        }
    }

    handleRequiredToolChanged (triggerDataChanged: boolean = true) {
        // Handle both boolean and string values for tipTrueFalseValue directive compatibility
        const toolNumbersRequired = this.critRecord.toolNumbersRequired === "T" || this.critRecord.toolNumbersRequired === true;

        if ( toolNumbersRequired ) {
            if (!this.critRecord.minimumNumberToolsRequired || this.critRecord.minimumNumberToolsRequired < 1) {
                this.critRecord.minimumNumberToolsRequired = 1;
            }
            this.isToolNumberDisable.set(false);
            this.toolNumberBtnDisable.add = false;
            // Delete button should only be enabled if there are items in the grid
            const toolsList = this.ipCommonCriteriaDomain.getRequiredToolsList();
            this.toolNumberBtnDisable.delete = !toolsList || toolsList.length === 0;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.critRecord.minimumNumberToolsRequired = 0;
            this.isToolNumberDisable.set(true);
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
        // Only call dataChanged if explicitly requested (when user manually changes checkbox)
        if (triggerDataChanged && !this.dataLoading) {
            this.dataChanged();
        }
    }

    loadInstructionMemoText (useHistory: string = 'F') {
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit,
            "useHistory":   useHistory
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return  firstValueFrom(this.ipCommonCriteriaDetailService.getMemoText( memoTextReqDto ))
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.instructionMemoText = data.memoHtml;
                        this.critRecord.instText = this.instructionMemoText;
                    } else {
                        this.critRecord.instText = "";
                    }
                    return Promise.resolve();
                } );
        } else {
            this.critRecord.instText = "";
            return  Promise.resolve();
        }

    }

    getAqlSampleListByPlanCode () {

        if ( this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit ) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "planCode":     this.critRecord.planCode
            };
         return firstValueFrom(this.ipCommonCriteriaDetailService.getAqlSampleList( params )).then( data =>{
                if ( (data as any).message ) {
                    let warningMessage = (data as any).message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {

                    })
                    return Promise.reject();
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    const newAqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        newAqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                    this.aqlArrayList.set(newAqlArrayList);
                    return Promise.resolve();
                }
            } );
        }
        
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted?: any, resultElementArrayList?: any, fieldName?: string, fieldDesc?: string, includeBlank: boolean = true ): any[] {
        const newArray: any[] = [];

        if ( objectArrayToBeConverted ) {
            if (fieldDesc) {
                if (includeBlank) {
                    newArray.push({ "value": '', "label": '' });
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    newArray.push( {
                        "value": objectArrayToBeConverted[i][fieldName],
                        "label": lodash.get(objectArrayToBeConverted[i], fieldName,"") + ' - ' + lodash.get(objectArrayToBeConverted[i], fieldDesc, "")
                    } );
                }
                newArray.sort((a, b) => (a.label > b.label) ? 1 : -1);
            } else {
                if (includeBlank) {
                    newArray.push( "" );
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    newArray.push( objectArrayToBeConverted[i][fieldName] );
                }
                newArray.sort();
            }
        }

        return newArray;
    }

    getFieldValue ( fieldName?: string, value?: string, indexField?: string, listOfObjects?: any[] ) {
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

    visibleAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";

        // Update the signal to refresh the attachment bar
        const visSettings = this.visibleAttachmentSettings();
        if (visSettings) {
            this.visibleAttachmentSettings.set({...visSettings, attachmentGrp: attachmentGrp});
        }

        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";

        // Update the signal to refresh the attachment bar
        const dmSettings = this.dmTemplateAttachmentSettings();
        if (dmSettings) {
            this.dmTemplateAttachmentSettings.set({...dmSettings, attachmentGrp: attachmentGrp});
        }

        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";

        // Update the signal to refresh the attachment bar
        const instSettings = this.instructionAttachSettings();
        if (instSettings) {
            this.instructionAttachSettings.set({...instSettings, attachmentGrp: attachmentGrp});
        }

        this.dataChanged();
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly() ) {

                this.ipCommonCriteriaDomain.setModifiedCritRecord(this.critRecord);
            } else {
                const modifiedRecord = this.ipCommonCriteriaDomain.getModifiedCritRecord();
                this.ipCommonCriteriaDomain.setModifiedCritRecord(modifiedRecord ? modifiedRecord : null);
            }
        }
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly() ) {
            this.isDataModified = true;
            this.ipCommonCriteriaDomain.setSaveDataDisable(false);
            this.ipCommonCriteriaDomain.setCreateNewDisable(true);
            this.ipCommonCriteriaDomain.setDeleteDisable(true);
            this.updateButtons();
        }
    }

    preloadQtyTypeChanged(): void {
        if (this.critRecord.preloadQtyType != "S") {
            this.critRecord.numberRowsPerPiece = null;
        }
        if (!this.dataLoading) {
            this.dataChanged();
        }
    }

    setDfltMachineDataTestName() {
        if (this.critRecord && this.isNullOrEmpty(this.critRecord.machineDataTestName) && this.critRecord.machineCapable == "T") {
            this.critRecord.machineDataTestName = ( !this.isNullOrEmpty(this.critRecord.critCode) ) ? 'IP - ' + this.critRecord.critCode : "";
        } else if (this.critRecord && this.critRecord.machineCapable != "T") {
            this.resetMachineData(this.critRecord);
        }
        if (!this.dataLoading) {
            this.dataChanged();
        }
    }

    resetMachineData(rec: any) {
        rec.machineDataTestName = null;
        rec.machineDataRetrievalMethod = "S";
        rec.machineDataDeviceId = null;
    }

    createNewCrit () {
        if (!this.accountabilityValues() || this.accountabilityValues().length === 0) {
            this.accountabilityValues.set([
                { "label": "", "value": "" },
                { "label": "A - Acceptance Report", "value": "A" },
                { "label": "C - Characteristic", "value": "C" },
                { "label": "F - Functional Test", "value": "F" },
                { "label": "P - Product", "value": "P" }
            ]);
        }
        this.ipCommonCriteriaDomain.setIsReactivating(false);
        this.ipCommonCriteriaDomain.setDoCreateNew(false);
        this.ipCommonCriteriaDomain.setRecordCreationInProcess(true);
        this.ipCommonCriteriaDomain.setSaveDataDisable(false);
        this.ipCommonCriteriaDomain.setDeleteDisable(true);
        this.ipCommonCriteriaDomain.setCreateNewDisable(true);
        this.isScreenReadOnly.set(false);
        this.critRecord = {};
        this.critRecord.measurementType = "A";
        this.critRecord.planCode = this.ipCommonCriteriaDomain.ipSetup.sampMthdDflt ? this.ipCommonCriteriaDomain.ipSetup.sampMthdDflt : "";
        this.critRecord.aql = this.ipCommonCriteriaDomain.ipSetup.aqlDflt ? this.ipCommonCriteriaDomain.ipSetup.aqlDflt : 0;
        this.critRecord.inspectionLevel = this.ipCommonCriteriaDomain.ipSetup.inspLevelDflt ? this.ipCommonCriteriaDomain.ipSetup.inspLevelDflt : "";
        this.critRecord.units2 = this.ipCommonCriteriaDomain.ipSetup.defUnits ? this.ipCommonCriteriaDomain.ipSetup.defUnits : "";
        this.critRecord.classification = this.ipCommonCriteriaDomain.ipSetup.dfltClassification ? this.ipCommonCriteriaDomain.ipSetup.dfltClassification : "";

        this.critRecord.firstarticle = this.ipCommonCriteriaDomain.ipSetup.dfltFirstarticle == "T" ? "T" : "F";
        this.critRecord.lotByLot = this.ipCommonCriteriaDomain.ipSetup.dfltLotByLot == "T" ? "T" : "F";
        this.critRecord.rework = this.ipCommonCriteriaDomain.ipSetup.dfltRework == "T" ? "T" : "F";
        this.critRecord.engineering = this.ipCommonCriteriaDomain.ipSetup.dfltEngineering == "T" ? "T" : "F";

        this.critRecord.partNumber = null;
        this.critRecord.operationCode = null;
        this.critRecord.processCode = null;
        this.critRecord.customerNumber = null;
        this.critRecord.preloadQtyType = "1";
        this.critRecord.forceCompReplacementCount = 0;
        this.critRecord.attachmentGrpViewable = 0;
        this.critRecord.attachmentGrp = 0;
        this.critRecord.attachmentGrpTemplate = 0;
        this.critRecord.toolNumbersRequired = "F";
        this.critRecord.minimumNumberToolsRequired = 0;
        this.critRecord.allowAttributeSpecs = "F";
        this.critRecord.requireRevision = "F";
        this.critRecord.isReviewTextRevised = "F";
        this.critRecord.prvntIfPriorCritIncmp = "F";
        this.critRecord.ipCriteriaPk = 0;
        this.critRecord.critSn = 0;
        this.critRecord.measurementReq = "F";
        this.critRecord.businessUnit = this.userData.businessUnit;
        this.critRecord.accountability = "C";
        this.critRecord.critStatus = this.getCritStatusBasedOnParams();
        this.critRecord.toleranceType = "T";
        this.critRecord.critDate = null;
        this.critRecord.machineCapable = "F";
        this.critRecord.machineDataRetrievalMethod = "S";

        const dmSettings = this.dmTemplateAttachmentSettings();
        if (dmSettings) {
            dmSettings.attachmentGrp = 0;
            dmSettings.businessUnit = this.userData.businessUnit;
            this.dmTemplateAttachmentSettings.set(dmSettings);
        }

        const instSettings = this.instructionAttachSettings();
        if (instSettings) {
            instSettings.attachmentGrp = 0;
            instSettings.businessUnit = this.userData.businessUnit;
            this.instructionAttachSettings.set(instSettings);
        }

        const visSettings = this.visibleAttachmentSettings();
        if (visSettings) {
            visSettings.attachmentGrp = 0;
            visSettings.businessUnit = this.userData.businessUnit;
            this.visibleAttachmentSettings.set(visSettings);
        }

        this.isToolNumberDisable.set(true);
        this.ipCommonCriteriaDomain.setRequiredToolsList([]);
        this.critRecord.instText = "";
        this.emptyDescriptionFields();
        this.enableDisableMeasurmentReq();
        this.changeMeasurementReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        this.updateHeaderInfo( this.critRecord );
        if ( this.critRecord.planCode ) {
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
            this.inspectLevelChanged();
        }
        this.updateButtons();
        this.dataChanged();
        this.isToleranceTypeCustom.set(false);
    }

    getCritStatusBasedOnParams () {
        let critStatus = "";
        if ( this.ipCommonCriteriaDomain.ipSetup.reqCritApproval === "F" ) {
            critStatus = "A";
        } else {
            if ( this.ipCommonCriteriaDomain.ipSetup.reqNewCritReadyAppr === "F" ) {
                critStatus = "W";
                this.critRecord.completedBy = this.userData.loginId;
                this.critRecord.isCompletedByModified = "T";
            } else {
                critStatus = "N";
            }
        }

        return critStatus;
    }

    handleTolearenceTypeSelection () {
        if ( this.critRecord.toleranceType == "T" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(false);
        } else if ( this.critRecord.toleranceType == "D" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(true);
        } else if ( this.critRecord.toleranceType == "B" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(false);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(false);
        } else if ( this.critRecord.toleranceType == "U" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(false);
            this.negativeToleranceDisable.set(false);
            this.targetDisable.set(false);
        } else if ( this.critRecord.toleranceType == "N" ) {
            this.specMinDisable.set(false);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(true);
        } else if ( this.critRecord.toleranceType == "X" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(false);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(true);
        } else if ( this.critRecord.toleranceType == "M" ) {
            this.specMinDisable.set(false);
            this.specMaxDisable.set(false);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(true);
        } else if ( this.critRecord.toleranceType == "C" ) {
            this.specMinDisable.set(false);
            this.specMaxDisable.set(false);
            this.bilateralToleranceDisable.set(false);
            this.positiveToleranceDisable.set(false);
            this.negativeToleranceDisable.set(false);
            this.targetDisable.set(false);
        }
        this.emptyCharecteristicFields();
        if (!this.dataLoading) {
            this.dataChanged();
        }
    }

    calculateToleranceFieldValues () {
        if ( !this.dataLoading ) {
            if ( this.critRecord.toleranceType == "B" && this.critRecord.target != null ) {
                this.critRecord.specMin = Number( this.critRecord.target ) - Number( this.critRecord.bilateralTolerance );
                this.critRecord.specMax = Number( this.critRecord.target ) + Number( this.critRecord.bilateralTolerance );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            if ( this.critRecord.toleranceType == "U" && this.critRecord.target != null ) {
                this.critRecord.specMin = Number( this.critRecord.target ) - Number( this.critRecord.negativeTolerance );
                this.critRecord.specMax = Number( this.critRecord.target ) + Number( this.critRecord.positiveTolerance );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces( this.critRecord.negativeTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            this.dataChanged();
        }
    }

    emptyCharecteristicFields () {
        if ( !this.dataLoading ) {
            this.critRecord.specMin = null;
            this.critRecord.specMax = null;
            this.critRecord.negativeTolerance = null;
            this.critRecord.positiveTolerance = null;
            this.critRecord.bilateralTolerance = null;
            this.critRecord.target = null;
        }
    }

    convertToDecimalPlaces(fieldValue: number): number {
        let precision: number = this.critRecord.minimumDecimalPrecision  ? this.critRecord.minimumDecimalPrecision  : 0;
        let newValue: number = fieldValue;
        if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision > 0) {
            let power = Math.pow(10, precision);
            newValue = Number( (Math.round(newValue * power) / power).toFixed(precision) );
        } else if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision == 0) {
            let power = Math.pow(10, 6);
            newValue = Number((Math.round(newValue * power) / power).toFixed(6));
        }
        return newValue;
    }

    isPlanCodeSpecial () {
        switch (this.critRecord.planCode) {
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

    openIpCommonCriteriaHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.ipCommonCriteriaDetailService.getIpCommonCriteriaHistory( params ).subscribe( data =>{
                if ( (data as any).message ) {
                    let warningMessage = (data as any).message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.warnClickOK();
                    })
                } else {
                    this.ipCommonCriteriaHistoryList.set([]);
                    if ( data.ipCommonCriteriaHistList ) {
                        this.ipCommonCriteriaHistoryList.set(data.ipCommonCriteriaHistList);
                    }
                    showModal( "#ipCommonCriteriaAuditTrailModal" );
                }
            } );
        }
    }

    listGetGridConfig() {

        let gridConfig = GridComponent.getGridDefaultConfig(this.ipCommonCriteriaHistoryListGridContainer()); //Load default config from Grid Component
        gridConfig.columns = this.ipCommonCriteriaDetailService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
      
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            if (this.ipCommonCriteriaHistoryList && this.ipCommonCriteriaHistoryList.length > 0) {
                e.component.selectRowsByIndexes([0]);
                this.currentCommCritHistRecord = this.ipCommonCriteriaHistoryList[0];
                this.getMemoTextHistForCommCrit();
            }
          
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            let index = this.ipCommonCriteriaHistoryList().indexOf(e.selectedRowsData[0]);
            this.currentCommCritHistRecord = this.ipCommonCriteriaHistoryList()[index];
            this.getMemoTextHistForCommCrit();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentCommCritHistRecord = e.data;
            }
        };

        gridConfig.stateStoring = this.ipCommonCritHistGridHelper()?.initGridStateStoring()
        gridConfig.toolbar = this.ipCommonCritHistGridHelper()?.getToolBarConfig(gridConfig.columns);
        return gridConfig;

    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    instTextEdited() {
        this.critRecord.isInstTextRevised = 'T';
        this.dataChanged();
    }

    toggleSpcCriteria() {
        showModal("#specCriteriaSpcCritModal"); 
    }

    createSpcCriteria() {
        this.critRecord.spcCritSn = -1;
        this.dataChanged();
    }
    
    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownSn":    fieldData,
                "drilldownValue": "COM",
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            
            this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, params)
            })
        }
    }

    disableCustomFunction() {
        return (this.critRecord) ? this.critRecord.toleranceType == 'C' ? (this.isScreenReadOnly()  ? true : false) : true : true;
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
        this.customDataCalcGridData.set([]);
        // Grid container and generic name are already initialized as signals, no need to reassign
        this.editCustomDataRow = false;
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData());
        this.ipCommonCriteriaDomain.setCustomDataEdited(false);
    }

    getCustomDataCalcGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer());
        gridConfig.columns = this.ipCommonCriteriaDetailService.getCustomDataCalcGridColumns(this.lang(), this.retrievalMethods);
        gridConfig.keyExpr = 'identifier';  // Use identifier as the unique key for each row
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
            "startEditAction": 'click'
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
            "startEditAction": 'click'
        };
        gridConfig.selection = { "mode": 'single' };
        gridConfig.onContentReady = ( e ) => {
            if(lodash.size(this.customDataCalcDataGrid) > 0) {
                let rowKeys = e.component.getSelectedRowKeys();
                if(lodash.size(rowKeys) == 0) {
                    e.component.selectRowsByIndexes([0]);
                } else {
                    e.component.selectRows(rowKeys, false);
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.row && e.row.data) {
                // Skip testName - it uses custom template
                if (e.dataField == "testName") {
                    return;
                }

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

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([e.rowIndex]);
        }

        gridConfig.onRowUpdating = (e) => {
            this.editCustomDataRow = true;
        }

        gridConfig.onRowUpdated = (e) => {
            e.component.selectRows([e.key], false);
        }

        gridConfig.stateStoring = this.customDataCalcGridHelper()?.initGridStateStoring()
        gridConfig.toolbar = this.customDataCalcGridHelper()?.getToolBarConfig(gridConfig.columns);
        return gridConfig;

    }

    onTestNameValueChanged(e: ValueChangedEvent, options) {
        options.data.testName = lodash.upperCase(e.value);
        this.editCustomDataRow = true;
    }

    loadCustomElements() {
        this.editCustomDataRow = false;
        let params = {
            "moduleFk":   this.critRecord.ipCommCritPk,
            "moduleRev":  this.critRecord.critRev,
            "moduleName": "IPC",
        };
        this.customDataCaptureView = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.ipCommonCriteriaDetailService.getAllCustomElements(params)).then(data => {
                // If customDataEdited is true, the user has unsaved changes
                // Just show the modal with existing data, don't reload
                if (this.ipCommonCriteriaDomain.getCustomDataEdited()) {
                    // Check if segmentRecord has all required fields
                    const segmentRecord = this.ipCommonCriteriaDomain.getSegmentRecord();

                    // If segmentRecord is empty or missing required fields, we need to create/load it
                    if (!segmentRecord || Object.keys(segmentRecord).length === 0 || !segmentRecord.appliesToAM) {
                        // Don't return, continue to load the element
                    } else {
                        showModal("#customDataCalcModal");
                        return;
                    }
                }

                showModal("#customDataCalcModal");
                let message = (data as any).message;
                if (message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.customDataCaptureView = data.elements[0];
                        this.customDataCaptureView.id = this.customDataCaptureView.elementId;

                        // Ensure all required appliesTo fields exist (for backward compatibility with old records)
                        if (!this.customDataCaptureView.appliesToAPQ) this.customDataCaptureView.appliesToAPQ = 'F';
                        if (!this.customDataCaptureView.appliesToCM) this.customDataCaptureView.appliesToCM = 'F';
                        if (!this.customDataCaptureView.appliesToFME) this.customDataCaptureView.appliesToFME = 'F';
                        if (!this.customDataCaptureView.appliesToFleetManagement) this.customDataCaptureView.appliesToFleetManagement = 'F';
                        if (!this.customDataCaptureView.appliesToRSK) this.customDataCaptureView.appliesToRSK = 'F';

                        //Convert String to JSON object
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
                            this.customDataCalcGridData.set(this.customDataCaptureView.customGrid ? this.customDataCaptureView.customGrid : []);
                            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData());
                            this.ipCommonCriteriaDomain.setSegmentRecord(this.customDataCaptureView);
                        }
                    } else {
                        this.createNewCustomElement();
                    }
                    //Data is not loading in datagrid on first attempt
                    this.customDataCalcDataGrid()?.getGridInstance()?.refresh();
                }
            });
        }
    }

    createNewCustomElement() {
        const newSegment = {
            "guiElementsPk":            0,
            "businessUnit":             this.userData.businessUnit,
            "moduleName":               "IPC",
            "loginId":                  this.userData.loginId,
            "elementType":              "customDataCalculation",
            "label":                    'IP - ' + this.critRecord.critCode,
            "isVisible":                true,
            "canDelete":                true,
            "mruCapable":               'F',
            "appliesToOperation":       'F',
            "appliesToAM":              'F',
            "appliesToAPQ":             'F',
            "appliesToCA":              'F',
            "appliesToCH":              'F',
            "appliesToCM":              'F',
            "appliesToDM":              'F',
            "appliesToFME":             'F',
            "appliesToFleetManagement": 'F',
            "appliesToGT":              'F',
            "appliesToIP":              'F',
            "appliesToNC":              'F',
            "appliesToRI":              'T',
            "appliesToRSK":             'F',
            "appliesToSN":              'F',
            "appliesToSR":              'F',
            "dataCaptureLevel":         'O'
        };
        this.ipCommonCriteriaDomain.setSegmentRecord(newSegment);
    }

    customModalClickOk() {
        if (this.editCustomDataRow) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal("#customDataCalcModal");
        }
    }

    addNewRowToCustomDataCalc() {
        this.newCustomRowData = {};
        let gridData = this.customDataCalcGridData();
        let highestIdentifier = 0;

        // Create a copy of the grid data array to modify
        const updatedGridData = [...gridData];

        if (updatedGridData && updatedGridData.length > 0) {
            updatedGridData.sort((a, b)=>{
                if (Number(a.identifier.substring(2)) < Number(b.identifier.substring(2))) {
                    return -1;
                }
                if (Number(a.identifier.substring(2)) > Number(b.identifier.substring(2))) {
                    return 1;
                }
                return 0;
            });
            highestIdentifier = updatedGridData[updatedGridData.length - 1].identifier.substring(2);
            // Set the previous last row to non-final
            updatedGridData[updatedGridData.length - 1].finalChekbox = "F";
            updatedGridData[updatedGridData.length - 1].valueDesc = "";
        }

        highestIdentifier = Number(highestIdentifier) + 1;
        this.newCustomRowData.identifier = "CH" + highestIdentifier;
        this.newCustomRowData.displayOrder = highestIdentifier;
        this.newCustomRowData.finalChekbox = "T";
        this.newCustomRowData.retrievalMethod = "Formula";
        this.newCustomRowData.valueDesc = "Custom Data Calculation";
        this.editCustomDataRow = true;
        this.newCustomRowData.formula = "";
        this.newCustomRowData.testName = "";

        updatedGridData.push(this.newCustomRowData);
        this.customDataCalcGridData.set(updatedGridData);
    }

    cancelCustomDataChanges() {
        this.customDataCalcGridData.set(lodash.cloneDeep(this.currentCustomGrid));
        this.editCustomDataRow = false;
        this.customDataCalcDataGrid()?.getGridInstance()?.refresh();
    }

    clickDelete() {
        let rowKeys = this.customDataCalcDataGrid()?.getGridInstance()?.getSelectedRowKeys();
        let self = this;
        if (rowKeys.length > 0) {
            let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        const gridData = [...self.customDataCalcGridData()];
                        lodash.forEach(rowKeys, (row, key) => {
                            // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                            let index = gridData.indexOf(row);
                            if (index == gridData.length - 1 && gridData.length > 1) {
                                gridData[gridData.length - 2].finalChekbox = "T";
                                gridData[gridData.length - 2].retrievalMethod = "Formula";
                                gridData[gridData.length - 2].valueDesc = "Custom Data Calculation";
                            }
                            gridData.splice(index, 1);
                            this.editCustomDataRow = true;
                        });
                        self.customDataCalcGridData.set(gridData);
                    }
                });
        }
    }

    saveCustomDataChanges() {
        //Attributes for custom data calculation
        let customDataCalcDataGrid = this.customDataCalcDataGrid()?.getGridInstance();
        customDataCalcDataGrid?.saveEditData().then(() => {
            let customAttributes: any = {};
            const gridData = this.customDataCalcGridData();
            if (gridData && gridData.length > 0) {
                let index = 0;
                for (; index < gridData.length ;) {
                    let row = gridData[index];
                    if (row.retrievalMethod == "Formula" && row.formula == "") {
                        let warningMessage = this.lang().A_FORMULA_IS_MISSING_ON_THE_CUSTOM_DATA_COLLECTION_RECORD;
                        warningMessage = warningMessage.replace("%1%", this.ipCommonCriteriaDomain.getSegmentRecord().label);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else if ((row.retrievalMethod == "Static" || row.retrievalMethod == "Polling") && row.testName == "") {
                        let warningMessage = this.lang().PLEASE_ENTER_A_TEST_NAME_BEFORE_CONTINUING;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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
                customAttributes.customGrid = this.customDataCalcGridData();
            }

            const segmentRecord = this.ipCommonCriteriaDomain.getSegmentRecord();
            segmentRecord.attributes = JSON.stringify(customAttributes);
            this.ipCommonCriteriaDomain.setSegmentRecord(segmentRecord);
            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData());
            this.editCustomDataRow = false;
            this.ipCommonCriteriaDomain.setSaveDataDisable(false);
            this.ipCommonCriteriaDomain.setCustomDataEdited(true);
            this.isDataModified = true;
        });
    }

    setEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            self.htmlEditor = instance;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.instTextEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        const editorComponent = this.commentsHtmlEditorComponent();
        if (editorComponent) {
            setHtmlConfigToComponent(editorComponent, editorConfig);
        }
    }

	setAuditEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        const editorComponent = this.memoTextHtmlEditorComponent();
        if (editorComponent) {
            setHtmlConfigToComponent(editorComponent, editorConfig);
        }
    }

    changeExpand() {
        this.expanded.set(!this.expanded());
        if (this.expanded()) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    testConnection() {
        if (this.lang().GET_REQUEST_URL_PREFIX && this.lang().GET_REQUEST_URL_PREFIX != null) {
            let url = this.lang().GET_REQUEST_URL_PREFIX;
            let params = {
                "deviceId":      this.critRecord.machineDataDeviceId ? this.critRecord.machineDataDeviceId : "",
                "testName":      this.critRecord.machineDataTestName ? this.critRecord.machineDataTestName : "",
                "orderNumber":   "",
                "operationCode": ""
            };
            this.ipCommonCriteriaDetailService.getInspectMachineFuncResponse(url, params).then(data=>{
                if (data && (data as any).message) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().CONNECTION_FAILED + "\n " + (data as any).message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().CONNECTION_SUCCESS, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }, response => {
                this.tipSharedService.messageDialogBoxService.show(this.lang().CONNECTION_FAILED, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }
    }

    getMemoTextHistForCommCrit() {
        if (this.currentCommCritHistRecord) {
            const settings = this.auditTrailAttachmentSettings();
            if (settings) {
                // Create a NEW object to trigger signal change detection
                this.auditTrailAttachmentSettings.set({
                    ...settings,
                    attachmentGrp: this.currentCommCritHistRecord.attachmentGrp,
                    businessUnit: this.currentCommCritHistRecord.businessUnit
                });
            }
            if (this.currentCommCritHistRecord.instMtsn !== null && this.currentCommCritHistRecord.instMtsn > 0) {
                let params = {
                    "moduleType":   "IP",
                    "rStatus":      "A",
                    "mtsn":         this.currentCommCritHistRecord.instMtsn,
                    "businessUnit": this.currentCommCritHistRecord.businessUnit
                };
                this.ipCommonCriteriaDetailService.getMemoHistText(params).subscribe(data => {
                    if ((data as any).message) {
                        let warningMessage = this.getVariMessage((data as any).message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ipCritInst.set(data.text);
                    }
                });
            } else {
                // Clear instruction text if this historical revision has no instruction memo
                this.ipCritInst.set('');
            }
        }
    }

    onCritCodeEdit(): void {
        if(!isNullOrEmptyString(this.critRecord.critCode)) {
            this.validateAndUpdateCommonCriteria(this);
        }
    }

    getCriteriaDetails(): Promise<ExtendedIpCommCrit> {
        return this.performCritValidationQuery(this.critRecord.critCode).then(data => {
            if(data == null || (listNullOrEmpty(data.commonCriteriaList) && listNullOrEmpty(data.commonCriteriaHistList))) {
                return null;
            } else {
                if(!listNullOrEmpty(data.commonCriteriaList)) {
                    let res: ExtendedIpCommCrit = data.commonCriteriaList[0];
                    res.isActiveRecord = true;
                    return res;
                } else {
                    let res: ExtendedIpCommCrit = data.commonCriteriaHistList[0];
                    res.isActiveRecord = false;
                    return res;
                }             
            }
        })
    }

    overWriteDataWithHistory(historyData: ExtendedIpCommCrit): void {
        this.critRecord = lodash.cloneDeep(historyData);
        this.ipCommonCriteriaDomain.setSelectedListRow(lodash.cloneDeep(this.critRecord));
        this.loadDataOnScreen();
    }

    setReactivationFlag(flag: boolean): void {
        this.ipCommonCriteriaDomain.setIsReactivating(flag);
    }

    isRecordActive(record: ExtendedIpCommCrit): boolean {
        return record.isActiveRecord;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.ipCommonCriteriaDomain.getRequiredToolChanged()) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

}

type customEditFieldType = {
    assetName?: string
}

type toolNumberBtnDisableType = {
    add?: boolean,
    delete?: boolean,
    save?: boolean,
    cancel?: boolean
}

type selectType = {
    label?: string,
    value?: string
}

type aqlType = {
    order?: number,
    aql?: string
}

type retrievalMethodsType = {
    method?: string
}// Missing CommonModule export
