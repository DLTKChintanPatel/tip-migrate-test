import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { ShopFloorExecutionService } from "../shopFloorExecution.service";
import { ShopFloorExecutionCommonController } from "../shopFloorExecutionCommon.controller";
import { SfeInstructionsService } from "./sfeInstructions.service";
import lodash from 'lodash';
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { SFEInstructionDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import $log from 'hlog';
import { DataSegmentSupOverride } from "src/sm_client/app/common/dataservice/domain/dataSegmentSupOverride.model";
import { MaterialExpirSupOverride } from "src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model";
import { SFEInstructionDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataRequestDTO.model";
import { SFEInstructionDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFEInstructionDataResponseDTO.model";
import { TimeLapseOperationDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRequestDTO.model";
import { SnCustDataCalcHistDTO } from "src/sm_client/app/common/dataservice/dto/snCustDataCalcHistDTO.model";
import { GetGUiAssetSpecDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGUiAssetSpecDataRequestDTO.model";
import { GUiAssetSpecData } from "src/sm_client/app/common/dataservice/domain/gUiAssetSpecData.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { SfeSnCustomElementDataDTO, SfeTipQaUiElement } from "../shopFloorExecution.types";
import { frmtDateDetailedToDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TimeLapseOperationDataRowDTO } from "src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRowDTO.model";
import { findDataGridByContainerName, GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { SnAssetCustomDataSaveDTO } from "src/sm_client/app/common/dataservice/dto/snAssetCustomDataSaveDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { CustomElementGetSaveDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetSaveDataRequestDTO.model";
import { SnCustomData } from "src/sm_client/app/common/dataservice/domain/snCustomData.model";
import { SfeBatchRecords } from "src/sm_client/app/common/dataservice/domain/sfeBatchRecords.model";
import { OperationStepBatchDTO } from "src/sm_client/app/common/dataservice/dto/operationStepBatchDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { SaveCustomDataCalcRunTimeForSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveCustomDataCalcRunTimeForSnRequestDTO.model";
import { GetCustomDataCalcRunTimeDataForSnRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCustomDataCalcRunTimeDataForSnRequestDTO.model";
import { createRecordLockSubscriptionTopic } from "src/sm_client/app/utils/recordLockUtils";
import { CustomElementSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/customElementSaveRequestDto.model";
import { SfeBatchRecordsDTO } from "src/sm_client/app/common/dataservice/dto/sfeBatchRecordsDTO.model";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipQaUiComponent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipZoomZoomImageComponent } from "../../common/tipZoomZoomImage/tipZoomZoomImage.component";

@Component({
    selector: "sfe-instructions",
    templateUrl: "/sfeInstructions.html"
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
    operationCode: string;
    description: string;
    stepCode: number;
    subStepCode: number;
    mfgComplete: number;
    acceptedQty: number;
    ncrQty: number;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    retrievalMethods: {
        Method: string
    }[];
    customeDatawarningMessage:  string;
    customElementInstSaveData: SfeSnCustomElementDataDTO[];
    dataSegmentSupOverrideGridHelper: GridHelper;

    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;
    @ViewChild("instructionAttachment") instructionAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild(TipZoomZoomImageComponent)  instructionImageComponent: TipZoomZoomImageComponent;
    @ViewChild("dataSegmentSupOverrideGrid") dataSegmentSupOverrideDataGrid: GridComponent;
    @ViewChild("viewOverrideAttachment") viewOverrideAttahmentComponent: GridComponent;

    customDataCalcDataGridsOnInstruction: QueryList<GridComponent>;
    @ViewChildren("customDataCalcInstGrid") set customDataCalGridOnGroupInit(elements: QueryList<GridComponent>) {
        if(elements && elements.length) {
            this.customDataCalcDataGridsOnInstruction = elements;
            this.domain.customDataCalcDataGridsOnInstruction = elements;
        }
    }

    sfeTimeLapseInfoDataGridsOnInstruction: QueryList<GridComponent>;
    @ViewChildren("sfeTimeLapseInstGrid") set timeLapseInfoGridOnGroupInit(elements: QueryList<GridComponent>) {
        if(elements && elements.length) {
            this.sfeTimeLapseInfoDataGridsOnInstruction = elements;
            this.domain.sfeTimeLapseInfoDataGridsOnInstruction = elements;
        }
    }

    constructor(public sfeInstructionsService: SfeInstructionsService, public domain: ShopFloorExecutionDomain, public shopFloorExecutionService: ShopFloorExecutionService,
        public tipSharedService: TipSharedService) {
            super("sfeInstructions", domain, tipSharedService, shopFloorExecutionService);
    }

    ngOnInit(): void {
        super.onInit();

        this.instructionImage = [];
        this.memoText = null;
        this.memoHeight = 250;

        this.currentIndex = 0;

        this.domain.tab = 'INST';

        this.allAttachmentBarSettings = [];
        this.instructionData = null;
        this.domain.fullScreenDisable = false;
       

        this.customDataCaptureInstView = [];
        this.customElementInstData = {};
        this.domain.customElementsUpdated = false;
        this.dataSegmentSupOverrideViewOverrideGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_SUP_OVERRIDE_GRID_CONTAINER;
        this.dataSegmentSupOverrideGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_SUP_OVERRIDE_GENERIC_NAME;
        this.sfeTimeLapseInfoGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_CONTAINER;
        this.sfeTimeLapseInfoGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME;
        

        var self = this;
        this.domain.setRecordDataCapture = this.setRecordDataCapture.bind(this);
        this.subscribeToEventQueueService(this.domain, "OPERATION_CHANGED", (arg) => {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            let doNotResetBatch: boolean = lodash.get(arg, "payload.doNotResetBatch", false);
            self.getSpecificInstructions(doNotResetBatch);
            self.getOperationNotesData();
        })


        this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            self.getSpecificInstructions();
        })

        this.subscribeToEventQueueService(this.domain, "LOAD_OPERATIONS", () => {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            self.getSpecificInstructions();
        })

        this.subscribeToEventQueueService(this.domain, "BATCH_NUMBER_UPDATE", () => {
            $log.info( "Batch number changed" );
            self.customElementInstData = {};
            self.buildCustomDataInstElement();
            self.updateInstView(self.customInstElementsDataFromDb, null, self.domain.currentSelectedBatch);
        })

        if ( !this.vari ) {
            this.tipSharedService.rootScope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
            } );
        }

        this.subscribeToEventQueueService(this.domain, "FOCUS_ON_INSTRUCTION_DATA_SEGMENT", () => {
            self.setFocusFromBarcode();
        })


        this.subscribeToEventQueueService(this.domain, "BATCH_LOCKED", () => {
            self.setCustomeElementsReadonlyFlag(self.customDataCaptureInstView, true, true);
        })

        this.subscribeToEventQueueService(this.domain, "OP_STEP_READONLY_LOGIC_CHANGED", (arg) => {
            let isReadOnly = lodash.get(arg, "payload.opStepReadOnly", false);
            self.setCustomeElementsReadonlyFlag(self.customDataCaptureInstView, isReadOnly, true);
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
        this.dataSegmentSupOverrideGridHelper = new GridHelper(this.tipSharedService.dataService, this.dataSegmentSupOverrideViewOverrideGridContainer, this.dataSegmentSupOverrideGridGenericName,
            this.dataSegmentSupOverrideDataGrid.getGridInstance());
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this, this.dataSegmentSupOverrideViewOverrideGridContainer);
        this.activate();
        this.initializeCustomDataMeasurementVariables();
        let gOperationPk = lodash.get(this, "domain.currentSelectedBatch.sfeBatchRecordsPk", null);
        if (gOperationPk === null && !this.domain.customElementsUpdated) {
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
        this.customDataCaptureInstView = [];
        this.customElementInstData = {};
        this.domain.customElementsUpdated = false;
        this.domain.fromSfeInstruction = true;
        this.domain.isTimeLapseElementInStep = false;
        this.timeLapseInfoGridDataCollection = this.timeLapseInfoGridDataCollection || new Map();
        this.domain.currentSelectedBatchIndex = (doNotResetBatch && this.domain.currentSelectedBatchIndex) ? this.domain.currentSelectedBatchIndex : 0;
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        $log.info( "getSpecificInstructions enter" );
        if ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord
            && this.domain.current.gridData[this.domain.current.recordIndex] &&
            (this.domain.current.gridData[this.domain.current.recordIndex].manufacturingPlanRequired != "T"
            || (this.domain.current.gridData[this.domain.current.recordIndex].planNumber
                && this.domain.current.gridData[this.domain.current.recordIndex].planRevision))) {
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
                "routeCode":              this.domain.selectedWorkOrderData.templateRouterCodeUsed,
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
                    $log.info( 'Received: ', data );
                    if ( data.message && data.messageType == 'ERROR' ) {
                        // this.$state.go( 'error', { "data": data.message } );
                    }
                    this.instructionData = data;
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
        if (document.getElementById('opInstDiv')) {
            document.getElementById('opInstDiv').innerHTML = "";
        }
        this.instructionImage = [];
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
                this.instructionImage = this.instructionData.instructionConcatenated.visableAttatchment;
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
                        this.instructionImage.push(thisInstruction.attatchment);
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

            const div = document.createElement('div');
            div.className = 'col-md-12';
            this.memoText = this.removeDeleteButtonFromSpecInst(this.memoText);
            div.innerHTML = this.memoText;
            if (document.getElementById('opInstDiv')) {
                document.getElementById('opInstDiv').innerHTML = "";
                //$("#opInstDiv").html("");
                document.getElementById('opInstDiv').appendChild(div);
            }
            this.customDataCaptureInstView = this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].customElementsData as SfeTipQaUiElement[] : [];
            this.populateInstPkToCustomElement(this.customDataCaptureInstView, this.instructionData.instructionData[this.currentIndex]);
            let timeLapseElement = this.customDataCaptureInstView.find(element => element.elementType === 'timeLapseEvent');
            this.setTimeLapseRowsInfo(timeLapseElement, "specificInstructions", this.customDataCaptureInstView.indexOf(timeLapseElement), this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].snSpecInstructionsPk : null);
            this.customRecordDetail = this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].customRecordDetail : null;

            // Set ModuleFk and ModuleRev
            if (this.customRecordDetail) {
                this.setHasCustomElementData(this.customRecordDetail.moduleFk, this.customRecordDetail.moduleRev, this.customRecordDetail.moduleName);
            } else {
                this.setHasCustomElementData(0, 0, "SNS"); // No custom Element
            }

            this.domain.sfeInstEnableCustomDataCapture = this.customDataCaptureInstView.length > 0;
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

    buildCustomDataInstElement(): void {
        this.setSpecificInstructions();
        this.allAttachmentBarSettings = [];
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        this.recordIsViewOnly = this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps  || this.domain.readonlyGroupOpStep
            || (this.domain.currentSelectedBatch && (this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther)) || this.domain.sfeViewOnly
            || (this.domain.stepsToDisable && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.stepsToDisable.includes(this.domain.currentOperationInfo.woOperationStepRecord.stepSn))
            || !this.doesUserHaveSkill();
        this.initializeCustomDataMeasurementVariables();
        if (this.customDataCaptureInstView != null) {
            this.customDataCaptureInstView.forEach(element => {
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
                if (this.domain.sfeViewOnly || (this.recordIsViewOnly && !isStepAlreadyReversedFromComplete) || this.objectIsEmpty(this.domain.currentSelectedBatch) || !this.domain.currentSelectedBatch.batchNumber || this.domain.currentSelectedBatch.status == 'C' || this.domain.readonlyOpSteps  || this.domain.readonlyGroupOpStep) {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isViewOnlyUser = this.domain.sfeViewOnly || (this.recordIsViewOnly && !isStepAlreadyReversedFromComplete);
                element.isVisible = true;
                element.canDelete = false;
                if (this.domain.selectedWorkOrderData.orderQty == 1) {
                    element.ngClickEvent =  this.preventPriorCheckOnCustomElement.bind(this);
                }
                element.startStampClickEvent = this.startStampClickEventForInstruction.bind(this);
                element.stopStampClickEvent = this.stopStampClickEventForInstruction.bind(this);
                element.ngChangeEvent = this.customeElementDataInstUpdated.bind(this);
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
                    this.allAttachmentBarComponents.push(element.attachmentBarComponent);
                    element.attachmentSaveEvent = () => {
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
                        element.methodDesc = this.vari[0].PERCENTAGE;
                    } else {
                        element.methodDesc = this.vari[0].FIXED_SIZE;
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
                            //     this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
                                    this.domain.timeLapseElementIndex = this.customDataCaptureInstView.indexOf(element);
                                    this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                                    element.dataGrid = findDataGridByContainerName(this.domain.sfeTimeLapseInfoDataGridsOnInstruction, 
                                        this.sfeTimeLapseInfoGridContainer + element.elementId.toString());
                                    if (element.dataGrid) {
                                        this.sfeTimeLapseInfoGridHelper.set(element.elementId, new GridHelper(this.tipSharedService.dataService, 
                                            this.sfeTimeLapseInfoGridContainer + element.elementId.toString(), this.sfeTimeLapseInfoGridGenericName, 
                                            element.dataGrid.getGridInstance()));
                                    }
                                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                                    this.updateTimeLapseView();
                                }
                            }
                        });
                    });
                }
                if (element.elementType === 'customDataCalculation') {
                    element.dataFetched = false;
                    element.gridGenerated = false;
                    let customDataCalcGridMaintData = element.customGrid ? element.customGrid : [];
                    this.customDataCalcGridData[element.id] = customDataCalcGridMaintData;
                    let gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[element.id]);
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
                    this.currentSnCustomData[element.id] = snCustomDataCalc;
                    this.customDataCalcGridData[element.id] = lodash.cloneDeep(gridData);
                    this.currentCustomGrid[element.id] = lodash.cloneDeep(this.customDataCalcGridData[element.id]);
                    this.editCustomDataRow[element.id] = false;
                    this.numOfCustomRows[element.id] = this.currentCustomGrid[element.id].length;
                    this.customDataCalculationElements.push(element);
                    element.dataGrid = findDataGridByContainerName(this.domain.customDataCalcDataGridsOnInstruction, this.customDataCalcGridContainer + element.elementId.toString());
                    if (element.dataGrid) {
                        this.customDataCalcGridHelper.set(element.elementId, new GridHelper(this.tipSharedService.dataService, 
                            this.customDataCalcGridContainer + element.elementId.toString(), this.customDataCalcGridGenericName + element.elementId.toString(), 
                            element.dataGrid.getGridInstance()));
                        this.domain.customElementGridComponents.set(element.elementId, element.dataGrid);
                    }
                    this.elementIdtoCustomElement[element.id] = this.customDataCalculationElements.length - 1;
                }

                if (element.elementType == 'recordAsset' && element.assetInputType == 'undefined') {
                    this.buildRecordAssetElementForUndefinedInputType(element);
                } else if (element.elementType === 'recordAsset') {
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
                                        this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                        groupNames.push(record.groupName);
                                        groupsToShow.push(record);
                                    } else {
                                        if (this.isNullOrUndefined(this.groupToRequiredAssetValMap[record.groupNo])) {
                                            this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        }
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                    }
                                });
                                for (let j = 0; j < groupsToShow.length; j++) {
                                    let elem = lodash.cloneDeep(element);
                                    elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
                                    element.isRequired = element.isRequired || elem.required;
                                    elem.drawRedBorder = elem.required;
                                    let label;
                                    if (element.assetInputType == 'assetNumber') {
                                        label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                                    } else if (element.assetInputType == 'assetFamily') {
                                        label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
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
                        }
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
                    //     label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', element.assetNumber || '');
                    //     spec = '-an-' + element.assetNumber;
                    // } else if (element.assetInputType === 'assetFamily') {
                    //     element.assetFamily = element.assetFamily || element.elementSpecInputValue || '';
                    //     label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', element.assetFamily || '');
                    //     spec = '-af-' + element.assetFamily;
                    // } else {
                    //     label = '""';
                    // }
                    // element.label = label;
                    // if (!isNaN(element.id)) {
                    //     element.id = element.id + spec;
                    // }
                }
            });
            //this.assignUILayoutDataSources(this.customDataCaptureInstView);
            let self = this;
            let fillElements = document.getElementById('opInstDiv').getElementsByClassName("customElement");
            this.elementIdToCustomInstElemMap = new Map();
            //TODO: Migration: Migrate this later
            // for (var n = 0; n < fillElements.length; n++) {
            //     //TODO: Migration: This whole section of codes need to be tested
            //     if (fillElements[n].id != "0" ) {
            //         this.elementIdToCustomInstElemMap[fillElements[n].id] = this.customDataCaptureInstView.filter(elem => elem.elementId as unknown as string == fillElements[n].id);
            //         let html = angular.element(`<span ng-repeat="element in elementIdToCustomInstElemMap['${fillElements[n].id}']">
            //         <button class="btn btn-primary" ng-if="element.toleranceValidation == 'P'" (click)="getDataSegmentSupOverrideList(element, true)">{{vari[0].VIEW_OVERRIDE}}</button><br>
            //         <tipqaui element="element" lang="vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
            //         let element = document.getElementById(fillElements[n].id);
            //         element = angular.element(element);
            //         element.append(html);
            //         html = self.$compile(html)(self.$scope);
            //     }
            // }
            //this.domain.customElementsUpdated = false;
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureInstView);

            //Syncing subelements datasource to element dataSource for recordAsset
            let recordAssetElements = this.customDataCaptureInstView.filter(element => element.elementType == "recordAsset");
            if (recordAssetElements && recordAssetElements.length > 0) {
                recordAssetElements.forEach(element => {
                    if (element.subElements && element.subElements.length > 0) {
                        element.subElements.forEach(subElement => {
                            subElement.dataSource = element.dataSource;
                        });
                    }
                });
            }
        }
    }

    setElementReadOnly(element: SfeTipQaUiElement): void {
        let isStepAlreadyReversedFromComplete: boolean = this.getIsStepAlreadyReversedFromComplete(null);
        element.isReadOnly = this.domain.sfeViewOnly || (this.recordIsViewOnly && !isStepAlreadyReversedFromComplete) || this.objectIsEmpty(this.domain.currentSelectedBatch) || !this.domain.currentSelectedBatch.batchNumber || this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther;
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
        if (this.domain.currentSelectedBatch && this.domain.currentSelectedBatch.batchNumber) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList.find(x => x.batchNumber === this.domain.currentSelectedBatch.batchNumber);
        }
        if (!tempTimeLapseBatchData) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList[0];
        }
        this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow = tempTimeLapseBatchData.dateTimeRow;
        if (tempTimeLapseBatchData.completionDate) {
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(tempTimeLapseBatchData.completionDate);
        }
        if (this.domain.currentSelectedTimeLapseBatchRecord) {
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecord.batchNumber;
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecord.startDateTime);
            this.domain.currentSelectedBatch.quantity = this.domain.currentSelectedTimeLapseBatchRecord.quantity;
            this.domain.currentSelectedTimeLapseBatchRecord = null;
        }
        this.setTimeLapseAttributeValuesToGridRows(tempTimeLapseBatchData.gridRows, this.domain.timeLapseOperationBatchData.attribute);
        this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId] = [];

        //if same operation code and same time lapse segment combination being used in multiple instructions, then there will be multiple
        //opTimeLapseData record which needs to be filtered out
        if (tempTimeLapseBatchData.gridRows) {
            let timeLapseGridRow = tempTimeLapseBatchData.gridRows.find(record => record.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder
                && record.subStepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub
                && (lodash.isEmpty(record.batchNumber) || record.batchNumber == this.domain.currentSelectedBatch.batchNumber));
            if (!this.objectIsEmpty(timeLapseGridRow)) {
                this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId].push(timeLapseGridRow);
            }
        }
        //After rendering time lapse element, need to populate fields with already saved data value
        if (this.domain.customElementsInstDataFromDb && this.domain.currentSelectedBatch
            && this.domain.currentSelectedBatch.batchNumber && this.customElementInstData) {
            let timeLapseDataSavedValue = this.domain.customElementsInstDataFromDb.find(item => item.elementId == this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId && item.batchNumber == this.domain.currentSelectedBatch.batchNumber);
            if (timeLapseDataSavedValue) {
                this.populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, this.customDataCaptureInstView[this.domain.timeLapseElementIndex], this.customElementInstData);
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
            this.domain.isBatchRecordEdited = true;
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
            this.domain.currentSelectedBatch.quantity = this.domain.currentSelectedTimeLapseBatchRecords.length;
            this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber] = [];
            let serialNumberList = this.domain.currentSelectedTimeLapseBatchRecords.map(row => row.serialNumber);
            this.formBatchToSerialNumsRelation(serialNumberList);
            this.setCurrentBatchSerialNumbers();
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber;
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecords[0].startDateTime);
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

    extraElementArguments(): string {
        let string = `
        <div class="row" style="margin-bottom: 10px;" *ngIf="element.elementType === 'customDataCalculation'" >
            <div class='col-sm-3 text-left'>
                <label>{{vari[0].CUSTOM_DATA_CALCULATION}}</label>
            </div>
            <div class="col-sm-3">
                <label (focus)="helpModalListener(vari[0].CHARACTERISTIC_DESCRIPTION, 'Description', 'Description_1')" (mouseleave)="cleanHelpTimer(timer)">{{vari[0].CHARACTERISTIC_DESCRIPTION}}</label>
                <div class="row">
                    <div class="col-sm-12">
                        <input type="text" class="form-control" readonly [(ngModel)]="element.label"  name="none" autocomplete="off"/>
                    </div>
                </div>
            </div>
            <div class = "col-sm-3">
                <button class="btn btn-md btn-sm btn-primary" [hidden]="!hideAcceptForMachine(element) || element.elementType != 'customDataCalculation'" [disabled]="isMachineDisabled(element)" (click)="machine(element)"> {{ vari[0].MACHINE }}</button>
                <button class="btn btn-md btn-sm btn-primary" [hidden]="hideAcceptForMachine(element)" (click)="acceptPolingValueForMachineFunction(element)"> {{ vari[0].ACCEPT }}</button>
            </div>
            <div class="col-sm-3">
                <button class="btn" ng-attr-title="{{vari[0].BEGINNING}}" [disabled]="disableBackCustom(element)" (click)="goFirstCustom(element)">
                    <i class="glyphicon glyphicon-step-backward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vari[0].BACK}}" [disabled]="disableBackCustom(element)" (click)="goBackCustom(element)">
                    <i class="glyphicon glyphicon-backward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vari[0].FORWARD}}" [disabled]="disableForwardCustom(element)" (click)="goForwardCustom(element)">
                    <i class="glyphicon glyphicon-forward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vari[0].END}}" [disabled]="disableForwardCustom(element)" (click)="goLastCustom(element)">
                    <i class="glyphicon glyphicon-step-forward noMargin"></i>
                </button>
                <button class="btn" title="Save" [disabled]="!editCustomDataRow[element.id] ||objectIsEmpty(domain.currentSelectedBatch)" (click)="saveCustomDataChanges(element)"><i class="glyphicon glyphicon-ok noMargin"></i></button>
                <button class="btn" title="Cancel" [disabled]="!editCustomDataRow[element.id] ||objectIsEmpty(domain.currentSelectedBatch)" (click)="cancelCustomDataChanges(element)"><i class="glyphicon glyphicon-remove noMargin"></i></button>
                <!-- <button type="button" class="btn btn-primary center-block" ng-attr-title="{{vari[0].OK }}" (click) = "customModalClickOk()"><div class="fixed-length" style="width: 60px;">{{ vari[0].OK }}</div></button> -->
            </div>
        </div>
        <div class="row margin-btn-rows" *ngIf="element.elementType === 'customDataCalculation'" >
            <div class='col-xs-12 margin-btn-rows' style="height: 400px">
                    <tip-grid-angular #customDataCalcInstGrid
                        [gridContainer]="customDataCalcGridContainer + element.id" 
                        [gridConfig]="customDataCalcGridConfig"
                        [results]="customDataCalcGridData.get(element.id)" 
                        [stateGenericName]="customDataCalcGridGenericName + element.id" 
                        [gridHelper]="customDataCalcGridHelper.get(element.id)"
                        [lang]="vari[0]">
                    </tip-grid-angular>
            </div>
        </div>
        <div class="margin-btn-rows" style="margin:5px;" ng-if="element.elementType === 'timeLapseEvent'">
            <div class="row">
                <div class="col-sm-9">
                    <h3><strong>{{vari[0].TIME_LAPSE_EVENT}}</strong></h3>
                </div>
                <div class="col-sm-3">
                    <div class="row">
                        <label>{{vari[0].BATCH_NUMBER}}</label>
                    </div>
                    <div class="row">
                        <input class="col-sm-12" type="text" ng-readonly="true" [(ngModel)]="element.dateTimeRow.opCollectionBatchNumber" (click)="element.ngClickEvent()"/>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <label (focus)="helpModalListener(vari[0].OPERATION_CODE, 'Operation_Code', 'Operation_Code_1')" (mouseleave)="cleanHelpTimer(timer)">{{vari[0].OPERATION_CODE}}</label>
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <label (focus)="helpModalListener(vari[0].STEP_ORDER, 'Step_Order_Sub_Step_Order', 'Step_Order_Sub_Step_Order_1')" (mouseleave)="cleanHelpTimer(timer)">{{vari[0].STEP_ORDER}}</label>
                    </div>
                    <div class="col-sm-6">
                        <label>{{vari[0].SUB_DASH_STEP_ORDER}}</label>
                    </div>
                </div>
                <div class="col-sm-3">
                    <label>{{vari[0].SEGMENT_NAME}}</label>
                </div>
                <div class="col-sm-4">
                    <label>{{vari[0].COMPLETION_DATE_TIME}}</label>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" [(ngModel)]="element.dateTimeRow.operationCode" (click)="element.ngClickEvent()"/>
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" [(ngModel)]="element.dateTimeRow.stepOrder" (click)="element.ngClickEvent()"/>
                    </div>
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" [(ngModel)]="element.dateTimeRow.subStepOrder" (click)="element.ngClickEvent()"/>
                    </div>
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" [(ngModel)]="element.dateTimeRow.segmentName" (click)="element.ngClickEvent()"/>
                </div>
                <div class="col-sm-4">
                    <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="true" [(ngModel)]="element.dateTimeRow.completionDate" (click)="element.ngClickEvent()"/>
                </div>
            </div>
            <hr class="sqm-hr">
            <div class="row">
                <div class="col-sm-8">
                    <div class="row">
                        <div class="col-sm-12">
                            <label ng-mouseenter="openHelpInfo('End_Time', vm)" (mouseleave)="cleanHelpTimer(timer)">{{vari[0].END_TIME}}</label>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6">
                            <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="!element.dateTimeRow.completionDate" [(ngModel)]="customElementInstData[element.id]" (click)="element.ngClickEvent()"/>
                        </div>
                        <div class="col-sm-1">
                            <button class="btn btn-default btn-sm" ng-if="!customElementInstData[element.id]" [disabled]="isTimeLapseEndTimeStampDisabled() || !element.dateTimeRow.completionDate" (click)="element.startStampClickEvent(element)">
                                {{vari[0].STAMP}}
                            </button>
                            <button class="btn btn-default btn-sm" ng-if="customElementInstData[element.id]" [disabled]="isTimeLapseEndTimeStampDisabled()" (click)="element.startStampClickEvent(element)">
                                {{vari[0].UN_STAMP}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" style="padding-top: 5px;">
                <div class='col-xs-12 col-sm-12 margin-btn-rows'>
                    <!--+ element.id-->
                    <tip-grid-angular #sfeTimeLapseInstGrid
                        [gridContainer]="sfeTimeLapseInfoGridContainer + element.id"
                        [gridConfig]="timeLapseInfoGridConfig"
                        [results]="timeLapseInfoGridDataCollection.get(element.id)" 
                        [stateGenericName]="sfeTimeLapseInfoGridGenericName" 
                        [gridHelper]="sfeTimeLapseInfoGridHelper.get(element.id)"
                        [lang]="vari[0]">
                    </tip-grid-angular>
                </div>
            </div>
        </div>`;
        return string;
    }

    
    getTimeLapseInfoGridConfig(): TipGridConfig<TimeLapseOperationDataRowDTO> {
        let gridConfig: TipGridConfig<TimeLapseOperationDataRowDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.sfeInstructionsService.getTimeLapseInfoGridColumns(this.vari[0]);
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

    startStampClickEventForInstruction(element: SfeTipQaUiElement): void {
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

    stopStampClickEventForInstruction(element: SfeTipQaUiElement): void {
        //stamp click on stop
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (!element.dataSource[element.bindValue3]) {
            //Stemp
            this.dataService.getCurrentDBTime().then(result => {
                element.dataSource[element.bindValue3] = frmtDateToDate(result.data.currentDate, true);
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
        const isNewBatchRecord = lodash.isEmpty(lodash.get(this, "domain.currentSelectedBatch.sfeBatchRecordsPk", 0));
        if (!isNewBatchRecord && (this.domain.lockedBatchPk != this.domain.currentSelectedBatch.sfeBatchRecordsPk || this.domain.batchLockedByOther)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther) {
                    this.domain.customElementsUpdated = true;
                    this.isCustomElementEdited = true;
                }
            });
        } else {
            this.domain.customElementsUpdated = true;
            this.isCustomElementEdited = true;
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
            this.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
            this.description = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderDesc;
            this.stepCode = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            this.subStepCode = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            this.mfgComplete = this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg;
            this.acceptedQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyAccepted;
            this.ncrQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyNcr;
            this.domain.scrapQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyScrap;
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
        return this.domain.sfeViewOnly || this.objectIsEmpty(this.domain.currentSelectedBatch) || (!this.domain.customElementsUpdated
            && !this.domain.isBatchRecordEdited) || this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther
            || !this.doesUserHaveSkill();
    }

    disableInstDataCollectionNavigation(): boolean {
        return this.domain.customElementsUpdated || this.domain.isBatchRecordEdited;
    }

    saveInstCustomElementsData(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.allAttachmentBarComponents).then(()  => {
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
                this.customeDatawarningMessage = this.vari[0].RECORD_VALUE_OUTSIDE_MIN_MAX_RANGE_YES_NO.replace('%1%', dataToSave[i].numberValue);
                this.customeDatawarningMessage = this.customeDatawarningMessage.replace('%2%', range);
                showModal("#customeInstDataWarningMessYesNo");
                failed = true;
                return;
            }
        }

        if (this.editedCustomDataCalcId != null && this.editCustomDataRow[this.editedCustomDataCalcId]) {
            let customCalcElement = this.customDataCaptureInstView.find(x => x.id == this.editedCustomDataCalcId);
            this.saveCustomDataChanges(customCalcElement);
            return;
        }

        failed = failed || !this.doBatchValidation();
        if (!failed) {
            this.validateAllRecordAssetNumberElementData(this.customDataCaptureInstView).then(() => {
                this.saveCustomInstElementsData(dataToSave);
            });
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
                batchRecordsDTO.serialNumbersAssociatedToBatch = this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber];
                batchRecordsDTO.isNewBatch = this.domain.isNewBatch;
                this.domain.currentSelectedBatch.snsn = minStepSn;
                batchRecordsDTO.batchReocord = this.domain.currentSelectedBatch;
                if (this.domain.isTimeLapseElementInStep)  {
                    batchRecordsDTO.operationTimeLapseDataPk = this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.operationTimeLapseDataPk;
                    batchRecordsDTO.opCollectionBatchNumber = this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber;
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
                    "customDataEdited":      this.isCustomElementEdited || this.customCalcNeedToBeSaved || this.domain.customElementsUpdated,
                    "screenName":            "specificInstructions",
                    "workOrderSerializable": this.domain.workOrderSerializable,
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
                        this.isCustomElementEdited = false;
                        this.customCalcNeedToBeSaved = false;
                        this.domain.isBatchRecordEdited = false;
                        this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
                        this.domain.batchInfoFetchedAfterSaving = false;
                        this.getSavedElementsInstData();
                        this.domain.customElementsUpdated = false;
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
                    let element = this.customDataCaptureInstView.find(o => o.elementId == data.elementId);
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
                            data.dateValue = this.customElementInstData[key] ? frmtDateDetailedToDate(this.customElementInstData[key], true) : null;
                            break;
                        }
                        case 'timeControlled': {//TODO
                            data.startTime = this.customElementInstData[key + 'ev2'] ? frmtDateDetailedToDate(this.customElementInstData[key + 'ev2'], true) : null;
                            data.endTime = this.customElementInstData[key + 'ev3'] ? frmtDateDetailedToDate(this.customElementInstData[key + 'ev3'], true) : null;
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
        $log.info('customElementDataDTO', customElementDataDTO);
        return customElementDataDTO;
    }

    getSavedElementsInstData(snTransHistSn?: number): Promise<any> {
        let promise1 = this.getWorkOrderSerialNumbers(null, this.domain.batchInfoFetchedAfterSaving);
        this.domain.batchInfoFetchedAfterSaving = false;
        return Promise.all([ promise1 ]).then(data => {
            if (this.domain.workOrderSerializable) {
                this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
            } else {
                this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
            }

            let elementIdList = [];
            if (this.customDataCaptureInstView) {
                for (let key in this.customDataCaptureInstView) {
                    if (this.customDataCaptureInstView[key] && this.customDataCaptureInstView[key].elementId) {
                        elementIdList.push(this.customDataCaptureInstView[key].elementId);
                    }
                }
            }

            this.getMinStepSn(null).then(minStepSn => {
                if (minStepSn) {
                    this.elementIdSn = minStepSn;
                    return this.getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn); // ModuleSn
                } else {
                    return;
                }
            });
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
            return firstValueFrom(this.sfeInstructionsService.getSavedCustomElementDataForSn(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    if (data.customElementsData) {
                        //this.customDataCaptureInstView = data.customElementsData;
                        this.customInstElementsDataFromDb = data.customElementsData;
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                            this.domain.recordAssetSavedData = data.assetCustomData;
                        }
                        this.domain.customElementsInstDataFromDb = data.customElementsData;
                        this.customElementInstData = {};
                        this.buildCustomDataInstElement();
                        this.updateInstView(data.customElementsData, snTransHistSn, this.domain.currentSelectedBatch);
                        //this.updateInstView(this.instructionData.instructionData[this.currentIndex].customElementsData);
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
        if (!this.objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        //this.customElementInstData = {};
        let customDataCaptureInstViewIndexsThatHaveData = new Set();
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView.length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView[j].elementId && this.customDataCaptureInstView[j].dataCaptureLevel == 'O' && dataFromDb[i].batchNumber == batchNumber) { //Do this only for operation level elements
                        customDataCaptureInstViewIndexsThatHaveData.add(j);
                        switch (this.customDataCaptureInstView[j].elementType) {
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
                                        this.customDataCaptureInstView[j].memoTextOriginal = lodash.cloneDeep(this.customElementInstData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementInstData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.customDataCaptureInstView[j].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            }
                            case 'spcDataEntry': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = lodash.cloneDeep(this.customElementInstData[dataFromDb[i].elementId]);
                                        let fields = JSON.parse(data.text);
                                        this.customDataCaptureInstView[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                        this.customDataCaptureInstView[j].spcDataEntryList = fields.spcDataEntryList || [];
                                    });
                                } else {
                                    this.customDataCaptureInstView[j].showSpcDataEntryGrid = false;
                                    this.customDataCaptureInstView[j].spcDataEntryList = [];
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCaptureInstView[j].drawRedBackGround = !this.numberFieldToleranceValidate(this.customDataCaptureInstView[j], this.customElementInstData);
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
                                this.customDataCaptureInstView[j].drawRedBackGround = !this.timeControlledToleranceValidate(this.customDataCaptureInstView[j], this.customElementInstData);
                                break;
                            }
                            case 'timeLapseEvent': {
                                this.populateTimeLapseSegmentFieldsWithSavedValue(dataFromDb[i], this.customDataCaptureInstView[j], this.customElementInstData);
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement[dataFromDb[i].elementId]].gridGenerated = true;
                                break;
                            }
                            case 'recordAsset': {
                                if (this.customDataCaptureInstView[j].assetInputType == 'undefined') {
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

        this.customDataCaptureInstView.forEach((dataCapture, j) => {
            if (!customDataCaptureInstViewIndexsThatHaveData.has(j)) {
                this.clearCustomDataCaptureElementValues(dataCapture);
            }
        });

        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureInstView);

        // if (this.customDataCaptureInstView.length > 0) {
        //     for (let i = 0; i < this.customDataCaptureInstView.length; i++) {
        //         if (this.customElementInstData[this.customDataCaptureInstView[i].id] == undefined && this.customDataCaptureInstView[i].elementType == "attachmentbarWithTextarea") {
        //             this.customDataCaptureInstView[i].attachmentSettings = this.getAttachmentSettings(true);
        //             this.customDataCaptureInstView[i].attachmentSaveEvent = () => {
        //                 this.customeElementDataInstUpdated();
        //                 if (!this.customElementInstData[this.customDataCaptureInstView[i].id]) {
        //                     this.customElementInstData[this.customDataCaptureInstView[i].id] = "";
        //                 }
        //             };
        //         }
        //     }
        // }

        //Syncing subelements datasource to element dataSource for recordAsset
        let recordAssetElements = this.customDataCaptureInstView.filter(element => element.elementType == "recordAsset");
        if (recordAssetElements && recordAssetElements.length > 0) {
            recordAssetElements.forEach(element => {
                if (element.subElements && element.subElements.length > 0) {
                    element.subElements.forEach(subElement => {
                        subElement.dataSource = element.dataSource;
                    });
                }
            });
        }

        if ((this.domain.currentOperationInfo.isOperationReadOnly && !isStepAlreadyReversedFromComplete) || !this.doesUserHaveSkill()) {
            super.setScreenViewOnly([ this.customDataCaptureInstView ]);
        }
        this.customDataCalcIndex = 0;
        this.customDataCalc(snTransHistSn);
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
                this.customDataCalculationElements[this.elementIdtoCustomElement[elementId]].gridGenerated = true;
                break;
            }
            default: {
                break;
            }
        }
    }

    allowPrevInstDataCapture (): boolean {
        return ( this.domain.snTransHistSnList && !this.domain.customElementsUpdated && this.dataCaptureIndex > 0 ) ? true : false;
    }

    allowNextInstDataCapture (): boolean {
        return ( this.domain.snTransHistSnList && !this.domain.customElementsUpdated && this.dataCaptureIndex < ( this.domain.snTransHistSnList.length - 1 ) ) ? true : false;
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
        TipAttachmentBarComponent.saveAttachmentBars(this.allAttachmentBarComponents).then(() => {
            let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
            let promise1 = this.loadCustomElements();
            let readOnlyLogic = ((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep)
                && !isStepAlreadyReversedFromComplete) || !this.doesUserHaveSkill();
            this.recordIsViewOnly = (transHistSn == 0) ?  readOnlyLogic : true;
            this.pieceLevelElementsGridCanEdit = !this.recordIsViewOnly;
            Promise.all([ promise1 ]).then(data1 => {
                this.getSavedElementsInstData(transHistSn);
                this.loadSfeUILayout();
            });
        });
    }

    cancelInstCustomElementsData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.allAttachmentBarComponents).then(() => {
            this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                this.domain.customElementsUpdated = false;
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
            this.dataService.getCurrentDBTime().then(result => {
                element.dataSource[element.bindValue3] = frmtDateToDate(result.data.currentDate, true);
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
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (this.domain.customElementsUpdated) {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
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
        if (this.customDataCaptureInstView && this.customDataCaptureInstView.length > 0) {
            $('#' + this.customDataCaptureInstView[0].elementId + ' input').trigger("focus");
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
            this.customDataCalcGridData[element.id][element.selectedRowIndex].measure = this.machineVariableActual;
            element.dataGrid.getGridInstance().saveEditData().then(() => {
                this.evaluateFormula(element.id);
            });
            this.editCustomDataRow[element.id] = true;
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
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.customDataCalcGridData[customCalcElement.id] = lodash.cloneDeep(this.currentCustomGrid[customCalcElement.id]);
            this.editCustomDataRow[customCalcElement.id] = false;
            this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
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
        customDataCalc.customGrid = this.customDataCalcGridData[customCalcElement.id];
        let gridString = JSON.stringify(customDataCalc);
        let snCustomDataCalc: SnCustDataCalcHistDTO = this.currentSnCustomData[customCalcElement.id] ? this.currentSnCustomData[customCalcElement.id] : null;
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
                    this.currentSnCustomData[customCalcElement.id] = data.snCustDataCalc;
                    let customData = data.snCustDataCalc.customDataCalc;
                    gridData = JSON.parse(customData).customGrid;
                    this.editCustomDataRow[customCalcElement.id] = false;
                    this.editedCustomDataCalcId = null;
                    var i = 0;
                    for (; i < this.customDataCalcGridData[customCalcElement.id].length ; i++) {
                        if (this.customDataCalcGridData[customCalcElement.id][i].finalChekbox == "T") {
                            this.customElementInstData[customCalcElement.id] = this.customDataCalcGridData[customCalcElement.id][i].measure;
                        }
                    }
                    this.savedCustomDataCalcElementId = customCalcElement.id as unknown as number;
                    this.preventReload = true;
                    //This variable is for saving custom data calculation number value
                    this.customCalcNeedToBeSaved = true;
                    this.saveInitCustomElementsData();
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[customCalcElement.id]);
                    this.manipulateCustomGridData(gridData, customCalcElement);
                }
                this.isCustomElementEdited = false;
                this.domain.isBatchRecordEdited = false;
                this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
                this.editCustomDataRow = new Map();
            }
        });
    }

    saveInitCustomElementsData(): void {
        let dataToSaveOperationLevel = this.createCustomElemenetDataDto();
        //Prepare elements for next data collection
        this.customDataCaptureInstView.forEach(record => record.addedToCustomDTO = false);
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
                    let elements = this.customDataCaptureInstView.filter(o => o.elementId == elemSearchId && !o.addedToCustomDTO);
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
                            data.dateValue = this.customElementInstData[key] ? frmtDateDetailedToDate(this.customElementInstData[key], true) : null;
                            break;
                        }
                        case 'timeControlled': {//TODO
                            data.startTime = this.customElementInstData[key + 'ev2'] ? frmtDateDetailedToDate(this.customElementInstData[key + 'ev2'], true) : null;
                            data.endTime = this.customElementInstData[key + 'ev3'] ? frmtDateDetailedToDate(this.customElementInstData[key + 'ev3'], true) : null;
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
        $log.info('customElementDataDTO', customElementDataDTO);
        return customElementDataDTO;
    }

    validateCustomElementsData(dataToSave:  SfeSnCustomElementDataDTO[]): void {
        let failed = false;
        for (var i = 0; i < dataToSave.length - 1; i++) {
            if ( dataToSave[i].numberValue && (dataToSave[i].numberValue > dataToSave[i].numMaxValue) || (dataToSave[i].numberValue < dataToSave[i].numMinValue)) {
                let range = dataToSave[i].numMinValue + " to " + dataToSave[i].numMaxValue;
                this.customeDatawarningMessage = this.vari[0].RECORD_VALUE_OUTSIDE_MIN_MAX_RANGE_YES_NO.replace('%1%', dataToSave[i].numberValue);
                this.customeDatawarningMessage = this.customeDatawarningMessage.replace('%2%', range);
                showModal("#customeInstDataWarningMessYesNo");
                failed = true;
                return;
            }
        }

        if (this.editedCustomDataCalcId != null && this.editCustomDataRow[this.editedCustomDataCalcId]) {
            let customCalcElement = this.customDataCaptureInstView.find(x => x.id == this.editedCustomDataCalcId);
            this.saveCustomDataChanges(customCalcElement);
            return;
        }

        failed = failed || !this.doBatchValidation();

        if (!failed) {
            this.validateAllRecordAssetNumberElementData(this.customDataCaptureInstView).then(() => {
                this.saveCustomInstElementsData(this.dataToSave);
            });
        }
    }

    customDataCalc(snTransHistSnsn?: number): void {
        if (this.customDataCalcIndex < this.customDataCalculationElements.length) {
            if (this.customDataCalculationElements[this.customDataCalcIndex].gridGenerated) {
                this.getCustomDataCalcRunTimeData(this.customDataCalculationElements[this.customDataCalcIndex], this.elementIdSn, snTransHistSnsn);
            } else {
                let customCalcElement = this.customDataCalculationElements[this.customDataCalcIndex];
                var gridData = lodash.cloneDeep(this.customDataCalcGridData[customCalcElement.id]);
                var i = 0;
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = customCalcElement ? this.customElementInstData[customCalcElement.elementId] ? this.customElementInstData[customCalcElement.elementId] : "" : "";
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData[customCalcElement.id] = lodash.cloneDeep(gridData);
                this.numOfCustomRows[customCalcElement.id] = this.customDataCalcGridData[customCalcElement.id].length;
                this.currentCustomGrid[customCalcElement.id] = lodash.cloneDeep(this.customDataCalcGridData[customCalcElement.id]);
                this.currentSnCustomData[customCalcElement.id].snsn =  this.elementIdSn;
                this.currentSnCustomData[customCalcElement.id].batchNumber = this.domain.currentSelectedBatch.batchNumber;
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
            "batchNumber":     this.domain.currentSelectedBatch ? this.domain.currentSelectedBatch.batchNumber : null
        };
        this.shopFloorExecutionService.getCustomDataCalcRunTimeDataForSn(params).subscribe(data => {
            if (data.message) {
                this.domain.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.customData) {
                    this.currentSnCustomData[customCalcElement.id] = data.customData;
                    let customData = data.customData.customDataCalc;
                    gridData = this.sortCustomDataByDisplayOrder(JSON.parse(customData).customGrid);
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[customCalcElement.id]);
                    let customJson = {
                        "customGrid": gridData
                    };
                    this.currentSnCustomData[customCalcElement.id] = {};
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc: SnCustDataCalcHistDTO = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  customCalcElement.guiElementsPk,
                        "elementId":      customCalcElement.elementId,
                        "snsn":           this.elementIdSn,
                        "moduleName":     "SN",
                        "batchNumber":    this.domain.currentSelectedBatch.batchNumber
                    };
                    this.currentSnCustomData[customCalcElement.id] = snCustomDataCalc;
                }
                var i = 0;
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = customCalcElement ? this.customElementInstData[customCalcElement.elementId] ? this.customElementInstData[customCalcElement.elementId] : "" : "";
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData[customCalcElement.id] = lodash.cloneDeep(gridData);
                this.numOfCustomRows[customCalcElement.id] = this.customDataCalcGridData[customCalcElement.id].length;
                this.currentCustomGrid[customCalcElement.id] = lodash.cloneDeep(this.customDataCalcGridData[customCalcElement.id]);
                this.customDataCalcIndex += 1;
                this.customDataCalc();
                this.evaluateFormula(customCalcElement.id as unknown as number);
            }
        });
    }

    //Comment it out because the intention is to use the common method from the common controller
    // getSpcDataEntryGridConfig(element) {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.sfeInstructionsService.getSpcDataEntryGridColumns(this.vari[0], element);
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
    //         getToolBarConfig(e, this, element.spcDataEntryListContainer, element.spcDataEntryGenericName, this.gridConfigList, this.vari[0]);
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
        this.domain.currentSelectedBatch = lodash.cloneDeep(this.domain.batchList[this.domain.currentSelectedBatchIndex]);
        this.setCurrentBatchSerialNumbers();
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        this.recordIsViewOnly = ((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep)
            && !isStepAlreadyReversedFromComplete) || this.domain.currentSelectedBatch.status == 'C' || this.domain.sfeViewOnly || !this.doesUserHaveSkill();
        this.checkBatchRecordLockStatus(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.domain.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.isLocked && this.domain.batchLockedByOther) {
                    this.recordIsViewOnly = this.recordIsViewOnly || this.domain.batchLockedByOther;
                    this.domain.messageDialogBoxService.show(this.domain.batchRecordLockStatusMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (this.notificationService) {
                    this.notificationService.subscribe(createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch.sfeBatchRecordsPk, this.userData.businessUnit), this);
                }
            }
        });
        this.customElementInstData = {};
        this.buildCustomDataInstElement();
        this.updateInstView(this.domain.customElementsInstDataFromDb, null, this.domain.currentSelectedBatch);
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
            if (this.priorStepOrdersIncomplete() && this.domain.customElementsUpdated) {
                this.cancelInstCustomElementsData();
            }
        }, 300);
    }

    batchCreateDisable(): boolean {
        return this.domain.orderQty == 1 || this.domain.isBatchRecordEdited || this.domain.orderQty === this.domain.totalBatchQty
        || this.domain.sfeViewOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep
        || (this.domain.stepsToDisable && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.stepsToDisable.includes(this.domain.currentOperationInfo.woOperationStepRecord.stepSn))
        || this.domain.currentOperationInfo.isOperationReadOnly || !this.doesUserHaveSkill();
    }
}