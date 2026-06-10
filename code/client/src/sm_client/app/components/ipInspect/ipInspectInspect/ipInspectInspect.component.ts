import moment from 'moment';
import lodash, { isNull } from 'lodash';
import {IpInspectCommonController} from "../ipInspectCommon.controller";
import {AfterViewInit, ChangeDetectionStrategy, Component, computed, effect, ElementRef, OnDestroy, OnInit, signal, viewChild} from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {NotificationService} from "src/sm_client/app/common/notification/notification.service";
import {IpCritRequiredToolsExtended, IpInspectDomain} from "../ipInspect.domain";
import {IpTypeParamsDomain} from "../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain";
import {IpInspectService} from "../ipInspect.service";
import {IpInspectInspectService} from "./ipInspectInspect.service";
import {GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {InspectionCriteriaDTO} from "src/sm_client/app/common/dataservice/dto/inspectionCriteriaDTO.model";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {TipInfoDrilldownComponent} from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import {MemoTextFindFormComponent, MemoTextFindFormResponse} from "src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.component";
import {IpFirstReceipt} from "src/sm_client/app/common/dataservice/domain/ipFirstReceipt.model";
import {TipSkillValidationComponent} from "src/sm_client/app/components/common/tipSkillValidation/tipSkillValidation.component";
import {TipSkillLevelOverrideComponent} from "src/sm_client/app/components/common/tipSkillLevelOverride/tipSkillLevelOverride.component";
import {IpNumCustDataCalcHistDTO} from "src/sm_client/app/common/dataservice/dto/ipNumCustDataCalcHistDTO.model";
import {isNullOrEmpty, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, objectIsEmpty} from "src/sm_client/app/utils/objectUtils";
import {CommonCriteriaFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
import {SerialDTO} from "src/sm_client/app/common/dataservice/dto/serialDTO.model";
import {AssetNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {TipAttachmentBarComponent, TipAttachmentSettings} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {firstValueFrom} from "../../../utils/observableUtils";
import {InspectionSaveCritDTO} from "src/sm_client/app/common/dataservice/dto/inspectionSaveCritDTO.model";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { IpToolUsageDTO } from 'src/sm_client/app/common/dataservice/dto/ipToolUsageDTO.model';
import { GActionCodes } from 'src/sm_client/app/common/dataservice/domain/gActionCodes.model';
import { GFindingCodes } from 'src/sm_client/app/common/dataservice/domain/gFindingCodes.model';
import { map } from 'rxjs/operators';
import { QIFUploadDTO } from 'src/sm_client/app/common/dataservice/dto/qIFUploadDTO.model';
import { TipCritRecMeasurementPopUpComponent } from 'src/sm_client/app/components/common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.component';
import { CritAssetUsageEntryComponent } from 'src/sm_client/app/components/common/findFormAngular/critAssetUsageEntry/critAssetUageEntry.component';
import { FocusedCellChangingEvent } from 'devextreme/ui/data_grid';
import { SaveInspectionRowRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveInspectionRowRequestDTO.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
var inputElem = null;

@Component({
    selector: 'ip-inspect-inspect',
    templateUrl: './ipInspectInspect.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipInfoDrilldownComponent,
        MemoTextFindFormComponent,
        TipSkillValidationComponent,
        TipSkillLevelOverrideComponent,
        CommonCriteriaFindFormComponent,
        AssetNumberFindFormComponent,
        TipCritRecMeasurementPopUpComponent,
        CritAssetUsageEntryComponent,
        CapitalizeDirective
    ],})
export class IpInspectInspect extends IpInspectCommonController implements OnInit, OnDestroy, AfterViewInit {
    readonly resultRemarksAttachSettings = signal<TipAttachmentSettings>(null);
    readonly instructionAttachSettings = signal<TipAttachmentSettings>(null);
    readonly faiAttachSettings = signal<TipAttachmentSettings>(null);
    readonly instructionEditAttachSettings = signal<TipAttachmentSettings>(null);
    readonly resultsCommentsAttachSettings = signal<TipAttachmentSettings>(null);
    ipInspectInspectionGridContainer:string;
    ipInspectInspectionGridGenericName:string;
    ipFaiDetailGridContainer:string;
    ipToolUsageGridContainer:string;
    RIToolListingGridContainer:string;
    RIToolUsageGridGenericName:string;
    isReload: boolean;
    moduleType:string= "appliesToIpCriteria";
    validatingSkillLevel:boolean;
    validationData: any;
    validatingSkillLevelValue:any;
    validatingSkillLevelValueSn:any;
    criteriaAccountabilityType:any;
    reqToolListingData:any;
    zoom:number;
    readonly inspectionImage = signal<any>(null);
    transparentImage:any;
    previousCriteria: {
        pk?: number;
        critSN?: number;
        critType?: string;
        critCode?: string;
    };
    readonly ipInspectInspectiongridCanEdit = signal<boolean>(false);
    critRequiredTools:IpCritRequiredToolsExtended[];
    ipToolUsageData:IpToolUsageDTO[];
    toolNumEntry:any;
    criteriaToolUsageData:any[];
    isInAutoAcceptMode:boolean;
    //inspectionData:IPInspectionResponseDTOExtended;
    readonly inspectionData = signal<any>(null);
    readonly instructionsEditMemo = signal<string>('');
    customDataCalcGridContainer: string;
    retrievalMethods:any;
     actionList:GActionCodes[];
     findingList:GFindingCodes[];
    // actionList:any;
    // findingList:any;
    serialList: SerialDTO[];
    isUpDownOrEnterKeyPressed:boolean;
    isViewOnly: boolean;
    validatedCriteria: boolean;
    readonly insertCriteriaObj = signal<any>({});
    updateBlankCriteria:boolean;
    resultEditor:any;
    readonly ipFaiDetailGridData = signal<IpFirstReceipt[]>([]);
    faiTextArea: string;
    customDataMachineFunctioning: boolean;
    isInPollingMode: boolean;
    currentCritCodeDeviceId:string;
    currentCritCodeMachineDataRetrievalMethod:string;
    machineVariableActual:string;
    editCustomDataRow:boolean;
    readonly instructionsExpanded = signal<boolean>(false);
    resultEditorHeight:number;
    instructionEditorHeight: number;
    readonly resultRemarksExpanded = signal<boolean>(false);
    autoAcceptMachineStartIndex: number;
    currentIpNumCustomData: IpNumCustDataCalcHistDTO;
    readonly customDataCalcGridData = signal<any>([]);
    currentCustomGrid: any;
    critCodeDesc:string;
    numOfCustomRows:number;
    customDataCalcIndex: number;
    restrictCriteriaOpForNotWaitingInsp = signal<boolean>(false);
    ipInspectInspectWarningData: string[];
    customDataCalcGridInstance: any;
    readonly image = signal<any>(null);
    tmpSelectedCriteria: InspectionCriteriaDTO;
    ipInspectInspectionGridDataCopy: InspectionSaveCritDTO[];
    readonly ipOperationToCommRelGridDataSource = signal<TipGridDataSource<InspectionCriteriaDTO>>(null);
    readonly ipInspectInspectionGridHelper = signal<GridHelper>(null);
    readonly ipInspectInspectionGridConfig = signal<TipGridConfig<InspectionCriteriaDTO>>(null);
    readonly customDataCalcGridConfig = signal<TipGridConfig<any>>(null);
    readonly ipFaiDetailGridConfig = signal<TipGridConfig<IpFirstReceipt>>(null);
    isCriteriaChangesValidated: boolean;
    handlingSelection: boolean = false;
    gridConfigInitialized: boolean = false;
    // Fix for variable actual data loss - prevent getData() race condition
    private saveInProgress: boolean = false;
    private lastSaveTime: number = 0;

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    readonly infoDrillDownRef = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    memoTextFindForm = new LazyLoadedChildHelper<MemoTextFindFormComponent>();
    readonly memoTextFindFormRef = viewChild<MemoTextFindFormComponent>(MemoTextFindFormComponent);
    skillLevelValidation = new LazyLoadedChildHelper<TipSkillValidationComponent>();
    readonly skillLevelValidationRef = viewChild<TipSkillValidationComponent>(TipSkillValidationComponent);
    skillLevelOverrideModal = new LazyLoadedChildHelper<TipSkillLevelOverrideComponent>();
    readonly skillLevelOverrideModalRef = viewChild<TipSkillLevelOverrideComponent>(TipSkillLevelOverrideComponent);
    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    readonly commonCriteriaFindFormRef = viewChild<CommonCriteriaFindFormComponent>(CommonCriteriaFindFormComponent);
    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    readonly assetNumberFindFormRef = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);
    skillValidationFindForm = new LazyLoadedChildHelper<TipSkillValidationComponent>();
    readonly skillValidationFindFormRef = viewChild<TipSkillValidationComponent>(TipSkillValidationComponent);
    critRecMeasurementPopUp = new LazyLoadedChildHelper<TipCritRecMeasurementPopUpComponent>();
    readonly critRecMeasurementPopUpRef = viewChild<TipCritRecMeasurementPopUpComponent>(TipCritRecMeasurementPopUpComponent);
    critAssetUsageEntry = new LazyLoadedChildHelper<CritAssetUsageEntryComponent>();
    readonly critAssetUsageEntryRef = viewChild<CritAssetUsageEntryComponent>(CritAssetUsageEntryComponent);

    readonly instructionsCommentsTextEditor = viewChild<DxHtmlEditorComponent>("InstructionsCommentsTextEditor");
    readonly resultsCommentsTextEditor = viewChild<DxHtmlEditorComponent>("ResultsCommentsTextEditor");
    readonly instructionsCommentsAttachment = viewChild<TipAttachmentBarComponent>("InstructionsCommentsAttachment");
    readonly resultsCommentsAttachment = viewChild<TipAttachmentBarComponent>("ResultsCommentsAttachment");
    readonly faiCommentsAttachment = viewChild<TipAttachmentBarComponent>("FaiCommentsAttachment");
    readonly instructionEditAttachment = viewChild<TipAttachmentBarComponent>("InstructionEditAttachment");
    readonly dataGrid = viewChild<GridComponent>("ipInspectInspectionGrid");
    readonly customDataGrid = viewChild<GridComponent>("customDataCalcGrid");
    readonly faiDataGrid = viewChild<GridComponent>("ipFaiDetailGrid");

    readonly ipInspectManageRows = viewChild<ElementRef>('ipInspectManageRows');
    readonly ipInsertCriteria = viewChild<ElementRef>('ipInsertCriteria');
    readonly ipFaiDetail = viewChild<ElementRef>('ipFaiDetail');
    readonly ipMachineModal = viewChild<ElementRef>('ipMachineModal');
    readonly ipCustomModal = viewChild<ElementRef>('ipCustomModal');
    readonly ipInspectionImageDiv = viewChild<ElementRef>('ipInspectionImageDiv');

    constructor(readonly ipInspectInspectService: IpInspectInspectService, public ipinspectdomain:IpInspectDomain, ipInspectService: IpInspectService, ipTypeParamsDomain: IpTypeParamsDomain, tipSharedService: TipSharedService, notificationService: NotificationService, readonly sanitizer: DomSanitizer, router: Router) {
        super( 'ipInspectInspect', ipinspectdomain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService, router );
        this.setupLazyLoadedHelpers();
    }

    private setupLazyLoadedHelpers() {
        effect(() => {
            const component = this.infoDrillDownRef();
            if (component) this.infoDrillDown.componentSetter(component);
        });
        effect(() => {
            const component = this.memoTextFindFormRef();
            if (component) this.memoTextFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.skillLevelValidationRef();
            if (component) this.skillLevelValidation.componentSetter(component);
        });
        effect(() => {
            const component = this.skillLevelOverrideModalRef();
            if (component) this.skillLevelOverrideModal.componentSetter(component);
        });
        effect(() => {
            const component = this.commonCriteriaFindFormRef();
            if (component) this.commonCriteriaFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.assetNumberFindFormRef();
            if (component) this.assetNumberFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.skillValidationFindFormRef();
            if (component) this.skillValidationFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.critRecMeasurementPopUpRef();
            if (component) this.critRecMeasurementPopUp.componentSetter(component);
        });
        effect(() => {
            const component = this.critAssetUsageEntryRef();
            if (component) this.critAssetUsageEntry.componentSetter(component);
        });
    }

    ngOnInit(): void {

        this.insertCriteriaObj.set({});
        this.ipInspectInspectionGridContainer = 'ipInspectInspectionGridContainer';
        this.ipInspectInspectionGridGenericName = 'ipInspectInspectionGridGenericName';
        this.ipFaiDetailGridContainer = 'ipFaiDetailGridContainer';
        this.ipToolUsageGridContainer = 'ipToolUsageGridContainer';
        this.RIToolListingGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_TOOL_USAGE_GRID_CONTAINER;
        this.RIToolUsageGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_TOOL_USAGE_GRID_GENERIC_NAME;
        this.domain.selectedCriteria.set({} as InspectionCriteriaDTO);
        this.domain.selectedRowIndex = 0;
        this.reqToolListingData = [];

        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage.set(this.transparentImage);
        this.zoom = 1;
        this.previousCriteria = {};
        this.validationData = null;
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSkillLevelValueSn = null;
        this.criteriaAccountabilityType = null;
        this.isReload = false;
        this.domain.setFlagChange( false );
        this.ipInspectInspectiongridCanEdit.set(this.canEditIP() && this.domain.inspectDetails() && (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F'));
        this.ipToolUsageData = [];
        this.critRequiredTools = [];
        this.toolNumEntry = { "toolNum": "", "toolNumDesc": "", "toolBeingValidated": false }; //Tool entered on record tools dialog
        this.criteriaToolUsageData = []; //Dataset used by the record tools grid.
        this.focusId = "";
        this.isCriteriaChangesValidated = true;

        this.subscribeToEventQueueService(this.domain, "IP_RECORD_SAVE", (event) => {
            // FIX: Close any active cell editor to commit pending changes
            // This ensures the current cell being edited has its value saved to the data model
            // before we collect rows for save
            if (this.dataGrid() && this.dataGrid().dataGrid && this.dataGrid().dataGrid.instance) {
                try {
                    // Save any pending edit data from the currently active cell
                    this.dataGrid().dataGrid.instance.saveEditData();
                    // console.log('[IP Save] Committed pending cell edits before save');
                } catch (e) {
                    console.warn('[IP Save] Could not commit pending edits:', e);
                }
            }

            // DEBUGGER #0: Row collection for save - CRITICAL CHECK

            let rows = [];
            let rowsAlreadyAdded = new Set(); // Track added rows to avoid duplicates

            // Collect rows with isCriteriaDataModified flag (original logic)
            for (var i = 0; i < this.domain.ipInspectInspectionGridData().length; i++) {
                if (this.domain.ipInspectInspectionGridData()[i].isCriteriaDataModified) {
                    rows.push(this.domain.ipInspectInspectionGridData()[i]);
                    const key = `${this.domain.ipInspectInspectionGridData()[i].pk}_${this.domain.ipInspectInspectionGridData()[i].critSN}_${this.domain.ipInspectInspectionGridData()[i].numResultSn}`;
                    rowsAlreadyAdded.add(key);
                }
            }

            // FIX: Also collect rows with non-null measure values (Variable criteria)
            // This catches rows where user entered data but flag wasn't set properly
            for (var i = 0; i < this.domain.ipInspectInspectionGridData().length; i++) {
                const row = this.domain.ipInspectInspectionGridData()[i];
                const key = `${row.pk}_${row.critSN}_${row.numResultSn}`;

                // Check if row has actual data that should be saved
                const hasMeasure = row.measurementType === 'V' && row.measure != null;
                const hasAttribute = row.measurementType === 'A' && row.attribute != null && row.attribute !== '';

                if ((hasMeasure || hasAttribute) && !rowsAlreadyAdded.has(key)) {
                    console.warn('[IP Save FIX] Including row without modified flag but has data:', {
                        critCode: row.critCode,
                        measure: row.measure,
                        attribute: row.attribute,
                        measurementType: row.measurementType
                    });
                    rows.push(row);
                    rowsAlreadyAdded.add(key);
                    // Mark it as modified so it gets processed correctly
                    row.isCriteriaDataModified = true;
                }
            }

            // Auto-accept mode logic
            if (this.isInAutoAcceptMode) {
                for (var j = 0 ; j < this.domain.ipInspectInspectionGridData().length ; j++) {
                    if (this.domain.ipInspectInspectionGridData()[j].machineDataChanged) {
                        const key = `${this.domain.ipInspectInspectionGridData()[j].pk}_${this.domain.ipInspectInspectionGridData()[j].critSN}_${this.domain.ipInspectInspectionGridData()[j].numResultSn}`;
                        if (!rowsAlreadyAdded.has(key)) {
                            rows.push(this.domain.ipInspectInspectionGridData()[j]);
                            rowsAlreadyAdded.add(key);
                        }
                    }
                }
            }


            this.validateCriteria(rows).then( data => {
                let  saveDefer = this.saveMultiRow( rows ,null);
                saveDefer.then( () => {
                    this.loadInspectionData();
                    this.changeSelectedRow();
                    // TFS-2559328: REMOVED getData() - it fetches fresh server data and overwrites Variable Actual!
                    // The server response doesn't include measure field, so calling getData() here destroys
                    // the good backup at line 2059. RI pattern: only call loadInspectionData() after save.
                    // this.getData();
                });
            }, reason => {
                if (reason) {
                    this.tipSharedService.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK).
                    then(() => {
                        if(reason == this.lang().ENTER_SERIAL_FOR_VARIABLE_CRITERIA) {
                            this.focusSerialNumberColumn();
                        }
                    });
                }
            }).finally(()=>{
                this.changeSelectedRow();
            });

        });

        this.subscribeToEventQueueService(this.domain, "IP_RECORD_CANCEL", (event) => {
            this.resetToOrig();
            this.isReload = true;
        });

        this.subscribeToEventQueueService(this.domain, "IP_RECORD_CHANGED", (event) => {
                this.unlockIP( false );
                this.domain.selectedRowIndex = -1;
                const recordChanged = this.domain.ipSelectRow() && this.inspectionData() && this.inspectionData().ipRec &&
                    this.domain.ipSelectRow().ipRecordPk !== this.inspectionData().ipRec.ipRecordPk;
                if (recordChanged) {
                    this.getData();
                }
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.unlockIP( false );
            this.domain.selectedRowIndex = -1;
            const recordChanged = this.domain.ipSelectRow() && this.inspectionData() && this.inspectionData().ipRec &&
                this.domain.ipSelectRow().ipRecordPk !== this.inspectionData().ipRec.ipRecordPk;
            if (recordChanged) {
                this.getData();
            }
        });

        if ( this.domain.inspectDetails()?.ipRec?.ipsn &&
            (this.domain.ipSelectRow()?.ipRecordPk == this.domain.inspectDetails().ipRec.ipRecordPk)) {
            this.inspectionData.set(this.domain.inspectDetails());
            this.ipToolUsageData = this.domain.inspectDetails().ipToolUsageData;
            this.critRequiredTools = structuredClone(this.domain.inspectDetails().critRequiredTools);
            this.domain.setFlagChange( false );
            this.activate();
        } else {
            this.getData();
        }

        this.retrievalMethods = [
            {
                "Method": "Entry"
            },
            {
                "Method": "Formula"
            },
            {
                "Method": "Polling"
            },
            {
                "Method": "Static"
            },
            {
                "Method": "Text"
            }
        ];
        this.customDataCalcGridContainer = "ipInspectCustomDataCalcGridContainer";
        let objectURL = 'data:image/png;base64,' + this.inspectionImage();
        this.image.set(this.sanitizer.bypassSecurityTrustUrl(objectURL));
        this.contractInstructions();
        this.loadFindings();
        this.loadActionCodes();
        this.isUpDownOrEnterKeyPressed = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.attachmentBarSetup();
        this.getEditorConfigForIns();
        this.getEditorConfigForResult()
        this.ipInspectInspectionGridHelper.set(new GridHelper(this.angularDataService,this.ipInspectInspectionGridContainer, this.ipInspectInspectionGridGenericName, this.dataGrid().getGridInstance()));
        this.ipOperationToCommRelGridDataSource.set(new TipGridDataSource(
            this.domain.getOriginalInspectionGridDataList.bind(this.domain),
            this.domain.getCurrentInspectionGridDataList.bind(this.domain),
            this.domain.getSelectedCriteriaRecord.bind(this.domain),
            this.domain.getSelectedRowIndex.bind(this.domain),
            this.domain.setCurrentInspectionGridDataList.bind(this.domain),
            this.domain.setSelectedCriteriaRecord.bind(this.domain),
            this.domain.setSelectedRowIndex.bind(this.domain)
        ));
        this.customDataCalcGridConfig.set(this.getCustomDataCalcGridConfig(this));
        if(!this.gridConfigInitialized && this?.ipType() && this?.inspectionData()?.ipRec && this?.domain?.inspectDetails()?.ipPwadmin){
            this.ipInspectInspectionGridConfig.set(this.getGridConfig( this.lang() ));
            this.gridConfigInitialized = true;
        }
    }

    activate () {
        // DEBUGGER #9: activate() called - grid refresh logic
        super.activate();
         //TODO: find syntax and usecase
        ($(this.ipInspectionImageDiv()?.nativeElement) as any).draggable({ "handle": 'img' });

        this.restrictCriteriaOpForNotWaitingInsp.set(this.domain.inspectDetails().ipRec.inspStatus != 'W' && this.domain.inspectDetails().ipPwadmin.insertCriteria == 'F');


        // CACHE MECHANISM REMOVED: Always use fresh data from parent component
        // Previous cache logic was causing stale data after reverse operations
        // Parent component already loads fresh data from server, so no additional server calls are made
        // This ensures grid always shows current server state and prevents stale cache bugs
        // Trade-off: User loses unsaved edits when navigating between tabs (standard UX pattern)
        this.domain.ipInspectInspectionGridData.set(lodash.cloneDeep(this.inspectionData().specificCriteriaDTOList));

        /* COMMENTED OUT: Cache validation logic removed
        const gridIsEmpty = !this.domain.ipInspectInspectionGridData || this.domain.ipInspectInspectionGridData.length === 0;
        const currentRecordPk = this.inspectionData.ipRec ? this.inspectionData.ipRec.ipRecordPk : null;
        const gridIsForDifferentRecord = !gridIsEmpty && this.domain.currentGridRecordPk !== currentRecordPk;
        const gridNeedsRefresh = gridIsEmpty || gridIsForDifferentRecord;

        if (gridNeedsRefresh) {
            // DEBUGGER #10: Grid refresh happening - watch merge

            // Use smart merge to preserve any modified rows
            const freshData = lodash.cloneDeep(this.inspectionData.specificCriteriaDTOList);
            const existingData = this.domain.ipInspectInspectionGridData;
            this.domain.ipInspectInspectionGridData = this.mergePreserveModified(freshData, existingData);
            this.domain.currentGridRecordPk = currentRecordPk;
        }
        */

        this.ipInspectInspectionGridDataCopy = lodash.cloneDeep(this.domain.ipInspectInspectionGridData());
        // $('#resultRemarks').attr('contenteditable', this.canEditIP() && !(this.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp == 'F'));
        this.ipFaiDetailGridData.set([]);
        this.ipType.set(this.inspectionData().ipTypeObj);
        this.setMeasurementFailed(this.domain.ipInspectInspectionGridData());
        // Always rebuild grid config when ipType changes to support dynamic column visibility
        this.ipInspectInspectionGridConfig.set(this.getGridConfig( this.lang() ));
        if(!this.gridConfigInitialized){
            this.ipInspectInspectionGridConfig.set(this.getGridConfig( this.lang() ));
            this.gridConfigInitialized = true;
        }
        if (this.inspectionData().ipRec && this.inspectionData().ipRec.ipsn > 0) {
            if (this.canEditIP()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.inspectionData().ipRec.ipsn).then( data => {
                    if (!objectIsEmpty(data)) {
                        if (data.message) {
                            let warningMessage = this.getVariMessage(data.message);
                            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.lockedByOther()) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                let warningMessage = this.generateRecordLockInfoMessage(data);
                                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.inspectionData().ipRec);
                        }
                    }
                });
            }
        }

        if (!this.canEditIP()) {
            this.setScreenViewOnly();
        }
    }

    doFocus () {
        if ( this.focusId ) {
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    getData () {
        // DEBUGGER #7: getData() called - check timing

        // Prevent getData() within 500ms of save completion to avoid race condition
        if (this.saveInProgress || (Date.now() - this.lastSaveTime < 500)) {
            return;
        }

        if ( this.domain.ipSelectRow() && this.domain.ipSelectRow().ipRecordPk && !this.domain.getIsStateFromIpUIConfig() ) {
            this.previousCriteria = {};
            // Capture existing measure values before refresh
            const existingMeasures = this.domain.ipInspectInspectionGridData() ?
                this.domain.ipInspectInspectionGridData().map(row => ({
                    critCode: row.critCode,
                    critSN: row.critSN,
                    measure: row.measure,
                    numResultSn: row.numResultSn
                })) : [];

            this.getInspectionData().then( data => {
                this.inspectionData.set(this.domain.inspectDetails());
                this.ipToolUsageData = this.domain.inspectDetails().ipToolUsageData;
                this.critRequiredTools = structuredClone(this.domain.inspectDetails().critRequiredTools);

                // Log if measure values changed after getData()
                if (existingMeasures.length > 0 && this.inspectionData().specificCriteriaDTOList) {
                    const newMeasures = this.inspectionData().specificCriteriaDTOList.map(row => ({
                        critCode: row.critCode,
                        critSN: row.critSN,
                        measure: row.measure,
                        numResultSn: row.numResultSn
                    }));

                    let changesDetected = false;
                    existingMeasures.forEach(existing => {
                        const matching = newMeasures.find(n => n.critCode === existing.critCode && n.critSN === existing.critSN && n.numResultSn === existing.numResultSn);
                        if (matching && existing.measure != matching.measure) {
                            console.warn('[IP Inspection] Measure value changed after getData():', {
                                critCode: existing.critCode,
                                critSN: existing.critSN,
                                before: existing.measure,
                                after: matching.measure
                            });
                            changesDetected = true;
                        }
                    });

                    if (!changesDetected) {
                        console.log('[IP Inspection] getData() completed - no measure value changes detected');
                    }
                }

                this.activate();
                this.checkNcWorkFlowValidation();
            } );
        }
    }

    getGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig<InspectionSaveCritDTO>(this.ipInspectInspectionGridContainer);
        gridConfig.columns = this.ipInspectInspectService.getIpInspectInspectionColumns( lang, this.ipType(), this.inspectionData().ipRec, this.domain.inspectDetails().ipPwadmin, this);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.ipInspectInspectiongridCanEdit(),
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.sorting = {
            "mode": 'none'
        };
        gridConfig.onRowPrepared = ( e ) => {
            if ( e.rowType == 'data' ) {
                if (  e.data.internalCritType == "U" ) {
                    $(e.rowElement).addClass('tip-yellow-background');
                }
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);

            this.ipOperationToCommRelGridDataSource()?.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.ipOperationToCommRelGridDataSource()?.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.selectRowsByIndexes([this.domain.selectedRowIndex]);
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            this.tmpSelectedCriteria = e.component.getSelectedRowsData()[0];
            this.handleSelection(e.component.getSelectedRowsData());
        };
        gridConfig.onEditorPreparing = ( e ) => {
            let self = this;
            if (e.parentType == 'dataRow') {
                if (e.dataField == 'defectCode'
                    && !((e.row.data.sampleSize > 1 && e.row.data.measurementType == 'A' && this.countResultRows(e.row.data.pk) == 1 && e.row.data.failQty > 0)
                    || e.row.data.isMeasurementFailed
                    || (e.row.data.measurementType == 'A' && e.row.data.attribute == 'FAIL'))) {
                    e.cancel = true;
                    return;
                }
                if (e.dataField == 'passQty' && e.parentType == 'dataRow' && !(e.row.data.sampleSize >= 0
                    && (e.row.data.measurementType == 'A' || (e.row.data.measurementType == 'V' && e.row.data.measurementRequired))
                    && this.countResultRows(e.row.data.pk) == 1)) {
                    e.cancel = true;
                    return;
                }
                if (e.dataField == 'failQty' && e.parentType == 'dataRow' && !(e.row.data.sampleSize >= 0
                    && (e.row.data.measurementType == 'A' || (e.row.data.measurementType == 'V' && e.row.data.measurementRequired))
                    && this.countResultRows(e.row.data.pk) == 1)) {
                    e.cancel = true;
                    return;
                }
                if (e.dataField == "attribute" || e.dataField == "operationStatus" || e.dataField == "defectCode" || e.dataField == "causeCode") {
                    e.editorOptions.onFocusIn =  (e1) => {
                        if (!(e1.component.option("opened")) && !this.hasValidationFailed(e.row.data.critCode, e.row.data.pk)) {
                            e1.component.open();
                            // Only check skill validation for non-causeCode fields
                            if (e.dataField != "causeCode" && !this.hasValidationPassed(e.row.data.critCode, e.row.data.pk) && (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F')) {
                                let params = {
                                    "value":       e.row.data.critCode,
                                    "valueSn":     e.row.data.pk,
                                    "valueType":   "ipCriteria",
                                    "modLinkFrom": "IP_RESULT",
                                    "module":      "IP"
                                };
                                this.validationData = e.row.data;
                                this.checkSkillValidation(params);
                            }
                        }
                    };
                } else if (e.dataField == "measure") {
                    e.editorOptions.onKeyDown = (args) => {
                        if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                            e.row.data.measure = parseFloat(args.event.target.value);
                            if (isNaN(e.row.data.measure)) {
                                e.row.data.measure = null;
                            }
                            this.dataModified(e.row.data);
                            this.calculatePassFailQty(e.row.data);
                            this.handleKeys(e, args);
                        }
                    };
                } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                    e.editorOptions.onKeyDown = (args) => {
                        if (args.event.key == '-') {
                            args.event.preventDefault();
                            args.event.stopPropagation();
                        }
                        if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                            if (e.row.data.measurementType == 'V' && (this.ipType().alwPfEdAftMeas == 'P' || this.ipType().alwPfEdAftMeas == 'M')) {
                                this.isUpDownOrEnterKeyPressed = true;
                                this.showWarningForPassFail(e, this.convertToProperDecimalValue(args.event.target.value, 4), this, e.dataField );
                                args.event.preventDefault();
                                args.event.stopPropagation();
                            } else {
                                e.row.data[e.dataField] = this.convertToProperDecimalValue(args.event.target.value, 4);
                                this.dataModified(e.row.data);
                                for (let c = 0; c < this.domain.ipInspectInspectionGridData().length; c++) {
                                    if (this.domain.ipInspectInspectionGridData()[c].pk == e.row.data.pk) {
                                        this.criteriaStatusUpdate(this.domain.ipInspectInspectionGridData()[c]);
                                        this.attributeUpdate(this.domain.ipInspectInspectionGridData()[c]);
                                    }
                                }
                                this.handleKeys(e, args);
                            }
                        }
                    };
                } else if (e.dataField === 'actionCode') {
                    let selectedFinding = this.findingList.filter( item => {
                        return item.findingCode === this.domain.selectedCriteria().findingCode;
                    });
                    e.editorOptions.dataSource = {
                        "store":  this.actionList,
                        "filter": e.row.data.findingCode ? (selectedFinding[0].isReplacementFinding === "T" ?
                            [ [ "isReplacementAction", "=", "T" ] ] : null) : (e.row.data.findingCode === "" ?
                            [ [ "isReplacementAction", "<>", "F" ], "and", [ "isReplacementAction", "<>", "T" ] ] :
                            [ [ "isReplacementAction", "=", "F" ], "and", [ "isReplacementAction", "=", "T" ] ])
                    };
                }
                e.editorOptions.onValueChanged =  (args) => {
                    if (this.hasValidationPassed(e.row.data.critCode, e.row.data.pk)) {
                        if ( e.dataField == "serialNumber" ) {
                            if (this.checkPieceSerialCombo(args.value, e.row.data.piece, e.row.data.critCode, e.row.data.critType)) {
                                e.row.data.serialNumber = args.value;
                                this.setHasChanged();
                                this.dataModified(e.row.data);
                            }
                        }

                        if ( e.dataField == "piece" ) {
                            if (this.checkPieceSerialCombo(e.row.data.serialNumber, args.value, e.row.data.critCode, e.row.data.critType)) {
                                e.row.data.piece = args.value;
                                this.setHasChanged();
                                this.dataModified(e.row.data);
                                for (let row of this.domain.ipInspectInspectionGridData()) {
                                    this.calculatePassFailQty(row);
                                }
                            }
                        }

                        if ( e.dataField == "measure" ) {
                            if ( e.row.data.measurementType === 'A' ) {
                                e.cancel = true;
                            }
                            e.row.data.measure = args.value !== '' ? args.value : null;
                            this.setHasChanged();
                            this.dataModified(e.row.data);
                            this.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "attribute" ) {
                            if ( e.row.data.measurementType === 'V' ) {
                                e.cancel = true;
                            }
                            e.row.data.attribute = args.value;
                            if ( args.value != args.previousValue ) {
                                this.setHasChanged();
                                this.dataModified(e.row.data);
                            }
                            this.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "dateCapture" ) {
                            if ( e.row.data.measurementType != 'V' || e.row.data.toleranceType != 'K' ) {
                                e.cancel = true;
                            }
                            e.row.data.dateCapture = args.value;
                            if ( args.value != args.previousValue ) {
                                this.setHasChanged();
                                this.dataModified(e.row.data);
                            }
                            this.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "dataCollection" ) {
                            if ( e.row.data.measurementType != 'V' || e.row.data.toleranceType != 'A' ) {
                                e.cancel = true;
                            }
                            e.row.data.dataCollection = args.value;
                            if ( args.value != args.previousValue ) {
                                this.setHasChanged();
                                this.dataModified(e.row.data);
                            }
                            this.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "passQty" ) {
                            if (e.row.data.measurementType == "V") {
                                if (!this.isUpDownOrEnterKeyPressed) {
                                    this.showWarningForPassFail(e, this.convertToProperDecimalValue(args.event.target.value, 4), self, "passQty");
                                }
                            } else {
                                this.updateValue(e, this.convertToProperDecimalValue(args.event.target.value, 4), self, "passQty");
                            }
                        }
                        if ( e.dataField == "failQty" ) {
                            if (e.row.data.measurementType == "V") {
                                if (!this.isUpDownOrEnterKeyPressed) {
                                    this.showWarningForPassFail(e, this.convertToProperDecimalValue(args.event.target.value, 4), self, "failQty");
                                }
                            } else {
                                this.updateValue(e, this.convertToProperDecimalValue(args.event.target.value, 4), self, "failQty");
                            }
                        }
                        if ( e.dataField == "operationStatus" ) {
                            e.row.data.operationStatus = args.value;
                            this.dataModified(e.row.data);
                            this.setHasChanged();
                            for ( let i = 0; i < this.domain.ipInspectInspectionGridData().length; i++ ) {
                                if ( this.domain.ipInspectInspectionGridData()[i].pk == e.row.data.pk ) {
                                    this.domain.ipInspectInspectionGridData.update(data => {
                                        const updated = [...data];
                                        updated[i].operationStatus = args.value;
                                        return updated;
                                    });
                                }
                            }
                        }
                        if ( e.dataField == "defectCode" ) {
                            e.row.data.defectCode = args.value;
                            this.dataModified(e.row.data);
                            this.setHasChanged();
                            for ( let i = 0; i < this.domain.ipInspectInspectionGridData().length; i++ ) {
                                if ( this.domain.ipInspectInspectionGridData()[i].pk == e.row.data.pk ) {
                                    this.domain.ipInspectInspectionGridData.update(data => {
                                        const updated = [...data];
                                        updated[i].defectCode = args.value;
                                        return updated;
                                    });
                                }
                            }
                        }
                        if ( e.dataField == "causeCode" ) {
                            e.row.data.causeCode = args.value;
                            this.dataModified(e.row.data);
                            this.setHasChanged();
                            this.domain.ipInspectInspectionGridData.update(data => {
                                const updated = [...data];
                                for ( let i = 0; i < updated.length; i++ ) {
                                    if ( updated[i].pk == e.row.data.pk ) {
                                        updated[i] = { ...updated[i], causeCode: args.value };
                                    }
                                }
                                return updated;
                            });
                        }
                        if (e.dataField == "faiComplete") {
                            if (e.component.hasEditData()) {
                                e.component.saveEditData();
                            }
                            for (let c = 0; c < this.domain.ipInspectInspectionGridData().length; c++) {
                                if (this.domain.ipInspectInspectionGridData()[c].ipNumResultPk == e.row.data.ipNumResultPk) {
                                    const rowData = this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex];
                                    if (rowData) {
                                        this.domain.selectedCriteria.set(structuredClone(rowData));
                                    }
                                    e.component.selectRowsByIndexes([c]);
                                    this.domain.selectedRowIndex = c;
                                    break;
                                }
                            }
                            e.row.data.faiComplete = args.value ? 'T' : 'F';
                            for ( let i = 0; i < this.domain.ipInspectInspectionGridData().length; i++ ) {
                                if ( this.domain.ipInspectInspectionGridData()[i].ipNumResultPk == e.row.data.ipNumResultPk ) {
                                    this.domain.ipInspectInspectionGridData.update(data => {
                                        const updated = [...data];
                                        updated[i].defectCode = args.value;
                                        return updated;
                                    });
                                }
                            }
                            this.dataModified(e.row.data);
                            this.setHasChanged();
                        }
                        if (e.dataField == "actionCode") {
                            e.row.data.actionCode = args.value;
                            this.dataModified(e.row.data);
                            this.setHasChanged();
                        }
                        if (e.dataField == "findingCode") {
                            e.row.data.findingCode = args.value;
                            e.row.data.actionCode = null;
                            this.setHasChanged();
                        }
                    } else {
                        if (!this.hasValidationPassed(e.row.data.critCode, e.row.data.pk) && (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F')) {
                            let params = {
                                "value":       e.row.data.critCode,
                                "valueSn":     e.row.data.pk,
                                "valueType":   "ipCriteria",
                                "modLinkFrom": "IP_RESULT",
                                "module":      "IP"
                            };
                            this.validationData = e.row.data;
                            this.checkSkillValidation(params);
                        }
                    }
                    e.component.selectRows([ e.row.data ], false);
                };
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            if (this.hasValidationFailed(e.data.critCode, e.data.pk)) {
                e.cancel = true;
            } else if ( e.column.dataField == "measure" ) {
                if ( e.data.measurementType === 'A' ) {
                    e.cancel = true;
                }
                if (e.data.measurementType === 'V' && (e.data.toleranceType === 'C' || e.data.toleranceType == 'A' || e.data.toleranceType == 'K')) {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == "attribute" ) {
                if ( e.data.measurementType === 'V' ) {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == 'dataCollection' ) {
                if (e.data.measurementType != 'V' || e.data.toleranceType != 'A') {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == 'dateCapture' ) {
                if (e.data.measurementType != 'V' || e.data.toleranceType != 'K') {
                    e.cancel = true;
                }
            } else if (e.column.dataField === 'passQty' || e.column.dataField === 'failQty') {
                let overrideNoEdit = false;
                if (this.userData.consolidatedSecurityGroup.allowIpUseCriteriaStatus == 'T') {
                    let statusCode = e.data.operationStatus;
                    let opStatus = this.inspectionData().gOperationStatusList.find( item => {
                        return item.statusCode == statusCode;
                    });
                    if ( opStatus && opStatus.suppressCriteriaMeasureIp == 'T') {
                        overrideNoEdit = true;
                    }
                }
                // 42913 - This condition preventing user to enter Pass/Fail Qty for serialize IP
                // if (this.inspectionData().ipRec.isSerialized == 'T' && !overrideNoEdit) {
                //     e.cancel = true;
                // }
                if (((e.data.measurementType === 'V' && !e.data.measurementRequired)
                    || (e.data.measurementType === 'A' && (this.countResultRows(e.data.pk) != 1)))
                    && !overrideNoEdit) {
                    e.cancel = true;
                }
            }
            // this.timeout(() => {
            //     e.component.selectRows([ e.data ], false);
            // }, 100);
            if (e.column.dataField != 'faiComplete') {
                if (e.cancel != true) {
                    if (e.component.hasEditData()) {
                        e.component.saveEditData();
                    }
                    if (!this.hasValidationPassed(e.data.critCode, e.data.pk)) {
                        if (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F') {
                            let params = {
                                "value":       e.data.critCode,
                                "valueSn":     e.data.pk,
                                "valueType":   "ipCriteria",
                                "modLinkFrom": "IP_RESULT",
                                "module":      "IP"
                            };
                            this.validationData = e.data;
                            this.checkSkillValidation(params);
                        }
                    }
                }
            }
        };
        gridConfig.onCellClick = ( e ) => {
            e.component.selectRowsByIndexes( [e.rowIndex ]);
        };
        gridConfig.onRowUpdated = ( e ) => {
            this.dataModified(e.data);
        };
        gridConfig.onRowRemoved = (e) => {
            for (let row of this.domain.ipInspectInspectionGridData()) {
                this.calculatePassFailQty(row);
            }
            e.component.refresh();
            e.component.repaint();
        };
        gridConfig.onFocusedCellChanging = (e: FocusedCellChangingEvent<InspectionSaveCritDTO, InspectionSaveCritDTO>) => {
            if (e.event?.type == 'keydown' && e.newRowIndex != e.prevRowIndex) {
                e.component.selectRows([this.domain.ipInspectInspectionGridData()[e.newRowIndex]], false);
            }
        };
        gridConfig.stateStoring = this.ipInspectInspectionGridHelper()?.initGridStateStoring();
        gridConfig.toolbar = this.ipInspectInspectionGridHelper()?.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(){
        let dataGrid = this.dataGrid()?. getGridInstance();
        dataGrid.selectRows([this.domain.selectedCriteria()], false );
    }

    countResultRows(pk: number) {
        let count = 0;
        let self = this;
        for (let i = 0; i < this.domain.ipInspectInspectionGridData().length; i++) {
            if (this.domain.ipInspectInspectionGridData()[i].pk == pk) {
                count++;
            }
        }
        return count;
    }

    handleSelection (data: InspectionSaveCritDTO[]) {
        if (this.handlingSelection) {
            return;
        }
        let selectedRowsData = data;
        if (this.resultEditor && this.domain.selectedRowIndex >= 0 &&
            this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex]) {
            const currentEditorValue = this.resultEditor.option('value');
            const gridRowData = this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex];
            if (currentEditorValue !== undefined && currentEditorValue !== gridRowData.result) {
                gridRowData.result = currentEditorValue;
                this.processResultsRemarks(gridRowData);
                this.dataModified(gridRowData);
                this.setHasChanged();
            }
        }
        if (this.isViewOnly) {
            this.domain.selectedCriteria.set(selectedRowsData[0]);
            this.loadInspectionData();
        } else if (this.domain.getFlagChange() == false && selectedRowsData.length > 0) {
            let currentRow = this.domain.ipInspectInspectionGridData().indexOf(selectedRowsData[0]);
            if (currentRow != -1) {
                //$( "#instructionsMemo" ).html( this.domain.selectedCriteria().instructions );
                this.validatedCriteria = false;

                if (!this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].pk) && !this.isReload && (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F')) {
                    let params = {
                        "value":       selectedRowsData[0].critCode,
                        "valueSn":     selectedRowsData[0].pk,
                        "valueType":   "ipCriteria",
                        "modLinkFrom": "IP_RESULT",
                        "module":      "IP"
                    };
                    this.validationData = selectedRowsData[0];
                    this.checkSkillValidation(params);
                }
                this.domain.selectedCriteria.set(this.domain.ipInspectInspectionGridData()[currentRow]);
                this.domain.selectedRowIndex = currentRow;
                this.loadInspectionData();
            }
        } else if (selectedRowsData.length > 0) {
            // dxdatagrid.selectRowsByIndexes(this.domain.selectedRowIndex);
            let futureRowIndex = this.domain.ipInspectInspectionGridData().indexOf(selectedRowsData[0]);
            if (futureRowIndex != this.domain.selectedRowIndex) {
                if (!this.isCriteriaChangesValidated) {
                    let rows: InspectionSaveCritDTO[] = [];
                    for (var i = 0; i < this.domain.ipInspectInspectionGridData().length; i++) {
                        if (this.domain.ipInspectInspectionGridData()[i].isCriteriaDataModified) {
                            rows.push(this.domain.ipInspectInspectionGridData()[i]);
                        }
                    }
                    if (rows.length > 0) {
                        this.handlingSelection = true;
                        this.validateCriteria(rows).then(data => {
                            this.isCriteriaChangesValidated = true;
                            this.saveMultiRow(rows, null).then(() => {
                                setTimeout(() => {
                                    this.handlingSelection = false;
                                    let currentRow = this.domain.ipInspectInspectionGridData().indexOf(selectedRowsData[0]);
                                    this.domain.selectedCriteria.set(this.domain.ipInspectInspectionGridData()[currentRow]);
                                    //$( "#instructionsMemo" ).html( this.domain.selectedCriteria.instructions );
                                    this.domain.selectedRowIndex = currentRow;
                                    // dxdatagrid.selectRowsByIndexes(this.domain.selectedRowIndex);
                                    this.loadInspectionData();
                                    this.validatedCriteria = false;
                                    if (!this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].pk) && !this.isReload && (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F')) {
                                        let params = {
                                            "value":       selectedRowsData[0].critCode,
                                            "valueSn":     selectedRowsData[0].pk,
                                            "valueType":   "ipCriteria",
                                            "modLinkFrom": "IP_RESULT",
                                            "module":      "IP"
                                        };
                                        this.validationData = selectedRowsData[0];
                                        this.checkSkillValidation(params);
                                    }
                                }, 100);
                            });
                        }, reason => {
                            this.handlingSelection = false;
                            if (reason) {
                                this.changeSelectedRow();
                                this.tipSharedService.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    if(reason == this.lang().ENTER_SERIAL_FOR_VARIABLE_CRITERIA) {
                                        this.focusSerialNumberColumn();
                                    }
                                });
                            }
                        });
                    } else {
                        this.isCriteriaChangesValidated = true;
                        let currentRow = this.domain.ipInspectInspectionGridData().indexOf(selectedRowsData[0]);
                        this.domain.selectedCriteria.set(this.domain.ipInspectInspectionGridData()[currentRow]);
                        this.domain.selectedRowIndex = currentRow;
                        // dxdatagrid.selectRowsByIndexes(this.domain.selectedRowIndex);
                        this.validatedCriteria = false;

                        this.loadInspectionData();
                    }
                }
            } else {
                this.loadInspectionData();
            }
        } else if(selectedRowsData.length === 0 && this.domain.selectedCriteria()) {
            this.changeSelectedRow();
        }
        if (selectedRowsData && selectedRowsData.length > 0 && selectedRowsData[0]) {
            this.criteriaAccountabilityType = selectedRowsData[0].accountability;
            this.loadInspectionData();
            //this.calculatePassFailQty(selectedRowsData[0]);
        }
        this.isReload = false;
    }

    checkPieceSerialCombo(serialNumber, piece, critCode, critType) {
        let result = true;
        if (this.inspectionData().ipRec.isSerialized === "T") {
            for (var i = 0; i < this.domain.ipInspectInspectionGridData().length; i++) {
                // Check for duplicate serial numbers on DIFFERENT pieces (this should be flagged as invalid)
                if (this.domain.ipInspectInspectionGridData()[i].piece != piece && this.domain.ipInspectInspectionGridData()[i].piece != null
                    && this.domain.ipInspectInspectionGridData()[i].piece != "" && this.domain.ipInspectInspectionGridData()[i].critCode == critCode
                    && this.domain.ipInspectInspectionGridData()[i].serialNumber == serialNumber && this.domain.ipInspectInspectionGridData()[i].serialNumber != ""
                    && this.domain.ipInspectInspectionGridData()[i].serialNumber != null && this.domain.selectedRowIndex != i && critType != "X" && critType != "I"
                    && this.domain.ipInspectInspectionGridData()[i].critType != "X" && this.domain.ipInspectInspectionGridData()[i].critType != "I") {
                    result = false;
                    // Don't clear existing serial numbers - just reject the new entry
                    let message = this.lang().DUPLICATE_SN_PIECE_COMBO;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
                if (this.domain.ipInspectInspectionGridData()[i].piece == piece && this.domain.ipInspectInspectionGridData()[i].piece != ""
                    && this.domain.ipInspectInspectionGridData()[i].piece != null && piece != "" && piece != null
                    && this.domain.ipInspectInspectionGridData()[i].serialNumber != serialNumber && this.domain.ipInspectInspectionGridData()[i].serialNumber != ""
                    && this.domain.ipInspectInspectionGridData()[i].serialNumber != null  && serialNumber != "" && serialNumber != null && this.domain.selectedRowIndex != i) {
                    result = false;
                    let message = this.lang().INVALID_SN_PIECE_COMBO;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
            }
        }
        return result;
    }

    skillValidationDone(e) {  // validation, overrideComments, attachmentGrp, whoApproved
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSKillLevelValueSn = null;
        this.validatedCriteria = e.validation;
        let key = `${this.validationData.critCode}:${this.validationData.pk}`;
        let mapEntry = {
            "critCode":  this.validationData.critCode,
            "pk":        this.validationData.pk,
            "validated": this.validatedCriteria
        };
        this.domain.validationMap.set(key, mapEntry);
        if (e.validation) {
            this.dataGrid()?. getGridInstance().selectRows([ this.validationData ], false);
            this.validationData.hasBeenOverridden = this.validationData.skillLevel ? (e.whoApproved ? true : false) : false;   //Set to true only if criteria require skill level
            if (this.validationData.hasBeenOverridden) {
                for (let i = 0; i < this.domain.ipInspectInspectionGridData().length; i++) {
                    if (this.domain.ipInspectInspectionGridData()[i].pk == this.validationData.pk) {
                        this.domain.ipInspectInspectionGridData.update(data => {
                            const updated = [...data];
                            updated[i].hasBeenOverridden = true;
                            updated[i].overrideComments = e.overrideComments;
                            updated[i].overrideAttachmentGrp = e.attachmentGrp;
                            updated[i].whoApprovedOverride = e.whoApproved;
                            return updated;
                        });
                    }
                }
            }
        }
        this.attachmentBarSetup();
    }

    checkSkillValidation(params) {
        if (!this.validatingSkillLevel || params.value != this.validatingSkillLevelValue || params.valueSn != this.validatingSkillLevelValueSn) {
            this.validatingSkillLevel = true;
            this.validatingSkillLevelValue = params.value;
            this.validatingSkillLevelValueSn = params.valueSn;
            params.screenIsViewOnly = this.domain.IPAccess != 'E';
            this.skillValidationFindForm.loadComponent().then((element) => {
                element.checkSkillValidation(params);
            });

        }
    }

    hasTriedValidation (critCode, pk) {
        return this.domain.validationMap.has(`${critCode}:${pk}`);
    }

    hasValidationPassed (critCode, pk) {
        let entry = this.domain.validationMap.get(`${critCode}:${pk}`);
        if (entry) {
            return entry.validated;
        } else {
            return false;
        }
    }

    hasValidationFailed (critCode, pk) {
        let entry = this.domain.validationMap.get(`${critCode}:${pk}`);
        if (entry) {
            return !entry.validated;
        } else {
            return false;
        }
    }

    criteriaStatusUpdate ( row ) {
        if (!row.operationStatus) {
            if (row.failQty > 0) {
                row.operationStatus = this.ipType().dfltCritStatusOnFail ? this.ipType().dfltCritStatusOnFail : this.ipType().dfltCritStatus;
            } else if (row.failQty < 1 && row.passQty > 0) {
                row.operationStatus = this.ipType().dfltCritStatusOnPass ? this.ipType().dfltCritStatusOnPass : this.ipType().dfltCritStatus;
            }
        } else if (row.operationStatus == this.ipType().dfltCritStatusOnFail && row.failQty < 1 && row.passQty > 0) {
            row.operationStatus = this.ipType().dfltCritStatusOnPass ? this.ipType().dfltCritStatusOnPass : this.ipType().dfltCritStatus;
        } else if ((row.operationStatus == this.ipType().dfltCritStatusOnPass || row.operationStatus == this.ipType().dfltCritStatus) && row.failQty > 0) {
            row.operationStatus = this.ipType().dfltCritStatusOnFail ? this.ipType().dfltCritStatusOnFail : this.ipType().dfltCritStatus;
        } else if ((row.operationStatus == this.ipType().dfltCritStatusOnFail || row.operationStatus == this.ipType().dfltCritStatusOnPass || row.operationStatus == this.ipType().dfltCritStatus) && row.failQty == 0 && row.passQty == 0) {
            //The Application shall remove the "Default Criteria Status for Pass Quantity" Criteria Status from the criteria rows  if the Pass qty is edited and the after value = '0'
            row.operationStatus = "";
        }
    }

    criteriaStatusUpdateForCustomData ( rowData ) {
        if ( rowData.failQty > 0 ) {
            rowData.operationStatus = this.ipType().dfltCritStatusOnFail ? this.ipType().dfltCritStatusOnFail : this.ipType().dfltCritStatus;
        } else if ( rowData.failQty < 1 && rowData.passQty > 0 ) {
            rowData.operationStatus = this.ipType().dfltCritStatusOnPass ? this.ipType().dfltCritStatusOnPass : this.ipType().dfltCritStatus;
        } else if ( rowData.failQty == 0 && rowData.passQty == 0 ) {
            rowData.operationStatus = "";
        }
    }

    attributeUpdate (row) {
        if ( row.sampleSize > 1 && this.countResultRows(row.pk) == 1 ) {
            if (row.failQty && row.failQty > 0) {
                row.attribute = 'FAIL';
            } else if (row.passQty && row.passQty > 0) {
                row.attribute = 'PASS';
            } else {
                row.attribute = null;
            }
        }
    }

    reqSerialMeasurement () {
        var canContinue = true;
        if ( this.inspectionData().ipRec.isSerialized == 'T' && this.ipType().requireSerialMeasurements == 'T' ) {
            if (isNullOrEmptyZeroAsNotNull(this.domain.selectedCriteria().serialNumber)) {
                if ( this.domain.selectedCriteria().measure ) {
                    canContinue = false;
                    let message = this.lang().ENTER_SERIAL_FOR_VARIABLE_CRITERIA;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }

        return canContinue;
    }

    //on rowChange with same criteria
    validateSingleRow(row: InspectionSaveCritDTO) {
        let plist = [];
        // let p = this.measurementsValidation( this, rows );
        // plist.push(p);
        // p = this.duplicateSnCheckValidation( this );
        // plist.push(p);
        return Promise.all(plist);
    }

    //save on change criteria. Validates all rows for criteria
    validateCriteria(rows: InspectionSaveCritDTO[]) {
        return [
            () => this.forceDefectValidation(rows),
            () => this.requireTextValidation(this.ipType(), rows),
            () => this.duplicateSnCheckValidation(),
            () => this.validatePassFailQty(rows),
            () => this.validateSerialNumberforMeasurement(rows)
    ].reduce((previousPromise, currentPromise) => {
            return previousPromise.then(currentPromise);
        }, Promise.resolve());
    }

    validatePassFailQty(rows: InspectionSaveCritDTO[]) {
        if (rows) {
            // reference: RI validateCriteria logic in server
            const criteriaGroup = lodash.groupBy(rows, (criteria) => lodash.join([ criteria.critSN, criteria.originatingBusinessUnit, criteria.critCode ], '#'));
            const ipInspectInspectWarningData: string[] = lodash
                .values(criteriaGroup)
                .filter(sameCriteriaRows => this.doesCriteriaListExceedLotQty(sameCriteriaRows))
                .map(sameCriteriaRows => sameCriteriaRows[0].critCode);
            if (ipInspectInspectWarningData.length) {
                const message = this.getVariMessage("PASS_FAIL_QTY_GREATER_THAN_LOT_QTY").replace("%1%", ipInspectInspectWarningData.join(", "));
                return Promise.reject(message);
            }
            return Promise.resolve();
        }
        return Promise.resolve();
    }

    doesCriteriaListExceedLotQty(criteriaList) {
        if (criteriaList && criteriaList.length) {
            const firstCriteria = criteriaList[0];
            let numberRowsPerPiece = lodash.get(firstCriteria, "numberRowsPerPiece", 1);
            if (numberRowsPerPiece < 0) {
                numberRowsPerPiece = 1;
            }
            const lotQty = numberRowsPerPiece * lodash.get(this.inspectionData(), "ipRec.lotQty", 0);
            const totalQty = criteriaList
                .filter(criteria => criteria.critType != 'X')
                .map(criteria => this.getTotalQtyOfCriteriaRow(criteria))
                .reduce((total, current) => total + current, 0);

            return firstCriteria.critType != 'X' && totalQty > lotQty;
        }
        return false;
    }

    getTotalQtyOfCriteriaRow(criteria) {
        if (criteria && this.countResultRows(criteria.pk) == 1) {
            return lodash.get(criteria, "passQty", 0) + lodash.get(criteria, "failQty", 0);
        }
        // followed logic in validateCriteriaList for RI
        // if fail then increase fail qty otherwise increase passQty, to sum up always increase total qty by 1
        return 1;
    }

    forceDefectValidation(rows: InspectionSaveCritDTO[]) {
        //Force Defect Code For Failed Criteria
        return new Promise( ( resolve, reject ) => {
            if ( this.ipType().frcDefectCodeFailCrit == "M" || this.ipType().frcDefectCodeFailCrit == "P" ) {
                this.ipInspectInspectWarningData = [];

                for ( var i = 0; i < rows.length; i++) {
                    if ( rows[i].operationStatus == 'FAIL' && rows[i].defectCode == null ) {
                        this.ipInspectInspectWarningData.push(rows[i].critCode);
                    }
                }

                if ( this.ipInspectInspectWarningData.length > 0 && this.ipType().frcDefectCodeFailCrit == "M" ) {
                    let message = this.lang().ENTER_DEFECT_ON_FAILED_CRITERIA.replace( "%1%", this.ipInspectInspectWarningData.join() );
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve( true );
                        } else {
                            reject( "" );
                        }
                    });
                } else if ( this.ipInspectInspectWarningData.length > 0 && this.ipType().frcDefectCodeFailCrit == "P" ) {
                    let message = this.lang().DEFECT_CODE_HAS_NOT_BEEN_ENTERED_ON_THE_FAILED_CRITERIA.replace( "%1%", this.ipInspectInspectWarningData.join(", ") );
                    reject( message );
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        });
    }

    duplicateSnCheckValidation() {
        //Duplicate SN Check on Crit
        return new Promise( ( resolve, reject ) => {
            this.ipInspectInspectWarningData = [];
            if ( this.inspectionData().ipRec.isSerialized == 'T' ) {
                if ( this.domain.ipInspectInspectionGridData().length > 2 ) {
                    for ( let i = 0; i <= this.domain.ipInspectInspectionGridData().length - 1; i++ ) {
                        for ( let a = 1; a <= this.domain.ipInspectInspectionGridData().length - 1; a++ ) {
                            if ( this.domain.ipInspectInspectionGridData()[i].pk == this.domain.ipInspectInspectionGridData()[a].pk && i != a) {
                                if ( this.domain.ipInspectInspectionGridData()[i].serialNumber && this.domain.ipInspectInspectionGridData()[a].serialNumber && this.domain.ipInspectInspectionGridData()[i].serialNumber == this.domain.ipInspectInspectionGridData()[a].serialNumber && this.domain.ipInspectInspectionGridData()[i].piece != this.domain.ipInspectInspectionGridData()[a].piece ) {
                                    this.ipInspectInspectWarningData.push( this.domain.ipInspectInspectionGridData()[i].serialNumber );
                                }
                            }
                        }
                    }
                }
            }
            var warningmess = [];
            $.each( this.ipInspectInspectWarningData, function ( j, col ) {
                if ( $.inArray( col, warningmess ) === -1 ) {
                    warningmess.push( col );
                }
            } );
            this.ipInspectInspectWarningData = warningmess;
            if ( this.ipInspectInspectWarningData.length > 0 ) {
                let message = this.lang().SERIAL_NUMBER_RECORDED_ON_CRITERIA_WITH_DIFFERENT_PIECE_NUMBER.replace( "%1%", this.ipInspectInspectWarningData.join(", ") );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    faiDetailOpen () {
        ($(this.ipFaiDetail().nativeElement) as any).modal('show');
        this.ipFaiDetailGridConfig.set(this.getFaiGridConfig( this.lang() ));
        this.getFaiDetailList();
    }

    getFaiDetailList () {
        let params = {
            "ipsn":         this.inspectionData().ipRec.ipsn,
            "businessUnit": this.userData.businessUnit
        };
        let self = this;
        this.ipInspectInspectService.getIpFaiDetailList( params ).subscribe( data =>{
            if ( data.message ) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ipFaiDetailGridData.set(data.faiDetailList);
            }
        } );
    }

    getFaiTextArea ( selectedRow ) {
        this.faiAttachSettings.update(settings => ({...settings, attachmentGrp: selectedRow.data.faiScopeAttachGrp}));

        let params = {
            "moduleType":   'IP',
            "rStatus":      'A',
            "mtsn":         selectedRow.data.faiScopeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        this.ipInspectInspectService.getIpMemoText( params ).subscribe( data =>{
            if ( data.message ) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.faiTextArea = data.text;
            }
        } );
    }

    getFaiGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig<IpFirstReceipt>(this.ipFaiDetailGridContainer);
        gridConfig.columns = this.ipInspectInspectService.getIpFaiColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.height = 200;
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getFaiTextArea( e );
            }
        };
        return gridConfig;
    }

    attachmentBarSetup () {
        this.faiAttachSettings.set({
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.instructionAttachSettings.set({
            "isViewOnly":          true,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.selectedCriteria() ? this.domain.selectedCriteria().businessUnit : "",
            "attachmentGrp":       this.domain.selectedCriteria() ? this.domain.selectedCriteria().attachmentGrp : 0,
            "viewingDoc":          false
        });
        this.resultRemarksAttachSettings.set({
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.selectedCriteria() ? this.domain.selectedCriteria().businessUnit : "",
            "attachmentGrp":       this.domain.selectedCriteria() ? this.domain.selectedCriteria().resultAttachmentGrp : 0,
            "viewingDoc":          false
        });
        this.instructionEditAttachSettings.set({
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails().ipRec.inspStatus != 'C' || this.domain.inspectDetails().ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });

        this.setupAttachBars( this.faiAttachSettings() );
        this.setupAttachBars( this.instructionAttachSettings() );
        this.setupAttachBars( this.resultRemarksAttachSettings() );
        this.setupAttachBars( this.instructionEditAttachSettings() );
        this.domain.allAttachmentBars = [
            this.faiCommentsAttachment(),
            this.instructionsCommentsAttachment(),
            this.resultsCommentsAttachment(),
            this.instructionEditAttachment()
        ];
    }

    zoomIn () {
        this.zoom++;
        $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

    getAttachmentImage(attachmentGrpViewable: number) {
        if (attachmentGrpViewable) {
            const params: AttachmentRequestDTO = {
                moduleType:    'IP',
                rStatus:       'A',
                businessUnit:  this.domain.selectedCriteria().originatingBusinessUnit,
                atSn:          0,
                atRev:         0,
                attachmentGrp: attachmentGrpViewable
            };
            this.ipInspectInspectService.getAdhocAttachment(params).subscribe(result => {
                if (result.attachment) {
                    this.inspectionImage.set(result.attachment);
                } else {
                    this.inspectionImage.set(this.transparentImage);
                }
                this.image.set(this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, ' + this.inspectionImage()));
            });
        } else {
            this.inspectionImage.set(this.transparentImage);
            this.image.set(this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, ' + this.transparentImage));
        }
    }

    loadInspectionData () {
        this.zoom = 1;
        if (this.isCriteriaChanged()) {
            this.loadMemoTexts();
            this.resultRemarksAttachSettings.update(settings => ({...settings, attachmentGrp: this.domain.selectedCriteria().resultAttachmentGrp}));
            this.instructionAttachSettings.update(settings => ({...settings, attachmentGrp: this.domain.selectedCriteria().attachmentGrp}));
            this.getAttachmentImage(this.domain.selectedCriteria().attachmentGrpViewable);
            this.tryAutoExpandInstructions();
        }
        const current: InspectionSaveCritDTO = this.domain.selectedCriteria();
        this.previousCriteria = {
            pk: current.pk,
            critSN: current.critSN,
            critType: current.critType,
            critCode: current.critCode
        };
    }

    openInsertCriteria () {
        this.insertCriteriaObj.set({
            isBlankInstRevised: false,
            blankInstAttachRevised: false
        });
        this.updateBlankCriteria = false;
        ($(this.ipInsertCriteria().nativeElement) as any).modal('show');
    }

    insertCriteriaType ( common ) {
        if ( common == true ) {
            this.insertCriteriaObj.set({ insertCommon: true });
        } else {
            this.insertCriteriaObj.set({ insertBlank: true });
        }
    }

    changedBlankInstText() {
        this.updateBlankCriteria = true;
        this.insertCriteriaObj.update(obj => ({...obj, isBlankInstRevised: true}));
    }

    saveEditInstructionsAttachments(attachmentGrp) {
        this.updateBlankCriteria = true;
        this.insertCriteriaObj.update(obj => ({...obj, blankInstAttachRevised: true, attachmentGrp}));
    }

    insertCriteriaDone () {
        if ( this.insertCriteriaObj().commonCriteria) {
            //this.insertCriteriaObj().commonCriteria.isNewCriteriaRow = true;
            //this.inspectionData().specificCriteriaDTOList.push(this.insertCriteriaObj().commonCriteria);
            let params = {
                "ipsn":          this.inspectionData().ipRec.ipsn,
                "critCode":      this.insertCriteriaObj().commonCriteria,
                "businessUnit":  this.userData.businessUnit,
                "serialNumbers": this.inspectionData().serialList
            };
            let self = this;
            this.ipInspectInspectService.addIpCommonCriteria( params ).subscribe( data =>{
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.commonCritRequiredTools && data.commonCritRequiredTools.length > 0) {
                        this.domain.inspectDetails.update(details => {
                            if (details?.critRequiredTools) {
                                data.commonCritRequiredTools.forEach(item => {
                                    details.critRequiredTools.push(item);
                                });
                            }
                            return details;
                        });
                    }
                    this.critRequiredTools = structuredClone(this.domain.inspectDetails().critRequiredTools);
                    data.ipCrit.forEach( row =>{
                        row.passQty = 0;
                        row.failQty = 0;
                        this.domain.ipInspectInspectionGridData.update(data => {
                            const updated = [...data];
                            updated.splice(this.domain.selectedRowIndex++, 0, row);
                            return updated;
                        });
                    } );
                }
            } );
        } else if ( this.insertCriteriaObj().blankCriteria != null ) {
            let blankCriteria = {
                "critType":                     'X',
                "critDesc":                     this.insertCriteriaObj().blankCriteria,
                "critCode":                     this.domain.selectedCriteria().critCode,
                "blankCritDesc":                this.insertCriteriaObj().blankCriteria,
                "blankInstructions":            "",
                "passQty":                      0,
                "failQty":                      0,
                "isNewCriteriaRow":             true,
                "measure":                      null,
                "attribute":                    "",
                "businessUnit":                 this.domain.selectedCriteria().businessUnit,
                "instAttachmentGrp":            0,
                "intCritType":                  "N",
                "originatingBusinessUnit":      this.domain.selectedCriteria().originatingBusinessUnit,
                "resultAttachmentGrp":          0,
                "revision":                     1,
                "critRev":                      1,
                "isSuppressedCriteriaClearing": true,
                "newBlankCriteria":             true

            };
            this.saveRow( blankCriteria, true );
        } else {
            this.modifyBlankIpCriteria();
        }
    }

    modifyBlankIpCriteria() {
        let params: any = {
            "inspectionSaveCritDTO": this.domain.selectedCriteria(),
            "businessUnit":          this.userData.businessUnit
        };
        if (this.insertCriteriaObj().blankDescription) {
            params.blankCritDesc = this.insertCriteriaObj().blankDescription;
        }
        if (this.insertCriteriaObj().isBlankInstRevised) {
            params.blankInstText = this.instructionsEditMemo();
            params.blankInstChanged = true;
        }
        if (this.insertCriteriaObj().blankInstAttachRevised) {
            params.instAttachmentGrp = this.insertCriteriaObj().attachmentGrp;
        }
        this.ipInspectInspectService.modifyBlankIpCriteria(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.inspectionCriteria) {
                this.updateDmWhereUsedList();
                if (this.domain.selectedRowIndex >= 0 && this.domain.selectedRowIndex < this.domain.ipInspectInspectionGridData().length) {
                    this.domain.ipInspectInspectionGridData.update(gridData => {
                        const updated = [...gridData];
                        updated[this.domain.selectedRowIndex] = data.inspectionCriteria;
                        return updated;
                    });
                    this.inspectionData().specificCriteriaDTOList[this.domain.selectedRowIndex] = data.inspectionCriteria;
                    this.domain.selectedCriteria.set(data.inspectionCriteria);
                }
                this.loadInspectionData();
            }
        });
    }

    editCriteria ( description ) {
        if ( description == true ) {
            this.insertCriteriaObj.set({ editBlank: true });
        } else {
            this.insertCriteriaObj.set({ editInstructions: true });
            this.instructionsEditMemo.set(this.domain.selectedCriteria().instructions);
        }
    }

    findFormCommonCrit () {
        this.commonCriteriaFindForm.loadComponent().then((element)=>{
            element.showFindForm("IP",false);
        });
    }

    commonCriteriaFindFormGridClickOK ( rowData ) {
        this.insertCriteriaObj.update(obj => ({...obj, commonCriteria: rowData[0].critCode}));
    }

    updateCommonCriteria(value: string) {
        this.insertCriteriaObj.update(obj => ({...obj, commonCriteria: value}));
    }

    updateInsertBlankCriteria(value: string) {
        this.insertCriteriaObj.update(obj => ({...obj, blankCriteria: value}));
    }

    updateInsertBlankDescription(value: string) {
        this.insertCriteriaObj.update(obj => ({...obj, blankDescription: value}));
    }

    deleteCriteria () {
        let params = {
            "deleteCriteria": true,
            "businessUnit":   this.userData.businessUnit,
            "ipsn":           this.inspectionData().ipRec.ipsn,
            "numResultSn":    this.domain.selectedCriteria().numResultSn,
            "critCode":       this.domain.selectedCriteria().critCode,
            "critRev":        this.domain.selectedCriteria().critRev,
            "critSn":         this.domain.selectedCriteria().critSN,
            "critType":       this.domain.selectedCriteria().critType,
        };
        let self = this;
        this.ipInspectInspectService.ipDeleteCriteria( params ).subscribe( data =>{
            if ( data.message ) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipInspectInspectionGridData.update(gridData => {
                    const updated = [...gridData];
                    updated.splice(this.domain.selectedRowIndex, 1);
                    return updated;
                });
                for (let row of this.domain.ipInspectInspectionGridData()) {
                    this.calculatePassFailQty(row);
                }
            }
        } );
    }

    openStandardRemarks(): void {
        this.memoTextFindForm.loadComponent().then((element) => {
            const copyToAttachmentDTO: AttachmentRequestDTO = {
                "moduleType":    this.resultRemarksAttachSettings().moduleType,
                "rStatus":       "A",
                "businessUnit":  this.resultRemarksAttachSettings().businessUnit,
                "attachmentGrp": this.resultRemarksAttachSettings().attachmentGrp
            };
            element.showFindForm(false, true, copyToAttachmentDTO);
        });
    }

    memoTextFindFormGridClickOK(data: MemoTextFindFormResponse): void {
        let rowData = this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex];
        if (!rowData) {
            return;
        }
        if (data.textAction == 'P' && rowData.result) {
            rowData.result = data.memoText + "\n" + rowData.result;
        } else if (data.textAction == 'A' && rowData.result) {
            rowData.result = rowData.result + "\n" + data.memoText;
        } else {
            rowData.result = data.memoText;
        }
        this.resultEditor?.option('value', rowData.result);
        this.saveResultRemarksAttachments(data.attachmentGrp);
        this.changedMemotext();
    }

    createTimeStamp () {
        let currentTime = moment().format( "MMM DD, YYYY" ) + " at " + moment().format( "h:mm:ss A" );

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime + "\n\n";
        const editor = this.resultsCommentsTextEditor();
        if (editor) {
            editor.instance.insertText(0, timeStamp,  {});
        }
        this.changedMemotext();
    }

    saveResultRemarksAttachments ( attachmentGrp ) {
        const rowData = this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex];
        if (!rowData) {
            return;
        }
        this.dataModified(rowData);
        this.setHasChanged();
        this.resultRemarksAttachSettings.update(settings => ({...settings, attachmentGrp}));
        rowData.resultAttachmentGrp = attachmentGrp;
        this.domain.selectedCriteria.update(c => ({...c, resultAttachmentGrp: attachmentGrp}));
        this.processResultsAttachment(rowData);
    }

    processResultsAttachment ( rowData ) {
        var critList = this.domain.ipInspectInspectionGridData().filter( c =>{
            return ( c.pk === rowData.pk ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        } );
    }

    tryAutoExpandInstructions () {
        if (this.domain.ipSetup().autoExpCritInstr == 'T') {
            const editor = this.instructionsCommentsTextEditor();
            if (!editor) {
                return;
            }

            let instance : any = editor.instance;
            let quill:any = instance.getQuillInstance();
            if (quill.getLines().length > 13) {
                this.expandInstructions();
            }

        }
    }

    loadMemoTexts() {
        let params = {
            "critType":        this.domain.selectedCriteria().critType,
            "critSN":          this.domain.selectedCriteria().critSN,
            "critCode":        this.domain.selectedCriteria().critCode,
            "critRev":         this.domain.selectedCriteria().critRev,
            "businessUnit":    this.domain.selectedCriteria().originatingBusinessUnit,
            "reqCritApproval": this.domain.ipSetup().reqCritApproval,
            "memoRequestDTO":  {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedCriteria().critType == 'X' ? this.domain.selectedCriteria().blankInstructionsMTSN : this.domain.selectedCriteria().instructionsMTSN,
                "businessUnit": this.domain.selectedCriteria().originatingBusinessUnit
            }
        };

        this.tipSharedService.angularDataService.getIpInspectionDetailsMemo(params).
        pipe(map(response=>response.body)).subscribe( data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.selectedCriteria().instructions = data.memoHtml;
                this.processInstructions(this.domain.selectedCriteria());
                this.tryAutoExpandInstructions();
            }
        });
        if (this.domain.selectedCriteria() && !this.domain.selectedCriteria().isTextRevised &&
            (!this.domain.selectedCriteria().result || this.domain.selectedCriteria().result.trim() === '')) {
            this.getMemoText(this.domain.selectedCriteria().resultMtsn).then(data => {
                    if (this.domain.selectedCriteria()) {
                        // Guard: never overwrite result text that appeared after the async call was made
                        const currentResult = this.domain.selectedCriteria().result;
                        if (currentResult && currentResult.trim() !== '') {
                            return;
                        }
                        this.domain.selectedCriteria().result = data;
                        this.processResultsRemarks(this.domain.selectedCriteria());
                    }
                }).catch(err => {
                    this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }
    }

    getMemoText(mtsn) {

        if (!mtsn || mtsn == 0) {
            return new Promise<any>((resolve) => {
                resolve('');
            });
        }
        return new Promise<any>((resolve, reject) => {
            let riMemoTextRequestDTO = {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         mtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.ipInspectInspectService.getIpMemoText(riMemoTextRequestDTO).subscribe(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    resolve(data.memoHtml);
                }
            });
    });

    }

    changedMemotext () {
        if (this.resultEditor && this.domain.selectedRowIndex >= 0 && this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex]) {
            const currentEditorValue = this.resultEditor.option('value');
            this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex].result = currentEditorValue;
        }
        this.dataModified(this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex]);
        this.setHasChanged();
        // this.processResultsRemarks(rowData);
    }
 //  TODO:  doesnot use anywhere. check from SFE
    addRemainingMeasurement () {
        //get critlist to tell amount of current rows;
       // this.domain.ipInspectInspectionGridData.filter( c =>{
        //     return ( c.critCode === rowData.critCode ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        // } );
    }

    addMeasurement () {
        //Find current row
        let row = this.dataGrid().getGridInstance().getSelectedRowsData();

        // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = row[0];

        //copy the values from the current row.
        let rowIndex = this.domain.ipInspectInspectionGridData().indexOf( insertCopyRow );
        let  newRow:any = lodash.merge( {}, this.domain.ipInspectInspectionGridData()[rowIndex] ); //SHALLOW COPY the row.
        this.appendMeasurement( newRow );
        newRow.isNewMeasurement = true;
        this.calculatePassFailQty(newRow);
        this.saveRow( newRow, true ).then( ()=> {
            this.recalculateRowOrder();
        } );
    }

    addRemainingMeasureRows () {
        //Find current row
        let row = this.dataGrid().getGridInstance().getSelectedRowsData();

        // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = row[0];
        //copy the values from the current row.
        let rowIndex = this.domain.ipInspectInspectionGridData().indexOf( insertCopyRow );
        let newRow: any = lodash.merge( {}, this.domain.ipInspectInspectionGridData()[rowIndex] ); //SHALLOW COPY the row.

        //get total number of rows
        var critList = this.domain.ipInspectInspectionGridData().filter( c =>{
            return ( c.critCode === newRow.critCode ) && ( c.critSN === newRow.critSN ) && ( c.critType === newRow.critType );
        } );

        var rowList = [];
        var remainingRows = this.inspectionData().ipRec.lotQty - critList.length;
        for ( var i = 0; i < remainingRows; i++ ) {
            newRow= lodash.merge( {}, this.domain.ipInspectInspectionGridData()[rowIndex] );
            this.appendMeasurement( newRow );
            newRow.isNewMeasurement = true;
            rowList.push( newRow );
        }

        if ( rowList.length > 0 ) {
            this.saveMultiRow( rowList, true ).then( ()=> {
                this.recalculateRowOrder();
            } );
        }
    }

    appendMeasurement ( newRow ) {
        newRow.numResultSn = 0; // this will be added at the server
        newRow.attribute = "";
        newRow.measure = null;
        newRow.passQty = 0;
        newRow.failQty = 0;
        newRow.serialNumber = null;
        newRow.piece = null;
        //newRow.serialNumber = "";
        //Auto fill serial number if serial count = 1.
        if ( this.serialList ) {
            if ( this.serialList.length === 1 && this.inspectionData().ipTypeObj.requireSerialMeasurements === 'T' ) {
                newRow.serialNumber = this.serialList[0].serialNum;
            }
        }
        // if (addToGrid) {
        //     this.domain.ipInspectInspectionGridData.splice( rowIndex + 1, 0, newRow ); //Insert row into the grid after the selected row.
        //     this.recalculateRowOrder();
        // }
    }
    deleteMeasurement () {
        //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.
        //Find current row
        // let dataGrid = $('#gridContainer').dxDataGrid('instance');
        let rows = this.dataGrid().getGridInstance().getSelectedRowsData();

        let selectedRow = rows[0];
        let numRows = this.getMeasurementQtyRows( selectedRow ).numRows;
        let measurementRows = 0;
        this.domain.ipInspectInspectionGridData().forEach( c =>{
            if ( ( c.pk === selectedRow.pk ) && ( c.critSN === selectedRow.critSN ) && ( c.critType === selectedRow.critType ) ) {
                measurementRows++;
            }
        } );
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if ( measurementRows > numRows ) {
            let deleteRequest = {
                "deleteCriteria": false, //Delete row not the entire criteria.
                "businessUnit":   this.inspectionData().ipRec.businessUnit,
                "ipsn":           this.inspectionData().ipRec.ipsn,
                "numResultSn":    selectedRow.numResultSn,
                "critCode":       selectedRow.critCode,
                "critRev":        selectedRow.critRev,
                "critSn":         selectedRow.critSN,
                "critType":       selectedRow.critType
            };
            this.ipInspectInspectService.ipDeleteCriteria( deleteRequest );
            let rowIndex = this.dataGrid().getGridInstance().getRowIndexByKey(selectedRow);
            this.dataGrid().getGridInstance().deleteRow(rowIndex);
            this.dataGrid().getGridInstance().saveEditData();
            let indexes = [];
            indexes.push( rowIndex - 1 );
            this.recalculateRowOrder();
            this.dataGrid().getGridInstance().refresh();
            this.dataGrid().getGridInstance().selectRowsByIndexes(indexes);
        } else {
            let warningMessage = this.lang().ROW_CAN_NOT_BE_DELETED;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRow ( rowData, gridAdd ) {

        let saveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData().ipRec.ipsn,
            "businessUnit":        this.inspectionData().ipRec.businessUnit,
            "isCompleting":        false,
            "isSaving":            false,
            "isCriteriaRowSaving": false,
            "inspStatus":          this.inspectionData().ipRec.inspStatus,
            "qtyAccepted":         this.inspectionData().ipRec.qtyAccepted,
            "qtyRejected":         this.inspectionData().ipRec.qtyScrap,
            "qtyMrb":              this.inspectionData().ipRec.qtyMrb,
            "whoModified":         this.userData.loginId,
            //dateModified: null,
            "hostOrderNumber":     this.inspectionData().ipRec.hostOrganization,
            "ipCrit":              [],
            "serialNumbers":       this.inspectionData().serialList,
            "inspBy":              this.inspectionData().ipRec.inspBy,
            "isUpdatingOperation": true,
        };

        if ( rowData ) {
            var saveChecks = {
                "isNewCriteriaRow":             false,
                "isNewMeasurement":             false,
                "isTextRevised":                false,
                "isBlankInstRevised":           false,
                "isSuppressedCriteriaClearing": false
            };
            if ( !rowData.isNewCriteriaRow ) {
                rowData.isNewCriteriaRow = false;
            }
            if ( !rowData.isNewMeasurement ) {
                rowData.isNewMeasurement = false;
            }
            if ( !rowData.isTextRevised ) {
                rowData.isTextRevised = false;
            }
            if ( !rowData.isBlankInstRevised ) {
                rowData.isBlankInstRevised = false;
            }
            if ( !rowData.isSuppressedCriteriaClearing ) {
                rowData.isSuppressedCriteriaClearing = false;
            }

            this.processResultsRemarks( rowData );

            saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

            rowData = lodash.merge( {}, saveChecks, rowData ); //set some defaults.
            saveInspectionRowRequestDTO.ipCrit.push( rowData );
        }
        //$log.info('this.rowDelta', this.rowDelta); //could be useful
        return firstValueFrom(this.ipInspectInspectService.ipInspectionSave( saveInspectionRowRequestDTO )).then( result =>{
            if (result.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.updateDmWhereUsedList();
                saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                if ( rowData && !gridAdd ) {
                    if ( lodash.isArray( result.ipCrit ) ) {
                        this.inspectionData().specificCriteriaDTOList.push(result.ipCrit[0]);
                        lodash.merge( rowData, result.ipCrit[0] );
                    }
                } else if (rowData && gridAdd) {
                    if ( lodash.isArray( result.ipCrit ) ) {
                        this.domain.ipInspectInspectionGridData.update(data => [...data, result.ipCrit[0]]);
                        lodash.merge( rowData, result.ipCrit[0] );
                    }
                }
                rowData.isSuppressedCriteriaClearing = false;
                lodash.merge( rowData, saveChecks ); //Reset criteria save state.
                this.domain.setFlagChange( false );
                this.unlockIP( false );
                this.resetSaveChecks();
                //super.ipDataWasSaved();
            }
        } );
    }

     saveMultiRow ( rowData, gridAdd ) : Promise<void> {
        // DEBUGGER #1: Entry point for save operation

        // Set flag to prevent getData() race condition
        this.saveInProgress = true;
        return TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
        let saveInspectionRowRequestDTO: SaveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData().ipRec.ipsn,
            "businessUnit":        this.inspectionData().ipRec.businessUnit,
            "isCompleting":        false,
            "isSaving":            false,
            "isCriteriaRowSaving": false,
            "inspStatus":          this.inspectionData().ipRec.inspStatus,
            "qtyAccepted":         this.inspectionData().ipRec.qtyAccepted,
            "qtyRejected":         this.inspectionData().ipRec.qtyScrap,
            "qtyMrb":              this.inspectionData().ipRec.qtyMrb,
            "whoModified":         this.userData.loginId,
            //dateModified: null,
            "hostOrderNumber":     this.inspectionData().ipRec.hostOrganization,
            "ipCrit":              [],
            "serialNumbers":       this.inspectionData().serialList,
            "inspBy":              this.inspectionData().ipRec.inspBy,
            "isUpdatingOperation": true
        };

        if(this.domain.editClosedComment) {
            saveInspectionRowRequestDTO.editClosedComment = structuredClone(this.domain.editClosedComment);
            this.domain.editClosedComment = "";
        }

        let findingPopulatedWithoutAction = false;
            let originalGridRowReferences: InspectionSaveCritDTO[] = [];
            for (let i = 0; i < rowData.length; i++) {
                originalGridRowReferences.push(rowData[i]);
            }

        for ( let i = 0;i < rowData.length; i++ ) {
            if (rowData[i].findingCode && rowData[i].findingCode !== "" && !rowData[i].actionCode) {
                findingPopulatedWithoutAction = true;
                break;
            }
            if ( rowData[i] ) {
                var saveChecks = {
                    "isNewCriteriaRow":             false,
                    "isNewMeasurement":             false,
                    "isTextRevised":                false,
                    "isBlankInstRevised":           false,
                        "isSuppressedCriteriaClearing": false,
                        "isCriteriaDataModified":       false
                };
                if ( !rowData[i].isNewCriteriaRow ) {
                    rowData[i].isNewCriteriaRow = false;
                }
                if ( !rowData[i].isNewMeasurement ) {
                    rowData[i].isNewMeasurement = false;
                }
                if ( !rowData[i].isTextRevised ) {
                    rowData[i].isTextRevised = false;
                }
                if ( !rowData[i].isBlankInstRevised ) {
                    rowData[i].isBlankInstRevised = false;
                }
                if ( !rowData[i].isSuppressedCriteriaClearing ) {
                    rowData[i].isSuppressedCriteriaClearing = false;
                }

                this.processResultsRemarks( rowData[i] );

                saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

                rowData[i] = lodash.merge( {}, saveChecks, rowData[i] ); //set some defaults.
                saveInspectionRowRequestDTO.ipCrit.push( rowData[i] );
            }
            //$log.info('this.rowDelta', this.rowDelta); //could be useful
        }

        if (findingPopulatedWithoutAction) {
            let message = this.lang().PLEASE_ENTER_ACTION;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.saveInProgress = false; // Clear flag on validation error
                return Promise.reject();
        } else {
                // DEBUGGER #2: Right before API call - inspect saveInspectionRowRequestDTO

                return firstValueFrom( this.ipInspectInspectService.ipInspectionSave( saveInspectionRowRequestDTO )).then( result =>{
                    // DEBUGGER #3: API response received - inspect result

                    if (result.message) {
                    let warningMessage = this.getVariMessage(result.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.saveInProgress = false; // Clear flag on server error
                        return Promise.reject();
                } else {
                    this.updateDmWhereUsedList();
                    saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                    if (gridAdd) {
                        if ( lodash.isArray( result.ipCrit ) ) {
                            for (let i = 0; i < result.ipCrit.length; i++) {
                                this.domain.ipInspectInspectionGridData.update(data => [...data, result.ipCrit[i]]);
                                lodash.merge( rowData, result.ipCrit[i] );
                            }
                        }
                    }
                        if (rowData && originalGridRowReferences) {
                        if (lodash.isArray(result.ipCrit)) {
                                // DEBUGGER #4: Before merge loop - inspect data to be merged

                                for (let i = 0; i < result.ipCrit.length && i < originalGridRowReferences.length; i++) {
                                    // DEBUGGER #5: Inside merge loop for each row
                                    if (i === 0 || i === result.ipCrit.length - 1) {
                                        // Only break on first and last iteration to avoid too many breaks
                                    }

                                    // Defensive: Preserve critical fields before merge
                                    const originalMeasure = originalGridRowReferences[i].measure;
                                    const originalNumResultSn = originalGridRowReferences[i].numResultSn;
                                    const originalAttribute = originalGridRowReferences[i].attribute;
                                    const originalResult = originalGridRowReferences[i].result;

                                    lodash.merge(originalGridRowReferences[i], result.ipCrit[i]);

                                    // Defensive: Restore result text if server returned null/empty
                                    if (originalResult && !result.ipCrit[i].result) {
                                        console.warn('[IP Save] Preserving result text - server response cleared it for row', i);
                                        originalGridRowReferences[i].result = originalResult;
                                    }
                                    // Defensive: Restore measure if response is missing it
                                    if (originalMeasure != null && result.ipCrit[i].measure == null) {
                                        console.warn('[IP Save] Preserving local measure value - server response missing it for row', i);
                                        originalGridRowReferences[i].measure = originalMeasure;
                                    }
                                    // Defensive: Restore numResultSn if response is missing it
                                    if (originalNumResultSn != null && result.ipCrit[i].numResultSn == null) {
                                        console.warn('[IP Save] Preserving numResultSn - server response missing it for row', i);
                                        originalGridRowReferences[i].numResultSn = originalNumResultSn;
                                    }
                                    // Defensive: Restore attribute if response is missing it
                                    if (originalAttribute != null && result.ipCrit[i].attribute == null) {
                                        console.warn('[IP Save] Preserving attribute value - server response missing it for row', i);
                                        originalGridRowReferences[i].attribute = originalAttribute;
                                    }

                                    // Reset save state flags - row is now persisted
                                    originalGridRowReferences[i].isNewCriteriaRow = false;
                                    originalGridRowReferences[i].isNewMeasurement = false;
                                    originalGridRowReferences[i].isTextRevised = false;
                                    originalGridRowReferences[i].isBlankInstRevised = false;
                                    originalGridRowReferences[i].isSuppressedCriteriaClearing = false;
                                    originalGridRowReferences[i].isCriteriaDataModified = false;
                            }
                            
                                this.inspectionData().specificCriteriaDTOList = lodash.cloneDeep(this.domain.ipInspectInspectionGridData());
                                this.domain.inspectDetails().specificCriteriaDTOList = lodash.cloneDeep(this.domain.ipInspectInspectionGridData());


                                // COMMENTED OUT: Cache tracking removed - no longer needed
                                // Grid now always uses fresh data from parent on activate()
                                // this.domain.currentGridRecordPk = this.inspectionData.ipRec ? this.inspectionData.ipRec.ipRecordPk : null;
                            }
                        let milStd1916Message = "";
                        if (result.criterionFailedCritList && result.criterionFailedCritList.length > 0) {
                            milStd1916Message = (this.lang().K_OR_F_FAILURE_1916.replace("%1%", result.criterionFailedCritList.toString()).concat("\n"));
                        }
                        if (result.failedCritList && result.failedCritList.length > 0) {
                            if (milStd1916Message.length > 0) {
                                milStd1916Message = milStd1916Message.concat(this.lang().FAILED_CRITERIA_1916.replace("%1%", result.failedCritList.toString()).concat("\n"));
                            } else {
                                milStd1916Message = (this.lang().FAILED_CRITERIA_1916.replace("%1%", result.failedCritList.toString()).concat("\n"));
                            }
                        }
                        if (result.passedCritList && result.passedCritList.length > 0) {
                            if (milStd1916Message.length > 0) {
                                milStd1916Message = milStd1916Message.concat(this.lang().FAILED_CRITERIA_UNDONE_1916.replace("%1%", result.passedCritList.toString()).concat("\n"));
                            } else {
                                milStd1916Message = (this.lang().FAILED_CRITERIA_UNDONE_1916.replace("%1%", result.passedCritList.toString()).concat("\n"));
                            }
                        }
                        if (milStd1916Message.length > 0) {
                            this.tipSharedService.messageDialogBoxService.show(milStd1916Message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                    this.domain.setFlagChange(false);
                    this.unlockIP( false );
                    this.resetSaveChecks();
                    this.isInAutoAcceptMode = false;

                        // Mark save as complete to allow getData() after 500ms delay
                        this.saveInProgress = false;
                        this.lastSaveTime = Date.now();

                    return Promise.resolve();
                    }
                }).catch(error => {
                    // Ensure flag is cleared on any error
                    this.saveInProgress = false;
                    console.error('[IP Inspection] Save failed, clearing saveInProgress flag', error);
                    throw error;
                });
            }
        }).catch(error => {
            // Ensure flag is cleared on attachment save error
            this.saveInProgress = false;
            console.error('[IP Inspection] Attachment save failed, clearing saveInProgress flag', error);
            throw error;
        });
    }

    /**
     * Smart merge that preserves modified rows when fresh data arrives from server.
     * This prevents data loss when getData() is called and overwrites local changes.
     * @param freshData Data from server
     * @param existingData Current grid data
     * @returns Merged data with preserved modifications
     */
    private mergePreserveModified(freshData: InspectionCriteriaDTO[],
                                   existingData: InspectionCriteriaDTO[]): InspectionCriteriaDTO[] {
        if (!existingData || existingData.length === 0) {
            return freshData;
        }

        // Create map of modified rows to preserve
        const modifiedMap = new Map<string, InspectionCriteriaDTO>();
        existingData.forEach(row => {
            if (row['isCriteriaDataModified']) {
                const key = `${row.pk}_${row.critSN}_${row.numResultSn || 0}`;
                modifiedMap.set(key, row);
            }
        });
        if (modifiedMap.size === 0) {
            // No modified rows, return fresh data as-is
            return freshData;
        }

        // Merge fresh data with preserved modified rows
        freshData.forEach(freshRow => {
            const key = `${freshRow.pk}_${freshRow.critSN}_${freshRow.numResultSn || 0}`;
            const modifiedRow = modifiedMap.get(key);
            if (modifiedRow) {
                // Preserve modified fields from local copy
                freshRow.measure = modifiedRow.measure;
                freshRow.attribute = modifiedRow.attribute;
                freshRow.passQty = modifiedRow.passQty;
                freshRow.failQty = modifiedRow.failQty;
                freshRow['isCriteriaDataModified'] = true;
            }
        });

        return freshData;
    }

    resetToOrig () {
        this.unlockIP( false );
        this.setFlagChange( false );
        this.getData();
    }

    recalculateRowOrder () {
        this.domain.ipInspectInspectionGridData.update(data => {
            const updated = [...data];
            for (let i = 0; i < updated.length; i++) {
                updated[i].rowOrder = i + 1;
            }
            return updated;
        });
    }

    getMeasurementQtyRows ( criteria ) {
        let preLoad = "";
        if ( criteria.preloadQtyType ) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = criteria.sampleSize < 1 ? 1 : criteria.sampleSize;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch ( preLoad ) {
            case "1":
                numRows = ( this.inspectionData().ipRec.isSerialized === 'T' ) ? sampleSize : 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
        }
        if ( numRows < 1 ) {
            numRows = 1;
        }
        let response = {
            "numRows":      numRows,
            "rowsPerPiece": rpp //For looping, to count pieces.
        };
        return response;
    }

    processResultsRemarks ( rowData ) {
        rowData.isTextRevised = true;
        //set text to all other criteria lines?  Work around for master/detail issue.
        let  critList = this.domain.ipInspectInspectionGridData().filter( c =>{
            return ( c.pk === rowData.pk ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.result = rowData.result;
            e.isTextRevised = true;
        } );
    }

    resetSaveChecks () {
        // TFS-2559328: Apply RI pattern - NEVER replace live data with backup after save
        // RI backs up: originalCriteriaGridData = cloneDeep(RICriteriaListData) [line 2821]
        // RI NEVER does: RICriteriaListData = originalCriteriaGridData (would destroy live edits!)
        // IP already backed up at line 2043: specificCriteriaDTOList = cloneDeep(ipInspectInspectionGridData)
        // So DON'T replace ipInspectInspectionGridData here - it has the correct saved data!
        // REMOVED: this.domain.ipInspectInspectionGridData = this.inspectionData.specificCriteriaDTOList;
        this.ipInspectInspectionGridDataCopy = lodash.cloneDeep(this.domain.ipInspectInspectionGridData());
        this.domain.ipInspectInspectionGridData.update(data => {
            const updated = [...data];
            for ( var i = 0; i < updated.length; i++ ) {
                var saveChecks = {
                    "isNewCriteriaRow":             false,
                    "isNewMeasurement":             false,
                    "isTextRevised":                false,
                    "isBlankInstRevised":           false,
                    "isSuppressedCriteriaClearing": false,
                    "isCriteriaDataModified":       false
                };
                updated[i] = lodash.merge(updated[i], saveChecks);
            }
            return updated;
        });
    }

    manageRows () {
        if (this.domain.selectedCriteria().critIs100PctRequired == "T") {
            let message = this.lang().MANAGE_ROWS_FAILED_CRITERIA_1916.replace( "%1%", this.domain.selectedCriteria().critCode );
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.addRemainingMeasureRows();
                }
            });
        } else {
            ($(this.ipInspectManageRows().nativeElement) as any).modal('show');
        }
    }

    saveRecordRow () {
        let saveDefer = this.saveRow( this.domain.selectedCriteria() , null);
        saveDefer.then( () => {
            this.setFlagChange( false );
            this.unlockIP( false );
        } );
    }

    drilldownRevisedBy ( index ) {
        let datagrid = this.faiDataGrid()?.getGridInstance();
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.infoDrillDown.loadComponent().then(component => {
                    component.showInfoDrilldown("IP", {
                        drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                        drilldownValue: data.whoModified,
                        businessUnit: this.userData.businessUnit
                    } );
                });
            } );
        }
    }

    drilldownReviewedBy ( index ) {
        let datagrid = this.faiDataGrid()?.getGridInstance();
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.infoDrillDown.loadComponent().then(component => {
                    component.showInfoDrilldown("IP", {
                        drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                        drilldownValue: data.reviewedBy,
                        businessUnit: this.userData.businessUnit
                    } );
                });
            } );
        }
    }

    drilldownCompletedBy ( index ) {
        let datagrid = this.faiDataGrid()?.getGridInstance();
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.infoDrillDown.loadComponent().then(component => {
                    component.showInfoDrilldown("IP", {
                        drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                        drilldownValue: data.completedBy,
                        businessUnit: this.userData.businessUnit
                    } );
                });
            } );
        }
    }

    isSerialPiecePairMember(array, pair) {
        for (let i = 0; i < array.length; i++) {
            if (array[i].serialNumber == pair.serialNumber && array[i].piece == pair.piece) {
                return true;
            }
        }
        return false;
    }

    removeSerialPiecePairFromArray(array, pair) {
        for (let i = 0; i < array.length; i++) {
            if (array[i].serialNumber == pair.serialNumber && array[i].piece == pair.piece) {
                array.splice(i, 1);
                break;
            }
        }
    }

    handleKeys(e, args) {
        let selKey = e.component.getSelectedRowKeys();
        e.component.saveEditData().done(() => {
            if (selKey.length) {
                var currentKey = selKey[0];
                var index = e.component.getRowIndexByKey(currentKey);
                if (args.event.keyCode == 38) {
                    e.component.cancelEditData();
                    index--;
                } else if (args.event.keyCode == 40 || args.event.keyCode == 13) {
                    e.component.cancelEditData();
                    index++;
                }
                if (index >= 0 && index < e.component.totalCount()) {
                        e.component.beginUpdate();
                        e.component.selectRowsByIndexes([ index ]);
                        e.component.focus(e.component.getCellElement(index, e.dataField));
                        if (e.dataField == 'measure' && e.row.data.measurementType == 'V') {
                            e.component.editCell(index, e.dataField);
                        } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                            let overrideNoEdit = false;
                            if (this.userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus == 'T') {
                                let statusCode = e.row.data.operationStatus;
                                let opStatus = this.inspectionData().gOperationStatusList.find(item => {
                                    return item.statusCode == statusCode;
                                });
                                if (opStatus && opStatus.suppressCriteriaMeasureRi == 'T') {
                                    overrideNoEdit = true;
                                }
                            }
                            if (!((e.row.data.measurementType === 'V' || (e.row.data.measurementType === 'A' && (this.countResultRows(e.row.data.pk) != 1 || e.row.data.sampleSize <= 1)))
                                && !overrideNoEdit)) {
                                e.component.editCell(index, e.dataField);
                            }
                        }
                        e.component.endUpdate();

                }
            }
        });
        args.event.preventDefault();
        args.event.stopPropagation();
    }

    calculatePassFailQty(data) {
        if (data.critType == "X") {
            if (data.attribute == "PASS") {
                data.passQty = 1;
                data.failQty = 0;
            } else if (data.attribute == "FAIL") {
                data.passQty = 0;
                data.failQty = 1;
            } else {
                data.passQty = 0;
                data.failQty = 0;
            }
        } else if (data.measurementType == "V") {
            //Variable Actual
            let dupRows = [];
            for (let i = 0; i < this.domain.ipInspectInspectionGridData().length; i++) {
                if (this.domain.ipInspectInspectionGridData()[i].pk == data.pk) {
                    dupRows.push(this.domain.ipInspectInspectionGridData()[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    if ((data.measure != null || data.dataCollection || data.dateCapture) && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.toleranceType, data.validateAlphanumVal, data.alphaNumericTarget, data.dataCollection, data.dateCapture)) {
                        data.isMeasurementFailed = false;
                    } else if (data.measure != null || (data.validateAlphanumVal == 'T' && data.dataCollection)) {
                        data.isMeasurementFailed = true;
                    }
                    for (let j = 0; j < dupRows.length; j++) {
                        if ((dupRows[j].measure != null || dupRows[j].dataCollection || dupRows[j].dateCapture) && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].toleranceType, dupRows[j].validateAlphanumVal, dupRows[j].alphaNumericTarget, dupRows[j].dataCollection, dupRows[j].dateCapture)) {
                            multiComplete++;
                        } else if (dupRows[j].measure != null || (dupRows[j].validateAlphanumVal == 'T' && dupRows[j].dataCollection)) {
                            multiFailed++;
                        }
                    }
                    data.passQty = multiComplete;
                    data.failQty = multiFailed;
                } else { //multiple rows per piece
                    let passes = [];
                    let failures = [];
                    for (let j = 0; j < dupRows.length; j++) {
                        let pair = {
                            "serialNumber": dupRows[j].serialNumber,
                            "piece":        dupRows[j].piece
                        };
                        if ((dupRows[j].measure != null || dupRows[j].dataCollection || dupRows[j].dateCapture) && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].toleranceType, dupRows[j].validateAlphanumVal, dupRows[j].alphaNumericTarget, dupRows[j].dataCollection, dupRows[j].dateCapture)) {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].measure != null || (dupRows[j].validateAlphanumVal == 'T' && dupRows[j].dataCollection)) {
                            dupRows[j].isMeasurementFailed = true;
                            if (this.isSerialPiecePairMember(passes, pair)) {
                                this.removeSerialPiecePairFromArray(passes, pair);
                            }
                            if (!this.isSerialPiecePairMember(failures, pair)) {
                                failures.push(pair);
                            }
                        } else {
                            dupRows[j].isMeasurementFailed = false;
                        }
                    }
                    data.passQty = passes.length;
                    data.failQty = failures.length;
                }
            } else { //one row per criteria
                if ((data.measure != null || data.dataCollection || data.dateCapture) && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.toleranceType, data.validateAlphanumVal, data.alphaNumericTarget, data.dataCollection, data.dateCapture)) {
                    data.passQty = data.sampleSize;
                    data.failQty = 0;
                    data.isMeasurementFailed = false;
                } else if ((data.toleranceType == 'A' && !data.dataCollection) || (data.toleranceType == 'K' && !data.dateCapture)) {
                    data.passQty = 0;
                    data.failQty = 0;
                    data.isMeasurementFailed = false;
                } else if (data.measure != null || (data.validateAlphanumVal == 'T' && data.dataCollection)) {
                    data.passQty = 0;
                    data.failQty = data.sampleSize;
                    data.isMeasurementFailed = true;
                }
            }
        } else if (data.measurementType == "A") {
            //Pass/Fail
            let dupRows = [];
            for (let i = 0; i < this.domain.ipInspectInspectionGridData().length;i++) {
                if (this.domain.ipInspectInspectionGridData()[i].pk == data.pk) {
                    dupRows.push(this.domain.ipInspectInspectionGridData()[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    for (let j = 0; j < dupRows.length; j++) {
                        if (dupRows[j].attribute == "PASS") {
                            multiComplete++;
                        } else if (dupRows[j].attribute == "FAIL") {
                            multiFailed++;
                        }
                    }
                    data.passQty = multiComplete;
                    data.failQty = multiFailed;
                } else { //multiple rows per piece
                    let passes = [];
                    let failures = [];
                    for (let j = 0; j < dupRows.length; j++) {
                        let pair = {
                            "serialNumber": dupRows[j].serialNumber,
                            "piece":        dupRows[j].piece
                        };
                        if (dupRows[j].attribute == "PASS") {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].attribute == "FAIL") {
                            dupRows[j].isMeasurementFailed = true;
                            if (this.isSerialPiecePairMember(passes, pair)) {
                                this.removeSerialPiecePairFromArray(passes, pair);
                            }
                            if (!this.isSerialPiecePairMember(failures, pair)) {
                                failures.push(pair);
                            }
                        } else {
                            dupRows[j].isMeasurementFailed = false;
                        }
                    }
                    data.passQty = passes.length;
                    data.failQty = failures.length;
                }
            } else { //one row per criteria
                if (data.attribute == "PASS") {
                    data.passQty = data.sampleSize;
                    data.failQty = 0;
                } else if (data.attribute == "FAIL") {
                    data.passQty = 0;
                    data.failQty = data.sampleSize;
                } else {
                    data.passQty = 0;
                    data.failQty = 0;
                }
            }
        }
        let differ = false;
        this.domain.ipInspectInspectionGridData.update(gridData => {
            const updated = [...gridData];
            for (let c = 0; c < updated.length; c++) {
                if (updated[c].pk == data.pk) {
                    if (updated[c].passQty != data.passQty) {
                        differ = true;
                    }
                    updated[c].passQty = data.passQty;
                    if (updated[c].failQty != data.failQty) {
                        differ = true;
                    }
                    updated[c].failQty = data.failQty;
                }
            }
            return updated;
        });
        for (let c = 0; c < this.domain.ipInspectInspectionGridData().length; c++) {
            if (this.domain.ipInspectInspectionGridData()[c].pk == data.pk) {
                this.criteriaStatusUpdate(this.domain.ipInspectInspectionGridData()[c]);
                this.attributeUpdate(this.domain.ipInspectInspectionGridData()[c]);
            }
        }
        if (differ) {
            this.setHasChanged();
            this.dataModified(data);
        }
    }

    // calculatePassFailQty(data) {
    //     //Variable Actual
    //     if (data.measurementType == "V") {
    //         let dupRows = [];
    //         for (let i = 0; i < this.domain.ipInspectInspectionGridData.length;i++) {
    //             if (this.domain.ipInspectInspectionGridData[i].critCode == data.critCode) {
    //                 dupRows.push(this.domain.ipInspectInspectionGridData[i]);
    //             }
    //         }
    //         if (dupRows.length > 1) {
    //             //one row per piece
    //             if (dupRows.length == data.sampleSize) {
    //                 let multiComplete = 0;
    //                 let multiFailed = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].measure != null && this.isMeasurementPass(dupRows[i].measure, dupRows[i].specMin, dupRows[i].specMax, dupRows[i].toleranceType) ) {
    //                         multiComplete++;
    //                         data.isMesurementFailed = false;
    //                     } else if (dupRows[i].measure != null) {
    //                         multiFailed++;
    //                         data.isMesurementFailed = true;
    //                         // this.setFailedMeasurementToRed(dupRows[i]);
    //                     }
    //                 }
    //                 data.passQty = multiComplete;
    //                 data.failQty = multiFailed;
    //             }
    //             //multiple rows per piece
    //             else {
    //                 let totalDone = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].serialNumber == data.serialNumber && dupRows[i].piece == data.piece && dupRows[i].measure != null) {
    //                         totalDone++;
    //                     }
    //                 }
    //                 if (totalDone < 2) {
    //                     if (data.measure != null && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.toleranceType) ) {
    //                         data.passQty++;
    //                         data.isMesurementFailed = false;
    //                     } else if (data.measure != null) {
    //                         data.failQty++;
    //                         data.isMesurementFailed = true;
    //                         // this.setFailedMeasurementToRed(data);
    //                     }
    //                 }
    //             }
    //         }
    //         //one row per criteria
    //         else {
    //             if (data.measure >= data.specMin && data.measure <= data.specMax) {
    //                 data.passQty = data.sampleSize;
    //                 data.failQty = 0;
    //                 data.isMesurementFailed = false;
    //             } else {
    //                 data.passQty = 0;
    //                 data.failQty = data.sampleSize;
    //                 data.isMesurementFailed = true;
    //                 // this.setFailedMeasurementToRed(data);
    //             }
    //         }
    //     }

    //     //Pass/Fail
    //     if (data.measurementType == "A") {
    //         let dupRows = [];
    //         for (let i = 0; i < this.domain.ipInspectInspectionGridData.length;i++) {
    //             if (this.domain.ipInspectInspectionGridData[i].critCode == data.critCode) {
    //                 dupRows.push(this.domain.ipInspectInspectionGridData[i]);
    //             }
    //         }
    //         if (dupRows.length > 1) {
    //             //one row per piece
    //             if (dupRows.length == data.sampleSize) {
    //                 let multiComplete = 0;
    //                 let multiFailed = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].attribute == "PASS") {
    //                         multiComplete++;
    //                     } else if (dupRows[i].attribute == "FAIL") {
    //                         multiFailed++;
    //                     }
    //                 }
    //                 data.passQty = multiComplete;
    //                 data.failQty = multiFailed;
    //             }
    //             //multiple rows per piece
    //             else {
    //                 let totalDone = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].serialNumber == data.serialNumber && dupRows[i].piece == data.piece && dupRows[i].attribute != null) {
    //                         totalDone++;
    //                     }
    //                 }
    //                 if (totalDone < 2) {
    //                     if (data.attribute == "PASS") {
    //                         data.passQty++;
    //                     } else if (data.attribute == "FAIL") {
    //                         data.failQty++;
    //                     }
    //                 }
    //             }
    //         }
    //         //one row per criteria
    //         else {
    //             if (data.attribute == "PASS") {
    //                 data.passQty = data.sampleSize;
    //                 data.failQty = 0;
    //             } else if (data.attribute == "FAIL") {
    //                 data.passQty = 0;
    //                 data.failQty = data.sampleSize;
    //             } else {
    //                 data.passQty = 0;
    //                 data.failQty = 0;
    //             }
    //         }
    //     }

    //     for ( let c = 0; c < this.domain.ipInspectInspectionGridData.length; c++ ) {
    //         if ( this.domain.ipInspectInspectionGridData[c].critCode == data.critCode ) {
    //             this.domain.ipInspectInspectionGridData[c].passQty = data.passQty;
    //             this.domain.ipInspectInspectionGridData[c].failQty = data.failQty;
    //         }
    //     }
    // }

    // isMeasurementPass(measure, specMin, specMax, toleranceType) {
    //     let measurementPass = true;
    //     if (toleranceType == null) {
    //         toleranceType = "T"; //JPC - Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
    //     }
    //     switch (toleranceType.toUpperCase()) {
    //         case "B":
    //         case "U":
    //         case "M": // Strict
    //             measurementPass = ((specMin <= measure) && (measure <= specMax));
    //             break;
    //         case "N": //Min only
    //             measurementPass = (measure >= specMin);
    //             break;
    //         case "X": //Max only
    //             measurementPass = (measure <= specMax);
    //             break;
    //         case "T":
    //         case "D":
    //             measurementPass = true;
    //             break;
    //         default:
    //             $log.warn("Unknown Tolernace type when evaluating new measurement.");
    //     }
    //     return measurementPass;
    // }

    // setFailedMeasurementToRed(rowData) {
    //     let dataGrid = getGridInstance( this.ipInspectInspectionGridContainer );
    //     let rowIndex = dataGrid.getRowIndexByKey( rowData );
    //     if ( dataGrid.getCellElement( rowIndex, 'measure' ) ) {
    //         dataGrid.getCellElement( rowIndex, 'measure' ).addClass( "tip-red-background" );
    //     }
    // }

    expandIPInspectGrid() {
        this.dataGrid()?. getGridInstance().option('height', 750);
    }

    shrinkIPInspectGrid() {
        this.dataGrid()?. getGridInstance().option('height', 500);
    }

    openAssetNumberFindForm() {
        if (!this.toolNumEntry.toolBeingValidated) {
            this.assetNumberFindForm.loadComponent().then((element)=>{
               element.showFindForm(false,null,null);
            });
        }
    }

    assetNumberFindFormGridClickOK(dataList) {
        if (dataList && dataList.length > 0) {
            this.toolNumEntry.toolNum = dataList[0].toolNum;
        }

    }

    importIpCriteriaResults() {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadCriteriaResultsFile()" );
            inputElem.setAttribute( "accept", ".qif, .xml" );

            var self = this;
            inputElem.addEventListener( 'change', ( evt ) => {
                var selectedFiles = evt.target.files;
                var fileRef = selectedFiles[0];
                this.uploadCriteriaResultsFile(fileRef);
                evt.target.value = null;
            }, false );
        }
        inputElem.click();
    }

    uploadCriteriaResultsFile(file) {
        let saveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData().ipRec.ipsn,
            "businessUnit":        this.inspectionData().ipRec.businessUnit,
            "isCompleting":        false,
            "isSaving":            false,
            "isCriteriaRowSaving": false,
            "inspStatus":          this.inspectionData().ipRec.inspStatus,
            "qtyAccepted":         this.inspectionData().ipRec.qtyAccepted,
            "qtyRejected":         this.inspectionData().ipRec.qtyScrap,
            "qtyMrb":              this.inspectionData().ipRec.qtyMrb,
            "whoModified":         this.userData.loginId,
            "hostOrderNumber":     this.inspectionData().ipRec.hostOrganization,
            "ipCrit":              [],
            "serialNumbers":       this.inspectionData().serialList,
            "inspBy":              this.inspectionData().ipRec.inspBy,
            "isUpdatingOperation": true,
        };

        if ( !file ) {
            return;
        }
        var reader = new FileReader();
        reader.onload = (e) => {
            var xmlData = e.target.result;
            let params: QIFUploadDTO = {
                "businessUnit":   this.userData.businessUnit,
                "loginId":        this.userData.loginId,
                "xmlString":      xmlData as string,
                "inspectionData": saveInspectionRowRequestDTO
            };
            let self = this;
            this.tipSharedService.angularDataService.uploadIpCriteriaResults(params).
            pipe(map(response=>response.body)).subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", file.name);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.getData();
                }
            });
        };
        reader.readAsText(file);
    }

    showWarningMessage(msg, decision) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    getCustomDataCalcGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["IDENTIFIER"]
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["TEST_NAME"]
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang["FINAL"],
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["VALUE_DESCRIPTION"]
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang["VARIABLE_ACTUAL"],
                "cellTemplate":  ( cellElement, options ) => {
                    const container = $(cellElement);
                    container[0].innerText = Number(options.data.measure).toFixed(options.data.minimumDecimalPrecision);
                    if ( options.data.retrievalMethod == 'Formula' ) {
                        container.addClass('readonly');
                    } else {
                        container.addClass('tip-yellow-background');
                    }
                    if (options.data.toleranceMin && options.data.toleranceMax) {
                        if (options.data.measure) {
                            let measureVar = options.data.measure ? Number(options.data.measure) : 0;
                            let minVar = Number(options.data.toleranceMin);
                            let maxVar = Number(options.data.toleranceMax);
                            if (measureVar >= minVar
                                && measureVar <= maxVar) {
                                container.addClass('tip-green-background');
                            } else {
                                container.addClass('tip-red-background');
                            }
                        } else  {
                            if (options.data.retrievalMethod != 'Formula') {
                                container.addClass('tip-yellow-background');
                            }
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    "retrievalMethod",
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["RETRIEVAL_METHOD"],
                "lookup":       {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "Method",
                    "displayExpr": "Method"
                },
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'deviceId',
            //     "caption":   lang.DEVICE_ID
            // },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["TOLERANCE_MIN"]
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["TOLERANCE_MAX"]
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "caption":      lang["FORMULA"],
                "cssClass":     'readonly',
                "allowEditing": false,
                "minWidth":     300
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.customDataCalcGridContainer);
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        // gridConfig['bindingOptions'] = {
        //     "dataSource":            'vm.results',
        //     'editing.allowUpdating': 'vm.gridcanedit'
        // };
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig['editing'] =  {
            "mode": 'cell',
            "allowUpdating": true
        };
        gridConfig.onContentReady = ( e ) => {
            this.customDataCalcGridInstance = e.component;
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.rowIndex ]);
                if (e.row.data.retrievalMethod == "Formula") {
                    if (e.dataField == "measure") {
                        e.editorOptions.readOnly = true;
                    }
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
        };

        gridConfig['onRowUpdated'] = (e) => {
            this.editCustomDataRow = true;
            this.evaluateFormula();
        };

        return gridConfig;
    }

    cancelCustomDataChanges() {
        this.customDataCalcGridData.set(structuredClone(this.currentCustomGrid));
        this.editCustomDataRow = false;
    }

    showWarnForToleranceOutOfRange() {
        let rows = this.dataGrid().getGridInstance().getSelectedRowsData();

        for (let index = 0; index < this.customDataCalcGridData().length ; index++) {
            let row = this.customDataCalcGridData()[index];
            if (row.measure && row.toleranceMin && row.toleranceMax) {
                if (Number(row.measure) < Number(row.toleranceMin) || Number(row.measure) > Number(row.toleranceMax)) {
                    let warningMessage = this.lang().ONE_OR_MORE_CUSTOM_DATA_CALCULATIONS_ARE_NOT_WITHIN_TOLERANCE;
                    warningMessage = warningMessage.replace("%1%", rows[0].critCode);
                    return this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(res => res == this.enums.MESSAGE_DIALOG_BOX.OK).then(()=>{
                            return Promise.resolve(false);
                        })
                }
            }
        }
        return Promise.resolve(true);
    }

    saveCustomDataChanges() {
        this.showWarnForToleranceOutOfRange().then(continueSaving => {
            if (continueSaving) {
                this.customDataGrid()?.getGridInstance().saveEditData().then(() => {
                    this.saveCustomDataToDb();
                });
            }
        });
    }

    saveCustomDataToDb() {
        let rows = this.dataGrid().getGridInstance().getSelectedRowsData();

        let customDataCalc: any = {};
        customDataCalc.customGrid = this.customDataCalcGridData();
        let gridString = JSON.stringify(customDataCalc);
        let ipNumCustomDataCalc = this.currentIpNumCustomData ? this.currentIpNumCustomData : null;
        if (ipNumCustomDataCalc) {
            ipNumCustomDataCalc.customDataCalc = gridString;
        }
        let params = {
            "ipNumCustDataCalc": ipNumCustomDataCalc,
            "businessUnit":      this.userData.businessUnit
        };
        this.ipInspectInspectService.saveIpNumCustomDataCalcHist(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentIpNumCustomData = data.ipNumCustDataCalcHist;
                let customData = data.ipNumCustDataCalcHist.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                var i = 0;
                if (gridData && gridData.length > 0) {
                    gridData.sort((a, b)=>{
                        if (a.displayOrder < b.displayOrder) {
                            return -1;
                        }
                        if (a.displayOrder > b.displayOrder) {
                            return 1;
                        }
                        return 0;
                    });
                }
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].toleranceMin = rows[0].specMin;
                        gridData[i].toleranceMax = rows[0].specMax;
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData.set(gridData);
                this.currentCustomGrid = structuredClone(this.customDataCalcGridData());
                this.editCustomDataRow = false;
            }
        });
    }

    disableCustomButton() {
        if(this.dataGrid()) {
            let dataGrid = this.dataGrid().getGridInstance();
            if (dataGrid) {
                let row = dataGrid.getSelectedRowsData();
                if (row && row.length > 0) {
                    return !(row[0].measurementType == 'V' && row[0].toleranceType == 'C');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        }
        return true;
    }

    customDataCalc() {
        this.editCustomDataRow = false;
        this.customDataCalcGridData.set([]);
        this.currentCustomGrid = structuredClone(this.customDataCalcGridData());
        let rows = this.dataGrid().getGridInstance().getSelectedRowsData();
        this.critCodeDesc = rows[0].critDesc;
        let params = {
            "ipNumResultPk": rows[0].ipNumResultPk,
            "businessUnit":  rows[0].businessUnit
        };
        this.ipInspectInspectService.getCustomDataCalcRunTimeData(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.customData) {
                this.currentIpNumCustomData = data.customData;
                let customData = data.customData.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                var i = 0;
                if (gridData && gridData.length > 0) {
                    gridData.sort((a, b)=>{
                        if (a.displayOrder < b.displayOrder) {
                            return -1;
                        }
                        if (a.displayOrder > b.displayOrder) {
                            return 1;
                        }
                        return 0;
                    });
                }
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = rows[0].measure;
                        gridData[i].toleranceMin = rows[0].specMin;
                        gridData[i].toleranceMax = rows[0].specMax;
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                    gridData[i].minimumDecimalPrecision = rows[0].minimumDecimalPrecision == null ? 2 : rows[0].minimumDecimalPrecision;
                }
                this.customDataCalcGridData.set(gridData);
                this.numOfCustomRows = this.customDataCalcGridData().length;
                this.currentCustomGrid = structuredClone(this.customDataCalcGridData());
                ($(this.ipCustomModal().nativeElement) as any).modal('show');
            }
        });
    }

    customModalClickOk() {
        if (this.editCustomDataRow) {
            let warningMessage = this.lang().SAVE_DATA_WARNING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        } else {
            let rows = this.dataGrid().getGridInstance().getSelectedRowsData();
            let finalRow: any = {};
            var i = 0;
            for (;i < this.customDataCalcGridData().length ; i++) {
                if (this.customDataCalcGridData()[i].finalChekbox == "T") {
                    finalRow = this.customDataCalcGridData()[i];
                }
            }
            let prevMeasure = rows[0].measure;
            rows[0].measure = finalRow && finalRow.measure ? finalRow.measure : rows[0].measure;
            if (rows[0].measure && rows[0].measure != prevMeasure) {
                this.dataModified(rows[0]);
                this.calculatePassFailQty(rows[0]);
                this.criteriaStatusUpdateForCustomData(rows[0]);
            }

        }
    }

    goBackCustom() {
        let dataGrid = this.customDataGrid()?.getGridInstance();
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != 0) {
                    rowIndex = rowIndex - 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goForwardCustom() {
        let dataGrid = this.customDataGrid()?.getGridInstance();
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != (rows.length - 1)) {
                    rowIndex = rowIndex + 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goFirstCustom() {
        let dataGrid = this.customDataGrid()?.getGridInstance();
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = 0;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    goLastCustom() {
        let dataGrid = this.customDataGrid()?.getGridInstance();
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = rows.length - 1;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    disableForwardCustom() {
        let dataGrid = this.customDataGrid()?.getGridInstance();
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == rows.length - 1);
            }
            return true;
        } else {
            return true;
        }
    }

    disableBackCustom() {
        let dataGrid = this.customDataGrid()?.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == 0);
            }
            return true;
        } else {
            return true;
        }
    }

    evaluateFormula() {
        for (let item in this.customDataCalcGridData()) {
            if (!isNullOrEmpty(this.customDataCalcGridData()[item].formula)) {
                let identifierValues = {};
                this.customDataCalcGridData().forEach(element => {
                    identifierValues[element.identifier] = element.measure ? Number(element.measure) : 0;
                });
                let currentFormula = this.customDataCalcGridData()[item].formula;
                for (let key in identifierValues) {
                    currentFormula = currentFormula.split(key).join(identifierValues[key]);
                }
                try {
                    this.customDataCalcGridData.update(data => {
                        data[item].measure = new Function('return ' + currentFormula)();
                        return data;
                    });
                } catch (error) {
                    console.error('Formula evaluation error:', error, 'Formula:', currentFormula);
                    this.customDataCalcGridData.update(data => {
                        data[item].measure = 0;
                        return data;
                    });
                }
            }
        }
        this.customDataGrid().getGridInstance().refresh();
    }

    disableMachineButton(whereFrom) {
        if (whereFrom == 'inspCriteria') {
            let dataGrid = this.dataGrid()?. getGridInstance();
            if (dataGrid && this.disableCustomButton()) {
                let row = dataGrid.getSelectedRowsData();

                if (row && row.length > 0 && this.domain.ipSelectRow()) {
                    return !(row[0].machineCapable == 'T' && this.domain.ipSelectRow().inspStatus == 'S');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        } else if (whereFrom == 'customDataCalc') {
            let dataGrid = this.customDataGrid()?.getGridInstance();
            if (dataGrid) {
                let rows = dataGrid.getSelectedRowsData();

                if (rows && rows.length > 0) {
                    return (rows[0].retrievalMethod == 'Formula' || rows[0].retrievalMethod == 'Entry');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        }
    }

    machine(whereFrom) {
        ($(this.ipMachineModal().nativeElement) as any).modal('show');
        this.customDataMachineFunctioning = false;
        this.isInPollingMode = false;
        this.isInAutoAcceptMode = false;
        let inspRows = this.dataGrid().getGridInstance().getSelectedRowsData();

        this.machineVariableActual = null;
        if (whereFrom == 'inspCriteria') {
            this.currentCritCodeMachineDataRetrievalMethod = inspRows ? inspRows[0].machineDataRetrievalMethod : 'S';
            this.currentCritCodeDeviceId = inspRows ? inspRows[0].machineDataDeviceId : "";
        } else if (whereFrom == 'customDataCalc') {
            this.customDataMachineFunctioning = true;
            let rows = this.customDataGrid().getGridInstance().getSelectedRowsData();

            if (rows) {
                switch (rows[0].retrievalMethod) {
                    case "Formula":
                        this.currentCritCodeMachineDataRetrievalMethod = 'F';
                        break;
                    case "Static":
                        this.currentCritCodeMachineDataRetrievalMethod = 'S';
                        break;
                    case "Polling":
                        this.currentCritCodeMachineDataRetrievalMethod = 'P';
                        break;
                    case "Entry":
                        this.currentCritCodeMachineDataRetrievalMethod = 'E';
                        break;
                    default:
                        this.currentCritCodeMachineDataRetrievalMethod = '';
                        break;
                }
                this.currentCritCodeDeviceId = rows[0].deviceId ? rows[0].deviceId : (inspRows[0].machineDataDeviceId ?
                    inspRows[0].machineDataDeviceId : "");
            }
        }
    }

    disableMachineDataPromptOk() {
        return this.currentCritCodeDeviceId == "" || this.currentCritCodeDeviceId == null
            || (this.customDataMachineFunctioning && !this.machineVariableActual);
    }

    machineDataPromptClickOk() {
        if (this.customDataMachineFunctioning) {
            this.customDataCalcGridData.update(data => {
                data[this.customDataCalcIndex].measure = this.machineVariableActual;
                return data;
            });
            this.customDataGrid()?.getGridInstance().saveEditData().then(() => {
                this.evaluateFormula();
            });
            this.isInPollingMode = false;
        } else {
            this.initiateMachineFunction();
        }
    }

    initiateMachineFunction() {
        if (this.lang().GET_REQUEST_URL_PREFIX && this.lang().GET_REQUEST_URL_PREFIX != null) {
            let url = this.lang().GET_REQUEST_URL_PREFIX;
            let rows = this.dataGrid().getGridInstance().getSelectedRowsData();

            if (rows && rows.length > 0) {
                let params = {
                    "deviceId":      this.currentCritCodeDeviceId,
                    "testName":      rows[0].machineDataTestName,
                    "orderNumber":   this.domain.ipSelectRow()?.workOrder,
                    "operationCode": this.domain.ipSelectRow()?.operationCode,
                    "stepOrder":     this.domain.ipSelectRow()?.stepOrder,
                    "stepOrderSub":  this.domain.ipSelectRow()?.stepOrderSub,
                    "serialNumber":  rows[0].serialNumber
                };
                let index;
                if (this.customDataMachineFunctioning) {
                    let rows = this.customDataGrid().getGridInstance().getSelectedRowsData();

                    index = this.customDataCalcGridData().findIndex(row => row.identifier == rows[0].identifier);
                    this.customDataCalcIndex = index;
                } else {
                    index = this.domain.selectedRowIndex;
                }
                if (this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'P') {
                    this.isInPollingMode = true;
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'A') {
                    this.isInAutoAcceptMode = true;
                    this.autoAcceptMachineStartIndex = this.domain.selectedRowIndex;
                    this.machineFunction(url, params, index);
                }
            }
        } else {
            return;
        }
    }

    machineFunction(url, params, index) {
        if (this.isInAutoAcceptMode) {
            if ((isNullOrEmpty(this.domain.ipInspectInspectionGridData()[index].measure)
            && this.domain.ipInspectInspectionGridData()[index].machineDataRetrievalMethod == 'A')
            || this.autoAcceptMachineStartIndex == index) {
                params.deviceId = this.domain.ipInspectInspectionGridData()[index].machineDataDeviceId;
                params.testName = this.domain.ipInspectInspectionGridData()[index].critCode;
            } else {
                index += 1;
                if (index == this.domain.ipInspectInspectionGridData().length) {
                    index = 0;
                }
                if (index == this.autoAcceptMachineStartIndex) {
                    return;
                }
                this.machineFunction(url, params, index);
                return;
            }
        }

        this.tipSharedService.angularDataService.getInspectMachineFuncResponse(url, params).then(data=>{
            if ((data as any).message) {
                this.tipSharedService.messageDialogBoxService.show((data as any).message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ((data as any).value) {
                    if (this.isInPollingMode || this.isInAutoAcceptMode
                        || this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                        if (this.customDataMachineFunctioning) {
                            this.machineVariableActual = ((data as any).value);
                        } else {
                            this.domain.ipInspectInspectionGridData.update(gridData => {
                                const updated = [...gridData];
                                updated[index].measure = ((data as any).value);
                                return updated;
                            });
                        }
                        if (this.isInAutoAcceptMode) {
                            this.domain.ipInspectInspectionGridData.update(gridData => {
                                const updated = [...gridData];
                                updated[index].machineDataChanged = true;
                                return updated;
                            });
                        }
                        if (!this.isInPollingMode) {
                            if (this.customDataMachineFunctioning) {
                                this.editCustomDataRow = true;
                            } else {
                                this.dataModified();
                            }
                        }
                    }
                    if (this.isInPollingMode) {

                            if (this.isInPollingMode) {
                                this.machineFunction(url, params, index);
                            }

                    }
                    if (this.isInAutoAcceptMode) {
                        index += 1;
                        if (index == this.domain.ipInspectInspectionGridData().length) {
                            index = 0;
                        }
                        if (index != this.autoAcceptMachineStartIndex) {
                            this.machineFunction(url, params, index);
                        }
                    }
                }
            }
        });
    }

    hideAcceptForMachine() {
        return !(this.isInPollingMode);
    }

    acceptPolingValueForMachineFunction() {
        if (this.customDataMachineFunctioning) {
            this.editCustomDataRow = true;
        } else {
            this.dataModified();
        }
        this.isInPollingMode = false;
    }

    expandInstructions () {
        this.instructionsExpanded.set(true);
        this.instructionEditorHeight = 700;
        this.resultEditorHeight = 0;
    }

    contractInstructions () {
        this.instructionsExpanded.set(false);
        this.instructionEditorHeight = 267;
        this.resultEditorHeight = 133;
    }

    expandResultRemarks() {
        this.resultRemarksExpanded.set(true);
        this.resultEditorHeight = 700;
    }

    contractResultRemarks() {
        this.resultRemarksExpanded.set(false);
        this.resultEditorHeight = 133;
    }

    getEditorConfigForIns() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = this.instructionEditorHeight;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.instructionsCommentsTextEditor(), editorConfig);
    }

    getEditorConfigForResult() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = this.resultEditorHeight;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.changedMemotext();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.bindingOptions = {
            "value":    this.domain.selectedCriteria().result,
            "readOnly": !this.getResultTextEditingState(),
            "disabled": false,
            "height":   this.resultEditorHeight
        };
        editorConfig.onInitialized = (e) => {
            this.resultEditor = e.component;
        };
        setHtmlConfigToComponent(this.resultsCommentsTextEditor(), editorConfig);
    }

    getResultTextEditingState() {
        return this.canEditIP() && !(this.domain.inspectDetails().ipRec.inspStatus == 'C' && this.domain.inspectDetails().ipPwadmin.editClosedInsp == 'F');
    }

    dataModified(editedCriteriaRow?) {
        this.markEditedCriteriaRow(editedCriteriaRow);
        this.domain.setFlagChange(true);
        this.isCriteriaChangesValidated = false;
        if (this.domain.inspectDetails() && this.domain.inspectDetails().ipRec && this.domain.lockedSn() != this.domain.inspectDetails().ipRec.ipsn) {
            super.lockRecord(this.domain.inspectDetails().ipRec.ipsn);
        }
    }

    markEditedCriteriaRow(editedCriteriaRow) {
        editedCriteriaRow = !isNullOrUndefined(editedCriteriaRow) ? editedCriteriaRow : this.domain.selectedCriteria();
        let row = this.domain.ipInspectInspectionGridData().find(item => item.pk == editedCriteriaRow.pk);
        if (row) {
            row.isCriteriaDataModified = true;
        }
    }

    setScreenViewOnly() {
        let gridInstance = this.dataGrid()?. getGridInstance();
        if (gridInstance) {
            gridInstance.option("editing.allowUpdating", false);
        }
        this.ipInspectInspectiongridCanEdit.set(false);
        this.faiAttachSettings.update(settings => ({...settings, isViewOnly: true}));
        this.resultRemarksAttachSettings.update(settings => ({...settings, isViewOnly: true}));
        this.instructionEditAttachSettings.update(settings => ({...settings, isViewOnly: true}));
    }

    openSkillLevelOverride() {
        if (this.domain.selectedCriteria()) {
            this.skillLevelOverrideModal.loadComponent().then( (element) => {
                element.setup('IP_RESULT','IP', this.domain.selectedCriteria().pk );
            });
        }
    }

    machineModalClickCancel() {
        this.isInPollingMode = false;
    }

    calculateCellValueForDefectCode(defectCode, businessUnit) {
        if (!this.isNullOrUndefined(this.inspectionData().defectCodeList)) {
            let defectCodeData = this.inspectionData().defectCodeList.filter(item => item.defectCode == defectCode);
            return defectCodeData[0] ? (defectCodeData[0].defectCode + (defectCodeData[0].defLongDesc ? ' - ' + defectCodeData[0].defLongDesc : '')) : '';
        }
    }

    openRecordMeasurementPopUp(rowIndex) {
        let dataGrid = this.dataGrid().getGridInstance();
        let row = dataGrid.getVisibleRows()[rowIndex];
        this.critRecMeasurementPopUp.loadComponent().then( (element) => {
           element.openCritRecMeasurementPopUp("IP", row.data.attachment, isNullOrEmpty(row.data.charDimProperties) ? null : JSON.parse(row.data.charDimProperties));
        });
    }

    recordMeasurementPopUpOkClicked(data) {
        let value = data.truePosition;
        let charDimProperties = data.charDimData;
        if (value != this.domain.selectedCriteria().measure) {
            this.domain.selectedCriteria().measure = value != null ? value : null;
            this.setHasChanged();
            this.dataModified(this.domain.selectedCriteria());
            this.calculatePassFailQty(this.domain.selectedCriteria());
        }
        if (this.domain.selectedCriteria().charDimProperties != charDimProperties) {
            this.domain.selectedCriteria().charDimProperties = charDimProperties;
            this.dataModified(this.domain.selectedCriteria());
        }
    }

    loadActionCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A",
        };
        return this.ipInspectInspectService.listActionCodes(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.actionList = data.actionCodeList;

                this.actionList.push({});
                this.actionList.sort();
            }
        });
    }

    loadFindings() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.ipInspectInspectService.listFindingCodes(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.findingList = data.findingCodeList;
                this.findingList.push({});
                this.findingList.sort();
            }
        });
    }
    showWarningForPassFail(e, value, self, key) {
        if (this.ipType().alwPfEdAftMeas == 'P') {
            const warningMsg = this.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE_SOFT_WARNING").replace("%1%", e.row.data.critCode);
            this.warningMessage.set(warningMsg);
            this.tipSharedService.messageDialogBoxService.show(warningMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                e.component.cancelEditData();
                this.isUpDownOrEnterKeyPressed = false;
            });
        } else if (this.ipType().alwPfEdAftMeas == 'M') {
            const warningMsg = this.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE").replace("%1%", e.row.data.critCode);
            this.warningMessage.set(warningMsg);
            this.tipSharedService.messageDialogBoxService.show(warningMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateValue(e, value, self, key);
                } else {
                    e.component.cancelEditData();
                    this.isUpDownOrEnterKeyPressed = false;
                }
            });
        } else {
            this.updateValue(e, value, self, key);
        }
    }

    updateValue(e, value, self, key) {
        if (this.domain.ipInspectInspectionGridData()) {
            e.row.data[key] = value;
            this.dataModified(e.row.data);
            this.setHasChanged();
            let modifiedRow = this.domain.ipInspectInspectionGridData().find(({ pk }) => pk === e.row.data.pk);
            if (modifiedRow) {
                modifiedRow["key"] = value;
                this.criteriaStatusUpdate(modifiedRow);
                this.attributeUpdate(modifiedRow);
            }
            this.isUpDownOrEnterKeyPressed = false;
        }
    }

    openAssetUsageEntryModal() {
        this.critAssetUsageEntry.loadComponent().then((element)=>{
            element.openAssetUsageEntry("IP");
        });
    }

    updateDmWhereUsedList(): void {
        const instructionSettings = this.instructionEditAttachment().settings();
        const resultsSettings = this.resultsCommentsAttachment().settings();
        this.instructionAttachSettings.update(() => ({
            ...instructionSettings,
            prevAttachGrp: instructionSettings.attachmentGrp,
            attachmentGrp: this.insertCriteriaObj().attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(
                null,
                this.domain.ipSelectRow()?.partNumber,
                this.domain.selectedCriteria()?.critCode,
                "Inserted Criteria Instructions",
                this.domain.ipSelectRow()?.ipsn
            )
        }));

        const resultsDmWhereUsedDTOList = [];
        for (let savedRow of this.domain.ipInspectInspectionGridData()) {
            let prevRow = this.ipInspectInspectionGridDataCopy?.find(row => row.ipNumResultPk == savedRow.ipNumResultPk);
            let tmpDmWhereUsedDTO = {
                moduleType:     resultsSettings?.moduleType,
                businessUnit:   resultsSettings?.businessUnit,
                partAssetNum:   this.domain.ipSelectRow()?.partNumber,
                critTaskSerial: savedRow.critCode,
                seqSuppNum:     this.domain.ipSelectRow()?.ipsn?.toString(),
                attachBarName:  "Result Remarks",
            }
            if (!prevRow || savedRow.resultAttachmentGrp != prevRow.resultAttachmentGrp) {
                resultsDmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.resultAttachmentGrp : 0,
                    attachmentGrp: savedRow.resultAttachmentGrp,
                    ...tmpDmWhereUsedDTO
                });
            }
            // Add dto for Skill Override attchments
            if (!prevRow || savedRow.overrideAttachmentGrp != prevRow.overrideAttachmentGrp) {
                resultsDmWhereUsedDTOList.push({
                    prevAttachGrp: 0,
                    attachmentGrp: savedRow.overrideAttachmentGrp,
                    moduleType:    resultsSettings?.moduleType,
                    businessUnit:  resultsSettings?.businessUnit,
                });
            }
        }

        const completedResultsSettings: TipAttachmentSettings = {
            ...resultsSettings,
            prevAttachGrp: resultsSettings.attachmentGrp,
            dmWhereUsedDTOList: resultsDmWhereUsedDTOList,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ipSelectRow()?.partNumber,
                this.domain.selectedCriteria()?.critCode, "DM Template Toolbar", this.domain.ipSelectRow()?.ipsn)
        };
        this.resultRemarksAttachSettings.update(() => completedResultsSettings);

        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [completedResultsSettings, this.instructionAttachSettings()],
            this.resultsCommentsAttachment().attachmentService,
            this.resultsCommentsAttachment().lang()
        );
    }

    validateSerialNumberforMeasurement(rows: InspectionSaveCritDTO[]) {
        let canContinue = true;
        if ( this.inspectionData().ipRec.isSerialized == 'T' && this.ipType().requireSerialMeasurements == 'T' ) {
            for(let i=0; i < rows.length; i++) {
                if(rows[i].measure && isNullOrEmptyZeroAsNotNull(rows[i].serialNumber)) {
                    canContinue = false;
                    break;
                }
            }
        }
        if(!canContinue) {
            let message = this.lang().ENTER_SERIAL_FOR_VARIABLE_CRITERIA;
            return Promise.reject(message);
        }

        return Promise.resolve();

    }

    focusSerialNumberColumn() {
        let grid = this.dataGrid().getGridInstance();
        let keys = grid.getSelectedRowKeys();
        if(keys.length > 0) {
            let index = grid.getRowIndexByKey(keys[0]);
            grid.focus(grid.getCellElement(index, "serialNumber"));
            grid.editCell(index, "serialNumber");
        }
    }

    isCriteriaChanged(): boolean {
        const current: InspectionSaveCritDTO = this.domain.selectedCriteria();
        return this.previousCriteria.pk !== current.pk ||
               this.previousCriteria.critSN !== current.critSN ||
               this.previousCriteria.critType !== current.critType ||
               this.previousCriteria.critCode !== current.critCode;
    }

    updateFaiResultTrace(value: string): void {
        this.domain.selectedCriteria.update(criteria => ({...criteria, faiResultTrace: value}));
        this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex].faiResultTrace = value;
        this.dataModified();
    }

    updateInstructions(value: string): void {
        this.domain.selectedCriteria.update(criteria => ({...criteria, instructions: value}));
    }

    updateResult(value: string): void {
        this.domain.selectedCriteria.update(criteria => ({...criteria, result: value}));
        this.domain.ipInspectInspectionGridData()[this.domain.selectedRowIndex].result = value;
    }

    processInstructions ( rowData ) {
        let  critList = this.domain.ipInspectInspectionGridData().filter( c =>{
            return ( c.pk === rowData.pk ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.instructions = rowData.instructions;
        } );
    }
}
