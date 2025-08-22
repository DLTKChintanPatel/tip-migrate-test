// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { GItemMaster } from 'src/sm_client/app/common/dataservice/domain/gItemMaster.model';
import { showModal } from "../../utils/htmlComponentUtils";
import BaseComponentController from '../baseComponent.controller';
import { WorkInstructionDomain } from "./workInstruction.domain"
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { WoOpStepResultTextDTO } from 'src/sm_client/app/common/dataservice/dto/woOpStepResultTextDTO.model';

export class WorkInstructionCommonController extends  BaseComponentController  {

    pnData: GItemMaster;
    pnQueryRouteCode: string;

    //@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;

    constructor(public name: string, public domain: WorkInstructionDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);
        this.activate();
    }
    
    navigateToListTab () {
        this.tipSharedService.navigationService.goToState( 'app.workinstruction.workinstructionlist' );
    }

    setHeader () {
        // this.domain.workInstructions.header = {};
        switch ( this.domain.workInstructions.queryType ) {
            case "routing":
                if ( this.domain.workInstructions.selectedRouting ) {
                    this.domain.workInstructions.header.routeCode = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.routeCode);
                    this.domain.workInstructions.header.partRevision = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.partRevision);
                    this.domain.workInstructions.header.partNumber = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.partNumber);
                    this.domain.workInstructions.header.routingNumber = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.routeNumber);
                    this.domain.workInstructions.header.routingSequenceId = lodash.cloneDeep(this.domain.workInstructions.selectedRouting.routingSequenceId);
                }
                break;
            case "workOrder":
                if ( this.domain.workInstructions.selectedWo ) {
                    this.populateHeaderForWorkOrderType();
                    this.domain.planningApprovalType = this.domain.workInstructions.selectedWo.woPlanningApprovalType ? lodash.cloneDeep(this.domain.workInstructions.selectedWo.woPlanningApprovalType) : lodash.cloneDeep(this.domain.workInstructions.selectedWo.planningApprovalType);
                }
                break;
            default:
                // TODO: Fix hlog usage - $log.info( "We somehow have not picked a queryType.");
                break;
        }
    }

    populateHeaderForWorkOrderType() {
        this.domain.workInstructions.header.workOrder = lodash.cloneDeep(this.domain.workInstructions.selectedWo.workOrder);
        this.domain.workInstructions.header.partNumber = lodash.cloneDeep(this.domain.workInstructions.selectedWo.partNumber);
        this.domain.workInstructions.header.partRevision = lodash.cloneDeep(this.domain.workInstructions.selectedWo.partRevision);
        this.domain.workInstructions.header.planNumber = lodash.cloneDeep(this.domain.workInstructions.selectedWo.planNumber);
        this.domain.workInstructions.header.planRevision = lodash.cloneDeep(this.domain.workInstructions.selectedWo.planRevision);
        this.domain.workInstructions.header.approvalStatus = lodash.cloneDeep(this.domain.workInstructions.selectedWo.planApprovalStatus);
        this.domain.workInstructions.header.changeEventNum = lodash.cloneDeep(this.domain.workInstructions.selectedWo.changeEventNum);
        this.domain.workInstructions.header.holdStepOrder = lodash.cloneDeep(this.domain.workInstructions.selectedWo.holdStepOrder);
        this.domain.workInstructions.header.holdStepOrderSub = lodash.cloneDeep(this.domain.workInstructions.selectedWo.holdStepOrderSub);
        this.populateChangeComments();
    }

    populateChangeComments(): void {
        this.domain.workInstructions.header.changeCommentsMtsn = lodash.cloneDeep(this.domain.workInstructions.selectedWo.changeCommentsMtsn);
        this.domain.workInstructions.header.attachGrpChangeComments = lodash.cloneDeep(this.domain.workInstructions.selectedWo.attachGrpChangeComments);
        this.updateChangeCommentsAttachSettings(this.domain.workInstructions.header.attachGrpChangeComments);
        this.loadChangeComments();
    }

    allowApprovalTab() {
        if (this.tipSharedService.navigationService.getCurrentState().name.includes('app.workinstruction.workinstructionquery')) {
            return false;
        }
        if (this.domain.workInstructions.queryType == 'routing') {
            if (this.domain.workInstructions.selectedRouting && this.domain.workInstructions.selectedRouting.planNumber) {
                return true;
            } else {
                return false;
            }
        } else {
            if (this.domain.workInstructions.selectedWo && (this.domain.workInstructions.selectedWo.planNumber || this.domain.workInstructions.selectedWo.planApprovalStatus == "NEW")) {
                return true;
            } else {
                return false;
            }
        }
    }

    openPartNumberFindForm (routeCode, pnData) {
        if ( this.domain.workInstructions.queryType == 'routing' ) {
            this.pnData = {};
            if (routeCode) {
                this.pnQueryRouteCode = routeCode;
                this.pnData = pnData;
            }
            //this.partNumberFindFormComponent.showFindForm(false);
        }
    }

    setWorkOrderApprovalStatus(status) {
        this.domain.workInstructions.header.approvalStatus = status;
        // if (status === "NEW") {
        //     this.domain.planningApprovalType = "TEST";
        // }
        if (this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length > 0) {
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex].planApprovalStatus =  status;
            this.domain.workInstructions.selectedWo.planApprovalStatus =  status;
        }
    }

    isOperationStepOnHold(operationStep) {
        let holdStepOrder = lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrder", null);
        let holdStepOrderSub = lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrderSub", null);
        return holdStepOrder != null &&
            holdStepOrderSub != null &&
            operationStep &&
            (operationStep.stepOrder < holdStepOrder ||
                (operationStep.stepOrder == holdStepOrder && operationStep.stepOrderSub < holdStepOrderSub)
            );
    }

    hasChangeEventParent() {
        return this.domain.workInstructions &&
               this.domain.workInstructions.selectedWo &&
               !isNullOrEmpty(this.domain.workInstructions.selectedWo.changeEventParentWorkOrder);
    }

    clearSpecificInstructionDomain () {
        this.domain.workInstructions.recordEdited = false;
        this.domain.workInstructions.specificInstructionsIndex = 0;
        this.domain.workInstructions.specificInstructionList = [];
        this.domain.workInstructions.specificInstructions = {};
        this.domain.workInstructions.specificInstructionsHeader = {};
        this.domain.workInstructions.specificInstructionsText = "";
        this.domain.workInstructions.specificInstructionsHeaderText = "";
    }

    getSpecificInstructionList(selectedOpStep: WoOpStepResultTextDTO): void {
        this.clearSpecificInstructionDomain();
        if (isNullOrEmpty(selectedOpStep?.operationCode) || isNullOrEmpty(selectedOpStep.stepOrder) || isNullOrEmpty(selectedOpStep.stepOrderSub)) {
            this.proceedToNavigation();
            return;
        }
        let selectedRecord = this.domain.workInstructions.header;
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "operationCode":    selectedOpStep.operationCode,
            "partNumber":       selectedRecord ? selectedRecord.partNumber : null,
            "partRevision":     selectedRecord ? selectedRecord.partRevision : null,
            "workOrder":        selectedRecord ? selectedRecord.workOrder : null,
            "stepOrder":        selectedOpStep.stepOrder,
            "stepOrderSub":     selectedOpStep.stepOrderSub,
            "routeCode":        selectedRecord.routeCode,
            "routeNumber":      selectedRecord.routingNumber,
            'planNumber':       selectedOpStep ? selectedOpStep.planNumber : null,
            'planRevision':     selectedOpStep ? selectedOpStep.planRevision : null,
            'manageByRoute':    this.domain.workInstructions.queryType == 'routing' ? true : false,
            'opcodeRevision':   selectedOpStep.opcodeRevision,
            'goperationHistPk': selectedOpStep.goperationHistPk

        };
        this.angularDataService.getWorkInstructionList( params ).pipe(map(response => response.body))
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'workInstruction: ', data );
                if ( data?.message ) {
                    this.warningMessage = data.message;
                    showModal( '#generalWorkInstructionWarningModal' );
                } else {
                    this.domain.workInstructions.specificInstructionList = data?.specInstructionList;
                    if (objectIsEmpty(this.domain.workInstructions.specificInstructionList)
                        || this.domain.workInstructions.specificInstructionList.length == 0) {
                        if (this.domain.workInstructions.queryType == 'routing') {
                            params.routeCode = null;
                            params.routeNumber = null;
                            this.angularDataService.getWorkInstructionList(params).pipe(map(response => response.body))
                                .subscribe(data2 => {
                                    this.domain.workInstructions.specificInstructionList = data2.specInstructionList;
                                    this.proceedToNavigation();
                                });
                        } else {
                            params.workOrder = selectedRecord ? selectedRecord.workOrder : null;
                            params.routeCode = selectedRecord.templateRouteCodeUsed;
                            params.routeNumber = selectedRecord.templateRouteNumberUsed;
                            this.angularDataService.getWorkInstructionList(params).pipe(map(response => response.body))
                                .subscribe(data2 => {
                                    this.domain.workInstructions.specificInstructionList = data2.specInstructionList;
                                    this.proceedToNavigation();
                                });
                        }
                    } else {
                        this.proceedToNavigation();
                    }
                }
            } );
    }

    proceedToNavigation() {
        this.domain.dispatchEvent("OP_STEP_CHANGED");
        if (this.tipSharedService.navigationService.getCurrentState().name.includes("speccrit")) {
            this.navigationToIpSpecificCriteriaTab();
        } else {
            this.navigateToSpecificInstructionTab();
        }
    }

    navigationToIpSpecificCriteriaTab() {
        if (this.tipSharedService.navigationService.getCurrentState().name.includes("app.workinstruction.workinstructionsteprelation")) {
            this.tipSharedService.navigationService.goToState( 'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritlist' , {}, { "reload": 'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritlist'  } );
        } else if (this.tipSharedService.navigationService.getCurrentState().name.includes("app.workinstruction.workordersteprelation")) {
            this.tipSharedService.navigationService.goToState( 'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritlist', {}, { "reload": 'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritlist' } );
        }
    }

    navigateToSpecificInstructionTab () {
        if (this.tipSharedService.navigationService.getCurrentState().name.includes("app.workinstruction.workinstructionsteprelation")) {
            this.tipSharedService.navigationService.goToState( 'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist' );
        } else if (this.tipSharedService.navigationService.getCurrentState().name.includes("app.workinstruction.workordersteprelation")) {
            this.tipSharedService.navigationService.goToState('app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist');
        } else if (this.tipSharedService.navigationService.getCurrentState().name.includes("app.workinstruction.workinstructionlist")) {
            if (this.domain.workInstructions.queryType == "routing") {
                this.tipSharedService.navigationService.goToState( 'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist' );
            } else {
                this.tipSharedService.navigationService.goToState('app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist');
            }
        }
    }

    handleUpdatedWorkOrders(updatedWorkOrderList) { // this function has also been passed to mass update directive
        if (updatedWorkOrderList) {
            updatedWorkOrderList.forEach(wo => {
                let woInList = this.domain.workInstructions.workOrderList.find(r => r.workOrder == wo.workOrder);
                this.updateWorkOrderData(woInList, wo);
            });
        }
    }

    updateWorkOrderData(targetWorkOrderObj, sourceWorkOrderObj) {
        if (targetWorkOrderObj && sourceWorkOrderObj) {
            let keysToUpdate = [ "holdStepOrder", "holdStepOrderSub", "routeRev", "workOrderRevision", "whoModifiedRouting", "dateModifiedRouting", "planApprovalStatus", "changeEventParentWorkOrder", "changeEventNum" ];
            let nullAllowed = new Set([ "holdStepOrder", "holdStepOrderSub", "changeEventParentWorkOrder" ]);
            keysToUpdate
                .filter(key => sourceWorkOrderObj[key] != null || nullAllowed.has(key))
                .forEach(key => targetWorkOrderObj[key] = sourceWorkOrderObj[key]);
        }
    }

    setWorkOrderMaxStepAndSubStep(opStepsList) {
        this.domain.woMaxStepOrder = 0;
        this.domain.woMaxStepOrderSub = 0;
        if (opStepsList && opStepsList.length > 0) {
            let tmpOpStepsList = lodash.cloneDeep(opStepsList);
            tmpOpStepsList.sort((a, b) => {
                if (a.stepOrder == b.stepOrder) {
                    return a.stepOrderSub > b.stepOrderSub ? -1 : 1;
                } else {
                    return a.stepOrder > b.stepOrder ? -1 : 1;
                }
            });
            let opStep = tmpOpStepsList.find(item => item.operationStatus != 'W' && item.operationStatus != 'A');
            if (opStep) {
                this.domain.woMaxStepOrder = opStep.stepOrder;
                this.domain.woMaxStepOrderSub = opStep.stepOrderSub;
            }
        }
    }

    getWoStepRelation ( req, fromChangeEvent?: boolean ) {
        return new Promise<boolean>((resolve, reject) => {
            let params = {
                "workOrder":    req.workOrder,
                "routeRev":     req.routeRev,
                "businessUnit": this.userData.businessUnit
            };
    
            this.angularDataService.getWoOpStepRel( params ).pipe(map(response => response.body))
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'operationList: ', data );
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        showModal( '#generalWorkInstructionWarningModal' );
                        reject(false);
                    } else {
                        this.domain.workInstructions.opListGridData = data.woOpStepList;
                        this.domain.dispatchEvent("OP_STEP_LIST_CHANGED", fromChangeEvent ? fromChangeEvent : false);
                        resolve(true);
                    }
                } );
        });
    }

    getWorkOrderSpecificInstructionList(selectedRecord) {
        this.clearSpecificInstructionDomain();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "planNumber":   selectedRecord ? selectedRecord.planNumber : null,
            "planRevision": selectedRecord ? selectedRecord.planRevision : null,
            "workOrder":    selectedRecord ? selectedRecord.workOrder : null,
        };
        this.angularDataService.getWorkinstructionListForWorkOrder( params ).pipe(map(response => response.body))
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'workInstruction: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    showModal( '#generalWorkInstructionWarningModal' );
                } else {
                    this.domain.workInstructions.specificInstructionList = data.specInstructionList;
                }
            } );
    }

    getRoutingStepRelation ( req ) {
        return new Promise<void>((resolve, reject) => {
            let params = {
                "businessUnit":      this.userData.businessUnit,
                "routeCode":         req.routeCode,
                // "routeRev":             req.routeRev,
                "routeNumber":       req.routeNumber,
                "routingSequenceId": req.routingSequenceId,
                "planNumber":        req.planNumber,
                "planRevision":      req.planRevision,
                "mrpRouteRev":       req.mrpRouteRev
            };
            this.angularDataService.getRoutingStepRelation(params)
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'routingStep: ', data );
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        showModal( '#generalWorkInstructionWarningModal' );
                        reject();
                    } else {
                        this.domain.workInstructions.opListGridData = data.operationSteps;
                        this.domain.workInstructions.header.routingNumber = data.gRouteCode ? data.gRouteCode.routeNumber : null;
                        resolve();
                    }
                } );

        });
    }

    loadChangeComments(): void {
        let mtsn = this.domain.workInstructions.header.changeCommentsMtsn;
        if(!mtsn) {
            this.domain.workInstructions.header.changeCommentsText = "";
            return;
        }
        let changeCommentsMemoReqDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        this.angularDataService.getMemoText(changeCommentsMemoReqDto).pipe(map(response => response.body))
            .subscribe(data => {
                if(data.text) {
                    this.domain.workInstructions.header.changeCommentsText = lodash.cloneDeep(data.text);
                    this.domain.workInstructions.selectedWo.changeCommentsText = lodash.cloneDeep(data.text);
                } else {
                    this.domain.workInstructions.header.changeCommentsText = "";
                    this.domain.workInstructions.selectedWo.changeCommentsText = "";
                }
            });
    }

    updateChangeCommentsAttachSettings(attachGrp: number) {
        this.domain.changeCommentsAttachSettings.attachmentGrp = attachGrp ? attachGrp: 0;
    }

    isChangeCommentsDisabled(): boolean {
        let isDisabled: boolean = this.domain.screenIsViewOnly || this.domain.workInstructions.selectedWo.planApprovalStatus !== "NEW";
        if(this.domain.changeCommentsAttachSettings) {
            this.domain.changeCommentsAttachSettings.isViewOnly = isDisabled;
        }
        return isDisabled;
    }

    prevRecord() {
        let index = (this.domain.workInstructions.queryType == 'workOrder') ? this.domain.workInstructions.selectedWoIndex : this.domain.workInstructions.selectedRoutingIndex;         
        this.setCurrentRecord(index - 1);
    }

    nextRecord() {
        let index = (this.domain.workInstructions.queryType == 'workOrder') ? this.domain.workInstructions.selectedWoIndex : this.domain.workInstructions.selectedRoutingIndex;         
        this.setCurrentRecord(index + 1);
    }

    firstRecord() {
        this.setCurrentRecord(0);
    }

    lastRecord() {
        let index = (this.domain.workInstructions.queryType == 'workOrder') ? this.domain.woListGridData.length - 1 
            : this.domain.routeListGridData.length - 1;         
        this.setCurrentRecord(index);
    }

    setCurrentRecord(index: number) {
        index = (index < 0) ? 0 : index;
        let isRecordChanged = false;
        if (this.domain.workInstructions.queryType == 'workOrder' && this.domain.woListGridData && this.domain.woListGridData.length > 1) {
            index = (index > this.domain.woListGridData.length - 1) ? this.domain.woListGridData.length - 1 : index;                
            this.domain.workInstructions.selectedWoIndex = index;
            this.domain.workInstructions.selectedWo = this.domain.woListGridData[this.domain.workInstructions.selectedWoIndex];
            isRecordChanged = true;
        } else if (this.domain.workInstructions.queryType == 'routing' && this.domain.routeListGridData && this.domain.routeListGridData.length > 1) {
            index = (index > this.domain.routeListGridData.length - 1) ? this.domain.routeListGridData.length - 1 : index;
            this.domain.workInstructions.selectedRoutingIndex = index;
            this.domain.workInstructions.selectedRouting = this.domain.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
            isRecordChanged = true;
        }
        if (isRecordChanged) {
            this.setHeader();
            this.domain.workInstructions.disallowApprove = !this.allowApprovalTab();
            this.domain.dispatchEvent("UPDATE_WORK_ORDER_SELECTION");
            this.domain.dispatchEvent("WO_RECORD_CHANGED", true);
            this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
        }
    }

    allowPrev() {
        let result = false;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            result = this.domain.workInstructions.selectedWoIndex > 0;
        } else if (this.domain.workInstructions.queryType == 'routing') {
            result = this.domain.workInstructions.selectedRoutingIndex > 0;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if ( this.domain.woListGridData ) {
                result = (this.domain.workInstructions.selectedWoIndex < (this.domain.woListGridData.length - 1) ? true : false);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if ( this.domain.workInstructions.routingList ) {
                result = (this.domain.workInstructions.selectedRoutingIndex < (this.domain.workInstructions.routingList.length - 1) ? true : false);
            }
        }
        return result;
    } 
   
}
