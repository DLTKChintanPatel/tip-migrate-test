import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, signal, viewChild, viewChildren, ChangeDetectionStrategy } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { ShopFloorExecutionService } from "../shopFloorExecution.service";
import { ShopFloorExecutionCommonController } from "../shopFloorExecutionCommon.controller";
import { SfeInstructionsService } from "./sfeInstructions.service";
import * as lodash from 'lodash';
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { DataSegmentSupOverride } from "src/sm_client/app/common/dataservice/domain/dataSegmentSupOverride.model";
import { MaterialExpirSupOverride } from "src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model";
import { SFEInstructionDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataRequestDTO.model";
import { SFEInstructionDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataResponseDTO.model";
import { TimeLapseOperationDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRequestDTO.model";
import { SnCustDataCalcHistDTO } from "src/sm_client/app/common/dataservice/dto/snCustDataCalcHistDTO.model";
import { GetGUiAssetSpecDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGUiAssetSpecDataRequestDTO.model";
import { GUiAssetSpecData } from "src/sm_client/app/common/dataservice/domain/gUiAssetSpecData.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { SfeCustomElementsInfo, SfeSnCustomElementDataDTO, SfeTipQaUiElement } from "../shopFloorExecution.types";
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TimeLapseOperationDataRowDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRowDTO.model";
import { findDataGridByContainerName, GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { SnAssetCustomDataSaveDTO } from "src/sm_client/app/common/dataservice/dto/snAssetCustomDataSaveDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { CustomElementGetSaveDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetSaveDataRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { SnCustomData } from "src/sm_client/app/common/dataservice/domain/snCustomData.model";
import { SfeBatchRecords } from "src/sm_client/app/common/dataservice/domain/sfeBatchRecords.model";
import { OperationStepBatchDTO } from "src/sm_client/app/common/dataservice/dto/operationStepBatchDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { SaveCustomDataCalcRunTimeForSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveCustomDataCalcRunTimeForSnRequestDTO.model";
import { GetCustomDataCalcRunTimeDataForSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCustomDataCalcRunTimeDataForSnRequestDTO.model";
import { createRecordLockSubscriptionTopic } from "src/sm_client/app/utils/recordLockUtils";
import { CustomElementSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/customElementSaveRequestDto.model";
import { SfeBatchRecordsDTO } from "src/sm_client/app/common/dataservice/dto/sfeBatchRecordsDTO.model";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipZoomZoomImageComponent } from "src/sm_client/app/components/common/tipZoomZoomImage/tipZoomZoomImage.component";
import {  SpecInstComponent } from "../../tipCommonComponents/specInstComponent/specInstComponent.component";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";

@Component({
    selector: "sfe-instructions",
    templateUrl: "./sfeInstructions.html",
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        SpecInstComponent,
        TipZoomZoomImageComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SfeInstructionsComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {

    currentIndex: number;
    allAttachmentBarSettings: TipAttachmentSettings[];
    customElementInstData: {[key: string]: any;};
    instructionData: SFEInstructionDataResponseDTO;
    dataSegmentSupOverrideViewOverrideGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dataSegmentSupOverrideGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseInfoGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sfeTimeLapseInfoGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    materialExpirViewOverrideGridConfig: TipGridConfig<DataSegmentSupOverride | MaterialExpirSupOverride>;
    elementIdToCustomInstElemMap: Map<string, SfeTipQaUiElement[]>;
    operationCode = signal<string>('');
    description = signal<string>('');
    stepCode = signal<number>(0);
    subStepCode = signal<number>(0);
    mfgComplete = signal<number>(0);
    acceptedQty = signal<number>(0);
    ncrQty = signal<number>(0);
    retrievalMethods: {
        Method: string
    }[];
    customeDatawarningMessage = signal<string>('');
    customElementInstSaveData: SfeSnCustomElementDataDTO[];
    dataSegmentSupOverrideGridHelper: GridHelper;

    fillElements: any;
    fillElementsCounter: number;
    stepQty = signal<number>(0);

    elementComponentList = viewChildren<TipQaUiComponent>(TipQaUiComponent);
    instructionAttachmentComponent = viewChild<TipAttachmentBarComponent>('instructionAttachment');
    instructionImageComponent = viewChild<TipZoomZoomImageComponent>(TipZoomZoomImageComponent);
    dataSegmentSupOverrideDataGrid = viewChild<GridComponent>('dataSegmentSupOverrideGrid');
    viewOverrideAttahmentComponent = viewChild<GridComponent>('viewOverrideAttachment');
    specInstDisplayComponent = viewChild<SpecInstComponent>('specInstDisplayForSfeInt');

    private _fallbackInstElements: SfeTipQaUiElement[] = [];
    private _fallbackCustomRecordDetail: any = null;

    constructor(public sfeInstructionsService: SfeInstructionsService, public domain: ShopFloorExecutionDomain, public shopFloorExecutionService: ShopFloorExecutionService, public tipSharedService: TipSharedService, router: Router) {
            super("sfeInstructions", domain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
    }

    ngOnInit(): void {
        super.onInit();

        this.instructionImage.set([]);
        this.memoText = null;
        this.memoHeight = 250;

        this.currentIndex = 0;

        this.domain.tab = 'INST';

        this.allAttachmentBarSettings = [];
        this.instructionData = null;
        this.domain.fullScreenDisable = false;

        this.customDataCaptureInstView.set([]);
        this.customElementInstData = {};
        this.domain.customElementsUpdated.set(false);
        this.dataSegmentSupOverrideViewOverrideGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_SUP_OVERRIDE_GRID_CONTAINER;
        this.dataSegmentSupOverrideGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_SUP_OVERRIDE_GENERIC_NAME;
        this.sfeTimeLapseInfoGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_CONTAINER;
        this.sfeTimeLapseInfoGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME;

        var self = this;
        this.domain.setRecordDataCapture = this.setRecordDataCapture.bind(this);
        this.subscribeToEventQueueService(this.domain, "OPERATION_CHANGED", (arg) => {
            let doNotResetBatch: boolean = lodash.get(arg, "payload.doNotResetBatch", false);
            self.getSpecificInstructions(doNotResetBatch);
            self.getOperationNotesData();
        })

        this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            self.getSpecificInstructions();
        })

        this.subscribeToEventQueueService(this.domain, "LOAD_OPERATIONS", () => {
            self.getSpecificInstructions();
        })

        this.subscribeToEventQueueService(this.domain, "BATCH_NUMBER_UPDATE", () => {
            self.customElementInstData = {};
            self.buildCustomDataInstElement().then(() => {
                self.updateInstView(self.customInstElementsDataFromDb, null, self.domain.currentSelectedBatch());
            });
        })

        this.subscribeToEventQueueService(this.domain, "FOCUS_ON_INSTRUCTION_DATA_SEGMENT", () => {
            self.setFocusFromBarcode();
        })

        this.subscribeToEventQueueService(this.domain, "BATCH_LOCKED", () => {
            self.setCustomeElementsReadonlyFlag(self.customDataCaptureInstView(), true, true);
        })

        this.subscribeToEventQueueService(this.domain, "OP_STEP_READONLY_LOGIC_CHANGED", (arg) => {
            let isReadOnly = lodash.get(arg, "payload.opStepReadOnly", false);
            self.setCustomeElementsReadonlyFlag(self.customDataCaptureInstView(), isReadOnly, true);
        })

        this.subscribeToEventQueueService(this.domain, "BATCH_RECORD_CANCELED",  () => {
            self.cancelInstCustomElementsData();
        })
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initAttach();
        const dataGrid = this.dataSegmentSupOverrideDataGrid();
        if (dataGrid) {
            this.dataSegmentSupOverrideGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.dataSegmentSupOverrideViewOverrideGridContainer, this.dataSegmentSupOverrideGridGenericName,
                dataGrid.getGridInstance());
        }
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this, this.dataSegmentSupOverrideViewOverrideGridContainer);
        this.activate();
        this.initializeCustomDataMeasurementVariables();
        let gOperationPk = lodash.get(this.domain.currentSelectedBatch(), "sfeBatchRecordsPk", null);
        if (gOperationPk === null && !this.domain.customElementsUpdated()) {
            this.createDefferForSingleQuantity().then((customDataCaptureInstView) =>  {
                this.triggerAutomaticBatchCreationForSingleQtyWO(customDataCaptureInstView, true);
            });
        }
    }

    initAttach(): void {
        this.initViewOverrideAttach();
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.domain.viewOverrideAttachSettings);
    }

    activate (): void {
        this.domain.refreshPromise.then(() => {
            this.domain.dispatchEvent("UPDATE_OP_NOTES");
            this.getSpecificInstructions();
        });
        if (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty) {
            this.domain.orderQty = this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty;
        }
        this.showSideBar();
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('sfeoperations') 
            && !this.tipSharedService.stateInfoService.getPreviousState().includes('sfeinstructions')) {
            this.domain.dispatchEvent("CHECK_OP_VALIDATION");
        }
        super.activate();
    }

    getSpecificInstructions (doNotResetBatch: boolean = false): void {
        this.customDataCaptureInstView.set([]);
        this.customElementInstData = {};
        uiLayoutUtils.bindDataSourceToAllUiElements([this.customDataCaptureInstView()], this);
        this.domain.customElementsUpdated.set(false);
        this.domain.fromSfeInstruction = true;
        this.domain.isTimeLapseElementInStep = false;
        this.timeLapseInfoGridDataCollection = this.timeLapseInfoGridDataCollection || new Map();
        this.domain.currentSelectedBatchIndex = (doNotResetBatch && this.domain.currentSelectedBatchIndex) ? this.domain.currentSelectedBatchIndex : 0;
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        const workOrderObj = this.domain.selectedWorkOrderData;
        if (this.domain.currentOperationInfo?.woOperationStepRecord && workOrderObj
            && (workOrderObj.manufacturingPlanRequired != "T" || (workOrderObj.planNumber && workOrderObj.planRevision))) {
            /*There has been another get instruction api call for operation completion process on shopFloorExecution.controller
            (method name: loadInstCustomElements()), any parameter chagnes made to this request object should be reflected to that
            method also to keep things consistent */
            let request: SFEInstructionDataRequestDTO = {
                "operationCode":          this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "opcodeRevision":         this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                "partNumber":             this.domain.selectedWorkOrderData.partNumber,
                "partRevision":           this.domain.selectedWorkOrderData.partRevision,
                "workOrder":              this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "stepOrder":              this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "subStepOrder":           this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "routeCode":              this.domain.selectedWorkOrderData.templateRouteCodeUsed,
                "routeNumber":            this.domain.selectedWorkOrderData.templateRouteNumberUsed,
                "businessUnit":           this.userData.businessUnit,
                'planNumber':             this.domain.currentOperationInfo.woOperationStepRecord.planNumber,
                'planRevision':           this.domain.currentOperationInfo.woOperationStepRecord.planRevision,
                'checkChangeEventNumber': this.isCurrentSelectedWorkOrderInProcessOfChangeEvent(this.domain.selectedWorkOrderData),
                "changeEventNumber":      this.getChangeEventNumberForFetchingSpecInst(this.domain.selectedWorkOrderData),
                'isFromSFEInstruction':   true,
                'goperationHistPk':       this.domain.currentOperationInfo.woOperationStepRecord.goperationHistPk
            };

            this.sfeInstructionsService.getSFEInstructionData( request )
                .subscribe( data => {
                    if ( data.message && data.messageType == 'ERROR' ) {
                        // this.router.navigate(['error'], { queryParams: { "data": data.message }  });
                    }
                    this.instructionData = data;
                    this._fallbackInstElements = []; // clear stale fallback on new instruction load
                    this._fallbackCustomRecordDetail = null;
                    if (this.instructionData.instructionData.length > 1) {
                        this.currentIndex = -1;
                    } else {
                        this.currentIndex = 0;
                    }
                    this.domain.orderQty = this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty;
                    this.domain.setSfeInstructionData( data );
                    this.setSpecificInstructions();
                    this.getSavedElementsInstData();
                    this.loadSnTransHist(null).then( () => {
                        this.dataCaptureIndex = this.domain.snTransHistSnList.length - 1;
                        this.focusElementById("barCodeInput", 0);
                    });
                } );
            this.setInstructionHeader();
        } else {
            this.instructionData = { "instructionData": [] };
            this.setSpecificInstructions();
        }
    }

    setSpecificInstructions(): void {
        //$("#opInstDiv").html("");
        const specInstDisplay = this.specInstDisplayComponent();
        if (specInstDisplay) {
            specInstDisplay.clearViewContaienrRef();
        }
        // if (document.getElementById('opInstDiv')) {
        //     document.getElementById('opInstDiv').innerHTML = "";
        // }
        this.instructionImage.set([]);
        this.memoText = "";
        //$("#instructionsMemo").html("");
        $("#instructionsMemo").css("height", 200);
        let maxHeight = window.innerHeight / 1.35;
        // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrpList = [0];

        if (this.instructionData.instructionData.length > 0) {
            if (this.currentIndex == -1) {
                this.memoText = this.instructionData.instructionConcatenated.memoText;
                this.instructionImage.set(this.instructionData.instructionConcatenated.visableAttatchment);
                this.instructionAttachSettings.attachmentGrp = 0;
                this.instructionAttachSettings.businessUnit = this.userData.businessUnit;
                this.instructionAttachSettings.attachmentGrpList = this.instructionData.instructionConcatenated.attatchmentGrp.concat(this.instructionData.nonViewableAttachments);
                //$("#instructionsMemo").html(this.memoText);
                $("#panelTest").css("height", (this.instructionData.instructionConcatenated.visableAttatchment.length * 535) + 320);
                $("#ShopFloorSplitter").css("height", (this.instructionData.instructionConcatenated.visableAttatchment.length * 535) + 320);
                if (this.instructionData.instructionConcatenated.visableAttatchment.length == 0) {
                    // $("#instructionsMemo").css("height", 735);
                    this.memoHeight = 735;
                    // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
                    $("#panelTest").css("height", maxHeight);
                    $("#ShopFloorSplitter").css("height", maxHeight);
                }
            } else {
                let thisInstruction = this.instructionData.instructionData[this.currentIndex];
                if (thisInstruction) {
                    if (thisInstruction.attatchment) {
                        this.instructionImage.update(arr => [...arr, thisInstruction.attatchment]);
                    } else {
                        // $("#instructionsMemo").css("height", 735);
                        this.memoHeight = 735;
                        // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
                    }
                    this.memoText = thisInstruction.memoText;
                    //$("#instructionsMemo").html(this.memoText);
                    this.instructionAttachSettings.attachmentGrpList = this.instructionData.instructionConcatenated.attatchmentGrp.concat(this.instructionData.nonViewableAttachments);
                    this.instructionAttachSettings.attachmentGrp = 0;
                    this.instructionAttachSettings.businessUnit = thisInstruction.attachmentGrpBusinessUnit;
                    $("#panelTest").css("height", maxHeight);
                    $("#ShopFloorSplitter").css("height", maxHeight);
                }
            }

            // const div = document.createElement('div');
            // div.className = 'col-md-12';
            this.memoText = this.removeDeleteButtonFromSpecInst(this.memoText);
            // div.innerHTML = this.memoText;
            const specInstDisplay = this.specInstDisplayComponent();
            if (specInstDisplay) {
                specInstDisplay.clearViewContaienrRef();
            }
            // if (document.getElementById('opInstDiv')) {
            //     document.getElementById('opInstDiv').innerHTML = "";
            //     //$("#opInstDiv").html("");
            //     document.getElementById('opInstDiv').appendChild(div);
            // }
            if (this.currentIndex === -1) {
                const allElements: SfeTipQaUiElement[] = [];
                this.instructionData.instructionData.forEach((inst, idx) => {
                    if (inst?.customElementsData) {
                        allElements.push(...(inst.customElementsData as SfeTipQaUiElement[]));
                    }
                });
                this.customDataCaptureInstView.set(allElements);
                this.customRecordDetail = this.instructionData.instructionData.find(inst => inst?.customRecordDetail)?.customRecordDetail || null;
            } else {
                this.customDataCaptureInstView.set(this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].customElementsData as SfeTipQaUiElement[] : []);
                this.customRecordDetail = this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].customRecordDetail : null;
            }
            if (this.customDataCaptureInstView().length === 0 && this._fallbackInstElements?.length > 0) {
                this.customDataCaptureInstView.set(this._fallbackInstElements);
                if (!this.customRecordDetail && this._fallbackCustomRecordDetail) {
                    this.customRecordDetail = this._fallbackCustomRecordDetail;
                    this.setHasCustomElementData(this._fallbackCustomRecordDetail.moduleFk, this._fallbackCustomRecordDetail.moduleRev, this._fallbackCustomRecordDetail.moduleName);
                }
            }
            this.populateInstPkToCustomElement( this.customDataCaptureInstView(), this.currentIndex >= 0 ? this.instructionData.instructionData[this.currentIndex] : null);
            let timeLapseElement = this.customDataCaptureInstView().find(element => element.elementType === 'timeLapseEvent');
            this.setTimeLapseRowsInfo(timeLapseElement, "specificInstructions", this.customDataCaptureInstView().indexOf(timeLapseElement), this.currentIndex >= 0 && this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].snSpecInstructionsPk : null);

            // Set ModuleFk and ModuleRev
            if (this.customRecordDetail) {
                this.setHasCustomElementData(this.customRecordDetail.moduleFk, this.customRecordDetail.moduleRev, this.customRecordDetail.moduleName);
            } else {
                this.setHasCustomElementData(0, 0, "SNS"); // No custom Element
            }

            this.domain.sfeInstEnableCustomDataCapture = this.customDataCaptureInstView().length > 0;
            //this.buildCustomDataInstElement();
        } else {
            $("#panelTest").css("height", maxHeight);
            $("#ShopFloorSplitter").css("height", maxHeight);
            // $("#instructionsMemo").css("height", 735);
            this.memoHeight = 735;
            this.domain.sfeInstEnableCustomDataCapture = false;
            // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        }
    }

    buildCustomDataInstElement(): Promise<void> {
        this.setSpecificInstructions();
        this.allAttachmentBarSettings = [];
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        this.recordIsViewOnly.set(this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps()  || this.domain.readonlyGroupOpStep()
            || (this.domain.currentSelectedBatch() && (this.domain.currentSelectedBatch().status == 'C' || this.domain.batchLockedByOther())) || this.domain.sfeViewOnly()
            || (this.domain.stepsToDisable && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.stepsToDisable.includes(this.domain.currentOperationInfo.woOperationStepRecord.stepSn))
            || !this.doesUserHaveSkill());
        this.initializeCustomDataMeasurementVariables();
        let elementTypesThatRequiresToFetchMetaData = this.getElementTypesThatRequiresToFetchMetaData();
        let customElementCounter = 0;
        let resolveFunc: () => void;
        let promise = new Promise<void>((resolve) => resolveFunc = resolve);
        if (this.customDataCaptureInstView() != null) {
            this.customDataCaptureInstView().forEach(element => {
                element.drawRedBackGround = false;
                element.embeddedHtml = true;
                element.id = element.elementId;
                element.isRequired = (element.isRequired === "T" || element.isRequired == true) ? true : false;
                element.mruCapable = element.mruCapable === "T" ? true : false;
                if (element.elementType === 'input' || element.elementType === 'number' || element.elementType === 'spcDataEntry') {
                    element.isMachineCapable = element.machineCapable == 'T';
                    element.disableMachineEvent = this.isMachineDisabled.bind(this);
                    element.machineEventName = 'machine';
                    element.acceptPolingValueEventName = 'acceptPolingValueForMachineFunction';
                }
                if (this.domain.sfeViewOnly() || (this.recordIsViewOnly() && !isStepAlreadyReversedFromComplete) || objectIsEmpty( this.domain.currentSelectedBatch()) || !this.domain.currentSelectedBatch().batchNumber || this.domain.currentSelectedBatch().status == 'C' || this.domain.readonlyOpSteps()  || this.domain.readonlyGroupOpStep()) {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isViewOnlyUser = this.domain.sfeViewOnly() || (this.recordIsViewOnly() && !isStepAlreadyReversedFromComplete);
                element.isVisible = true;
                element.canDelete = false;
                if (this.domain.selectedWorkOrderData.orderQty == 1) {
                    element.ngClickEvent =  this.preventPriorCheckOnCustomElement.bind(this);
                }
                element.startStampClickEvent = this.startStampClickEventForInstruction.bind(this);
                element.stopStampClickEvent = this.stopStampClickEventForInstruction.bind(this);
                element.ngChangeEvent = this.customeElementDataInstUpdated.bind(this);
                element.dataSourceName = 'customElementInstData';
                element.dataSource = this.customElementInstData;
                if (element.elementType == 'timeControlled') {
                    element.startDateFieldChangeEvent = this.stampClickEvent.bind(this);
                    element.stopDateFieldChangeEvent = this.stopStampEvent.bind(this);
                }
                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                element.bindValue = element.elementId;
                element.bindValue2 = element.elementId + 'ev2';
                element.bindValue3 = element.elementId + 'ev3';

                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                //Convert String to JSON object
                if (element.attributes && element.elementType != 'timeLapseEvent') {
                    let lData = JSON.parse(element.attributes);
                    lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                    lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                    lData.numMaxValue = null;
                    lData.numMinValue = null;
                    for (let key in lData) {
                        element[key] = lData[key];
                    }
                }
                if (element.defaultSelectedOption) {
                    this.customElementInstData[element.bindValue] = element.defaultSelectedOption;
                }
                if (element.maxLimitTc) {
                    element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
                //this.customElementData[element.bindValue4] = element.maxLimitTc;
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings(true);
                    element.attachmentSaveEvent = (event?: Event, element?: TipQaUiElement) => {
                        element.attachmentSettings.attachmentGrp = event as unknown as number;
                        this.customeElementDataInstUpdated();
                        if (!this.customElementInstData[element.id]) {
                            this.customElementInstData[element.id] = "";
                        }
                    };
                }
                if (element.elementType === 'spcDataEntry') {
                    this.customElementInstData[element.bindValue] = true;
                    element.startSessionEvent = this.startSessionEvent.bind(this);
                    element.viewPastResultsEvent = this.viewPastResultsEvent.bind(this);
                    if (element.method == '%') {
                        element.methodDesc = this.lang().PERCENTAGE;
                    } else {
                        element.methodDesc = this.lang().FIXED_SIZE;
                    }
                    let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
                    if (element.method === '%') {
                        element.sampleQty = Math.ceil((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
                        this.setSpcDataEntrySampleQtyForPercentage(element);
                    } else {
                        element.sampleQty = sampleSize;
                    }
                    element.showSpcDataEntryGrid = element.showSpcDataEntryGrid || false;
                    element.spcDataEntryListContainer = GRID_CONTAINERS_GENERIC_NAMES.SPC_DATA_ENTRY_LIST_CONTAINER + element.label;
                    element.spcDataEntryGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPC_DATA_ENTRY_GENERIC_NAME + element.label;
                    element.spcDataEntryList = element.spcDataEntryList || [];
                    element.spcDataEntryListConfig = this.getSpcDataEntryGridConfig(element);
                    element.spcDataEntryCanEdit = this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
                }
                if (element.elementType === 'number') {
                    element.ngBlurEvent = this.numberToleranceValidation.bind(this);
                }
                if (element.elementType === 'timeLapseEvent') {
                    this.getMinStepSn().then(minStepSn => {
                        var dataFetchParams: TimeLapseOperationDataRequestDTO = {
                            "businessUnit":   this.userData.businessUnit,
                            "gOperationPk":   this.domain.currentOperationInfo.woOperationStepRecord.goperationPk,
                            "gUiElementPk":   element.guiElementsPk,
                            "opCodeRevision": this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                            "workOrder":      this.domain.selectedWorkOrderData.workOrder,
                            "snsn":           minStepSn,
                            "screenName":     "specificInstructions",
                            "modulePk":       element.snSpecInstructionsPk
                        };
                        this.sfeInstructionsService.getTimeLapseInfoGridData(dataFetchParams).subscribe(data => {
                            // if (data.message) {
                            //     this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            //     angular.element('#sfeInstWarningMess').modal('show');
                            // } else {
                            //     var endTime = this.customElementInstData[element.bindValue];
                            //     element.dateTimeRow = data.dateTimeRow;
                            //     if (data.completionDate) {
                            //         element.dateTimeRow.completionDate = this.frmtDateToDate(data.completionDate);
                            //     }
                            //     this.setTimeLapseAttributeValuesToGridRows(data.gridRows, data.attribute);
                            //     if (endTime) {
                            //         this.setTimeLapseGridDuration(data.gridRows, endTime, this.frmtDateToDate(data.completionDate));
                            //     }
                            //     //element.infoGridData = data.gridRows || [];
                            //     this.timeLapseInfoGridDataCollection[element.elementId] = data.gridRows || [];
                            // }

                            if (data.message) {
                                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                            } else {
                                if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                                    this.domain.timeLapseOperationBatchData = data;
                                    this.domain.isTimeLapseElementInStep = true;
                                    this.domain.timeLapseElementIndex = this.customDataCaptureInstView().indexOf(element);
                                    this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                                    this.updateTimeLapseView();
                                }
                            }
                            customElementCounter += 1;
                            if (customElementCounter == this.customDataCaptureInstView().length) { resolveFunc(); }
                        });
                    });
                }
                if (element.elementType === 'customDataCalculation') {
                    element.dataFetched = false;
                    element.gridGenerated = false;
                    let customDataCalcGridMaintData = element.customGrid ? element.customGrid : [];
                    this.customDataCalcGridData.set(element.id, customDataCalcGridMaintData);
                    let gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData.get(element.id));
                    let customJson = {
                        "customGrid": gridData
                    };
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc: SnCustDataCalcHistDTO = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  element.guiElementsPk,
                        "elementId":      element.elementId,
                        "moduleName":     "SN"
                    };
                    this.currentSnCustomData.set(element.id,  snCustomDataCalc);
                    this.customDataCalcGridData.set(element.id, lodash.cloneDeep(gridData));
                    this.currentCustomGrid.set(element.id, lodash.cloneDeep(this.customDataCalcGridData.get(element.id)));
                    this.editCustomDataRow.set(element.id, false);
                    this.numOfCustomRows.set(element.id, this.currentCustomGrid.get(element.id).length);
                    this.customDataCalculationElements.push(element);
                    this.elementIdtoCustomElement.set(element.id, this.customDataCalculationElements.length - 1);
                }

                if (element.elementType == 'recordAsset' && element.assetInputType == 'undefined') {
                    this.buildRecordAssetElementForUndefinedInputType(element);
                } else if (element.elementType === 'recordAsset') {
                    if (!this.customRecordDetail) {
                        customElementCounter += 1;
                        if (customElementCounter == this.customDataCaptureInstView().length) { resolveFunc(); }
                        return;
                    }
                    let getAssetSpecParam: GetGUiAssetSpecDataRequestDTO = {
                        "GUiCustomRecordsPk": this.customRecordDetail.guiCustomRecordsPk,
                        "GUiElementsId":      element.elementId,
                        "screenName":         "specificInstructions",
                        "businessUnit":       this.userData.businessUnit
                    };
                    this.shopFloorExecutionService.getGUiAssetSpecData(getAssetSpecParam).subscribe(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        } else {
                            // this.groupNoToAssetVal = [];
                            this.groupToRequiredAssetValMap = new Map();
                            if (data.assetSpecData && data.assetSpecData.length > 0) {
                                this.domain.recordAssetGroupsGridData = data.assetSpecData;
                            } else {
                                this.domain.recordAssetGroupsGridData = element.recordAssetGroupsGrid ? element.recordAssetGroupsGrid : [];
                            }
                            let subElements = [];
                            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                                let groupNames: string[] = [];
                                let groupsToShow: GUiAssetSpecData[] = [];
                                this.domain.recordAssetGroupsGridData.forEach(record => {
                                    if (!groupNames.includes(record.groupName)) {
                                        this.groupToRequiredAssetValMap.set(record.groupNo, []);
                                        this.groupToRequiredAssetValMap.get(record.groupNo).push(record.assetValue);
                                        groupNames.push(record.groupName);
                                        groupsToShow.push(record);
                                    } else {
                                        if (this.isNullOrUndefined(this.groupToRequiredAssetValMap.get(record.groupNo))) {
                                            this.groupToRequiredAssetValMap.set(record.groupNo, []);
                                        }
                                        this.groupToRequiredAssetValMap.get(record.groupNo).push(record.assetValue);
                                    }
                                });
                                for (let j = 0; j < groupsToShow.length; j++) {
                                    let elem = lodash.cloneDeep(element);
                                    elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
                                    element.isRequired = element.isRequired || elem.required;
                                    elem.drawRedBorder = elem.required;
                                    let label;
                                    if (element.assetInputType == 'assetNumber') {
                                        label = this.lang().RECORD_ASSET_NUMBER_WHEN_USED;
                                    } else if (element.assetInputType == 'assetFamily') {
                                        label = this.lang().RECORD_ASSET_FAMILY_WHEN_USED;
                                    }
                                    elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
                                    elem.id = element.id + "-" + j;
                                    elem.ngBlurEvent = this.assetNumberLostFocus.bind(this);
                                    elem.ngFocusEvent = this.assetNumberGotFocus.bind(this);
                                    elem.maxlength = 32;
                                    elem.hasValidInput = true;
                                    elem.labelOrig = elem.label;
                                    elem.groupNo = groupsToShow[j].groupNo;
                                    elem.bindValue = this.formKeyForRecordAssetDataSegment(element.elementId, groupsToShow[j].groupNo, element.assetInputType);
                                    const capturedElem = elem;
                                    capturedElem.ngChangeEvent = (event: Event) => {
                                        const value = event as unknown as string;
                                        capturedElem.currentValue = value;
                                        this.customElementInstData[capturedElem.bindValue] = value;
                                        this.customeElementDataInstUpdated();
                                    };
                                    subElements.push(elem);
                                }
                            } else {
                                let elem = lodash.cloneDeep(element);
                                elem.required = element.required == 'T';
                                elem.label = '""';
                                subElements.push(element);
                            }
                            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subElements);
                            element.subElements = subElements;
                            // Sync subelement dataSource and seed currentValue from saved data.
                            element.subElements.forEach(subElement => {
                                subElement.dataSource = element.dataSource;
                                let savedVal = this.customElementInstData[subElement.bindValue];
                                if ((savedVal === undefined || savedVal === null) && this.domain.recordAssetSavedData) {
                                    const record = this.domain.recordAssetSavedData.find((r: any) => r.groupNo === subElement.groupNo);
                                    if (record && record.assetValue) {
                                        savedVal = record.assetValue;
                                        // Also sync to customElementInstData so the dataSource is consistent
                                        this.customElementInstData[subElement.bindValue] = savedVal;
                                    }
                                }
                                if (savedVal !== undefined && savedVal !== null) {
                                    subElement.currentValue = savedVal;
                                }
                            });
                        }
                        customElementCounter += 1;
                        if (customElementCounter == this.customDataCaptureInstView().length) { resolveFunc(); }
                    });
                    // element.ngBlurEventName = 'assetNumberLostFocus';
                    // element.ngfocusEventName = 'assetNumberGotFocus';
                    // element.maxlength = 32;
                    // element.hasValidInput = true;
                    // element.labelOrig = element.label;
                    // let label = "";
                    // let spec = '';
                    // if (element.assetInputType === "assetNumber" ) {
                    //     element.assetNumber = element.assetNumber || element.elementSpecInputValue || '';
                    //     label = this.lang().RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', element.assetNumber || '');
                    //     spec = '-an-' + element.assetNumber;
                    // } else if (element.assetInputType === 'assetFamily') {
                    //     element.assetFamily = element.assetFamily || element.elementSpecInputValue || '';
                    //     label = this.lang().RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', element.assetFamily || '');
                    //     spec = '-af-' + element.assetFamily;
                    // } else {
                    //     label = '""';
                    // }
                    // element.label = label;
                    // if (!isNaN(element.id)) {
                    //     element.id = element.id + spec;
                    // }
                }
                if (!elementTypesThatRequiresToFetchMetaData.includes(element.elementType) || (element.assetInputType == 'undefined')) {
                    customElementCounter += 1;
                    if (customElementCounter == this.customDataCaptureInstView().length) { resolveFunc(); }
                }
            });
            //this.assignUILayoutDataSources( this.customDataCaptureInstView());
            let self = this;
            //this.domain.customElementsUpdated.set(false);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.customDataCaptureInstView());

            //Syncing subelements datasource to element dataSource for recordAsset
            let recordAssetElements = this.customDataCaptureInstView().filter(element => element.elementType == "recordAsset");
            if (recordAssetElements && recordAssetElements.length > 0) {
                recordAssetElements.forEach(element => {
                    if (element.subElements && element.subElements.length > 0) {
                        element.subElements.forEach(subElement => {
                            subElement.dataSource = element.dataSource;
                        });
                    }
                });
            }
            uiLayoutUtils.bindDataSourceToAllUiElements([this.customDataCaptureInstView()], this);
            const specInstDisplay = this.specInstDisplayComponent();
            if (specInstDisplay) {
                let memoTextForDisplay = this.memoText;
                if ((!memoTextForDisplay || memoTextForDisplay.trim() === '') && this.customDataCaptureInstView().length > 0) {
                    memoTextForDisplay = this.customDataCaptureInstView()
                        .map(el => `<span id="${el.elementId}" class="customElement"></span>`)
                        .join('');
                }
                specInstDisplay.buildSpecificInstructionView( this.customDataCaptureInstView(), memoTextForDisplay);
                this.domain.customDataCalcDataGridsOnInstruction = specInstDisplay.getAllCustomDataCalcDataGrids();
                this.domain.sfeTimeLapseInfoDataGridsOnInstruction = specInstDisplay.getAllTimeLapseDataGrids();
            }

            //Get data grid instances and initialize grid helpers for all the custom data calculation grids
            let customDataCalElements: SfeTipQaUiElement[] = this.customDataCaptureInstView().filter(element => element.elementType == "customDataCalculation");
            customDataCalElements.forEach(customDataCalcElement => {
                customDataCalcElement.dataGrid = findDataGridByContainerName(this.domain.customDataCalcDataGridsOnInstruction, this.customDataCalcGridContainer + customDataCalcElement.elementId.toString());
                if (customDataCalcElement.dataGrid) {
                    this.customDataCalcGridHelper.set(customDataCalcElement.elementId, new GridHelper(this.tipSharedService.angularDataService, 
                        this.customDataCalcGridContainer + customDataCalcElement.elementId.toString(), this.customDataCalcGridGenericName + customDataCalcElement.elementId.toString(), 
                        customDataCalcElement.dataGrid.getGridInstance()));
                    this.domain.customElementGridComponents.set(customDataCalcElement.elementId, customDataCalcElement.dataGrid);
                }
            })

            //Get data grid instances and initialize grid helpers for all the time lapse info grids
            let timeLapseElements: SfeTipQaUiElement[] = this.customDataCaptureInstView().filter(element => element.elementType == "timeLapseEvent");
            timeLapseElements.forEach(timeLapseElement => {
                timeLapseElement.dataGrid = findDataGridByContainerName(this.domain.sfeTimeLapseInfoDataGridsOnInstruction,
                    this.sfeTimeLapseInfoGridContainer + timeLapseElement.elementId.toString());
                if (timeLapseElement.dataGrid) {
                    this.sfeTimeLapseInfoGridHelper.set(timeLapseElement.elementId, new GridHelper(this.tipSharedService.angularDataService,
                        this.sfeTimeLapseInfoGridContainer + timeLapseElement.elementId.toString(), this.sfeTimeLapseInfoGridGenericName,
                        timeLapseElement.dataGrid.getGridInstance()));
                }
            })

            // Resolve immediately if no elements need async loading
            if (this.customDataCaptureInstView().length === 0) {
                resolveFunc();
            }
        } else {
            resolveFunc();
        }
        return promise;
    }

    setElementReadOnly(element: SfeTipQaUiElement): void {
        let isStepAlreadyReversedFromComplete: boolean = this.getIsStepAlreadyReversedFromComplete(null);
        element.isReadOnly = this.domain.sfeViewOnly() || (this.recordIsViewOnly() && !isStepAlreadyReversedFromComplete) || objectIsEmpty( this.domain.currentSelectedBatch()) || !this.domain.currentSelectedBatch().batchNumber || this.domain.currentSelectedBatch().status == 'C' || this.domain.batchLockedByOther();
        if (element.elementType === "recordAsset") {
            if (element.subElements && element.subElements.length > 0) {
                element.subElements.forEach(subElement => {
                    subElement.isReadOnly = element.isReadOnly;
                });
            }
        }
    }

    updateTimeLapseView(): void {
        if (this.domain.copyOfSelectedTimeLapseBatchRec) {
            this.domain.currentSelectedTimeLapseBatchRecord = lodash.cloneDeep(this.domain.copyOfSelectedTimeLapseBatchRec);
            this.domain.copyOfSelectedTimeLapseBatchRec = null;
        }
        let tempTimeLapseBatchData = null;
        if (this.domain.currentSelectedBatch() && this.domain.currentSelectedBatch().batchNumber) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList.find(x => x.batchNumber === this.domain.currentSelectedBatch().batchNumber);
        }
        if (!tempTimeLapseBatchData) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList[0];
        }
        const timeLapseElement = this.customDataCaptureInstView()[this.domain.timeLapseElementIndex];
        if (!timeLapseElement) return;
        timeLapseElement.dateTimeRow = tempTimeLapseBatchData.dateTimeRow;
        if (tempTimeLapseBatchData.completionDate) {
            timeLapseElement.dateTimeRow.completionDate = frmtDateToDate(tempTimeLapseBatchData.completionDate);
        }
        if (this.domain.currentSelectedTimeLapseBatchRecord) {
            timeLapseElement.dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecord.batchNumber;
            timeLapseElement.dateTimeRow.completionDate = frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecord.startDateTime);
            this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: this.domain.currentSelectedTimeLapseBatchRecord.quantity }));
            this.domain.currentSelectedTimeLapseBatchRecord = null;
        }
        this.setTimeLapseAttributeValuesToGridRows(tempTimeLapseBatchData.gridRows, this.domain.timeLapseOperationBatchData.attribute);
        this.timeLapseInfoGridDataCollection[timeLapseElement.elementId] = [];

        //if same operation code and same time lapse segment combination being used in multiple instructions, then there will be multiple
        //opTimeLapseData record which needs to be filtered out
        if (tempTimeLapseBatchData.gridRows) {
            let timeLapseGridRow = tempTimeLapseBatchData.gridRows.find(record => record.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder
                && record.subStepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub
                && (lodash.isEmpty(record.batchNumber) || record.batchNumber == this.domain.currentSelectedBatch().batchNumber));
            if (!objectIsEmpty(timeLapseGridRow)) {
                this.timeLapseInfoGridDataCollection[timeLapseElement.elementId].push(timeLapseGridRow);
            }
        }
        //After rendering time lapse element, need to populate fields with already saved data value
        if (this.domain.customElementsInstDataFromDb && this.domain.currentSelectedBatch()
            && this.domain.currentSelectedBatch().batchNumber && this.customElementInstData) {
            let timeLapseDataSavedValue = this.domain.customElementsInstDataFromDb.find(item => item.elementId == timeLapseElement.elementId && item.batchNumber == this.domain.currentSelectedBatch().batchNumber);
            if (timeLapseDataSavedValue) {
                this.populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, timeLapseElement, this.customElementInstData);
            }
        }
    }

    timeLapseSerializedBatchSelectPromptClickOk(): void {
        if (this.domain.isBatchSelectForWarning) {
            this.domain.isBatchSelectForWarning = false;
            if (this.domain.currentSelectedTimeLapseBatchRecords && this.domain.currentSelectedTimeLapseBatchRecords.length > 0) {
                let selectedIndex = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.findIndex(row => row.batchNumber === this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber);
                if (selectedIndex > -1) {
                    this.currentTimeLapseWarneBatchIndex = selectedIndex;
                    this.initiateTimeLapseWarning();
                }
            }
        } else {
            this.domain.isBatchRecordEdited.set(true);
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
            this.domain.currentSelectedBatch.update(b => ({ ...b, quantity: this.domain.currentSelectedTimeLapseBatchRecords.length }));
            this.domain.batchToSerialNumsMap.set(this.domain.currentSelectedBatch().batchNumber, []);
            let serialNumberList = this.domain.currentSelectedTimeLapseBatchRecords.map(row => row.serialNumber);
            this.formBatchToSerialNumsRelation(serialNumberList);
            this.setCurrentBatchSerialNumbers();
            this.customDataCaptureInstView()[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber;
            this.customDataCaptureInstView()[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecords[0].startDateTime);
            this.domain.currentSelectedTimeLapseBatchRecords = [];
            hideModal("#timeLapseSerializedBatchSelectPrompt");
        }
    }

    sortCustomDataByDisplayOrder(gridData) {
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
        return gridData;
    }

    getTimeLapseInfoGridConfig(): TipGridConfig<TimeLapseOperationDataRowDTO> {
        let gridConfig: TipGridConfig<TimeLapseOperationDataRowDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.sfeInstructionsService.getTimeLapseInfoGridColumns(this.lang());
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.height = 150;
        return gridConfig;
    }

    startStampClickEventForInstruction(event:Event, element: SfeTipQaUiElement): void {
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
            }
        } else if (element.elementType == 'timeLapseEvent') {
            if (!this.customElementInstData[element.id]) {
                //Stamp
                this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                    this.customElementInstData[element.id] = frmtDateToDate(result.currentDate, true);
                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[element.elementId], this.customElementInstData[element.id], element.dateTimeRow.completionDate);
                });
            } else {
                //Un-Stamp
                this.customElementInstData[element.id] = "";
            }
        } else if ((!element.dataSource[element.bindValue2] && element.elementType == "timeControlled") || (!element.dataSource[element.bindValue] && element.elementType == "datetime")) {
            //Stemp
            this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                if (element.elementType == "timeControlled") {
                    element.dataSource[element.bindValue2] = frmtDateToDate(result.currentDate, true);
                } else if ( element.elementType == "datetime") {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                }

                this.startOperationIfNotStarted();
                if (this.checkForOvenAutoclave(element)) {
                    this.initiateInventoryGrid(element, true);
                }
            });
        } else {
            //Un-Stemp
            if (element.elementType == "timeControlled") {
                element.dataSource[element.bindValue2] = "";
                this.updateTimeDurationFields(element);
            } else if (element.elementType == "datetime") {
                element.dataSource[element.bindValue] = "";
            }
        }
        this.customeElementDataInstUpdated();
    }

    stopStampClickEventForInstruction(event:Event, element: SfeTipQaUiElement): void {
        //stamp click on stop
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (!element.dataSource[element.bindValue3]) {
            //Stemp
            this.shopFloorExecutionService.getCurrentDBTime().subscribe(result => {
                element.dataSource[element.bindValue3] = frmtDateToDate(result.currentDate, true);
                this.updateTimeDurationFields(element);
                // this.cureMaterialAllocationRecords(element);
            });
        } else {
            //Un-Stemp
            element.dataSource[element.bindValue3] = "";
            this.updateTimeDurationFields(element);
        }
        this.customeElementDataInstUpdated();
    }

    customeElementDataInstUpdated(): void {
        const isNewBatchRecord = lodash.isEmpty(lodash.get(this.domain.currentSelectedBatch(), "sfeBatchRecordsPk", 0));
        if (!isNewBatchRecord && (this.domain.lockedBatchPk() != this.domain.currentSelectedBatch().sfeBatchRecordsPk || this.domain.batchLockedByOther())) {
            this.lockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk() == this.domain.currentSelectedBatch().sfeBatchRecordsPk && !this.domain.batchLockedByOther()) {
                    this.domain.customElementsUpdated.set(true);
                    this.isCustomElementEdited.set(true);
                }
            });
        } else {
            this.domain.customElementsUpdated.set(true);
            this.isCustomElementEdited.set(true);
        }
    }

    // toggleImage () {
    //     if ( this.instructionImage != null ) {
    //         angular.element( "#sfeImageDiv" ).toggle();
    //         if ( angular.element( "#sfeImageDiv" ).is( ":visible" ) ) {
    //             angular.element( "#instructionsMemo" ).css( 'height', '150px' );
    //         } else {
    //             angular.element( "#instructionsMemo" ).css( 'height', '600px' );
    //         }
    //     } else {
    //         angular.element( "#sfeImageDiv" ).hide();
    //         angular.element( "#instructionsMemo" ).css( 'height', '600px' );
    //     }
    // }

    setInstructionHeader (): void {
        if ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord ) {
            this.operationCode.set(this.domain.currentOperationInfo.woOperationStepRecord.operationCode);
            this.description.set(this.domain.currentOperationInfo.woOperationStepRecord.stepOrderDesc);
            this.stepCode.set(this.domain.currentOperationInfo.woOperationStepRecord.stepOrder);
            this.subStepCode.set(this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
            this.mfgComplete.set(this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg);
            this.acceptedQty.set(this.domain.currentOperationInfo.woOperationStepRecord.qtyAccepted);
            this.ncrQty.set(this.domain.currentOperationInfo.woOperationStepRecord.qtyNcr);
            this.domain.scrapQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyScrap;
            this.stepQty.set(this.domain.currentOperationInfo.woOperationStepRecord.stepQty);
        }
    }

    firstSpec (): void {
        if (this.instructionData.instructionData.length > 1) {
            this.currentIndex = -1;
        } else {
            this.currentIndex = 0;
        }
        this.setSpecificInstructions();
        this.getSavedElementsInstData();
    }

    prevSpec (): void {
        if (this.instructionData.instructionData.length > 1) {
            if ( this.currentIndex > -1 ) {
                this.currentIndex--;
            }
        } else {
            if ( this.currentIndex > 0 ) {
                this.currentIndex--;
            }
        }
        this.setSpecificInstructions();
        this.getSavedElementsInstData();
    }

    nextSpec (): void {
        if ( this.currentIndex < this.instructionData.instructionData.length - 1 ) {
            this.currentIndex++;
            this.setSpecificInstructions();
            this.getSavedElementsInstData();
        }
    }

    lastSpec (): void {
        this.currentIndex = this.instructionData.instructionData.length - 1;
        this.setSpecificInstructions();
        this.getSavedElementsInstData();
    }

    firstSpecDisable(): boolean {
        var ok = false;
        if (this.instructionData && this.instructionData.instructionData.length > 1) {
            if (this.currentIndex == -1) {
                ok = true;
            }
        } else {
            if (this.currentIndex == 0) {
                ok = true;
            }
        }
        if (!this.instructionData) {
            ok = true;
        }
        return ok;
    }

    nextSpecDisable(): boolean {
        var ok = false;
        if (this.instructionData && this.currentIndex == this.instructionData.instructionData.length - 1) {
            ok = true;
        }
        if (!this.instructionData) {
            ok = true;
        }
        if (this.instructionData && this.instructionData.instructionData.length == 0) {
            ok = true;
        }
        return ok;
    }

    //Comment out this method as all the use cases of this method are currently commented
    // getEditorConfigInsMemo() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = this.memoHeight;
    //     editorConfig.readOnly = 'true';
    //     editorConfig.bindingOptions = {
    //         "value":    'memoText',
    //         "readOnly": 'true',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    disableSaveInstDataCollection(): boolean {
        return this.domain.sfeViewOnly() || objectIsEmpty( this.domain.currentSelectedBatch()) || (!this.domain.customElementsUpdated()
            && !this.domain.isBatchRecordEdited()) || this.domain.currentSelectedBatch().status == 'C' || this.domain.batchLockedByOther()
            || !this.doesUserHaveSkill();
    }

    disableInstDataCollectionNavigation(): boolean {
        return this.domain.customElementsUpdated() || this.domain.isBatchRecordEdited();
    }

    saveInstCustomElementsData(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.getCustomElementAttachmentComponents( this.customDataCaptureInstView())).then(()  => {
            let dataToSaveOperationLevel = this.createCustomElementDataDto();
            this.customElementInstSaveData = dataToSaveOperationLevel;
            this.validateCustomElementsInstData(dataToSaveOperationLevel);
        })
    }

    validateCustomElementsInstData(dataToSave: SfeSnCustomElementDataDTO[]): void {
        let failed = false;
        for (var i = 0; i < dataToSave.length - 1; i++) {
            if ( dataToSave[i].numberValue && (dataToSave[i].numberValue > dataToSave[i].numMaxValue) || (dataToSave[i].numberValue < dataToSave[i].numMinValue)) {
                let range = dataToSave[i].numMinValue + " to " + dataToSave[i].numMaxValue;
                this.customeDatawarningMessage.set(this.lang().RECORD_VALUE_OUTSIDE_MIN_MAX_RANGE_YES_NO.replace('%1%', dataToSave[i].numberValue).replace('%2%', range));
                showModal("#customeInstDataWarningMessYesNo");
                failed = true;
                return;
            }
        }

        if (this.editedCustomDataCalcId != null && this.editCustomDataRow.get(this.editedCustomDataCalcId)) {
            let customCalcElement = this.customDataCaptureInstView().find(x => x.id == this.editedCustomDataCalcId);
            this.saveCustomDataChanges(customCalcElement);
            return;
        }

        failed = failed || !this.doBatchValidation();
        if (!failed) {
            this.validateAllRecordAssetNumberElementData( this.customDataCaptureInstView()).then(() => {
                this.saveCustomInstElementsData(dataToSave);
            }).catch(() => {});
        }
    }

    customedataInstModalContinue(): void {
        hideModal("#customeInstDataWarningMessYesNo");
        this.saveCustomInstElementsData(this.customElementInstSaveData);
    }

    saveCustomInstElementsData(dataToSave: SfeSnCustomElementDataDTO[]): void {
        this.getMinStepSn().then(minStepSn => {
            if (minStepSn) {
                let batchRecordsDTO: SfeBatchRecordsDTO = {};
                batchRecordsDTO.serialNumbersAssociatedToBatch = this.domain.batchToSerialNumsMap.get(this.domain.currentSelectedBatch().batchNumber);
                batchRecordsDTO.isNewBatch = this.domain.isNewBatch;
                this.domain.currentSelectedBatch().snsn = minStepSn;
                batchRecordsDTO.batchReocord = this.domain.currentSelectedBatch();
                if (this.domain.isTimeLapseElementInStep)  {
                    batchRecordsDTO.operationTimeLapseDataPk = this.customDataCaptureInstView()[this.domain.timeLapseElementIndex].dateTimeRow.operationTimeLapseDataPk;
                    batchRecordsDTO.opCollectionBatchNumber = this.customDataCaptureInstView()[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber;
                }
                let params: CustomElementSaveRequestDto = {
                    "customElementsData":    dataToSave,
                    "moduleSn":              minStepSn,
                    "loginId":               this.userData.loginId,
                    "workOrder":             this.domain.selectedWorkOrderData.workOrder,
                    "operationCode":         this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "stepOrder":             this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                    "businessUnit":          this.userData.businessUnit,
                    "moduleFk":              this.domain.currentOperationInfo.operation.goperationPk,
                    "moduleRev":             this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                    "customDataEdited":      this.isCustomElementEdited() || this.customCalcNeedToBeSaved || this.domain.customElementsUpdated(),
                    "screenName":            "specificInstructions",
                    "workOrderSerializable": this.domain.workOrderSerializable(),
                    "batchRecordDTO":        batchRecordsDTO
                };
                this.sfeInstructionsService.saveCustomElementDataForSn(params).subscribe(data => {
                    let message = data.message;
                    if (message) {
                        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        //this.startOperationIfNotStarted();
                        // this.initSaveMaterialAllocationCustomData(dataToSave, lodash.cloneDeep(this.customElementMaterialAllocation), lodash.cloneDeep(this.deletedMaterialAllocation));
                        //this.setSpecificInstructions();
                        //this.getSavedElementsInstData();
                        if (this.domain.isNewBatch) {
                            this.domain.currentSelectedBatchIndex = this.newBatchIndex;
                        }
                        this.isCustomElementEdited.set(false);
                        this.customCalcNeedToBeSaved = false;
                        this.domain.isBatchRecordEdited.set(false);
                        this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
                        this.domain.batchInfoFetchedAfterSaving = false;
                        this.getSavedElementsInstData();
                        this.domain.customElementsUpdated.set(false);
                        //this.domain.externalDomain.refreshData = true;
                        this.domain.dispatchEvent("UPDATE_OP_STATUS");
                        // this.materialExpirSupOverrides = [];
                    }
                });
            }
        });
    }

    createCustomElementDataDto(): SfeSnCustomElementDataDTO[] {
        let customElementDataDTO = [];
        if (this.customElementInstData) {
            for (var key1 in this.customElementInstData) {
                if (key1.includes('ev2') && (!this.customElementInstData[key1.replace('ev2', '')] && this.customElementInstData[key1.replace('ev2', '')] != 0)) {
                    let newKey = key1.replace('ev2', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('ev3') && (!this.customElementInstData[key1.replace('ev3', '')] && this.customElementInstData[key1.replace('ev3', '')] != 0)) {
                    let newKey = key1.replace('ev3', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('oven') && (!this.customElementInstData[key1.replace('oven', '')] && this.customElementInstData[key1.replace('oven', '')] != 0)) {
                    let newKey = key1.replace('oven', '');
                    this.customElementInstData[newKey] = "";
                }
            }
            for (let key in this.customElementInstData) {
                if (!key.includes('ev2') && !key.includes('ev3') && !key.includes('oven')) {
                    let data: SfeSnCustomElementDataDTO  = {};
                    let fullKey = null;
                    if (key.indexOf("groupNo") !== -1) {
                        //recordAsset element, custom key
                        fullKey = JSON.parse(key);
                        data.elementId = fullKey.elementId;
                    } else {
                        data.elementId = key as unknown as number;
                    }
                    let element = this.customDataCaptureInstView().find(o => o.elementId == data.elementId);
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup': {
                            data.textValue = this.customElementInstData[key];
                            break;
                        }
                        case 'textarea':
                        case 'attachmentbarWithTextarea': {
                            data.memoText = this.customElementInstData[key];
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        }
                        case 'number': {
                            data.numberValue = Number(this.customElementInstData[key]);
                            data.numMaxValue = element.tempNumMaxValue;
                            data.numMinValue = element.tempNumMinValue;
                            break;
                        }
                        case 'spcDataEntry': {
                            let fields = {
                                "showSpcDataEntryGrid": element.showSpcDataEntryGrid,
                                "spcDataEntryList":     element.spcDataEntryList
                            };
                            data.memoText = JSON.stringify(fields);
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            break;
                        }
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                        case 'timeLapseEvent': {
                            data.dateValue = this.customElementInstData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementInstData[key], true) : null;
                            break;
                        }
                        case 'timeControlled': {//TODO
                            data.startTime = this.customElementInstData[key + 'ev2'] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementInstData[key + 'ev2'], true) : null;
                            data.endTime = this.customElementInstData[key + 'ev3'] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementInstData[key + 'ev3'], true) : null;
                            data.elapsedTime = this.customElementInstData[key];
                            data.textValue = this.customElementInstData[key + 'oven'];
                            break;
                        }
                        case 'customDataCalculation': {
                            if (this.savedCustomDataCalcElementId && element.elementId == this.savedCustomDataCalcElementId) {
                                data.numberValue = this.customElementInstData[key];
                            } else {
                                data = null;
                            }
                            break;
                        }
                        case 'recordAsset': {
                            if (element.assetInputType == 'undefined') {
                                data.textValue = this.customElementInstData[key];
                                break;
                            }
                            if (!lodash.isEmpty(fullKey)) {
                                let recordAssetCustData: SnAssetCustomDataSaveDTO = {
                                    "groupNo":    fullKey.groupNo,
                                    "assetValue": this.customElementInstData[key]
                                };
                                // this.groupNoToAssetVal.push(recordAssetCustData);
                                let alreadyAddedToCustomDto = customElementDataDTO.filter(record => record.elementId == fullKey.elementId);
                                if (!alreadyAddedToCustomDto || alreadyAddedToCustomDto.length == 0) {
                                    data.screenName = "specificInstructions";
                                    data.recordAssetData = [];
                                    data.recordAssetData.push(recordAssetCustData);
                                    customElementDataDTO.push(data);
                                } else {
                                    let correspondingElem = customElementDataDTO.find(record => record.elementId == fullKey.elementId);
                                    if (correspondingElem) {
                                        correspondingElem.recordAssetData.push(recordAssetCustData);
                                    }
                                }
                            }
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                    if (data) {
                        data.screenName = "specificInstructions";
                        let skipCustomDataDto =  (element.elementType == "recordAsset" && element.assetInputType != 'undefined');
                        if (!skipCustomDataDto) {
                            customElementDataDTO.push(data);
                        }
                    }
                }
            }
        }
        return customElementDataDTO;
    }

    getSavedElementsInstData(snTransHistSn?: number): Promise<any> {
        let promise1 = this.getWorkOrderSerialNumbers(null, this.domain.batchInfoFetchedAfterSaving);
        this.domain.batchInfoFetchedAfterSaving = false;
        return Promise.all([ promise1 ]).then(data => {
            if ( this.domain.workOrderSerializable()) {
                this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
            } else {
                this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
            }

            let buildElementIdList = () => {
                let list: number[] = [];
                if (this.customDataCaptureInstView()) {
                    for (let key in this.customDataCaptureInstView()) {
                        if (this.customDataCaptureInstView()[key]?.elementId) {
                            list.push(this.customDataCaptureInstView()[key].elementId);
                        }
                    }
                }
                return list;
            };

            let elementIdList = buildElementIdList();

            // Fall back to getAllCustomElements if no elements are embedded in the spec text
            const fallback = elementIdList.length === 0
                ? this.loadInstCustomElementsFromOperationFallback()
                : Promise.resolve();

            return fallback.then(() => {
                if (elementIdList.length === 0) {
                    elementIdList = buildElementIdList(); // rebuild after fallback populated view
                }
                this.getMinStepSn(null).then(minStepSn => {
                    if (minStepSn) {
                        this.elementIdSn = minStepSn;
                        return this.getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn); // ModuleSn
                    } else {
                        // Brand new step - no stepSn yet; still render the custom elements with empty data
                        return this.buildCustomDataInstElement().then(() => {
                            this.updateInstView([], snTransHistSn, this.domain.currentSelectedBatch());
                        });
                    }
                });
            });
        });
    }

    // Fallback: load custom elements via getAllCustomElements when customElementsData is absent
    private loadInstCustomElementsFromOperationFallback(): Promise<void> {
        const operationStepObj = this.domain.currentOperationInfo?.woOperationStepRecord;
        const goperationPk = operationStepObj?.goperationPk;
        const opcodeRevision = operationStepObj?.opcodeRevision;
        if (!goperationPk || goperationPk == 0 || !opcodeRevision || opcodeRevision == 0) {
            return Promise.resolve();
        }
        const params: CustomElementGetRequestDTO = {
            "moduleFk":   goperationPk,
            "moduleRev":  opcodeRevision,
            "moduleName": "SN",
            "screenName": "shopData"
        };
        return firstValueFrom(this.sfeInstructionsService.getAllCustomElements(params)).then((data: SfeCustomElementsInfo) => {
            if (!data || data.message || !data.elements || data.elements.length === 0) {
                return;
            }
            const elements = this.getElementsByLevel(data.elements, "O") as SfeTipQaUiElement[];
            if (elements.length === 0) return;
            for (let i = 0; i < elements.length; i++) {
                elements[i].id = elements[i].elementId;
                elements[i].isRequired = (elements[i].isRequired === "T" || elements[i].isRequired == true) ? true : false;
            }
            this._fallbackInstElements = elements; // persist so setSpecificInstructions can restore on re-entry
            this._fallbackCustomRecordDetail = data.customRecordDetail || null;
            this.customDataCaptureInstView.set(elements);
            if (data.customRecordDetail) {
                this.customRecordDetail = data.customRecordDetail;
                this.setHasCustomElementData(data.customRecordDetail.moduleFk, data.customRecordDetail.moduleRev, data.customRecordDetail.moduleName);
            }
            this.domain.sfeInstEnableCustomDataCapture = elements.length > 0;
        });
    }

    getSavedElementsInstDataByMinStepSn(minStepSn: number, elementIdList: number[], snTransHistSn: number): Promise<void> {
        if (minStepSn) {
            let params: CustomElementGetSaveDataRequestDTO = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    "specificInstructions"
            };
            // Use getSavedCustomElementDataForSnAll to include records saved under any screenName
            return firstValueFrom(this.sfeInstructionsService.getSavedCustomElementDataForSnAll(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        //this.customDataCaptureInstView.set(data.customElementsData);
                        this.customInstElementsDataFromDb = data.customElementsData;
                        // Always update recordAssetSavedData to clear stale data from previous steps
                        this.domain.recordAssetSavedData = (data.assetCustomData && data.assetCustomData.length > 0) ? data.assetCustomData : [];
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                        } else {
                        }
                        this.domain.customElementsInstDataFromDb = data.customElementsData;
                        this.customElementInstData = {};
                        // Run updateInstView after buildCustomDataInstElement so subElements exist
                        this.buildCustomDataInstElement().then(() => {
                            this.updateInstView(data.customElementsData, snTransHistSn, this.domain.currentSelectedBatch());
                        });
                        //this.updateInstView(this.instructionData.instructionData[this.currentIndex].customElementsData);
                    } else {
                        // No saved data (brand new step) - still render the elements so user can enter values
                        this.domain.recordAssetSavedData = [];
                        this.customElementInstData = {};
                        this.buildCustomDataInstElement().then(() => {
                            this.updateInstView([], snTransHistSn, this.domain.currentSelectedBatch());
                        });
                    }
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    updateInstView(dataFromDb: SnCustomData[], snTransHistSn: number, batchRecord: SfeBatchRecords ) {
        let batchNumber = null;
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        if (!objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        //this.customElementInstData = {};
        let customDataCaptureInstViewIndexsThatHaveData = new Set();
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView().length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView()[j].elementId && this.customDataCaptureInstView()[j].dataCaptureLevel == 'O' && dataFromDb[i].batchNumber == batchNumber) { //Do this only for operation level elements
                        customDataCaptureInstViewIndexsThatHaveData.add(j);
                        switch (this.customDataCaptureInstView()[j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            }
                            case 'textarea':
                            case 'attachmentbarWithTextarea': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView()[j].memoTextOriginal = lodash.cloneDeep(this.customElementInstData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementInstData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.customDataCaptureInstView()[j].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            }
                            case 'spcDataEntry': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView()[j].memoTextOriginal = lodash.cloneDeep(this.customElementInstData[dataFromDb[i].elementId]);
                                        let fields = JSON.parse(data.text);
                                        this.customDataCaptureInstView()[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                        this.customDataCaptureInstView()[j].spcDataEntryList = fields.spcDataEntryList || [];
                                    });
                                } else {
                                    this.customDataCaptureInstView()[j].showSpcDataEntryGrid = false;
                                    this.customDataCaptureInstView()[j].spcDataEntryList = [];
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCaptureInstView()[j].drawRedBackGround = !this.numberFieldToleranceValidate(this.customDataCaptureInstView()[j], this.customElementInstData);
                                break;
                            }
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp': {
                                this.customElementInstData[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            }
                            case 'timeControlled': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementInstData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'oven'] = dataFromDb[i].textValue;
                                if (dataFromDb[i].startTime) {
                                    this.loadAssociatedMaterialAllocationRecords(dataFromDb[i].elementId, null);
                                }
                                this.customDataCaptureInstView()[j].drawRedBackGround = !this.timeControlledToleranceValidate(this.customDataCaptureInstView()[j], this.customElementInstData);
                                break;
                            }
                            case 'timeLapseEvent': {
                                this.populateTimeLapseSegmentFieldsWithSavedValue(dataFromDb[i], this.customDataCaptureInstView()[j], this.customElementInstData);
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement.get(dataFromDb[i].elementId)].gridGenerated = true;
                                break;
                            }
                            case 'recordAsset': {
                                if (this.customDataCaptureInstView()[j].assetInputType == 'undefined') {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                    break;
                                }
                                if (this.domain.recordAssetSavedData && this.domain.recordAssetSavedData.length > 0) {
                                    let recordAssetSavedData = this.domain.recordAssetSavedData.filter(record => record.snCustomDataPk == dataFromDb[i].snCustomDataPk);
                                    if (recordAssetSavedData) {
                                        recordAssetSavedData.forEach(row => {
                                            let key = this.formKeyForRecordAssetDataSegment(dataFromDb[i].elementId, row.groupNo);
                                            this.customElementInstData[key] = row.assetValue;
                                        });
                                    }
                                }
                                break;
                            }
                            default: {
                                break;
                            }
                        }
                    }
                }
            }
        }

        this.customDataCaptureInstView().forEach((dataCapture, j) => {
            if (!customDataCaptureInstViewIndexsThatHaveData.has(j)) {
                this.clearCustomDataCaptureElementValues(dataCapture);
            }
        });

        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.customDataCaptureInstView());
        uiLayoutUtils.bindDataSourceToAllUiElements([this.customDataCaptureInstView()], this);

        //Syncing subelements datasource to element dataSource for recordAsset
        let recordAssetElements = this.customDataCaptureInstView().filter(element => element.elementType == "recordAsset");
        if (recordAssetElements && recordAssetElements.length > 0) {
            recordAssetElements.forEach(element => {
                if (element.subElements && element.subElements.length > 0) {
                    element.subElements.forEach(subElement => {
                        subElement.dataSource = element.dataSource;
                        // Seed currentValue so [(ngModel)] binding shows the saved value
                        const savedVal = this.customElementInstData[subElement.bindValue];
                        if (savedVal !== undefined && savedVal !== null) {
                            subElement.currentValue = savedVal;
                        }
                    });
                }
            });
        }

        if ((this.domain.currentOperationInfo.isOperationReadOnly && !isStepAlreadyReversedFromComplete) || !this.doesUserHaveSkill()) {
            super.setScreenViewOnly([ this.customDataCaptureInstView() ]);
        }
        this.customDataCalcIndex = 0;
        this.customDataCalc(snTransHistSn);
        // Refresh signal to trigger OnPush change detection after seeding currentValue
        if (recordAssetElements && recordAssetElements.length > 0) {
            this.customDataCaptureInstView.set([...this.customDataCaptureInstView()]);
        }
    }

    clearCustomDataCaptureElementValues(customDataCaptureInst: SfeTipQaUiElement): void {
        let elementId: number = customDataCaptureInst.elementId;
        switch (customDataCaptureInst.elementType) {
            case 'textarea':
            case 'attachmentbarWithTextarea': {
                customDataCaptureInst.memoTextOriginal = "";
                if (customDataCaptureInst.attachmentSettings) {
                    customDataCaptureInst.attachmentSettings.attachmentGrp = 0;
                }
                break;
            }
            case 'spcDataEntry': {
                customDataCaptureInst.memoTextOriginal = "";
                customDataCaptureInst.showSpcDataEntryGrid = false;
                customDataCaptureInst.spcDataEntryList = [];
                break;
            }
            case 'timeControlled': {
                // confused. What to clear? no data came for batch but element id
                break;
            }
            case 'timeLapseEvent': {
                this.populateTimeLapseSegmentFieldsWithSavedValue({ "elementId": elementId }, customDataCaptureInst, this.customElementInstData);
                break;
            }
            case 'customDataCalculation': {
                this.customDataCalculationElements[this.elementIdtoCustomElement.get(elementId)].gridGenerated = true;
                break;
            }
            default: {
                break;
            }
        }
    }

    allowPrevInstDataCapture (): boolean {
        return ( this.domain.snTransHistSnList && !this.domain.customElementsUpdated() && this.dataCaptureIndex > 0 ) ? true : false;
    }

    allowNextInstDataCapture (): boolean {
        return ( this.domain.snTransHistSnList && !this.domain.customElementsUpdated() && this.dataCaptureIndex < ( this.domain.snTransHistSnList.length - 1 ) ) ? true : false;
    }

    prevRecordInstDataCapture(): void {
        if (this.domain.snTransHistSnList && this.domain.snTransHistSnList.length > 1 && this.dataCaptureIndex > 0) {
            this.dataCaptureIndex--;
            this.setRecordInstDataCapture(this.domain.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    nextRecordInstDataCapture(): void {
        if (this.domain.snTransHistSnList && this.domain.snTransHistSnList.length > 1 && this.dataCaptureIndex < this.domain.snTransHistSnList.length - 1) {
            this.dataCaptureIndex++;
            this.setRecordInstDataCapture(this.domain.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    firstRecordInstDataCapture() {
        if (this.domain.snTransHistSnList && this.domain.snTransHistSnList.length > 1) {
            this.dataCaptureIndex = 0;
            this.setRecordInstDataCapture(this.domain.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    lastRecordInstDataCapture(): void {
        if (this.domain.snTransHistSnList && this.domain.snTransHistSnList.length > 1) {
            this.dataCaptureIndex = this.domain.snTransHistSnList.length - 1;
            this.setRecordInstDataCapture(this.domain.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    setRecordInstDataCapture(transHistSn: number): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.getCustomElementAttachmentComponents( this.customDataCaptureInstView())).then(() => {
            let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
            let promise1 = this.loadCustomElements();
            let readOnlyLogic = ((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep())
                && !isStepAlreadyReversedFromComplete) || !this.doesUserHaveSkill();
            this.recordIsViewOnly.set((transHistSn == 0) ?  readOnlyLogic : true);
            this.pieceLevelElementsGridCanEdit.set(!this.recordIsViewOnly());
            Promise.all([ promise1 ]).then(data1 => {
                this.getSavedElementsInstData(transHistSn);
                this.loadSfeUILayout();
            });
        });
    }

    cancelInstCustomElementsData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.getCustomElementAttachmentComponents( this.customDataCaptureInstView())).then(() => {
            this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then(data => {
                this.domain.customElementsUpdated.set(false);
                this.setSpecificInstructions();
                this.getSavedElementsInstData();
            });
        });
    }

    stampClickEvent(element: SfeTipQaUiElement, groupManagement: OperationStepBatchDTO, manualEntry: boolean): void {
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
            }
        } else if (element.elementType == 'timeLapseEvent') {
            if (!this.customElementInstData[element.id]) {
                //Stamp
                this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                    this.customElementInstData[element.id] = frmtDateToDate(result.currentDate, true);
                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[element.elementId], this.customElementInstData[element.id], element.dateTimeRow.completionDate);
                });
            } else {
                //Un-Stamp
                this.customElementInstData[element.id] = null;
                this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[element.elementId], this.customElementInstData[element.id], element.dateTimeRow.completionDate);
            }
        } else if (!manualEntry && (!element.dataSource[element.bindValue2] && element.elementType == "timeControlled") || (!element.dataSource[element.bindValue] && element.elementType == "datetime")) {
            //Stamp
            this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                if (element.elementType == "timeControlled") {
                    element.dataSource[element.bindValue2] = frmtDateToDate(result.currentDate, true);
                } else if ( element.elementType == "datetime") {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                }
            });
        } else {
            if (element.elementType == "timeControlled") {
                //won't clear if manually populated
                if (!manualEntry || !element.dataSource[element.bindValue2]) {
                    //Un-Stamp or manually removed
                    element.dataSource[element.bindValue2] = "";
                }
                this.updateTimeDurationFields(element);
            } else if (element.elementType == "datetime" &&
                        (!manualEntry || !element.dataSource[element.bindValue])) {
                //Un-Stamp or manually removed
                element.dataSource[element.bindValue] = "";
            }
        }
        this.customeElementDataInstUpdated();
    }

    stopStampEvent(element: SfeTipQaUiElement, manualEntry: boolean): void {
        //stamp click on stop
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (!manualEntry && !element.dataSource[element.bindValue3]) {
            //Stamp
            this.shopFloorExecutionService.getCurrentDBTime().subscribe(result => {
                element.dataSource[element.bindValue3] = frmtDateToDate(result.currentDate, true);
                this.updateTimeDurationFields(element);
                // this.cureMaterialAllocationRecords(element);
            });
        } else {
            //won't clear if manually populated
            if (!manualEntry || !element.dataSource[element.bindValue3]) {
                //Un-Stamp or manually removed
                element.dataSource[element.bindValue3] = "";
            }
            this.updateTimeDurationFields(element);
        }
        this.customeElementDataInstUpdated();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if ( this.domain.customElementsUpdated()) {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                this.domain.fromSfeInstruction = false;
                super.cleanup();
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return true;
    }

    setFocusFromBarcode(): void{
        if (this.customDataCaptureInstView() && this.customDataCaptureInstView().length > 0) {
            $('#' + this.customDataCaptureInstView()[0].elementId + ' input').trigger("focus");
        }
    }

    machine(element): void {
        this.setMachineData(element);
        showModal("#sfeInstructionMachineModal");
        this.focusId = 'deviceId';
        this.doFocus();
        setTimeout(function () {
            $("#deviceId").trigger("select");
        }, 0);
    }

    hideMachineModal(): void {
        //this.currentMachineElement.isInPollingMode = false;
        hideModal("#sfeInstructionMachineModal");
    }

    hideAcceptForMachine(element): boolean {
        return !element.isInPollingMode;
    }

    disableMachineDataPromptOk(deviceId): boolean {
        return !(deviceId != null && deviceId.length > 0);
    }

    machineDataPromptClickOk(element): void {
        hideModal("#sfeInstructionMachineModal");
        if (element.elementType == 'customDataCalculation') {
            this.customDataCalcGridData.get(element.id)[element.selectedRowIndex].measure = this.machineVariableActual;
            element.dataGrid.getGridInstance().saveEditData().then(() => {
                this.evaluateFormula(element.id);
            });
            this.editCustomDataRow.set(element.id as unknown as number, true);
            element.isInPollingMode = false;
        } else {
            
        }
    }
    
    initiateMachineFunctionForCustomInstElement(element: SfeTipQaUiElement): void {
        this.initiateMachineFunction(element, () => {
            this.customeElementDataInstUpdated();
        });
    }

    cancelCustomDataChanges(customCalcElement: SfeTipQaUiElement): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.getCustomElementAttachmentComponents( this.customDataCaptureInstView())).then(() => {
            this.customDataCalcGridData.set(customCalcElement.id, lodash.cloneDeep(this.currentCustomGrid.get(customCalcElement.id)));
            this.editCustomDataRow.set(customCalcElement.id as unknown as number,  false);
            this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
        });
    }

    saveCustomDataChanges(customCalcElement: SfeTipQaUiElement): void {
        if (!this.doBatchValidation()) {
            return;
        }
        this.saveCustomDataToDb(customCalcElement);
    }

    saveCustomDataToDb(customCalcElement: SfeTipQaUiElement): void {
        let customDataCalc: any = {};
        var gridData = [];
        customDataCalc.customGrid = this.customDataCalcGridData.get(customCalcElement.id);
        let gridString = JSON.stringify(customDataCalc);
        let snCustomDataCalc: SnCustDataCalcHistDTO = this.currentSnCustomData.get(customCalcElement.id) ? this.currentSnCustomData.get(customCalcElement.id) : null;
        if (snCustomDataCalc) {
            snCustomDataCalc.customDataCalc = gridString;
        }
        let params: SaveCustomDataCalcRunTimeForSnRequestDTO = {
            "snCustDataCalc": snCustomDataCalc,
            "businessUnit":   this.userData.businessUnit
        };
        this.shopFloorExecutionService.saveCustomDataCalcRunTimeDataForSn(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.snCustDataCalc) {
                    this.currentSnCustomData.set(customCalcElement.id, data.snCustDataCalc);
                    let customData = data.snCustDataCalc.customDataCalc;
                    gridData = JSON.parse(customData).customGrid;
                    this.editCustomDataRow.set(customCalcElement.id as unknown as number, false);
                    this.editedCustomDataCalcId = null;
                    var i = 0;
                    for (; i < this.customDataCalcGridData.get(customCalcElement.id).length ; i++) {
                        if (this.customDataCalcGridData.get(customCalcElement.id)[i].finalChekbox == "T") {
                            this.customElementInstData[customCalcElement.id] = this.customDataCalcGridData.get(customCalcElement.id)[i].measure;
                        }
                    }
                    this.savedCustomDataCalcElementId = customCalcElement.id as unknown as number;
                    this.preventReload = true;
                    //This variable is for saving custom data calculation number value
                    this.customCalcNeedToBeSaved = true;
                    this.saveInitCustomElementsData();
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData.get(customCalcElement.id));
                    this.manipulateCustomGridData(gridData, customCalcElement);
                }
                this.isCustomElementEdited.set(false);
                this.domain.isBatchRecordEdited.set(false);
                this.unlockBatchRecord(this.domain.currentSelectedBatch().sfeBatchRecordsPk);
                this.editCustomDataRow = new Map();
            }
        });
    }

    saveInitCustomElementsData(): void {
        let dataToSaveOperationLevel = this.createCustomElemenetDataDto();
        //Prepare elements for next data collection
        this.customDataCaptureInstView().forEach(record => record.addedToCustomDTO = false);
        this.dataToSave = dataToSaveOperationLevel;
        this.validateCustomElementsData(this.dataToSave);
    }

    createCustomElemenetDataDto():  SfeSnCustomElementDataDTO[] {
        let customElementDataDTO = [];
        // this.groupNoToAssetVal = [];
        if (this.customElementInstData) {
            for (var key1 in this.customElementInstData) {
                if (key1.includes('ev2') && (!this.customElementInstData[key1.replace('ev2', '')] && this.customElementInstData[key1.replace('ev2', '')] != 0)) {
                    let newKey = key1.replace('ev2', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('ev3') && (!this.customElementInstData[key1.replace('ev3', '')] && this.customElementInstData[key1.replace('ev3', '')] != 0)) {
                    let newKey = key1.replace('ev3', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('oven') && (!this.customElementInstData[key1.replace('oven', '')] && this.customElementInstData[key1.replace('oven', '')] != 0)) {
                    let newKey = key1.replace('oven', '');
                    this.customElementInstData[newKey] = "";
                }
            }
            for (let key in this.customElementInstData) {
                if (!key.includes('ev2') && !key.includes('ev3') && !key.includes('oven')) {
                    let data: SfeSnCustomElementDataDTO  = {};
                    let fullKey = null;
                    let elemSearchId = null;
                    if (key.indexOf("groupNo") !== -1) {
                        //This element is duplicable
                        //Element id is not unique for this type
                        fullKey = JSON.parse(key);
                        data.elementId = fullKey.elementId;
                    } else {
                        data.elementId = key as unknown as number;
                    }
                    elemSearchId = data.elementId;
                    let elements = this.customDataCaptureInstView().filter(o => o.elementId == elemSearchId && !o.addedToCustomDTO);
                    elements[0].addedToCustomDTO = true;
                    let element = elements[0];
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup': {
                            data.textValue = this.customElementInstData[key];
                            break;
                        }
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea': {
                            data.memoText = this.customElementInstData[key];
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        }
                        case 'number': {
                            data.numberValue = Number(this.customElementInstData[key]);
                            data.numMaxValue = element.tempNumMaxValue;
                            data.numMinValue = element.tempNumMinValue;
                            break;
                        }
                        case 'spcDataEntry': {
                            let fields = {
                                "showSpcDataEntryGrid": element.showSpcDataEntryGrid,
                                "spcDataEntryList":     element.spcDataEntryList
                            };
                            data.memoText = JSON.stringify(fields);
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            break;
                        }
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                        case 'timeLapseEvent': {
                            data.dateValue = this.customElementInstData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementInstData[key], true) : null;
                            break;
                        }
                        case 'timeControlled': {//TODO
                            data.startTime = this.customElementInstData[key + 'ev2'] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementInstData[key + 'ev2'], true) : null;
                            data.endTime = this.customElementInstData[key + 'ev3'] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementInstData[key + 'ev3'], true) : null;
                            data.elapsedTime = this.customElementInstData[key];
                            data.textValue = this.customElementInstData[key + 'oven'];
                            break;
                        }
                        case 'customDataCalculation': {
                            if (this.savedCustomDataCalcElementId && element.elementId == this.savedCustomDataCalcElementId) {
                                data.numberValue = this.customElementInstData[key];
                            } else {
                                data = null;
                            }
                            break;
                        }
                        case 'recordAsset': {
                            if (!lodash.isEmpty(fullKey) && fullKey.groupNo) {
                                let recordAssetCustData = {
                                    "groupNo":    fullKey.groupNo,
                                    "assetValue": this.customElementInstData[key]
                                };
                                elements[0].addedToCustomDTO = false;
                                // this.groupNoToAssetVal.push(recordAssetCustData);
                                let alreadyAddedToCustomDto = customElementDataDTO.filter(record => record.elementId == fullKey.elementId);
                                if (!alreadyAddedToCustomDto || alreadyAddedToCustomDto.length == 0) {
                                    data.screenName = "specificInstructions";
                                    data.recordAssetData = [];
                                    data.recordAssetData.push(recordAssetCustData);
                                    customElementDataDTO.push(data);
                                } else {
                                    let correspondingElem = customElementDataDTO.find(record => record.elementId == fullKey.elementId);
                                    if (correspondingElem) {
                                        correspondingElem.recordAssetData.push(recordAssetCustData);
                                    }
                                }
                            }
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                    if (data) {
                        data.screenName = "specificInstructions";
                        if (element.elementType != "recordAsset") {
                            customElementDataDTO.push(data);
                        }
                    }
                }
            }
        }
        return customElementDataDTO;
    }

    validateCustomElementsData(dataToSave:  SfeSnCustomElementDataDTO[]): void {
        let failed = false;
        for (var i = 0; i < dataToSave.length - 1; i++) {
            if ( dataToSave[i].numberValue && (dataToSave[i].numberValue > dataToSave[i].numMaxValue) || (dataToSave[i].numberValue < dataToSave[i].numMinValue)) {
                let range = dataToSave[i].numMinValue + " to " + dataToSave[i].numMaxValue;
                this.customeDatawarningMessage.set(this.lang().RECORD_VALUE_OUTSIDE_MIN_MAX_RANGE_YES_NO.replace('%1%', dataToSave[i].numberValue).replace('%2%', range));
                showModal("#customeInstDataWarningMessYesNo");
                failed = true;
                return;
            }
        }

        if (this.editedCustomDataCalcId != null && this.editCustomDataRow.get(this.editedCustomDataCalcId)) {
            let customCalcElement = this.customDataCaptureInstView().find(x => x.id == this.editedCustomDataCalcId);
            this.saveCustomDataChanges(customCalcElement);
            return;
        }

        failed = failed || !this.doBatchValidation();

        if (!failed) {
            this.validateAllRecordAssetNumberElementData( this.customDataCaptureInstView()).then(() => {
                this.saveCustomInstElementsData(this.dataToSave);
            }).catch(() => {});
        }
    }

    customDataCalc(snTransHistSnsn?: number): void {
        if (this.customDataCalcIndex < this.customDataCalculationElements.length) {
            if (this.customDataCalculationElements[this.customDataCalcIndex].gridGenerated) {
                this.getCustomDataCalcRunTimeData(this.customDataCalculationElements[this.customDataCalcIndex], this.elementIdSn, snTransHistSnsn);
            } else {
                let customCalcElement = this.customDataCalculationElements[this.customDataCalcIndex];
                var gridData = lodash.cloneDeep(this.customDataCalcGridData.get(customCalcElement.id));
                var i = 0;
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = customCalcElement ? this.customElementInstData[customCalcElement.elementId] ? this.customElementInstData[customCalcElement.elementId] : "" : "";
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData.set(customCalcElement.id, lodash.cloneDeep(gridData));
                this.numOfCustomRows.set(customCalcElement.id, this.customDataCalcGridData.get(customCalcElement.id).length);
                this.currentCustomGrid.set(customCalcElement.id, lodash.cloneDeep(this.customDataCalcGridData.get(customCalcElement.id)));
                this.currentSnCustomData.get(customCalcElement.id).snsn =  this.elementIdSn;
                this.currentSnCustomData.get(customCalcElement.id).batchNumber = this.domain.currentSelectedBatch().batchNumber;
                this.customDataCalcIndex += 1;
                this.customDataCalc();
            }
        }
    }

    getCustomDataCalcRunTimeData(customCalcElement: SfeTipQaUiElement, stepSn: number, snTransHistSnsn: number): void {
        var gridData = [];
        let params: GetCustomDataCalcRunTimeDataForSnRequestDTO = {
            "snsn":            stepSn,
            // "gUiElementFk": customCalcElement.guiElementsPk,
            // "opCodePk":     this.domain.currentOperationInfo.woOperationStepRecord.goperationPk,
            "businessUnit":    this.userData.businessUnit,
            "elementId":       customCalcElement.id as unknown as number,
            "snTransHistSnsn": snTransHistSnsn,
            "batchNumber":     this.domain.currentSelectedBatch() ? this.domain.currentSelectedBatch().batchNumber : null
        };
        this.shopFloorExecutionService.getCustomDataCalcRunTimeDataForSn(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.customData) {
                    this.currentSnCustomData.set(customCalcElement.id, data.customData);
                    let customData = data.customData.customDataCalc;
                    gridData = this.sortCustomDataByDisplayOrder(JSON.parse(customData).customGrid);
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData.get(customCalcElement.id));
                    let customJson = {
                        "customGrid": gridData
                    };
                    this.currentSnCustomData.set(customCalcElement.id, {});
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc: SnCustDataCalcHistDTO = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  customCalcElement.guiElementsPk,
                        "elementId":      customCalcElement.elementId,
                        "snsn":           this.elementIdSn,
                        "moduleName":     "SN",
                        "batchNumber":    this.domain.currentSelectedBatch().batchNumber
                    };
                    this.currentSnCustomData.set(customCalcElement.id, snCustomDataCalc);
                }
                var i = 0;
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = customCalcElement ? this.customElementInstData[customCalcElement.elementId] ? this.customElementInstData[customCalcElement.elementId] : "" : "";
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData.set(customCalcElement.id, lodash.cloneDeep(gridData));
                this.numOfCustomRows.set(customCalcElement.id, this.customDataCalcGridData.get(customCalcElement.id).length);
                this.currentCustomGrid.set(customCalcElement.id, lodash.cloneDeep(this.customDataCalcGridData.get(customCalcElement.id)));
                this.customDataCalcIndex += 1;
                this.customDataCalc();
                this.evaluateFormula(customCalcElement.id as unknown as number);
            }
        });
    }

    //Comment it out because the intention is to use the common method from the common controller
    // getSpcDataEntryGridConfig(element) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.sfeInstructionsService.getSpcDataEntryGridColumns(this.lang(), element);
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.editing = {
    //         "mode": 'cell'
    //     };
    //     gridConfig.bindingOptions = {
    //         'editing.allowUpdating': 'gridcanedit',
    //         'dataSource':            'results'
    //     };
    //     gridConfig.height = 300;
    //     gridConfig.width = "100%";
    //     gridConfig.onRowClick = (e) => {
    //         $log.info('onRowClick', e);
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             e.component.selectRows(e.key, false);
    //         }
    //     };

    //     let superCustomizeColumns = gridConfig.customizeColumns;
    //     gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
    //         superCustomizeColumns(columns);
    //         if (refreshColumnOnly) {
    //             return;
    //         }
    //         $.each(columns, function (index, col) {
    //             if (col.dataField === 'variable') {
    //                 col.editCellTemplate = (cellElement, options) => {
    //                     $('<div>')
    //                         .appendTo(cellElement)
    //                         .dxTextBox({
    //                             "value":          options.data.variable,
    //                             "onValueChanged": (e) => {
    //                                 options.setValue(e.value ? e.value : null);
    //                             },
    //                             "onKeyDown": (e) => {
    //                                 if (e.event.keyCode == 9 ) {
    //                                     let variable = lodash.get(e, 'event.target.value');
    //                                     options.setValue(variable ? variable : null);
    //                                 }
    //                             }
    //                         });
    //                 };
    //             }
    //         });
    //     };

    //     gridConfig.onRowUpdating = (e) => {
    //         e.newData.whoModified = this.userData.loginId;
    //         e.newData.dateModified = this.getCurrentDate();
    //     };
    //     gridConfig.onRowUpdated = (e) => {
    //         this.customeElementDataInstUpdated();
    //     };
    //     gridConfig.stateStoring = initGridStateStoring(this, element.spcDataEntryListContainer, element.spcDataEntryGenericName);
    //     gridConfig.onToolbarPreparing = (e) => {
    //         getToolBarConfig(e, this, element.spcDataEntryListContainer, element.spcDataEntryGenericName, this.gridConfigList, this.lang());
    //     };
    //     return gridConfig;
    // }

    prevRecordDataCapture(): void {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0) {
            this.domain.currentSelectedBatchIndex -= 1;
            this.setRecordDataCapture();
        }
    }

    nextRecordDataCapture(): void {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1)) {
            this.domain.currentSelectedBatchIndex += 1;
            this.setRecordDataCapture();
        }
    }

    firstRecordDataCapture(): void {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0) {
            this.domain.currentSelectedBatchIndex = 0;
            this.setRecordDataCapture();
        }
    }

    lastRecordDataCapture(): void {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1)) {
            this.domain.currentSelectedBatchIndex = this.domain.batchList.length - 1;
            this.setRecordDataCapture();
        }
    }

    setRecordDataCapture(): void {
        this.domain.currentSelectedBatch.set(lodash.cloneDeep(this.domain.batchList[this.domain.currentSelectedBatchIndex]));
        this.setCurrentBatchSerialNumbers();
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        this.recordIsViewOnly.set(((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep())
            && !isStepAlreadyReversedFromComplete) || this.domain.currentSelectedBatch().status == 'C' || this.domain.sfeViewOnly() || !this.doesUserHaveSkill());
        this.checkBatchRecordLockStatus(this.domain.currentSelectedBatch().sfeBatchRecordsPk).then( data => {
            if (!objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.isLocked && this.domain.batchLockedByOther()) {
                    const previousViewOnlyState = this.recordIsViewOnly();
                    this.recordIsViewOnly.set(previousViewOnlyState || this.domain.batchLockedByOther());
                    this.messageDialogBoxService.show(this.domain.batchRecordLockStatusMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (this.notificationService) {
                    this.notificationService.subscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch().sfeBatchRecordsPk, this.userData.businessUnit), this);
                }
            }
        });
        this.customElementInstData = {};
        // Run updateInstView after buildCustomDataInstElement so subElements exist
        this.buildCustomDataInstElement().then(() => {
            this.updateInstView(this.domain.customElementsInstDataFromDb, null, this.domain.currentSelectedBatch());
            uiLayoutUtils.bindDataSourceToAllUiElements([this.customDataCaptureInstView()], this);
        });
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).trigger("focus");
            this.focusId = "";
        }
    }

    preventPriorCheckOnCustomElement(): void {
        let self = this;
        setTimeout(() => {
            if (this.priorStepOrdersIncomplete() && this.domain.customElementsUpdated()) {
                this.cancelInstCustomElementsData();
            }
        }, 300);
    }

    batchCreateDisable(): boolean {
        return this.domain.currentOperationInfo.woOperationStepRecord?.stepQty <= 1 || this.domain.isBatchRecordEdited() || this.domain.orderQty === this.domain.totalBatchQty
        || this.domain.sfeViewOnly() || this.domain.readonlyOpSteps() || this.domain.readonlyGroupOpStep()
        || (this.domain.stepsToDisable && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.stepsToDisable.includes(this.domain.currentOperationInfo.woOperationStepRecord.stepSn))
        || this.domain.currentOperationInfo.isOperationReadOnly || !this.doesUserHaveSkill();
    }
}
