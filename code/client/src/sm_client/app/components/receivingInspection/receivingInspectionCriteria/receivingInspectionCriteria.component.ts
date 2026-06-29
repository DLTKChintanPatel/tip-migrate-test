// LINT_TAG 3CA7F3BA61195440C804BCC4BCB36EAFBE0914A86C3D719BF17A2C4D93B778D4
'use strict';
import $log from 'hlog';
import moment from 'moment';
import { Router } from '@angular/router';
import lodash from 'lodash';
import {AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, signal, viewChild, effect} from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {NotificationService} from "src/sm_client/app/common/notification/notification.service";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {RICriteriaRecordDTO} from "src/sm_client/app/common/dataservice/dto/rICriteriaRecordDTO.model";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {TipInfoDrilldownComponent} from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import {MemoTextFindFormComponent, MemoTextFindFormResponse} from "src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.component";
import {TipSkillValidationComponent, SkillValidationParams} from "src/sm_client/app/components/common/tipSkillValidation/tipSkillValidation.component";
import {TipSkillLevelOverrideComponent} from "src/sm_client/app/components/common/tipSkillLevelOverride/tipSkillLevelOverride.component";
import {isNullOrEmpty, isNullOrUndefined, objectIsEmpty} from "src/sm_client/app/utils/objectUtils";
import {CommonCriteriaFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
import {AssetNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../utils/dxUtils/dxHtmlUtils";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GActionCodes } from 'src/sm_client/app/common/dataservice/domain/gActionCodes.model';
import { GFindingCodes } from 'src/sm_client/app/common/dataservice/domain/gFindingCodes.model';
import { QIFUploadDTO } from 'src/sm_client/app/common/dataservice/dto/qIFUploadDTO.model';
import { TipCritRecMeasurementPopUpComponent } from 'src/sm_client/app/components/common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.component';
import { CadAttachmentViewerComponent } from 'src/sm_client/app/components/common/cadViewer/cadAttachmentViewer.component';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { ReceivingInspectionCommonController } from '../receivingInspectionCommonController';
import { ReceivingInspectionProcessDomain } from '../receivingInspectionProcess.domain';
import { ReceivingInspectionCriteriaService } from './receivingInspectionCriteria.service';
import { ReceivingInspectionService } from '../receivingInspection.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { RICriteriaAuxRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaAuxRequestDTO.model';
import { RICriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRequestDTO.model';
import { RIIdentificationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { EditorPreparingEvent, RowPreparedEvent } from 'devextreme/ui/data_grid';
import { RIInspectSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIInspectSaveRequestDTO.model';
import { showModal, hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { RICriteriaInsertRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaInsertRequestDTO.model';
import { RIBlankCritInsertRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIBlankCritInsertRequestDTO.model';
import { RIBlankCritModRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIBlankCritModRequestDTO.model';
import { RIDeleteCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIDeleteCriteriaRequestDTO.model';
import { GetCustomDataCalcRunTimeDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCustomDataCalcRunTimeDataRequestDTO.model';
import { RiNumCustDataCalcHistDTO } from 'src/sm_client/app/common/dataservice/dto/riNumCustDataCalcHistDTO.model';
import { SaveRiNumCustomDataCalcHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveRiNumCustomDataCalcHistRequestDTO.model';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { RiFirstArticle } from 'src/sm_client/app/common/dataservice/domain/riFirstArticle.model';
import { RiFirstArticleTransact } from 'src/sm_client/app/common/dataservice/domain/riFirstArticleTransact.model';
import { FindingCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeListRequestDTO.model';
import { ActionCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/actionCodeListRequestDTO.model';
import { CritAssetUsageEntryComponent } from 'src/sm_client/app/components/common/findFormAngular/critAssetUsageEntry/critAssetUageEntry.component';
import { DomSanitizer } from '@angular/platform-browser';
import { areNonEmptyEqualStrings } from 'src/sm_client/app/utils/stringUtils';
import { isValueInList } from 'src/sm_client/app/utils/listUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
let inputElem = null;

@Component({
    selector: 'receiving-inspection-criteria',
    templateUrl: './receivingInspectionCriteria.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        MemoTextFindFormComponent,
        TipSkillLevelOverrideComponent,
        CommonCriteriaFindFormComponent,
        TipInfoDrilldownComponent,
        TipSkillValidationComponent,
        AssetNumberFindFormComponent,
        TipCritRecMeasurementPopUpComponent,
        CritAssetUsageEntryComponent,
        CadAttachmentViewerComponent,
    ]
})
export class ReceivingInspectionCriteria extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    resultAttachSettings: TipAttachmentSettings;
    instructionAttachSettings: TipAttachmentSettings;
    faiAttachSettings: TipAttachmentSettings;
    // Stable inputs for the 3D viewer — set ONCE per row selection (not from a
    // volatile template expression that flickers during the grid's change detection).
    selected3dGrp  = signal<number>(0);
    selected3dPart = signal<string>('');
    selected3dBu   = signal<string>('');

    get threeDModelEnabled(): boolean {
        return this.featureFlagService.isEnabled(FeatureFlagKeys.THREE_D_MODEL_VIEWER);
    }
    instructionEditAttachSettings: TipAttachmentSettings;
    resultsCommentsAttachSettings: TipAttachmentSettings;
    receivingInspectionCriteriaGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    receivingInspectionCriteriaGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riToolUsageGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    RIToolUsageGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riFaiDetailGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    RIToolListingGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    moduleType:string= "appliesToRiCriteria";
    validatingSkillLevel: boolean;
    validationData: RICriteriaRecordDTO;
    validatingSkillLevelValue: string;
    validatingSkillLevelValueSn: number;
    criteriaAccountabilityType: string;
    zoom: number;
    inspectionImage: any;
    transparentImage: any;
    receivingInspectionCriteriaGridCanEdit: boolean;
    isInAutoAcceptMode: boolean;
    instructionsEditMemo: string;
    customDataCalcGridContainer: string;
    actionList: GActionCodes[];
    findingList: GFindingCodes[];
    isUpDownOrEnterKeyPressed: boolean;
    validatedCriteria: boolean;
    insertCriteriaObj: any;
    resultEditor: any;
    faiTextArea: string;
    customDataMachineFunctioning: boolean;
    isInPollingMode: boolean;
    currentCritCodeDeviceId: string;
    currentCritCodeMachineDataRetrievalMethod: string;
    machineVariableActual: string;
    editCustomDataRow: boolean;
    instructionsExpanded: boolean;
    resultEditorHeight: number;
    instructionEditorHeight: number;
    autoAcceptMachineStartIndex: number;
    customDataCalcGridData: any;
    currentCustomGrid: any;
    critCodeDesc: string;
    numOfCustomRows: number;
    customDataCalcIndex: number;
    customDataCalcGridInstance: any;
    riCriteriaGridDataSource: TipGridDataSource<RICriteriaRecordDTO>;
    receivingInspectionCriteriaGridHelper: GridHelper;
    receivingInspectionCriteriaGridConfig: TipGridConfig<RICriteriaRecordDTO>;
    customDataCalcGridConfig:TipGridConfig<any>;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    riFaiDetailGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    loadingFirstArticle: boolean;
    riInspectInspectWarningData: string[];
    inspectionData: any = {};
    riToolUsageData: any;
    canEditCriteriaGridAndResults: boolean;
    actualInstructionsEditMemo: string;
    currentRiNumCustomData: RiNumCustDataCalcHistDTO;
    retrievalMethods: { Method: string; }[];
    riFaiDetailGridConfig: TipGridConfig<RiFirstArticleTransact>;
    fieldReadOnly: boolean;
    editAccessBasedOnModuleSetup: boolean;
    firstLoad: boolean;
    faiFaiTypes: { id: string; name: string; }[];
    faiPartTypes: { id: string; name: string; }[];
    toolNumEntry: { toolNum: string; toolNumDesc: string; toolBeingValidated: boolean; };
    image: any;
    sanitizer: DomSanitizer;
    currentModifiedRICriteriaPKList: number[];
    lastEditedRow: RICriteriaRecordDTO;
    handlingSelection: any;
    infoDrillDownSignal = viewChild(TipInfoDrilldownComponent);
    memoTextFindForm = new LazyLoadedChildHelper<MemoTextFindFormComponent>();
    memoTextFindFormSignal = viewChild(MemoTextFindFormComponent);
    skillLevelOverrideModal = new LazyLoadedChildHelper<TipSkillLevelOverrideComponent>();
    skillLevelOverrideModalSignal = viewChild(TipSkillLevelOverrideComponent);
    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    commonCriteriaFindFormSignal = viewChild(CommonCriteriaFindFormComponent);
    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormSignal = viewChild(AssetNumberFindFormComponent);
    skillValidationFindForm = new LazyLoadedChildHelper<TipSkillValidationComponent>();
    skillValidationFindFormSignal = viewChild(TipSkillValidationComponent);
    critRecMeasurementPopUp = new LazyLoadedChildHelper<TipCritRecMeasurementPopUpComponent>();
    critRecMeasurementPopUpSignal = viewChild(TipCritRecMeasurementPopUpComponent);
    critAssetUsageEntry = new LazyLoadedChildHelper<CritAssetUsageEntryComponent>();
    critAssetUsageEntrySignal = viewChild(CritAssetUsageEntryComponent);
    instructionsCommentsTextEditor = viewChild.required<DxHtmlEditorComponent>("InstructionsCommentsTextEditor");
    resultsCommentsTextEditor = viewChild.required<DxHtmlEditorComponent>("ResultsCommentsTextEditor");
    instructionsCommentsAttachment = viewChild.required<TipAttachmentBarComponent>("InstructionsCommentsAttachment");
    resultsCommentsAttachment = viewChild.required<TipAttachmentBarComponent>("ResultsCommentsAttachment");
    faiCommentsAttachment = viewChild.required<TipAttachmentBarComponent>("FaiCommentsAttachment");
    instructionEditAttachment = viewChild.required<TipAttachmentBarComponent>("InstructionEditAttachment");
    dataGrid = viewChild.required<GridComponent>("receivingInspectionCriteriaGrid");
    customDataGrid = viewChild.required<GridComponent>("customDataCalcGrid");
    faiDetailDataGrid = viewChild.required<GridComponent>("riFaiDetailGrid");
    riInspectManageRows = viewChild.required<ElementRef>('riInspectManageRows');
    riInsertCriteria = viewChild.required<ElementRef>('riInsertCriteria');
    riFaiDetail = viewChild.required<ElementRef>('riFaiDetail');
    riMachineModal = viewChild.required<ElementRef>('riMachineModal');
    riCustomModal = viewChild.required<ElementRef>('riCustomModal');
    receivingInspectionCriteriaImageDiv = viewChild.required<ElementRef>('receivingInspectionCriteriaImageDiv');

    constructor ( public receivingInspectionCriteriaService: ReceivingInspectionCriteriaService, public receivingInspectionService: ReceivingInspectionService,
                  public domain: ReceivingInspectionProcessDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, snaitizer: DomSanitizer, router: Router, private featureFlagService: FeatureFlagService ) {
        super( 'receivingInspectionCriteria', receivingInspectionService, domain, notificationService, tipSharedService, true, router);
        this.sanitizer = snaitizer;

        // Setup effect() blocks for LazyLoadedChildHelper components
        effect(() => {
            const element = this.infoDrillDownSignal();
            if (element) {
                this.infoDrillDown.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.memoTextFindFormSignal();
            if (element) {
                this.memoTextFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.skillLevelOverrideModalSignal();
            if (element) {
                this.skillLevelOverrideModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.commonCriteriaFindFormSignal();
            if (element) {
                this.commonCriteriaFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.assetNumberFindFormSignal();
            if (element) {
                this.assetNumberFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.skillValidationFindFormSignal();
            if (element) {
                this.skillValidationFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.critRecMeasurementPopUpSignal();
            if (element) {
                this.critRecMeasurementPopUp.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.critAssetUsageEntrySignal();
            if (element) {
                this.critAssetUsageEntry.componentSetter(element);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {

        this.insertCriteriaObj = {};
        this.receivingInspectionCriteriaGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RECEIVING_INSPECTION_CRITERIA_GRID_CONTAINER;
        this.receivingInspectionCriteriaGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RECEIVING_INSPECTION_CRITERIA_GRID_GENERIC_NAME;
        this.riFaiDetailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_DETAIL_GRID_CONTAINER;
        this.riFaiDetailGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_FAI_DETAIL_GRID_GENERIC_NAME;
        this.riToolUsageGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_TOOL_USAGE_GRID_CONTAINER;
        this.RIToolUsageGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_TOOL_USAGE_GRID_GENERIC_NAME;
        this.RIToolListingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_TOOL_USAGE_GRID_CONTAINER;
        this.domain.selectedCriteria = {};
        this.domain.selectedCriteriaIndex = 0;
        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage = this.transparentImage;
        this.toolNumEntry = { "toolNum": "", "toolNumDesc": "", "toolBeingValidated": false }; //Tool entered on record tools dialog
        this.currentModifiedRICriteriaPKList = [];
        this.userAcceptedWarnings = [];

        this.firstLoad = true;
        if(this.domain.isInitiationCompleting) {
            this.domain.clearRiInitiateFlags();
        }
        this.setEditingStatus();
        this.subscribeToEventQueueService(this.domain, "RECEIVING_INSPECTION_RECORD_CHANGED", (event) => {
            this.firstLoad = true;
            this.setEditingStatus();
            this.loadData();
        });

        if (!this.domain.RICriteriaListData) {
            this.domain.RICriteriaListData = [];
        }
        this.canEditCriteriaGridAndResults = false;
        this.editAccessBasedOnModuleSetup = this.isEditAllowedBasedOnInspectionOrigin() && (this.domain.allowViewEditInspections || (!objectIsEmpty(this.domain.currentSelectedRI) && this.domain.currentSelectedRI.startedBy == this.userData.loginId));
        if (!objectIsEmpty(this.domain.currentSelectedRI) && !this.domain.previewCriteria) {
            this.setEditingStatus();
            this.loadData();
        }

        if (this.domain.previewCriteria) {
            this.loadCriteriaFromDomain();
        }else if(this.domain.isInitiationStarted){
            this.setEditingStatus();
           // this.loadData();
        }

        if (!this.domain.riFirstArticle || this.domain.riFirstArticle.risn !== this.domain.currentSelectedRI.risn) {
            this.loadFirstArticle();
        }
        if (isNullOrUndefined(this.domain.riFirstArticle)) {
            this.domain.riFirstArticle = {};
        }

        this.faiPartTypes = [ {
            "id":   'D',
            "name": this.lang().DETAIL
        }, {
            "id":   'A',
            "name": this.lang().ASSEMBLY
        } ];

        this.faiFaiTypes = [ {
            "id":   'P',
            "name": this.lang().PARTIAL
        }, {
            "id":   'F',
            "name": this.lang().FULL
        } ];

        this.subscribeToEventQueueService(this.domain, "RELOAD_CRITERIA_TAB", (event) => {
            this.firstLoad = true;
            this.setEditingStatus();
            this.loadData();
        });

        this.subscribeToEventQueueService(this.domain, "RELOAD_PREVIEW_CRITERIA_TAB", (event) => {
            this.firstLoad = true;
            this.loadCriteriaFromDomain();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_RECEIVING_INSPECTION_CHANGES", (event) => {
                        let rows: RICriteriaRecordDTO[] = [];

            if (this.isInAutoAcceptMode) {
                // In auto-accept mode, save all rows with machine data changes
                for (var j = 0 ; j < this.domain.RICriteriaListData.length ; j++) {
                    if (this.domain.RICriteriaListData[j].machineDataChanged) {
                        if (!rows.includes(this.domain.RICriteriaListData[j])) {
                            rows.push(this.domain.RICriteriaListData[j]);
                        }
                    }
                }
            } else {
                // CRITICAL FIX: Save ALL modified rows, not just the selected one
                // This fixes the issue where criteria changes aren't saved during doSkipLot
                for (var i = 0; i < this.domain.RICriteriaListData.length; i++) {
                    const criteriaRow = this.domain.RICriteriaListData[i];

                    // Check if this row has been modified by looking at the tracking list
                    if (this.currentModifiedRICriteriaPKList.includes(criteriaRow.riNumResultPk)) {
                        rows.push(criteriaRow);
                    }
                    // Also include the currently selected row as a fallback
                    else if (criteriaRow.riResultPk == this.domain.selectedCriteria.riResultPk) {
                        rows.push(criteriaRow);
                    }
                    // During auto-completion, also include the last edited row
                    else if (this.domain.isInitiationCompleting && this.lastEditedRow &&
                             criteriaRow.riResultPk == this.lastEditedRow.riResultPk) {
                        rows.push(criteriaRow);
                    }
                }
            }
            console.log('ðŸ”§ [DEBUG] Criteria rows collected for save', {
                rowsCount: rows.length,
                rowPks: rows.map(r => r.riResultPk),
                timestamp: new Date().toISOString()
            });
            if (rows.length > 0) {
                this.requirePassFailValidation(rows).then(() => {
                    this.lotQtyValidation(rows).then(() => {
                        this.saveMultiRow( rows, true)
                        .then((isSaved) => {
                            if (isSaved) {
                                this.loadInspectionData();
                            }
                        }, reason => {
                            if (reason) {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(reason), this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        }).finally(()=>{
                            this.changeSelectedRow();
                        });
                    });
                });
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_RECEIVING_INSPECTION_CHANGES", (event) => {
            this.domain.RICriteriaListData = lodash.cloneDeep(this.domain.originalCriteriaGridData);
            this.domain.selectedCriteria = this.domain.RICriteriaListData[0] ?? {};
            this.domain.selectedCriteriaIndex = 0;
            this.currentModifiedRICriteriaPKList = [];
            if(this.domain.isInitiationCanceled) {
                this.domain.RICriteriaListData = [];
                this.dataGrid().getGridInstance().refresh();
            }
            this.changeSelectedRow();
            this.loadInspectionData();
        });

        // this.subscribeToEventQueueService(this.domain, "IP_RECORD_CHANGED", (event) => {
        //         this.unlockIP( false );
        //         this.domain.selectedCriteriaIndex = -1;
        //         this.getData();
        // });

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
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_INSPECT_CUSTOM_DATA_CALC_GRID_CONTAINER;
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        this.contractInstructions();
        this.loadFindings();
        this.loadActionCodes();
        this.isUpDownOrEnterKeyPressed = false;
    }


    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.getAttachmentSettingsLocal();
        this.getEditorConfigForIns();
        this.getEditorConfigForResult();
        this.receivingInspectionCriteriaGridHelper = new GridHelper(this.angularDataService,this.receivingInspectionCriteriaGridContainer, this.receivingInspectionCriteriaGridGenericName, this.dataGrid().getGridInstance());
        this.riCriteriaGridDataSource = new TipGridDataSource(
            this.domain.getOriginalRiCriteriaGridDataList.bind(this.domain),
            this.domain.getCurrentRiCriteriaGridDataList.bind(this.domain),
            this.domain.getSelectedCriteriaRecord.bind(this.domain),
            this.domain.getselectedCriteriaIndex.bind(this.domain),
            this.domain.setCurrentRiCriteriaGridDataList.bind(this.domain),
            this.domain.setSelectedCriteriaRecord.bind(this.domain),
            this.domain.setSelectedCriteriaIndex.bind(this.domain)
        );
        this.receivingInspectionCriteriaGridConfig = this.getGridConfig();
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
    }

    expandRiInspectGrid() {
        this.dataGrid()?.getGridInstance().option('height', 750);
    }

    shrinkRiInspectGrid() {
        this.dataGrid()?.getGridInstance().option('height', 500);
    }

    loadFindings() {
        let params: FindingCodeListRequestDTO = {
            businessUnit: this.userData.businessUnit,
            RStatus:      "A"
        };
        return this.receivingInspectionCriteriaService.listFindingCodes(params).subscribe(data => {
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

    loadActionCodes() {
        let params: ActionCodeListRequestDTO = {
            businessUnit: this.userData.businessUnit,
            RStatus:      "A",
        };
        return this.receivingInspectionCriteriaService.listActionCodes(params).subscribe(data => {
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

    getEditorConfigForIns() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.changedInstructionsMemotext();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.bindingOptions = {
            "value":    this.domain.selectedCriteria.instructionsText,
            "disabled": false,
            "height":   this.instructionEditorHeight
        };
        setHtmlConfigToComponent(this.instructionsCommentsTextEditor(), editorConfig);
    }

    getEditorConfigForResult() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = this.resultEditorHeight;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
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
            "value":    this.domain.selectedCriteria.resultText,
            "disabled": false,
            "height":   this.resultEditorHeight
        };
        editorConfig.onInitialized = (e) => {
            this.resultEditor = e.component;
        };
        setHtmlConfigToComponent(this.resultsCommentsTextEditor(), editorConfig);
    }

    getResultRemarksEditingState() {
        return (this.getInspStatus() != 'W') && this.canEditCriteriaGridAndResults;
    }

    setEditingStatus() {
        this.fieldReadOnly = this.domain.isScreenReadOnly || objectIsEmpty(this.domain.currentSelectedRI) || !this.editAccessBasedOnModuleSetup || this.domain.readOnlyRiRecord ||
                            (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedInsp == 'F');
        this.canEditCriteriaGridAndResults = !this.fieldReadOnly;

        // Don't make fields read-only if we're in initiation mode with status "S"
        if (this.domain.isInitiationStarted && this.getInspStatus() == 'S') {
            // Keep fields editable during initiation with "S" status
            this.fieldReadOnly = false;
        } else {
            // Normal behavior - fields are read-only in "W" status
            this.fieldReadOnly = this.fieldReadOnly || this.getInspStatus() == 'W';
        }
    }

    async loadCriteriaFromDomain() {
        this.loading = true;
        if (this.domain.previewCriteria) {
            this.fieldReadOnly = true;
            this.canEditCriteriaGridAndResults = false;
        } else {
            // Call setEditingStatus which now checks isInitiationStarted
            this.setEditingStatus();

            // If we're in initiation mode with "S" status, ensure criteria are editable
            if ((this.domain.isInitiationStarted || this.domain.isPendingInitialization) && this.getInspStatus() == 'S') {
                this.canEditCriteriaGridAndResults = true;
                this.fieldReadOnly = false;
            }
        }
        this.setMeasurementFailed(this.domain.originalCriteriaGridData);
        if (!lodash.isUndefined(this.riCriteriaGridDataSource)) {
            this.riCriteriaGridDataSource.refreshMapSource();
        }
        await this.loadAuxillaryData();
        this.domain.previewCriteria = false;

        // Reset the pending initialization flag after criteria is successfully loaded
        // This ensures we keep track of initialization state only until criteria is displayed
        if (this.domain.isPendingInitialization && this.getInspStatus() == 'S') {
            console.log("Criteria loaded successfully, resetting isPendingInitialization flag");
            // We keep isInitiationCanceled=false here since this is a successful load
            // isPendingInitialization will only be set to true again if cancellation happens
            this.domain.isPendingInitialization = false;
        }

        setTimeout(() => {
            this.loading = false;
        }, 300);
    }

    loadFirstArticle() {
        this.loadingFirstArticle = true;
        let params: RICriteriaAuxRequestDTO = {
            businessUnit: this.userData.businessUnit,
            risn:         this.domain.currentSelectedRI.risn
        };
        this.receivingInspectionCriteriaService.riGetRiFirstArticle(params).subscribe(data => {
            $log.info("riGetRiFirstArticle result: ", data);
            setTimeout(() => {
                this.loadingFirstArticle = false;
            }, 300);
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.riFirstArticle = data.riFirstArticle ?? {};
                this.domain.riFirstArticleTransact = data.riFaTrans;
            }
        });
    }

    async loadData() {
        this.loading = true;
        this.loadingFirstArticle = true;
        let params: RICriteriaRequestDTO = {
            businessUnit: this.userData.businessUnit,
            risn:         this.domain.currentSelectedRI.risn
        };
        const data = await firstValueFrom(this.receivingInspectionCriteriaService.getRiCriteriaList(params));
        $log.info("getRiCriteriaList result: ", data);
        if (data.message) {
            this.showWarningMessages(data.message);
        } else {
            if(!this.domain.getFlagChange()) {
                this.domain.selectedCriteriaIndex = 0;
                this.domain.selectedCriteria = {};
                this.domain.originalCriteriaGridData = data.riCriteriaRecords ? data.riCriteriaRecords : [];
                this.setMeasurementFailed(this.domain.originalCriteriaGridData);
                this.domain.RICriteriaListData = lodash.cloneDeep(this.domain.originalCriteriaGridData);
                this.domain.selectedCriteria = this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex] ?? {};
            }
            this.changeSelectedRow();
            this.inspectionData.specificCriteriaDTOList = this.domain.RICriteriaListData;
            this.riCriteriaGridDataSource.refreshMapSource();
            await this.loadAuxillaryData();
            setTimeout(() => {
                this.loading = false;
                if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.domain.currentSelectedRI.risn).then( data => {
                        if (!objectIsEmpty(data)) {
                            if (data.message) {
                                this.showWarningMessages(data.message);
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                //Only two fields are editable in screen
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    this.showWarningMessages(this.warningMessage);
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.domain.currentSelectedRI);
                            }
                        }
                    });
                }
            }, 300);
            this.loadFirstArticle();
        }
    }

    setScreenViewOnly() {
        let gridInstance = this.dataGrid()?.getGridInstance();
        if (gridInstance) {
            gridInstance.option("editing.allowUpdating", false);
        }
        this.receivingInspectionCriteriaGridCanEdit = false;
        this.faiAttachSettings.isViewOnly = true;
        this.resultAttachSettings.isViewOnly = true;
        if (this.instructionAttachSettings) { this.instructionAttachSettings.isViewOnly = true; }
        this.instructionEditAttachSettings.isViewOnly = true;
        if (this.resultsCommentsAttachSettings) { this.resultsCommentsAttachSettings.isViewOnly = true; }
    }

    convertDateForCriteriaUi(date: string): Date {
        return frmtDateToDate(date);
    }

    async loadAuxillaryData() {
        const params: RIIdentificationRequestDTO = {
            businessUnit: this.userData.businessUnit,
            risn: this.domain.currentSelectedRI.risn
        };

        try {
            // Performance optimization: Only fetch getRIIdent if data is not already cached in domain (saves 50-500ms per call)
            // The identification data is already loaded by parent/list/identification components and stored in domain.riIdentRec
            // domain.riIdentRec is updated when: (1) row selection, (2) identification tab save, (3) initiation
            // Only fetch fresh data if: (1) riIdentRec is empty, or (2) it's for a different record, or (3) cache has been invalidated
            const needsFetch = !this.domain.riIdentRec ||
                              !this.domain.riIdentRec.riRecord ||
                              this.domain.riIdentRec.riRecord.risn !== this.domain.currentSelectedRI.risn ||
                              this.domain.riIdentRecCacheInvalidated;

            let data;
            if (needsFetch) {
                // Step 1: load RI Ident from server (data not cached or different record)
                data = await firstValueFrom(this.receivingInspectionCriteriaService.getRIIdent(params));

                $log.info("getRIIdent results (fetched from server): ", data);

                if (data.message) {
                    this.showWarningMessages(data.message);
                    return [];
                }

                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
                // Clear the invalidation flag after successful fetch
                this.domain.riIdentRecCacheInvalidated = false;
            } else {
                // Use cached data from domain (already loaded by another component)
                $log.info("getRIIdent results (using cached data from domain)");
                data = this.domain.riIdentRec;
                // Ensure modifiedRiIdentRec is in sync
                if (!this.domain.modifiedRiIdentRec || this.domain.modifiedRiIdentRec.riRecord?.risn !== data.riRecord.risn) {
                    this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
                }
            }

            this.setEditingStatus();
            let riIdent = data;

            // Step 2: load auxiliary data
            const auxData = await firstValueFrom(
                this.receivingInspectionCriteriaService.getRiInspectAuxData(params)
            );

            if (auxData.message) {
                this.showWarningMessages(auxData.message);
                return [];
            }

            // Merge RI ident + aux data
            this.inspectionData = {
                ...Object(riIdent),
                ...auxData
            };

            this.inspectionData.operationStati = this.inspectionData.operationStati || [];
            this.inspectionData.operationStati.push({ statusCode: '' });

            this.riToolUsageData = this.inspectionData.toolList;

            if (!this.receivingInspectionCriteriaGridConfig) {
                this.receivingInspectionCriteriaGridConfig = this.getGridConfig();
            }

            this.loadInspectionData();
            this.dataGrid().getGridInstance().refresh();

            return []; // success
        } catch (error) {
            console.error("Error in loadAuxillaryData:", error);
            return []; // failure
        }
    }

    getAttachmentSettingsLocal() {
        this.faiAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.selectedCriteria ? this.domain.selectedCriteria.originatingBusinessUnit : "",
            "attachmentGrp":       this.domain.selectedCriteria ? this.domain.selectedCriteria.instAttachmentGrp : 0,
            "viewingDoc":          false
        };
        this.resultAttachSettings = {
            "isViewOnly":          !this.validatedCriteria || !this.canEditCriteriaGridAndResults,
            "moduleType":          "RI",
            "canInsertAttachment": this.validatedCriteria,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.selectedCriteria ? this.domain.selectedCriteria.businessUnit : "",
            "attachmentGrp":       this.domain.selectedCriteria ? this.domain.selectedCriteria.resultAttachmentGrp : 0,
            "viewingDoc":          false
        };
        this.instructionEditAttachSettings = {
            "isViewOnly":          !this.validatedCriteria || (this.domain.riPwAdmin.insertCriteria == 'F' && this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.inspStatus != 'W'),
            "moduleType":          "RI",
            "canInsertAttachment": this.validatedCriteria,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.faiAttachSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.instructionEditAttachSettings);
        this.setupAttachBars(this.resultAttachSettings);
    }

    criteriaStatusUpdate(row: RICriteriaRecordDTO) {
        if (!row.operationStatus) {
            if (row.failQty > 0) {
                row.operationStatus = this.domain.riSetup.dfltCritStatus;
            } else if (row.failQty < 1 && row.passQty > 0) {
                row.operationStatus = this.domain.riSetup.dfltCritStatus;
            }
        } else if (row.operationStatus == this.domain.riSetup.dfltCritStatus && row.failQty == 0 && row.passQty == 0) {
            row.operationStatus = "";
        }
    }

    // on selection Changed
    reqSerialMeasurement(): boolean {
        let canContinue = true;
        if (this.inspectionData.riRecord && this.inspectionData.riRecord.isLotControlled != 'T' && this.inspectionData.riRecord.isSerialized == 'T' && this.domain.riSetup.requireSerialMeasurements == 'T') {
            if (this.domain.selectedCriteria.measurementType == 'V' && (this.domain.selectedCriteria.serialNum === 'undefined' || this.domain.selectedCriteria.serialNum == null)) {
                if (this.domain.selectedCriteria.measure) {
                    canContinue = false;
                    let message = this.lang().ENTER_SERIAL_FOR_VARIABLE_CRITERIA;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
        return canContinue;
    }//

    countRIResultRows(riResultPk: number): number {
        let count = 0;
        let self = this;
        for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
            if (this.domain.RICriteriaListData[i].riResultPk == riResultPk) {
                count++;
            }
        }
        return count;
    }

    processRIResultFields(field: string, value: any, e: EditorPreparingEvent) {
        for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
            if (this.domain.RICriteriaListData[i].riResultPk == e.row.data.riResultPk) {
                this.domain.RICriteriaListData[i][field] = value;
            }
        }
    }

    getGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig<RICriteriaRecordDTO>(this.receivingInspectionCriteriaGridContainer);
        gridConfig.columns = this.receivingInspectionCriteriaService.getReceivingInspectionCriteriaColumns( this.lang(), this.domain.riSetup, this.domain.currentSelectedRI, this.domain.RICriteriaListData, this.inspectionData, this.canEditCriteriaGridAndResults, this);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode":            "standard",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        },
        gridConfig.editing = {
            "mode":          'cell',
           // "allowUpdating": this.receivingInspectionCriteriaGridCanEdit,
        };
        gridConfig.editing.allowUpdating = this.canEditCriteriaGridAndResults;
        gridConfig.sorting = {
            "mode": 'none'
        };
        gridConfig.height = 300;
        gridConfig.onRowPrepared = (e: RowPreparedEvent<RICriteriaRecordDTO, RICriteriaRecordDTO>) => {
            $log.info( 'onRowPrepared', e );
            if ( e.rowType == 'data' ) {
                if (e.data.intCritType == 'U') {
                    $log.info( 'faiComplete', e );
                    $(e.rowElement).addClass('tip-yellow-background');
                }
            }
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);

            this.riCriteriaGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.riCriteriaGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.selectRowsByIndexes([this.domain.selectedCriteriaIndex]);
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.handleSelection(e.component.getSelectedRowsData());
        };
        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            e.component.selectRowsByIndexes( [e.rowIndex ]);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.handleSelection(e.component.getSelectedRowsData());
        };
        gridConfig.onRowUpdated = ( e ) => {
            $log.info( 'onRowUpdated', e );
            this.dataModified();
        };
        gridConfig.onRowRemoved = (e) => {
            for (let row of this.domain.RICriteriaListData) {
                this.calculatePassFailQty(row);
            }
            e.component.refresh();
            e.component.repaint();
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == 'dataRow') {
                $log.info('onEditorPreparing', e);

                if (e.dataField == 'defectCode' && e.parentType == 'dataRow' && !((e.row.data.sampleSize > 1 && e.row.data.measurementType == 'A' && this.countRIResultRows(e.row.data.riResultPk) == 1 && e.row.data.failQty > 0) || e.row.data.isMeasurementFailed || (e.row.data.measurementType == 'A' && e.row.data.attribute == 'FAIL'))) {
                    e.cancel = true;
                    return;
                }
                if (e.dataField == 'passQty' && e.parentType == 'dataRow' && !this.canEditQtyFields(e.row.data)) {
                    e.cancel = true;
                    return;
                }
                if (e.dataField == 'failQty' && e.parentType == 'dataRow' && !this.canEditQtyFields(e.row.data)) {
                    e.cancel = true;
                    return;
                }
                if (e.row && this.hasValidationFailed(e.row.data.critCode, e.row.data.riResultPk)) {
                    // e.editorOptions.disabled = true;
                    e.cancel = true;
                } else {
                    if (e.dataField == "attribute" || e.dataField == "operationStatus" || e.dataField == "defectCode") {
                        e.editorOptions.onFocusIn =  (e1) => {
                            if (!(e1.component.option("opened")) && !this.hasValidationFailed(e.row.data.critCode, e.row.data.riResultPk)) {
                                e1.component.open();
                                this.checkSkill(e.row.data);
                            }
                        };
                        if (e.dataField == "defectCode") {
                            e.editorOptions.onOpened = (f) => {
                                f.component._popup.option('width', 250);
                            };
                        }
                    } else if (e.dataField == "measure") {
                        e.editorOptions.onKeyDown = (args) => {
                            if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                                const parsedVal = parseFloat(args.event.target.value);
                                const isValueChanged = (e.row.data.measure != parsedVal);
                                e.row.data.measure = parsedVal;
                                if (isNaN(e.row.data.measure)) {
                                    e.row.data.measure = null;
                                }
                                if (isValueChanged) {
                                    this.dataModified();
                                    e.editorOptions.onValueChanged({ value: args.event.target.value });
                                }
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
                                if (e.row.data.measurementType == 'V' && (this.domain.riSetup.alwPfEdAftMeas == 'P' || this.domain.riSetup.alwPfEdAftMeas == 'M')) {
                                    this.isUpDownOrEnterKeyPressed = true;
                                    this.showWarningForPassFail(e, args.event.target.value, e.dataField);
                                    args.event.preventDefault();
                                    args.event.stopPropagation();
                                } else {
                                    e.row.data[e.dataField] = args.event.target.value;
                                    this.dataModified();
                                    this.processRIResultFields(e.dataField, args.event.target.value, e);
                                    for (let c = 0; c < this.domain.RICriteriaListData.length; c++) {
                                        if (this.domain.RICriteriaListData[c].riResultPk == e.row.data.riResultPk) {
                                            this.criteriaStatusUpdate(this.domain.RICriteriaListData[c]);
                                            this.attributeUpdate(this.domain.RICriteriaListData[c]);
                                        }
                                    }
                                    this.handleKeys(e, args);
                                }
                            }
                        };
                    } else if (e.dataField === 'actionCode') {
                        let selectedFinding = this.findingList.filter( item => {
                            return item.findingCode === this.domain.selectedCriteria.findingCode;
                        });
                        e.editorOptions.dataSource = {
                            "store":  this.actionList,
                            "filter": e.row.data.findingCode ? (selectedFinding[0].isReplacementFinding === "T" ?
                                [ [ "isReplacementAction", "=", "T" ] ] : null) : (e.row.data.findingCode === "" ?
                                [ [ "isReplacementAction", "<>", "F" ], "and", [ "isReplacementAction", "<>", "T" ] ] :
                                [ [ "isReplacementAction", "=", "F" ], "and", [ "isReplacementAction", "=", "T" ] ])
                        };
                    }
                    e.editorOptions.onValueChanged = (args) => {
                        this.lastEditedRow = e.row.data;
                        if (this.hasValidationPassed(e.row.data.critCode, e.row.data.riResultPk)) {
                            if (e.dataField == "serialNum") {
                                $log.info('onValueChanged', args);
                                if (this.checkPieceSerialCombo(args.value, e.row.data.piece, e.row.data.critCode, e.row.data.critType)) {
                                    e.row.data.serialNum = args.value;
                                    this.dataModified();
                                }
                            }

                            if (e.dataField == "piece") {
                                $log.info('onValueChanged', args);
                                if (this.checkPieceSerialCombo(e.row.data.serialNum, args.value, e.row.data.critCode, e.row.data.critType)) {
                                    e.row.data.piece = args.value;
                                    this.dataModified();
                                    for (let row of this.domain.RICriteriaListData) {
                                        this.calculatePassFailQty(row);
                                    }
                                }
                            }

                            if (e.dataField == "faiComplete") {
                                $log.info('onValueChanged', args);
                                e.row.data.faiComplete = args.value ? 'T' : 'F';
                                this.dataModified();
                                this.processRIResultFields('faiComplete', e.row.data.faiComplete, e);
                            }

                            if (e.dataField == "measure") {
                                $log.info('onValueChanged', args);
                                if (e.row.data.measurementType === 'A') {
                                    e.cancel = true;
                                }
                                e.row.data.measure = args.value;
                                if(e.row.data.measure === "") {
                                    e.row.data.measure = null;
                                }
                                 this.dataModified();
                                this.calculatePassFailQty(e.row.data);
                            }

                            if (e.dataField == "attribute") {
                                $log.info('onValueChanged', args);
                                if (e.row.data.measurementType === 'V') {
                                    e.cancel = true;
                                }
                                e.row.data.attribute = args.value;
                                if (args.value != args.previousValue) {
                                    this.dataModified();
                                }
                                this.calculatePassFailQty(e.row.data);
                            }

                            if (e.dataField == "passQty") {
                                const value = this.convertToProperDecimalValue(args.event.target.value, 4);
                                if (e.row.data.measurementType == "V") {
                                    if (!this.isUpDownOrEnterKeyPressed) {
                                        this.showWarningForPassFail(e, value, "passQty");
                                    }
                                } else {
                                    this.updateValue(e, value, "passQty");
                                }
                            }
                            if (e.dataField == "failQty") {
                                const value = this.convertToProperDecimalValue(args.event.target.value, 4);
                                if (e.row.data.measurementType == "V") {
                                    if (!this.isUpDownOrEnterKeyPressed) {
                                        this.showWarningForPassFail(e, value, "failQty");
                                    }
                                } else {
                                    this.updateValue(e, value, "failQty");
                                }
                            }
                            if (e.dataField == "operationStatus") {
                                $log.info('onValueChanged', args);
                                e.row.data.operationStatus = args.value;
                                this.dataModified();
                                this.processRIResultFields('operationStatus', args.value, e);
                            }
                            if (e.dataField == "defectCode") {
                                $log.info('onValueChanged', args);
                                e.row.data.defectCode = args.value;
                                this.dataModified();
                                this.processRIResultFields('defectCode', args.value, e);
                            }
                            if (e.dataField == "actionCode") {
                                $log.info('onValueChanged', args);
                                e.row.data.actionCode = args.value;
                                this.dataModified();
                            }
                            if (e.dataField == "findingCode") {
                                $log.info('onValueChanged', args);
                                e.row.data.findingCode = args.value;
                                e.row.data.actionCode = null;
                                this.dataModified();
                            }
                        } else {
                            this.checkSkill(e.row.data);
                        }
                        e.component.selectRows([ e.row.data ], false);
                        if(!this.currentModifiedRICriteriaPKList.includes(e.row.data.riNumResultPk)) {
                            this.currentModifiedRICriteriaPKList.push(e.row.data.riNumResultPk);
                        }
                    };
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            if (this.hasValidationFailed(e.data.critCode, e.data.riResultPk)) {
                e.cancel = true;
            } else if (e.column.dataField === 'measure') {
                if (e.data.measurementType === 'A') {
                    e.cancel = true;
                }
                if (e.data.measurementType === 'V' && e.data.toleranceType === 'C') {
                    e.cancel = true;
                }
            } else if (e.column.dataField === 'attribute') {
                if (e.data.measurementType === 'V') {
                    e.cancel = true;
                }
            } else if (e.column.dataField === 'passQty' || e.column.dataField === 'failQty') {
                let overrideNoEdit = false;
                if (this.userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus == 'T') {
                    let statusCode = e.data.operationStatus;
                    let opStatus = this.inspectionData.operationStati.find( item => {
                        return item.statusCode == statusCode;
                    });
                    if (opStatus && opStatus.suppressCriteriaMeasureRi == 'T') {
                        overrideNoEdit = true;
                    }
                    if (e.data.measurementType === 'V' && e.data.measurementReq === 'F' && !overrideNoEdit) {
                        e.cancel = true;
                    }
                }
            }
            if (e.column.dataField != 'faiComplete') {
                e.component.selectRows([ e.data ], false);
                if (e.cancel != true) {
                    if (e.component.hasEditData()) {
                        e.component.saveEditData();
                    }
                    this.checkSkill(e.data);
                }
            }
        };

        gridConfig.stateStoring = this.receivingInspectionCriteriaGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.receivingInspectionCriteriaGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

	canEditQtyFields(data: any): boolean {
		return (data.sampleSize >= 0
                    && (data.measurementType == 'A' || (data.measurementType == 'V' && data.measurementReq == 'T'))
                    && this.countRIResultRows(data.riResultPk) == 1);
	}

    changeSelectedRow(){
        this.dataGrid()?.getGridInstance().selectRows([this.domain.selectedCriteria], false );
    }

    countResultRows(riResultPk: number) {
        let count = 0;
        for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
            if (this.domain.RICriteriaListData[i].riResultPk == riResultPk) {
                count++;
            }
        }
        return count;
    }

    async handleSelection (data: RICriteriaRecordDTO[]): Promise<void> {
        if (this.handlingSelection) {
            return;
        }
        $log.info("handleSelection: ", data);
        let selectedRowsData = data;
        let selectedRowKeys = this.dataGrid().getGridInstance().getSelectedRowKeys();
        // handleSelection is being called inside timeout of 100ms and it appears that the grid selection can be changed within 100ms again
        // as a result when this function starts execution, it gets the latest selection and not the one for which it was called
        // E.g selection changed from 0 to 1 at 15 ms and handle selection is called,
        // and selection again get changed from 1 to 2 at 30ms and handle selection is called again
        // after 100ms both of the handleSelection will get the selected data as 2 and will do similar stuff again like saving same record two times
        if (data && selectedRowKeys) {
            const notSame = Boolean(data.find(r => !selectedRowKeys.includes(r)));
            if (notSame) {
                return;
            }
        }

        if (!this.canEditCriteriaGridAndResults) {
            if (this.domain.getFlagChange() && !this.domain.isInitiationStarted) {
                // This case will never arise but just to be safe we added it if data was edited by any means.
                this.domain.cancelChanges();
                if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                    this.unlockRecord(this.domain.currentSelectedRI.risn);
                }
            }
            this.domain.selectedCriteria = selectedRowsData[0] ?? {};
            this.loadInspectionData();
        } else if (this.reqSerialMeasurement() && this.domain.getFlagChange() == false && selectedRowsData.length > 0) {
            let currentRow = this.domain.RICriteriaListData.findIndex(row => row.riNumResultPk === selectedRowsData[0].riNumResultPk);
            if ((currentRow != this.domain.selectedCriteriaIndex || this.firstLoad) && currentRow != -1) {
                this.checkSkill(selectedRowsData[0]);
                // TFS-2500796: Use selectedRowsData[0] directly instead of searching in array
                this.domain.selectedCriteria = selectedRowsData[0];
                this.domain.selectedCriteriaIndex = currentRow;
                this.loadInspectionData();
            }
        } else if (selectedRowsData.length > 0) {
            let futureRowIndex = this.domain.RICriteriaListData.findIndex(row => row.riNumResultPk === selectedRowsData[0].riNumResultPk);
            if (futureRowIndex != this.domain.selectedCriteriaIndex) {
                if (this.domain.selectedCriteria.riResultPk != this.domain.RICriteriaListData[futureRowIndex].riResultPk
                    && this.domain.selectedCriteria.critCode != this.domain.RICriteriaListData[futureRowIndex].critCode
                ) {
                    let rows: RICriteriaRecordDTO[] = [];
                    for (const element of this.domain.RICriteriaListData) {
                        if (element.riResultPk == this.domain.selectedCriteria.riResultPk) {
                            rows.push(element);
                        }
                    }
                    this.handlingSelection = true;
                    this.requirePassFailValidation(rows).then(() => {
                        return this.lotQtyValidation(rows);
                    }).then(() => {
                        this.saveMultiRow(rows, true).then(isSaved => {
                            setTimeout(() => {
                                this.handlingSelection = false;
                                if (isSaved) {
                                    let currentRow = this.domain.RICriteriaListData.findIndex(row => row.riNumResultPk === selectedRowsData[0].riNumResultPk);
                                    // TFS-2500796: Use selectedRowsData[0] directly instead of searching in array
                                    this.domain.selectedCriteria = selectedRowsData[0];
                                    this.domain.selectedCriteriaIndex = currentRow;
                                    this.changeSelectedRow();
                                    this.checkSkill(selectedRowsData[0]);
                                    this.loadInspectionData();
                                } else {
                                    this.changeSelectedRow();
                                    this.dataGrid().getGridInstance().refresh();
                                }
                            }, 100);
                        });
                    }).catch(() => {
                        this.handlingSelection = false;
                    });
                } else {
                    // TFS-2500796: Assign selected row data directly
                    this.domain.selectedCriteria = selectedRowsData[0];
                    this.validateSingleRow(this.domain.selectedCriteria).then(data => {
                        $log.info("data: ", data);
                        if (data == true) {
                            let currentRow = this.domain.RICriteriaListData.findIndex(row => row.riNumResultPk === selectedRowsData[0].riNumResultPk);
                            // TFS-2500796: DO NOT overwrite selectedCriteria - it's already correctly assigned from selectedRowsData[0]
                            // this.domain.selectedCriteria = this.domain.RICriteriaListData[currentRow] ?? {};
                            if (currentRow != this.domain.selectedCriteriaIndex && currentRow != -1) {
                                this.domain.selectedCriteriaIndex = currentRow;
                                this.loadInspectionData();
                            }
                        }
                        this.changeSelectedRow();
                    });
                }
            } else {
                this.domain.selectedCriteria = selectedRowsData[0];
                this.loadInspectionData();
            }
        }
    }

    checkSkill(selectedRow: RICriteriaRecordDTO): void {
        this.validatedCriteria = false;
        if (this.getInspStatus() != 'W' && !this.hasValidationPassed(selectedRow.critCode, selectedRow.riResultPk)) {
            // Begin newly added code
            let params: SkillValidationParams = {
                "value":       selectedRow.critCode,
                "valueSn":     selectedRow.riResultPk,
                "valueType":   "riCriteria",
                "modLinkFrom": "RI_RESULT",
                "module":      "RI"
            };
            this.validationData = selectedRow;
            this.checkSkillValidation(params);
            // End newly added code
        } else if (this.getInspStatus() != 'W' && this.hasValidationPassed(selectedRow.critCode, selectedRow.riResultPk)) {
            // need to set validated flag back to true so user can edit criteria
            this.validatedCriteria = true;
        }
    }

    checkPieceSerialCombo(serialNumber, piece, critCode, critType) {
        let result = true;
        let skipValidationForCritType: string[] = ['X', 'I'];

        if (this.inspectionData.riRecord.isSerialized === "T") {
            for (var i = 0; i < this.domain.RICriteriaListData.length; i++) {
                if (this.domain.selectedCriteriaIndex != i && this.domain.RICriteriaListData[i].critCode == critCode
                    && areNonEmptyEqualStrings(this.domain.RICriteriaListData[i].piece, piece) && areNonEmptyEqualStrings(this.domain.RICriteriaListData[i].serialNum, serialNumber)
                    && !isValueInList(critType, skipValidationForCritType) && !isValueInList(this.domain.RICriteriaListData[i].critType, skipValidationForCritType)) {
                    result = false;
                    this.domain.RICriteriaListData[i].serialNum = "";
                    let message = this.lang().DUPLICATE_SN_PIECE_COMBO;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
                if (this.domain.selectedCriteriaIndex != i && this.domain.RICriteriaListData[i].critCode == critCode
                    && (areNonEmptyEqualStrings(this.domain.RICriteriaListData[i].serialNum, serialNumber) || areNonEmptyEqualStrings(this.domain.RICriteriaListData[i].piece, piece))) {
                    result = false;
                    let message = this.lang().INVALID_SN_PIECE_COMBO;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
            }
        }
        return result;
    }

    // Insert criteria
    openInsertCriteria() {
        this.insertCriteriaObj = [];
        if (this.domain.selectedCriteria && this.domain.selectedCriteria.critType == 'X' && this.domain.selectedCriteria.instMtsn) {
            this.getInstructionMemoText(this.domain.selectedCriteria.instMtsn, this.domain.selectedCriteria.critCode, this.domain.selectedCriteria.critRev, this.domain.selectedCriteria.critType, this.domain.selectedCriteria.critSn, this.domain.selectedCriteria.originatingBusinessUnit).then(data => {
                this.actualInstructionsEditMemo = data;
                this.instructionsEditMemo = data;
                this.refreshDataSource.set(this.refreshDataSource() + 1);
            }).catch(err => {
                this.showWarningMessages(err);
            });
        }
        this.refreshDataSource.set(this.refreshDataSource() + 1);
        showModal(this.riInsertCriteria().nativeElement);
    }

    insertCriteriaType(common: boolean) {
        this.insertCriteriaObj = [];
        if (common) {
            this.insertCriteriaObj.insertCommon = true;
            this.insertCriteriaObj.insertBlank = false;
        } else {
            this.insertCriteriaObj.insertBlank = true;
            this.insertCriteriaObj.insertCommon = false;
        }
    }

    insertCriteriaDone() {
        if (this.insertCriteriaObj.commonCriteria != null) {
            let params: RICriteriaAuxRequestDTO = {
                businessUnit: this.userData.businessUnit,
            };
            let newCrit: RiCommCrit;
            this.receivingInspectionCriteriaService.getCommonCriteriaListForRiProcess(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessages(data.message);
                } else if (data.riCommCritList) {
                    data.riCommCritList = data.riCommCritList.filter(criteria => criteria.critCode == this.insertCriteriaObj.commonCriteria);
                    if (data.riCommCritList.length) {
                        newCrit = data.riCommCritList[0];
                        // newCrit.critType = "I";

                        let insert: RICriteriaInsertRequestDTO = {
                            "risn":           this.inspectionData.riRecord.risn,
                            "commonCriteria": newCrit,
                            "businessUnit":   this.userData.businessUnit,
                        };
                        this.receivingInspectionCriteriaService.riAddCritToInspection(insert).subscribe(data2 => {
                            if (data2.message) {
                                this.showWarningMessages(data2.message);
                            } else {
                                data2.riCriteriaRecords = data2.riCriteriaRecords ? data2.riCriteriaRecords : [];
                                data2.riCriteriaRecords.forEach(row => {
                                    row.passQty = 0;
                                    row.failQty = 0;
                                    this.domain.RICriteriaListData.splice(this.domain.selectedCriteriaIndex++, 0, row);
                                    this.domain.originalCriteriaGridData.splice(this.domain.selectedCriteriaIndex++, 0, row);
                                });
                                this.domain.selectedCriteria = this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex] ?? {};
                                this.changeSelectedRow();
                                this.tryAutoExpandInstructions();
                                this.loadData();
                            }
                        });
                    }
                }
            });
        } else if (this.insertCriteriaObj.blankCriteria != null) {
            let blankCriteria: RIBlankCritInsertRequestDTO = {
                "blankCritDesc":     this.insertCriteriaObj.blankCriteria,
                "blankInstText":     this.instructionsEditMemo,
                "risn":              this.domain.currentSelectedRI.risn,
                "businessUnit":      this.userData.businessUnit,
                "instAttachmentGrp": this.insertCriteriaObj.attachmentGrp,
                "addAfter":          this.domain.selectedCriteria ? this.domain.selectedCriteria.riResultPk : 0,
                "inspOrigin":        this.domain.currentSelectedRI.inspOrigin
            };
            this.receivingInspectionCriteriaService.riAddBlankCriteria(blankCriteria).subscribe(data => {
                if (data.message) {
                    this.showWarningMessages(data.message);
                } else {
                    if (lodash.isArray(data.riCriteriaRecords)) {
                        data.riCriteriaRecords = data.riCriteriaRecords ? data.riCriteriaRecords : [];
                        data.riCriteriaRecords.forEach(row => {
                            this.domain.RICriteriaListData.splice(this.domain.selectedCriteriaIndex++, 0, row);
                            this.domain.originalCriteriaGridData.splice(this.domain.selectedCriteriaIndex++, 0, row);
                        });
                        this.domain.selectedCriteria = this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex] ?? {};
                        this.changeSelectedRow();
                        this.loadData();
                    }
                }
            });
        } else {
            this.modifyBlankCriteria();
        }
    }

    modifyBlankCriteria() {
        let params: RIBlankCritModRequestDTO = {
            riResultPk:   this.domain.selectedCriteria.riResultPk,
            businessUnit: this.userData.businessUnit,
        };
        if (this.insertCriteriaObj.blankDescription) {
            params.blankCritDesc = this.insertCriteriaObj.blankDescription;
        }
        if (this.insertCriteriaObj.editInstructions && this.instructionsEditMemo != this.actualInstructionsEditMemo) {
            params.blankInstText = this.instructionsEditMemo;
            params.blankInstChanged = true;
        }
        if (this.insertCriteriaObj.editInstructions && this.insertCriteriaObj.attachmentGrp) {
            params.instAttachmentGrp = this.insertCriteriaObj.attachmentGrp;
        }
        this.receivingInspectionCriteriaService.modifyBlankCriteria(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else if (data.riCriteriaRecords) {
                this.updateDmWhereUsedList();
                this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex] = { ...this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex],
                    ...data.riCriteriaRecords[0]
                };
                this.domain.originalCriteriaGridData[this.domain.selectedCriteriaIndex] = { ...this.domain.originalCriteriaGridData[this.domain.selectedCriteriaIndex],
                    ...data.riCriteriaRecords[0]
                };
                this.domain.selectedCriteria = this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex] ?? {};
                this.changeSelectedRow();
                this.dataGrid().getGridInstance().refresh();
                this.loadInspectionData();
            }
        });
    }

    editCriteria(description) {
        this.insertCriteriaObj = [];
        if (description == true) {
            this.insertCriteriaObj.editBlank = true;
        } else {
            this.insertCriteriaObj.editInstructions = true;
        }
    }

    deleteCriteria() {
        let params: RIDeleteCriteriaRequestDTO = {
            "deleteCriteria": true,
            "businessUnit":   this.userData.businessUnit,
            "risn":           this.inspectionData.riRecord.risn,
            "riResultPk":     this.domain.selectedCriteria.riResultPk,
            "inspOrigin":     this.inspectionData.riRecord.inspOrigin
        };
        this.receivingInspectionCriteriaService.riDeleteCriteria(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                for(let index = 0; index<this.currentModifiedRICriteriaPKList.length; index++) {
                    if(this.currentModifiedRICriteriaPKList[index] == this.domain.selectedCriteria.riNumResultPk) {
                        this.currentModifiedRICriteriaPKList.splice(index, 1);
                        break;
                    }
                }
                this.loadData();
            }
        });
    }

    // Record Tools

    // Manage Row modal

    manageRows () {
        if (this.domain.selectedCriteria.critIs100PctRequired == "T") {
            let message = this.lang().MANAGE_ROWS_FAILED_CRITERIA_1916.replace( "%1%", this.domain.selectedCriteria.critCode );
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.addRemainingMeasureRows();
                }
            });
        } else {
            showModal(this.riInspectManageRows().nativeElement);
        }
    }

    addMeasurement() {
        //Find current row
        let row = this.dataGrid().getGridInstance().getSelectedRowsData();
        let insertCopyRow = row[0];
        let rowIndex = this.domain.RICriteriaListData.indexOf(insertCopyRow);
        let  newRow: any = lodash.merge( {}, this.domain.RICriteriaListData[rowIndex] ); //SHALLOW COPY the row.
        this.appendMeasurement( newRow, rowIndex );
        newRow.isNewMeasurement = true;
        this.calculatePassFailQty(newRow);
        //copy the values from the current row.
        $log.info("Insert row.  Previous row is:", insertCopyRow);
        let params: RIInspectSaveRequestDTO = {
            "businessUnit":         this.userData.businessUnit,
            "risn":                 this.domain.currentSelectedRI.risn,
            "riCriteriaRecords":    [ newRow ],
            "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : []
        };
        this.receivingInspectionCriteriaService.riAddCriteriaRow(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.RICriteriaListData.splice(rowIndex + 1, 0, lodash.cloneDeep(data.riCriteriaRecords[0]));
                this.domain.originalCriteriaGridData.splice(rowIndex + 1, 0, lodash.cloneDeep(data.riCriteriaRecords[0]));
                this.dataGrid().getGridInstance().refresh();
                this.recalculateRowOrder();
            }
        });
    }

    addRemainingMeasureRows() {
        //Find current row
        let row = this.dataGrid().getGridInstance().getSelectedRowsData();

        let insertCopyRow = row[0];
        let rowIndex = this.domain.RICriteriaListData.indexOf(insertCopyRow);
        //copy the values from the current row.
        let params: RIInspectSaveRequestDTO = {
            "businessUnit":         this.userData.businessUnit,
            "risn":                 this.domain.currentSelectedRI.risn,
            "riCriteriaRecords":    [ insertCopyRow ],
            "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : []
        };
        this.receivingInspectionCriteriaService.riAddRemainingCriteriaRows(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.RICriteriaListData.splice(rowIndex + 1, 0, ...data.riCriteriaRecords);
                this.domain.originalCriteriaGridData.splice(rowIndex + 1, 0, ...data.riCriteriaRecords);
                this.recalculateRowOrder();
            }
        });
    }

    appendMeasurement(newRow: RICriteriaRecordDTO, rowIndex: number) {
        newRow.numResultSn = 0; // this will be added at the server
        newRow.attribute = "";
        newRow.measure = null;
        newRow.passQty = 0;
        newRow.failQty = 0;
        newRow.serialNum = null;
        newRow.piece = null;
        if (this.inspectionData.transactList) {
            if (this.inspectionData.transactList.length === 1 && this.domain.riSetup.requireSerialMeasurements === 'T') {
                newRow.serialNum = this.inspectionData.transactList[0].beginningSn;
            }
        }
    }

    deleteMeasurement() {
        //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.
        //Find current row
        let rows = this.dataGrid().getGridInstance().getSelectedRowsData();
        let selectedRow = rows[0];
        let rowIndex = this.domain.RICriteriaListData.indexOf(selectedRow);
        let numRows = this.getMeasurementQtyRows(selectedRow).numRows;
        let measurementRows = 0;
        this.domain.RICriteriaListData.forEach(c => {
            if ((c.riResultPk === selectedRow.riResultPk) && (c.critSn === selectedRow.critSn) && (c.critType === selectedRow.critType)) {
                measurementRows++;
            }
        });
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if (measurementRows > numRows) {
            let params: RIInspectSaveRequestDTO = {
                "businessUnit":         this.userData.businessUnit,
                "risn":                 this.domain.currentSelectedRI.risn,
                "riCriteriaRecords":    [ selectedRow ],
                "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : []
            };
            this.receivingInspectionCriteriaService.riDeleteCriteriaRow(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessages(data.message);
                } else {
                    this.domain.RICriteriaListData.splice(rowIndex, 1);
                    this.domain.originalCriteriaGridData.splice(rowIndex, 1);
                    this.recalculateRowOrder();
                    if (this.domain.RICriteriaListData.length == 0) {
                        this.domain.selectedCriteria = {};
                        return;
                    }
                    if (rowIndex == this.domain.RICriteriaListData.length) {
                        rowIndex = this.domain.RICriteriaListData.length - 1;
                    }
                    this.domain.selectedCriteria = this.domain.RICriteriaListData[rowIndex] ?? {};
                    this.changeSelectedRow();
                    this.tryAutoExpandInstructions();
                }
            });
        } else {
            this.showWarningMessages("THE_ROW_CANNOT_BE_DELETED");
        }
    }

    getMeasurementQtyRows(criteria) {
        let preLoad = "";
        if (criteria.preloadQtyType) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = criteria.sampleSize < 1 ? 1 : criteria.sampleSize;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch (preLoad) {
            case "1":
                numRows = (this.inspectionData.riRecord.isSerialized === 'T') ? sampleSize : 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
                $log.warn("Unknown preloadQtyType value when evaluating deletion of measurement row.");
        }
        if (numRows < 1) {
            numRows = 1;
        }
        let response = {
            "numRows":      numRows,
            "rowsPerPiece": rpp //For looping, to count pieces.
        };
        return response;
    }

    recalculateRowOrder() {
        for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
            this.domain.RICriteriaListData[i].rowOrder = i + 1;
            this.domain.originalCriteriaGridData[i].rowOrder = i + 1;
        }
    }

    createTimeStamp () {
        $log.info( 'createTimeStamp()' );
        let currentTime = moment().format( "MMM DD, YYYY" ) + " at " + moment().format( "h:mm:ss A" );

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime + "\n\n";
        this.resultsCommentsTextEditor().instance.insertText(0, timeStamp,  {});
        this.changedMemotext();
    }

    // FAI Details
    faiDetailOpen() {
        this.riFaiDetailGridConfig = this.getFaiGridConfig();
        this.getFaiTextArea(this.domain.riFirstArticle);
        showModal(this.riFaiDetail().nativeElement);
    }

    getFaiTextArea(fai: RiFirstArticle) {
        this.faiAttachSettings.attachmentGrp = fai.faiScopeAttachGrp;

        this.getMemoText(fai.faiScopeMtsn).then(data => {
            this.faiTextArea = data;
        }).catch(message => {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    getFaiGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<RiFirstArticleTransact>(this.riFaiDetailGridContainer);
        gridConfig.columns = this.receivingInspectionCriteriaService.getRiFaiColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.height = 200;
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getFaiTextArea(e.data);
            }
        };
        return gridConfig;
    }

    // memo
    changedMemotext() {
        this.dataModified();
        this.lastEditedRow = this.domain.selectedCriteria;
        this.processResultsRemarks(this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex]);
    }

    changedInstructionsMemotext() {
        this.dataModified();
        this.processInstructionsRemarks(this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex]);
    }

    dataModified() {
        this.domain.setFlagChange(true);
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn && this.domain.lockedSn != this.domain.currentSelectedRI.risn) {
            this.lockRiRecord(this.domain.currentSelectedRI.risn);
        }
    }

    processResultsRemarks(rowData: RICriteriaRecordDTO) {
        if(!this.currentModifiedRICriteriaPKList.includes(rowData.riNumResultPk)) {
            this.currentModifiedRICriteriaPKList.push(rowData.riNumResultPk);
        }
        if (!this.loading && !this.loadingFirstArticle) {
            rowData.isTextRevised = true;
            let critList = this.domain.RICriteriaListData.filter(c => {
                return (c.riResultPk === rowData.riResultPk);
            });
            critList.forEach(e => {
                e.isTextRevised = true;
                e.resultText = rowData.resultText;
            });
        }
    }

    processInstructionsRemarks(rowData) {
        if (!this.loading && !this.loadingFirstArticle) {
            rowData.isTextRevised = true;
            let critList = this.domain.RICriteriaListData.filter(c => {
                return (c.riResultPk === rowData.riResultPk);
            });
            critList.forEach(e => {
                e.isTextRevised = true;
                e.instructionsText = rowData.instructionsText;
                this.tryAutoExpandInstructions();
            });
        }
    }

    tryAutoExpandInstructions () {
        if (this.domain.riSetup.autoExpCritInstr == 'T') {
            let instance : any = this.instructionsCommentsTextEditor().instance;
            let quill:any = instance.getQuillInstance();
            if (quill.getLines().length > 13) {
                this.expandInstructions();
            }
        }
    }

    loadMemoTexts() {
        if (this.domain.selectedCriteria && !this.domain.selectedCriteria.isTextRevised) {
            this.getMemoText(this.domain.selectedCriteria.resultMtsn).then(data => {
                if (this.domain.selectedCriteria) {
                    this.domain.selectedCriteria.resultText = data;
                    $('#resultRemarks').html(this.domain.selectedCriteria.resultText);
                }
            }).catch(err => {
                this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
            this.getInstructionMemoText(this.domain.selectedCriteria.instMtsn, this.domain.selectedCriteria.critCode, this.domain.selectedCriteria.critRev, this.domain.selectedCriteria.critType, this.domain.selectedCriteria.critSn, this.domain.selectedCriteria.originatingBusinessUnit).then(data => {
                if (this.domain.selectedCriteria) {
                    this.domain.selectedCriteria.instructionsText = data;
                    $('#instructions').html(this.domain.selectedCriteria.instructionsText);
                    this.tryAutoExpandInstructions();
                }
            }).catch(err => {
                this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        } else if (this.domain.selectedCriteria) {
            if (this.domain.selectedCriteria.resultText) {
                $('#resultRemarks').html(this.domain.selectedCriteria.resultText);
            }
            if (this.domain.selectedCriteria.instructionsText) {
                $('#instructions').html(this.domain.selectedCriteria.instructionsText);
            }
        }
    }

    getMemoText(mtsn: number): Promise<any> {
        if (!mtsn || mtsn == 0) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO: MemoRequestDTO = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).subscribe(data => {
                    if (data.message) {
                        rej(this.getVariMessage(data.message));
                    } else {
                        res(data.memoHtml);
                    }
                });
            } else {
                res('');
            }
        });
    }

    // Attachment
    getAttachmentImage(attachmentGrpSignature) {
        // 3D criteria: the visible attachment is a GLB handled by <cad-attachment-viewer>.
        // Set its inputs ONCE here (on selection) so they stay stable through the grid's
        // change-detection — and skip the image fetch (the GLB isn't an image).
        if (this.threeDModelEnabled && this.domain.selectedCriteria?.crit3dPartName) {
            this.selected3dBu.set(this.domain.selectedCriteria.originatingBusinessUnit ?? '');
            this.selected3dPart.set(this.domain.selectedCriteria.crit3dPartName);
            this.selected3dGrp.set(this.domain.selectedCriteria.attachmentGrpViewable ?? 0);
            this.domain.selectedCriteria.inspectionImage = this.transparentImage;
            this.image = this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, ' + this.transparentImage);
            return;
        }
        // Not a 3D criteria → hide the viewer.
        this.selected3dGrp.set(0);
        if (attachmentGrpSignature) {
            let params: AttachmentRequestDTO = {
                "moduleType":    'RI',
                "rStatus":       'A',
                "businessUnit":  this.domain.selectedCriteria.originatingBusinessUnit,
                "atSn":          0,
                "atRev":         0,
                "attachmentGrp": attachmentGrpSignature
            };
            this.receivingInspectionCriteriaService.getAdhocAttachment(params).subscribe(result => {
                if (result.attachment) {
                    this.domain.selectedCriteria.inspectionImage = result.attachment;
                } else {
                    this.domain.selectedCriteria.inspectionImage = this.transparentImage;
                }
                this.image = this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, '+this.domain.selectedCriteria?.inspectionImage+'');
            });
        } else {
            if ( this.domain.selectedCriteria ) {
                this.domain.selectedCriteria.inspectionImage = this.transparentImage;
                this.image = this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, '+this.domain.selectedCriteria?.inspectionImage+'');
            }
        }
    }

    zoomIn() {
        this.zoom++;
        $('#ipImageDiv img').css('transform', 'scale(' + this.zoom + ')');
    }

    zoomOut() {
        if (this.zoom > 0) {
            this.zoom--;
            $('#ipImageDiv img').css('transform', 'scale(' + this.zoom + ')');
        }
    }

    saveResultRemarksAttachments(attachmentGrp: number): void {
        this.dataModified();
        this.resultAttachSettings.attachmentGrp = attachmentGrp;
        this.domain.selectedCriteria.resultAttachmentGrp = attachmentGrp;
        this.currentModifiedRICriteriaPKList.push(this.domain.selectedCriteria.riNumResultPk);
        this.processResultsAttachment(this.domain.selectedCriteria);
    }

    processResultsAttachment(rowData) {
        let critList = this.domain.RICriteriaListData.filter(c => {
            return (c.riResultPk === rowData.riResultPk);
        });
        critList.forEach(e => {
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        });
    }

    saveInstructionsAttachments(attachmentGrp) {
        this.dataModified();
        this.domain.selectedCriteria.instAttachmentGrp = attachmentGrp;
        if (this.insertCriteriaObj) {
            this.insertCriteriaObj.attachmentGrp = attachmentGrp;
        }
    }

    saveEditInstructionsAttachments(attachmentGrp) {
        if (this.insertCriteriaObj) {
            this.insertCriteriaObj.attachmentGrp = attachmentGrp;
        }
    }

    completeValadations(rows) {
        return new Promise((resolve, reject) => {
            this.forceDefectValidation(rows).then(a => {
                this.requireTextValidation(rows).then(b => {
                    this.requirePassFailValidation(rows).then(c => {
                        this.lotQtyValidation(rows).then(d => {
                            this.measurementsValidation(rows).then(e => {
                                this.duplicateSnCheckValidation().then(f => {
                                    resolve(true);
                                }, reason => {
                                    reject(reason);
                                });
                            }, reason => {
                                reject(reason);
                            });
                        }, reason => {
                            reject(reason);
                        });
                    }, reason => {
                        reject(reason);
                    });
                }, reason => {
                    reject(reason);
                });
            }, reason => {
                reject(reason);
            });
        });
    }

    forceDefectValidation(rows) {
        //Force Defect Code For Failed Criteria
        return new Promise((resolve, reject) => {
            if (this.domain.riSetup.frcDefectCodeFailCrit == "M" || this.domain.riSetup.frcDefectCodeFailCrit == "P") {
                this.riInspectInspectWarningData = [];

                for (var i = 0; i < rows.length; i++) {
                    if (rows[i].operationStatus == 'FAIL' && rows[i].defectCode == null) {
                        this.riInspectInspectWarningData.push(rows[i].critCode);
                    }
                }

                if (this.riInspectInspectWarningData.length > 0 && this.domain.riSetup.frcDefectCodeFailCrit == "M") {
                    let message = this.lang().ENTER_DEFECT_ON_FAILED_CRITERIA.replace("%1%", this.riInspectInspectWarningData);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                        return res == this.enums.MESSAGE_DIALOG_BOX.YES ? resolve(true) : resolve(false);
                    });
                } else if (this.riInspectInspectWarningData.length > 0 && this.domain.riSetup.frcDefectCodeFailCrit == "P") {
                    let message = this.lang().DEFECT_CODE_HAS_NOT_BEEN_ENTERED_ON_THE_FAILED_CRITERIA.replace("%1%", this.riInspectInspectWarningData);
                    this.showWarningMessages(message);
                    reject(false);
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    requireTextValidation(rows) {
        //Require Text to be entered in results feild
        return new Promise((resolve, reject) => {
            this.riInspectInspectWarningData = [];

            for (let i = 0; i < rows.length; i++) {
                if (rows[i].resultText == '' || rows[i].resultText == null) {
                    this.riInspectInspectWarningData.push(rows[i].critCode);
                }
            }

            if (this.domain.riSetup.reqResultText == "M" && this.riInspectInspectWarningData.length > 0) {
                let message = this.lang().RESULT_TEXT_NOT_ENTERED_ON_CRITERIA.replace("%1%", this.riInspectInspectWarningData);
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    return res == this.enums.MESSAGE_DIALOG_BOX.YES ? resolve(true) : resolve(false);
                });
            } else if (this.domain.riSetup.reqResultText == "P" && this.riInspectInspectWarningData.length > 0) {
                let message = this.lang().ENTER_RESULT_TEXT_FOR_CRITERIA.replace("%1%", this.riInspectInspectWarningData);
                this.showWarningMessages(message);
                reject(false);
            } else {
                resolve(true);
            }
        });
    }

    requirePassFailValidation(rows) {
        //Require Pass or Fail Total to be Greater than or equal to the Recommended Sample Size
        return new Promise((resolve, reject) => {
            if (this.domain.riSetup.reqPassFail == "M" || this.domain.riSetup.reqPassFail == "P") {
                this.riInspectInspectWarningData = [];

                for (var i = 0; i < rows.length; i++) {
                    if ((rows[i].passQty + rows[i].failQty) < rows[i].sampleSize) {
                        this.riInspectInspectWarningData.push(rows[i].critCode);
                    }
                }

                if (this.riInspectInspectWarningData.length > 0 && this.domain.riSetup.reqPassFail == "M") {
                    let message = this.lang().PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE.replace("%1%", this.riInspectInspectWarningData);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                        return res == this.enums.MESSAGE_DIALOG_BOX.YES ? resolve(true) : reject(false);
                    });
                } else if (this.riInspectInspectWarningData.length > 0 && this.domain.riSetup.reqPassFail == "P") {
                    let message = this.lang().PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE.replace("%1%", this.riInspectInspectWarningData);
                    this.showWarningMessages(message);
                    reject(false);
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    lotQtyValidation(rows) {
        return new Promise((resolve, reject) => {
            this.riInspectInspectWarningData = [];

            for (let i = 0; i < rows.length; i++) {
                if ((rows[i].passQty + rows[i].failQty) > this.domain.riIdentRec.riRecord.lotQty) {
                    this.riInspectInspectWarningData.push(rows[i].critCode);
                }
            }
            if (this.riInspectInspectWarningData.length > 0) {
                let message = this.lang().PASS_FAIL_QTY_GREATER_THAN_LOT_QTY.replace("%1%", this.riInspectInspectWarningData);
                this.showWarningMessages(message);
                reject(false);
            } else {
                resolve(true);
            }
        });
    }

    showWarningMessages(message: string) {
        message = this.getVariMessage(message);
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setMeasurementFailed(list: RICriteriaRecordDTO[]) {
        for (let row of list) {
            if (row.measurementType == "V") {
                if (row.measure !== null && this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.target, row.toleranceType)) {
                    row.isMeasurementFailed = false;
                } else if (row.measure !== null) {
                    row.isMeasurementFailed = true;
                }
            }
        }
    }

    handleKeys(e: EditorPreparingEvent, args: any) {
        let selKey = e.component.getSelectedRowKeys();
        e.component.saveEditData().then(() => {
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
                        $log.info('Cell Component', e.component.getCellElement(index, e.dataField));
                        e.component.focus(e.component.getCellElement(index, e.dataField));
                        if (e.dataField == 'measure' && e.row.data.measurementType == 'V') {
                            e.component.editCell(index, e.dataField);
                        } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                            let overrideNoEdit = false;
                            if (this.userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus == 'T') {
                                let statusCode = e.row.data.operationStatus;
                                let opStatus = this.inspectionData.gOperationStatusList?.find(item => {
                                    return item.statusCode == statusCode;
                                });
                                if (opStatus && opStatus.suppressCriteriaMeasureRi == 'T') {
                                    overrideNoEdit = true;
                                }
                            }
                            if (!((e.row.data.measurementType === 'V' || (e.row.data.measurementType === 'A' && (this.countResultRows(e.row.data.riResultPk) != 1 || e.row.data.sampleSize <= 1)))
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

    calculatePassFailQty(data: RICriteriaRecordDTO) {
        //Variable Actual
        if (data.measurementType == "V") {
            let dupRows = [];
            for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
                if (this.domain.RICriteriaListData[i].riResultPk == data.riResultPk) {
                    dupRows.push(this.domain.RICriteriaListData[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    if (data.measure !== null && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.target, data.toleranceType)) {
                        data.isMeasurementFailed = false;
                    } else if (data.measure !== null) {
                        data.isMeasurementFailed = true;
                    }
                    for (let j = 0; j < dupRows.length; j++) {
                        if (dupRows[j].measure !== null && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].target, dupRows[j].toleranceType)) {
                            multiComplete++;
                        } else if (dupRows[j].measure !== null) {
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
                            "serialNumber": dupRows[j].serialNum,
                            "piece":        dupRows[j].piece
                        };
                        if (dupRows[j].measure != null && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].target, dupRows[j].toleranceType)) {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].measure != null) {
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
                if (data.measure !== null && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.target, data.toleranceType)) {
                    data.passQty = data.sampleSize;
                    data.failQty = 0;
                    data.isMeasurementFailed = false;
                } else if (data.measure !== null) {
                    data.passQty = 0;
                    data.failQty = data.sampleSize;
                    data.isMeasurementFailed = true;
                }
            }
        }

        //Pass/Fail
        if (data.measurementType == "A") {
            let dupRows = [];
            for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
                if (this.domain.RICriteriaListData[i].riResultPk == data.riResultPk) {
                    dupRows.push(this.domain.RICriteriaListData[i]);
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
                            "serialNumber": dupRows[j].serialNum,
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
                    if (data.passQty) {
                        //Don't do anything to passQty
                        data.failQty = Math.round((data.sampleSize - data.passQty) * 10000) / 10000;
                        if (data.failQty < 0) {
                            data.failQty = 0;
                        }
                    } else {
                        data.passQty = data.sampleSize;
                        data.failQty = 0;
                    }
                } else if (data.attribute == "FAIL") {
                    if (data.failQty) {
                        //Don't do anything to failQty
                        data.passQty = Math.round((data.sampleSize - data.failQty) * 10000) / 10000;
                        if (data.passQty < 0) {
                            data.passQty = 0;
                        }
                    } else {
                        data.passQty = 0;
                        data.failQty = data.sampleSize;
                    }
                }
            }
        }

        for (let c = 0; c < this.domain.RICriteriaListData.length; c++) {
            if (this.domain.RICriteriaListData[c].riResultPk == data.riResultPk) {
                this.domain.RICriteriaListData[c].passQty = data.passQty;
                this.domain.RICriteriaListData[c].failQty = data.failQty;
            }
        }

        for (let c = 0; c < this.domain.RICriteriaListData.length; c++) {
            if (this.domain.RICriteriaListData[c].riResultPk == data.riResultPk) {
                this.criteriaStatusUpdate(this.domain.RICriteriaListData[c]);
                this.attributeUpdate(this.domain.RICriteriaListData[c]);
            }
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

    getCustomDataCalcGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.customDataCalcGridContainer);
        gridConfig.columns = this.receivingInspectionCriteriaService.getCustomDataCalcGridColumns(this.lang(), this.retrievalMethods);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'true'
        };
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig['editing'] =  {
            "mode": 'cell',
            "allowUpdating": !this.fieldReadOnly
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
        this.customDataCalcGridData = lodash.cloneDeep(this.currentCustomGrid);
        this.editCustomDataRow = false;
    }

    showWarnForToleranceOutOfRange() {
        let rows = this.dataGrid().getGridInstance().getSelectedRowsData();

        for (let index = 0; index < this.customDataCalcGridData.length ; index++) {
            let row = this.customDataCalcGridData[index];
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
        customDataCalc.customGrid = this.customDataCalcGridData;
        let gridString = JSON.stringify(customDataCalc);
        let riNumCustomDataCalc = this.currentRiNumCustomData ? this.currentRiNumCustomData : null;
        if (riNumCustomDataCalc) {
            riNumCustomDataCalc.customDataCalc = gridString;
        }
        let params: SaveRiNumCustomDataCalcHistRequestDTO = {
            "riNumCustDataCalcHist": riNumCustomDataCalc,
            "businessUnit":          this.userData.businessUnit
        };
        this.receivingInspectionCriteriaService.saveRiNumCustomDataCalcHist(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentRiNumCustomData = data.riNumCustDataCalcHist;
                let customData = data.riNumCustDataCalcHist.customDataCalc;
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
                    gridData[i].minDecimalPrecision = rows[0].minDecimalPrecision;
                }
                this.customDataCalcGridData = gridData;
                this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
                this.editCustomDataRow = false;
            }
        });
    }

    customDataCalc() {
        this.editCustomDataRow = false;
        this.customDataCalcGridData = [];
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
        let rows = this.dataGrid().getGridInstance().getSelectedRowsData();
        this.critCodeDesc = rows[0].critDesc;
        let params: GetCustomDataCalcRunTimeDataRequestDTO = {
            riNumResultPk: rows[0].riNumResultPk,
            businessUnit:  rows[0].businessUnit
        };
        this.receivingInspectionCriteriaService.getRiCustomDataCalcRunTimeData(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riCustomData) {
                this.currentRiNumCustomData = data.riCustomData;
                let customData = data.riCustomData.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                let i = 0;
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
                }
                this.customDataCalcGridData = gridData;
                this.numOfCustomRows = this.customDataCalcGridData.length;
                this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
                showModal(this.riCustomModal().nativeElement);
            }
        });
    }

    importRiCriteriaResults() {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadCriteriaResultsFile()" );
            inputElem.setAttribute( "accept", ".qif, .xml" );

            inputElem.addEventListener( 'change', ( evt ) => {
                let selectedFiles = evt.target.files;
                let fileRef = selectedFiles[0];
                this.uploadCriteriaResultsFile(fileRef);
                evt.target.value = null;
            }, false );
        }
        inputElem.click();
    }

    uploadCriteriaResultsFile(file) {
        if ( !file ) {
            return;
        }
        var reader = new FileReader();
        reader.onload = (e) => {
            var xmlData = e.target.result;
            let params: QIFUploadDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "xmlString":    xmlData as string,
                "risn":         this.domain.currentSelectedRI.risn
            };
            this.receivingInspectionCriteriaService.uploadRiCriteriaResults(params).subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", file.name);
                    this.showWarningMessages(warningMessage);
                } else {
                    this.loadData();
                }
            });
        };
        reader.readAsText(file);
    }

    hideAcceptForMachine() {
        return !(this.isInPollingMode);
    }

    acceptPolingValueForMachineFunction() {
        this.isInPollingMode = false;
        if (this.customDataMachineFunctioning) {
            this.editCustomDataRow = true;
        } else {
            this.dataModified();
        }
    }

    expandInstructions () {
        this.instructionsExpanded = true;
        this.instructionEditorHeight = 800;
        this.resultEditorHeight = 0;
    }

    contractInstructions () {
        this.instructionsExpanded = false;
        this.instructionEditorHeight = 333;
        this.resultEditorHeight = 167;
    }

    getInsTextEditingState() {
        let canEdit = true;
        if (this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.inspStatus != 'W') {
            canEdit = this.domain.riPwAdmin.insertCriteria == 'T';
        }
        return (this.domain.selectedCriteria && this.domain.selectedCriteria.critType == 'X') && !this.fieldReadOnly && canEdit;
    }

    // recordMeasurementPopUpOkClicked(value, charDimensionProperties) {
    //     if (value != this.domain.selectedCriteria.measure) {
    //         this.domain.selectedCriteria.measure = value != null ? value : null;
    //         this.dataModified();
    //         this.calculatePassFailQty(this.domain.selectedCriteria);
    //     }
    //     if (this.domain.selectedCriteria.charDimensionProperties != charDimensionProperties) {
    //         this.domain.selectedCriteria.charDimensionProperties = charDimensionProperties;
    //         this.dataModified();
    //     }
    // }

    isCriteriaGridEmpty() {
        return this.domain.originalCriteriaGridData?.length == 0;
    }

    showWarningForPassFail(e: EditorPreparingEvent, value: any, key: string) {
        if (this.domain.riSetup.alwPfEdAftMeas == 'P') {
            this.warningMessage = this.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE_SOFT_WARNING");
            this.warningMessage = this.warningMessage.replace("%1%", e.row.data.critCode);
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                e.component.cancelEditData();
                this.isUpDownOrEnterKeyPressed = false;
            });
        } else if (this.domain.riSetup.alwPfEdAftMeas == 'M') {
            this.warningMessage = this.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE");
            this.warningMessage = this.warningMessage.replace("%1%", e.row.data.critCode);
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateValue(e, value, key);
                } else {
                    e.component.cancelEditData();
                    this.isUpDownOrEnterKeyPressed = false;
                }
            });
        } else {
            this.updateValue(e, value, key);
        }
    }

    updateValue(e: EditorPreparingEvent, value: any, key: string) {
        if (this.domain.RICriteriaListData) {
            e.row.data[key] = value;
            this.dataModified();
            this.processRIResultFields(key, value, e);
            let modifiedRow = this.domain.RICriteriaListData.find(({ riResultPk }) => riResultPk === e.row.data.riResultPk);
            if (modifiedRow) {
                this.criteriaStatusUpdate(modifiedRow);
                this.attributeUpdate(modifiedRow);
            }
            this.isUpDownOrEnterKeyPressed = false;
        }
    }

    attributeUpdate (row: RICriteriaRecordDTO) {
        if ( row.sampleSize > 1 && this.countResultRows(row.riResultPk) == 1 ) {
            if (row.failQty && row.failQty > 0) {
                row.attribute = 'FAIL';
            } else if (row.passQty && row.passQty > 0) {
                row.attribute = 'PASS';
            } else {
                row.attribute = null;
            }
        }
    }

    evaluateFormula() {
        for (let item in this.customDataCalcGridData) {
            if (!isNullOrEmpty(this.customDataCalcGridData[item].formula)) {
                let identifierValues = {};
                this.customDataCalcGridData.forEach(element => {
                    identifierValues[element.identifier] = element.measure ? Number(element.measure) : 0;
                });
                let currentFormula = this.customDataCalcGridData[item].formula;
                for (let key in identifierValues) {
                    currentFormula = currentFormula.split(key).join(identifierValues[key]);
                }
                this.customDataCalcGridData[item].measure = eval(currentFormula);
            }
        }
        this.customDataGrid().getGridInstance().refresh();
    }

    measurementsValidation (rows) {
        return new Promise( ( resolve, reject ) => {
            this.riInspectInspectWarningData = [];
            for ( var i = 0; i < rows.length; i++) {
                if ( rows[i].measurementRequired == true ) {
                    if ( rows[i].measure == '' || rows[i].measure == null ) {
                        this.riInspectInspectWarningData = rows[i].critCode;
                    }
                }
            }
            if ( this.riInspectInspectWarningData.length > 0 ) {
                let message = this.lang().MEASUREMENT_REQUIRED.replace( "%1%", this.riInspectInspectWarningData );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    duplicateSnCheckValidation() {
        //Duplicate SN Check on Crit
        return new Promise((resolve, reject) => {
            this.riInspectInspectWarningData = [];
            const riRecord = this.inspectionData?.riRecord || this.domain.riIdentRec?.riRecord;
            if (riRecord.isSerialized == true) {
                if (this.domain.RICriteriaListData.length > 2) {
                    for (var i = 0; i <= this.domain.RICriteriaListData.length - 1; i++) {
                        for (var a = 1; a < this.domain.RICriteriaListData.length - 1; a++) {
                            if (this.domain.RICriteriaListData[i].riResultPk == this.domain.RICriteriaListData[a].riResultPk) {
                                if (this.domain.RICriteriaListData[i].serialNum == this.domain.RICriteriaListData[a].serialNum && this.domain.RICriteriaListData[i].piece != this.domain.RICriteriaListData[a].piece) {
                                    this.riInspectInspectWarningData.push(this.domain.RICriteriaListData[i].serialNum);
                                }
                            }
                        }
                    }
                }
            }
            var warningmess = [];
            $.each(this.riInspectInspectWarningData, function (j, col) {
                if ($.inArray(col, warningmess) === -1) {
                    warningmess.push(col);
                }
            });
            this.riInspectInspectWarningData = warningmess;
            if (this.riInspectInspectWarningData.length > 0) {
                this.riInspectInspectWarningData = this.lang().SERIAL_NUMBER_RECORDED_ON_CRITERIA_WITH_DIFFERENT_PIECE_NUMBER.replace("%1%", this.riInspectInspectWarningData);
                this.tipSharedService.messageDialogBoxService.show(this.riInspectInspectWarningData, this.enums.MESSAGE_DIALOG_BOX.OK);
                reject(this.riInspectInspectWarningData);
            } else {
                resolve(true);
            }
        });
    }

    loadInspectionData() {
        this.zoom = 1;
        this.getAttachmentImage(this.domain.selectedCriteria ? this.domain.selectedCriteria.attachmentGrpViewable : 0);
        this.loadMemoTexts();
        this.getAttachmentSettingsLocal();
        this.tryAutoExpandInstructions();
        this.criteriaAccountabilityType = this.domain.selectedCriteria?.accountability;
    }

    validateSingleRow(row: RICriteriaRecordDTO) {
        return this.singleRowValidations(row).then(e => {
            return true;
        }, reason => {
            this.warningMessage = reason;
        });
    }

    singleRowValidations(row: RICriteriaRecordDTO) {
        return this.measurementsValidation(row).then(d => {
            this.duplicateSnCheckValidation().then(e => {
                return true;
            });
        });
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

    checkSkillValidation(params: SkillValidationParams): void {
        if (!this.validatingSkillLevel || params.value != this.validatingSkillLevelValue || params.valueSn != this.validatingSkillLevelValueSn) {
            this.validatingSkillLevel = true;
            this.validatingSkillLevelValue = params.value;
            this.validatingSkillLevelValueSn = params.valueSn;
            // this.findFormLoaded.skillValidation = true;
            this.skillValidationFindForm.loadComponent().then((element) => {
                element.checkSkillValidation(params);
            });

        }
    }

    async saveMultiRow ( rowData: RICriteriaRecordDTO[], skipLoadInspection?: boolean): Promise<boolean> {
        console.log('ðŸ”§ [DEBUG] saveMultiRow called', {
            rowDataLength: rowData?.length || 0,
            firstRowPk: rowData?.[0]?.riResultPk || null,
            lastEditedRowPk: this.lastEditedRow?.riResultPk || null,
            modifiedRowsCount: this.currentModifiedRICriteriaPKList?.length || 0,
            rowPks: rowData?.map(r => r.riResultPk) || [],
            timestamp: new Date().toISOString()
        });

        // CRITICAL FIX: Allow saving if we have any rows to save, regardless of lastEditedRow
        // This fixes the issue where modified criteria aren't saved during doSkipLot
        if (!rowData?.length) {
            console.log('ðŸ”§ [DEBUG] saveMultiRow returning early - no rows provided');
            return true;
        }

        // Enhanced validation: Check if any of the provided rows are actually modified
        const hasModifiedRows = rowData.some(row =>
            this.currentModifiedRICriteriaPKList.includes(row.riNumResultPk) ||
            (this.lastEditedRow && row.riResultPk === this.lastEditedRow.riResultPk)
        );

        if (!hasModifiedRows && !this.isInAutoAcceptMode) {
            console.log('ðŸ”§ [DEBUG] saveMultiRow returning early - no modified rows detected');
            return true;
        }

        let findPopulatedWithoutAction = false;
        for (const element of rowData) {
            if (element?.findingCode && element.findingCode !== "" && !element.actionCode) {
                findPopulatedWithoutAction = true;
                break;
            }
        }
        if (findPopulatedWithoutAction) {
            let message = this.lang().PLEASE_ENTER_ACTION;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        // CRITICAL FIX: Use domain data as fallback when inspectionData is not available
        // This happens during auto-completion when inspectionData hasn't been loaded yet
        const riRecord = this.inspectionData?.riRecord || this.domain.riIdentRec?.riRecord;

        console.log('ðŸ”§ [DEBUG] saveMultiRow riRecord resolution', {
            hasInspectionData: !!this.inspectionData?.riRecord,
            hasDomainData: !!this.domain.riIdentRec?.riRecord,
            usingInspectionData: !!this.inspectionData?.riRecord,
            risn: riRecord?.risn,
            businessUnit: riRecord?.businessUnit,
            timestamp: new Date().toISOString()
        });

        if (!riRecord || !riRecord.risn) {
            console.log('ðŸ”§ [ERROR] saveMultiRow cannot proceed - no riRecord data available', {
                hasInspectionData: !!this.inspectionData?.riRecord,
                hasDomainData: !!this.domain.riIdentRec?.riRecord,
                timestamp: new Date().toISOString()
            });
            return false;
        }

        let saveInspectionRowRequestDTO: RIInspectSaveRequestDTO = {
            "risn":                 riRecord.risn,
            "businessUnit":         riRecord.businessUnit || this.userData.businessUnit,
            "riCriteriaRecords":    [],
            "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : [],
            "inspOrigin":           riRecord.inspOrigin
        };
        let saveChecks: RICriteriaRecordDTO = {
            "isNewCriteriaRow":             false,
            "isNewMeasurement":             false,
            "isTextRevised":                false,
            "isBlankInstRevised":           false,
            "isSuppressedCriteriaClearing": false
        };
        for (const element of rowData) {
            if (element) {
                if (!element.isNewCriteriaRow) {
                    element.isNewCriteriaRow = false;
                }
                if (!element.isNewMeasurement) {
                    element.isNewMeasurement = false;
                }
                if (!element.isTextRevised) {
                    element.isTextRevised = false;
                }
                if (!element.isBlankInstRevised) {
                    element.isBlankInstRevised = false;
                }
                if (!element.isSuppressedCriteriaClearing) {
                    element.isSuppressedCriteriaClearing = false;
                }

                this.processResultsRemarks(element);
            }
        }
        for (const element of rowData) {
            if (element) {
                saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

                saveInspectionRowRequestDTO.riCriteriaRecords.push(lodash.merge({}, saveChecks, element));
            }
            $log.info('this.saveInspectionRowRequestDTO', saveInspectionRowRequestDTO);
        }
        console.log('ðŸ”§ [DEBUG] About to call riSaveRiCriteriaList', {
            criteriaRecordsCount: saveInspectionRowRequestDTO.riCriteriaRecords?.length || 0,
            timestamp: new Date().toISOString()
        });
        const result = await firstValueFrom(this.receivingInspectionCriteriaService.riSaveRiCriteriaList(saveInspectionRowRequestDTO));
        console.log('ðŸ”§ [DEBUG] riSaveRiCriteriaList response received', {
            hasMessage: !!result.message,
            message: result.message,
            timestamp: new Date().toISOString()
        });
        saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
        if (result.message) {
            this.saveFunction = this.saveMultiRow;
            return this.handleSaveCriteriaValidation(result.message, rowData);
        }
        this.updateDmWhereUsedList();
        if (lodash.isArray(result.riCriteriaRecords)) {
            for (const element of result.riCriteriaRecords) {
                for (let row of this.domain.RICriteriaListData) {
                    if (element.numResultSn) {
                        if (row.numResultSn == element.numResultSn &&
                            row.businessUnit == element.businessUnit) {
                            row.resultMtsn = element.resultMtsn;
                            row.resultAttachmentGrp = element.resultAttachmentGrp;
                            row.kQualityIndex = element.kQualityIndex;
                            row.fValue = element.fValue;
                            row.critIs100PctRequired = element.critIs100PctRequired;
                            row.standardDeviation = element.standardDeviation;
                            row.mean = element.mean;
                        }
                    } else if (row.riResultPk == element.riResultPk) {
                            row.resultMtsn = element.resultMtsn;
                            row.resultAttachmentGrp = element.resultAttachmentGrp;
                            row.kQualityIndex = element.kQualityIndex;
                            row.fValue = element.fValue;
                            row.critIs100PctRequired = element.critIs100PctRequired;
                            row.standardDeviation = element.standardDeviation;
                            row.mean = element.mean;
                        }
                }
            }
            this.domain.originalCriteriaGridData = lodash.cloneDeep(this.domain.RICriteriaListData) ?? [];
            this.currentModifiedRICriteriaPKList = [];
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
        this.domain.setFlagChange(false);
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
            this.unlockRecord(this.domain.currentSelectedRI.risn);
        }
        this.isInAutoAcceptMode = false;
        this.userAcceptedWarnings = [];
        if (!skipLoadInspection) {
            this.loadInspectionData();
        }
        return true;
    }

   async handleSaveCriteriaValidation(message: string, rowData: RICriteriaRecordDTO[]): Promise<boolean> {
        let errors: string[] = [];
        let isJson = true;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            let msg = this.getVariMessage(message);
            this.tipSharedService.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        this.validData = true;
        this.domain.savedDataConfirmMsgs = [];

        let str = "";
        let errorMsg = "";
        let ekey = "";
        let dkey = "";

        Object.keys(errors).forEach(key => {
            let valType = errors[key][0];
            if (valType == 'V' || valType == 'N') {
                this.validData = false;
                ekey = errors[key][1];
                str = this.getVariMessage(ekey);
                dkey = key;
                errorMsg += (str.replace("%1%", this.getVariMessage(dkey)) + '\n');
            } else {
                ekey = errors[key][1];
                let pair = [ key, ekey ];
                this.domain.savedDataConfirmMsgs.push(pair);
            }
        });

        if (!this.validData) {
            this.domain.savedDataConfirmMsgs = [];
            this.warningMessage = errorMsg;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (this.domain.savedDataConfirmMsgs.length > 0) {
            return this.showNextCriteriaWarningMessage(rowData);
        }
        return true;
    }

    async showNextCriteriaWarningMessage(rowData: RICriteriaRecordDTO[]): Promise<boolean> {
        if (!this.domain.savedDataConfirmMsgs?.length) {
            return this.saveFunction(rowData);

        }
        let key = this.domain.savedDataConfirmMsgs[0][0];
        let ekey = this.domain.savedDataConfirmMsgs[0][1];
        let dkey = key;

        this.domain.focusId = key;
        let createWarningMessage = this.lang()[ekey];
        createWarningMessage = createWarningMessage.replace("%1%", this.getVariMessage(dkey));
        this.confirmMessage = createWarningMessage;
        const response = await this.showMessageBox(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO);
        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
            this.userAcceptedWarnings.push(this.domain.focusId);
            this.domain.savedDataConfirmMsgs.splice(0, 1); //Delete first record
            return this.showNextCriteriaWarningMessage(rowData);
        }
        this.userAcceptedWarnings = [];
        return false;
    }

    disableMachineButton(whereFrom: string) {
        if (whereFrom == 'inspCriteria') {
            let dataGrid = this.dataGrid()?.getGridInstance();
            if (dataGrid && this.disableCustomButton()) {
                let row = this.dataGrid().getGridInstance().getSelectedRowsData();

                if (row && row.length > 0 && this.domain.currentSelectedRI) {
                    return !(row[0].machineCapable == 'T' && this.domain.currentSelectedRI.inspStatus == 'S');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        } else if (whereFrom == 'customDataCalc') {
            let dataGrid = this.customDataGrid()?.getGridInstance();
            if (dataGrid) {
                let rows = this.customDataGrid().getGridInstance().getSelectedRowsData();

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

    disableCustomButton() {
        if(this.dataGrid) {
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
    }

    machine(whereFrom: string) {
        showModal(this.riMachineModal().nativeElement);
        this.isInPollingMode = false;
        this.isInAutoAcceptMode = false;
        this.customDataMachineFunctioning = false;
        this.machineVariableActual = null;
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

    initiateMachineFunction() {
        if (this.lang().GET_REQUEST_URL_PREFIX && this.lang().GET_REQUEST_URL_PREFIX != null) {
            let url = this.lang().GET_REQUEST_URL_PREFIX;
            let rows = this.dataGrid().getGridInstance().getSelectedRowsData();

            if (rows && rows.length > 0) {
                let params = {
                    "deviceId":     this.currentCritCodeDeviceId,
                    "testName":     rows[0].machineDataTestName,
                    "orderNumber":  this.domain.currentSelectedRI.receiverNum,
                    "serialNumber": rows[0].serialNum
                };
                let index;
                if (this.customDataMachineFunctioning) {
                    let rows = this.customDataGrid().getGridInstance().getSelectedRowsData();

                    index = this.customDataCalcGridData.findIndex(row => row.identifier == rows[0].identifier);
                    this.customDataCalcIndex = index;
                } else {
                    index = this.domain.selectedCriteriaIndex;
                }
                if (this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'P') {
                    this.isInPollingMode = true;
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'A') {
                    this.isInAutoAcceptMode = true;
                    this.autoAcceptMachineStartIndex = this.domain.selectedCriteriaIndex;
                    this.machineFunction(url, params, index);
                }
            }
        } else {
            return;
        }
    }

    machineFunction(url, params, index) {
        if (this.isInAutoAcceptMode) {
            if ((isNullOrEmpty(this.domain.RICriteriaListData[index].measure)
            && this.domain.RICriteriaListData[index].machineDataRetrievalMethod == 'A')
            || this.autoAcceptMachineStartIndex == index) {
                params.deviceId = this.domain.RICriteriaListData[index].machineDataDeviceId;
                params.testName = this.domain.RICriteriaListData[index].critCode;
            } else {
                index += 1;
                if (index == this.domain.RICriteriaListData.length) {
                    index = 0;
                }
                if (index == this.autoAcceptMachineStartIndex) {
                    return;
                }
                this.machineFunction(url, params, index);
                return;
            }
        }

        this.tipSharedService.angularDataService.getInspectMachineFuncResponse(url, params).then((data: any)=>{
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.value) {
                    if (this.isInPollingMode || this.isInAutoAcceptMode
                        || this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                        if (this.customDataMachineFunctioning) {
                            this.machineVariableActual = data.value;
                        } else {
                            this.domain.RICriteriaListData[index].measure = data.value;
                        }
                        if (this.isInAutoAcceptMode) {
                            this.domain.RICriteriaListData[index].machineDataChanged = true;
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
                        if (index == this.domain.RICriteriaListData.length) {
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

    disableMachineDataPromptOk() {
        return this.currentCritCodeDeviceId == "" || this.currentCritCodeDeviceId == null
            || (this.customDataMachineFunctioning && !this.machineVariableActual);
    }

    machineDataPromptClickOk() {
        if (this.customDataMachineFunctioning) {
            this.customDataCalcGridData[this.customDataCalcIndex].measure = this.machineVariableActual;
            this.customDataGrid()?.getGridInstance().saveEditData().then(() => {
                this.evaluateFormula();
            });
            this.isInPollingMode = false;
        } else {
            this.initiateMachineFunction();
        }
    }

    machineModalClickCancel() {
        this.isInPollingMode = false;
    }

    skillValidationDone(e: { validation: boolean; whoApproved: string; overrideComments: string; attachmentGrp: number; }) {
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSkillLevelValueSn = null;
        this.validatedCriteria = e.validation;
        let key = `${this.validationData.critCode}:${this.validationData.riResultPk}`;
        let mapEntry = {
            "critCode":   this.validationData.critCode,
            "riResultPk": this.validationData.riResultPk,
            "validated":  this.validatedCriteria
        };
        this.domain.validationMap.set(key, mapEntry);
        if (e.validation) {
            this.dataGrid().getGridInstance().selectRows([this.validationData], false);
            this.validationData.hasBeenOverridden = this.validationData.skillLevel ? (e.whoApproved ? true : false) : false;   //Set to true only if criteria require skill level
            if (this.validationData.hasBeenOverridden) {
                for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
                    if (this.domain.RICriteriaListData[i].riResultPk == this.validationData.riResultPk) {
                        this.domain.RICriteriaListData[i].hasBeenOverridden = true;
                        this.domain.RICriteriaListData[i].overrideComments = e.overrideComments;
                        this.domain.RICriteriaListData[i].overrideAttachmentGrp = e.attachmentGrp;
                        this.domain.RICriteriaListData[i].whoApprovedOverride =  e.whoApproved;
                    }
                }
            }
        }
        this.getAttachmentSettingsLocal();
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
            for (;i < this.customDataCalcGridData.length ; i++) {
                if (this.customDataCalcGridData[i].finalChekbox == "T") {
                    finalRow = this.customDataCalcGridData[i];
                }
            }
            let prevMeasure = rows[0].measure;
            rows[0].measure = finalRow && finalRow.measure ? finalRow.measure : rows[0].measure;
            if (rows[0].measure && rows[0].measure != prevMeasure) {
                this.dataModified();
                this.calculatePassFailQty(rows[0]);
            }
            hideModal(this.riCustomModal().nativeElement);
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
            let rows = dataGrid.getVisibleRows();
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

    openSkillLevelOverride() {
        if (this.domain.selectedCriteria) {
            this.skillLevelOverrideModal.loadComponent().then( (element) => {
                element.setup('RI_RESULT','RI', this.domain.selectedCriteria.riResultPk );
            });
        }
    }

    findFormCommonCrit () {
        this.commonCriteriaFindForm.loadComponent().then((element)=>{
            element.showFindForm("RI",false);
        });
    }

    commonCriteriaFindFormGridClickOK ( rowData ) {
        this.insertCriteriaObj.commonCriteria = rowData[0].critCode;
    }

    openStandardRemarks(): void {
        this.memoTextFindForm.loadComponent().then((element) => {
            const copyToAttachmentDTO: AttachmentRequestDTO = {
                "moduleType":    this.resultAttachSettings.moduleType,
                "rStatus":       "A",
                "businessUnit":  this.resultAttachSettings.businessUnit,
                "attachmentGrp": this.resultAttachSettings.attachmentGrp
            };
            element.showFindForm(false, true, copyToAttachmentDTO);
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }

    memoTextFindFormGridClickOK(data: MemoTextFindFormResponse): void {
        let rowData = this.domain.RICriteriaListData[this.domain.selectedCriteriaIndex];
        if (data.textAction == 'P' && rowData.resultText) {
            rowData.resultText = data.memoText + "\n" + rowData.resultText;
        } else if (data.textAction == 'A' && rowData.resultText) {
            rowData.resultText = rowData.resultText + "\n" + data.memoText;
        } else {
            rowData.resultText = data.memoText;
        }
        this.saveResultRemarksAttachments(data.attachmentGrp);
        this.changedMemotext();
    }

    openAssetUsageEntryModal() {
        this.critAssetUsageEntry.loadComponent().then((element)=>{
            element.openAssetUsageEntry("RI");
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }

    updateDmWhereUsedList(): void {
        const instructionSettings = this.instructionEditAttachment().settings();
        const resultsSettings = this.resultsCommentsAttachment().settings();
        this.instructionAttachSettings = {
            ...instructionSettings,
            prevAttachGrp: instructionSettings.attachmentGrp,
            attachmentGrp: this.insertCriteriaObj.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.currentSelectedRI.partNumber,
                null, "Inserted Criteria Instructions", this.domain.currentSelectedRI.risn)
        };
        this.resultsCommentsAttachSettings = {
            ...resultsSettings,
            prevAttachGrp: resultsSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        };
        for (let savedRow of this.domain.RICriteriaListData) {
            let prevRow = this.domain.originalCriteriaGridData?.find(row => row.riResultPk == savedRow.riResultPk);
            if (!prevRow || savedRow.resultAttachmentGrp != prevRow.resultAttachmentGrp) {
                this.resultsCommentsAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp:  prevRow ? prevRow.resultAttachmentGrp : 0,
                    attachmentGrp:  savedRow.resultAttachmentGrp,
                    moduleType:     this.resultsCommentsAttachSettings.moduleType,
                    businessUnit:   this.resultsCommentsAttachSettings.businessUnit,
                    partAssetNum:   this.domain.currentSelectedRI.partNumber,
                    critTaskSerial: savedRow.critCode,
                    seqSuppNum:     this.domain.currentSelectedRI.risn?.toString(),
                    attachBarName:  "Result",
                });
            }
            // Add dto for Skill Override attchments
            if (!prevRow || savedRow.overrideAttachmentGrp != prevRow.overrideAttachmentGrp) {
                this.resultsCommentsAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: 0,
                    attachmentGrp: savedRow.overrideAttachmentGrp,
                    moduleType:    this.resultsCommentsAttachSettings.moduleType,
                    businessUnit:  this.resultsCommentsAttachSettings.businessUnit,
                });
            }
        }

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.resultsCommentsAttachSettings, this.instructionAttachSettings],
            this.resultsCommentsAttachment().attachmentService,
            this.resultsCommentsAttachment().lang()
        );
    }
}

