import { Router } from '@angular/router';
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

    constructor(name: string, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }
    
    navigateToListTab () {
        this.navigate(['/app/workinstruction/workinstructionlist'], {});
    }

    setHeader () {
        // this.domain.workInstructions.header = {};
        switch ( this.domain.workInstructions().queryType ) {
            case "routing":
                if ( this.domain.workInstructions().selectedRouting ) {
                    this.domain.workInstructions.update(wi => {
                        wi.header.routeCode = lodash.cloneDeep(wi.selectedRouting.routeCode);
                        wi.header.partRevision = lodash.cloneDeep(wi.selectedRouting.partRevision);
                        wi.header.partNumber = lodash.cloneDeep(wi.selectedRouting.partNumber);
                        wi.header.routingNumber = lodash.cloneDeep(wi.selectedRouting.routeNumber);
                        wi.header.routingSequenceId = lodash.cloneDeep(wi.selectedRouting.routingSequenceId);
                        return wi;
                    });
                }
                break;
            case "workOrder":
                if ( this.domain.workInstructions().selectedWo ) {
                    this.populateHeaderForWorkOrderType();
                    this.domain.planningApprovalType.set(this.domain.workInstructions().selectedWo.woPlanningApprovalType ? lodash.cloneDeep(this.domain.workInstructions().selectedWo.woPlanningApprovalType) : lodash.cloneDeep(this.domain.workInstructions().selectedWo.planningApprovalType));
                }
                break;
            default:
                break;
        }
    }

    populateHeaderForWorkOrderType() {
        this.domain.workInstructions.update(wi => {
            wi.header.workOrder = lodash.cloneDeep(wi.selectedWo.workOrder);
            wi.header.partNumber = lodash.cloneDeep(wi.selectedWo.partNumber);
            wi.header.partRevision = lodash.cloneDeep(wi.selectedWo.partRevision);
            wi.header.planNumber = lodash.cloneDeep(wi.selectedWo.planNumber);
            wi.header.planRevision = lodash.cloneDeep(wi.selectedWo.planRevision);
            wi.header.approvalStatus = lodash.cloneDeep(wi.selectedWo.planApprovalStatus);
            wi.header.changeEventNum = lodash.cloneDeep(wi.selectedWo.changeEventNum);
            wi.header.holdStepOrder = lodash.cloneDeep(wi.selectedWo.holdStepOrder);
            wi.header.holdStepOrderSub = lodash.cloneDeep(wi.selectedWo.holdStepOrderSub);
            return wi;
        });
        this.populateChangeComments();
    }

    populateChangeComments(): void {
        this.domain.workInstructions.update(wi => {
            wi.header.changeCommentsMtsn = lodash.cloneDeep(wi.selectedWo.changeCommentsMtsn);
            wi.header.attachGrpChangeComments = lodash.cloneDeep(wi.selectedWo.attachGrpChangeComments);
            return wi;
        });
        this.updateChangeCommentsAttachSettings(this.domain.workInstructions().header.attachGrpChangeComments);
        this.updateChangeCommentsViewOnlyState();
        this.loadChangeComments();
    }

    allowApprovalTab() {
        if (this.tipSharedService.navigationService.getCurrentState().name.includes('/app/workinstruction/workinstructionquery')) {
            return false;
        }
        if (this.domain.workInstructions().queryType == 'routing') {
            if (this.domain.workInstructions().selectedRouting && this.domain.workInstructions().selectedRouting.planNumber) {
                return true;
            } else {
                return false;
            }
        } else {
            if (this.domain.workInstructions().selectedWo) {
                return true;
            } else {
                return false;
            }
        }
    }

    openPartNumberFindForm (routeCode, pnData) {
        if ( this.domain.workInstructions().queryType == 'routing' ) {
            this.pnData = {};
            if (routeCode) {
                this.pnQueryRouteCode = routeCode;
                this.pnData = pnData;
            }
            //this.partNumberFindFormComponent.showFindForm(false);
        }
    }

    setWorkOrderApprovalStatus(status) {
        this.domain.workInstructions.update(wi => {
            wi.header.approvalStatus = status;
            // if (status === "NEW") {
            //     this.domain.planningApprovalType = "TEST";
            // }
            if (wi.workOrderList && wi.workOrderList.length > 0) {
                wi.workOrderList[wi.selectedWoIndex].planApprovalStatus =  status;
                wi.selectedWo.planApprovalStatus =  status;
            }
            return wi;
        });
    }

    isOperationStepOnHold(operationStep) {
        let holdStepOrder = lodash.get(this.domain.workInstructions(), "selectedWo.holdStepOrder", null);
        let holdStepOrderSub = lodash.get(this.domain.workInstructions(), "selectedWo.holdStepOrderSub", null);
        return holdStepOrder != null &&
            holdStepOrderSub != null &&
            operationStep &&
            (operationStep.stepOrder < holdStepOrder ||
                (operationStep.stepOrder == holdStepOrder && operationStep.stepOrderSub < holdStepOrderSub)
            );
    }

    hasChangeEventParent() {
        return this.domain.workInstructions() &&
               this.domain.workInstructions().selectedWo &&
               !isNullOrEmpty(this.domain.workInstructions().selectedWo.changeEventParentWorkOrder);
    }

    clearSpecificInstructionDomain () {
        this.domain.recordEdited.set(false);
        this.domain.workInstructions.update(wi => {
            wi.specificInstructionsIndex = 0;
            wi.specificInstructionList = [];
            wi.specificInstructions = {};
            wi.specificInstructionsHeader = {};
            wi.specificInstructionsText = "";
            wi.specificInstructionsHeaderText = "";
            wi.recordEdited = false;
            wi.textEdited = false;
            return wi;
        });
    }

    getSpecificInstructionList(selectedOpStep: WoOpStepResultTextDTO): void {
        this.clearSpecificInstructionDomain();
        if (isNullOrEmpty(selectedOpStep?.operationCode) || isNullOrEmpty(selectedOpStep.stepOrder) || isNullOrEmpty(selectedOpStep.stepOrderSub)) {
            this.proceedToNavigation();
            return;
        }
        let selectedRecord = this.domain.workInstructions().header;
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
            'manageByRoute':    this.domain.workInstructions().queryType == 'routing' ? true : false,
            'opcodeRevision':   selectedOpStep.opcodeRevision,
            'goperationHistPk': selectedOpStep.goperationHistPk

        };
        this.angularDataService.getWorkInstructionList( params ).pipe(map(response => response.body))
            .subscribe( data => {
                if ( data?.message ) {
                    this.warningMessage = data.message;
                    showModal( '#generalWorkInstructionWarningModal' );
                } else {
                    this.domain.workInstructions.update(wi => {
                        wi.specificInstructionList = data?.specInstructionList;
                        return wi;
                    });
                    if (objectIsEmpty(this.domain.workInstructions().specificInstructionList)
                        || this.domain.workInstructions().specificInstructionList.length == 0) {
                        if (this.domain.workInstructions().queryType == 'routing') {
                            params.routeCode = null;
                            params.routeNumber = null;
                            this.angularDataService.getWorkInstructionList(params).pipe(map(response => response.body))
                                .subscribe(data2 => {
                                    this.domain.workInstructions.update(wi => {
                                        wi.specificInstructionList = data2.specInstructionList;
                                        return wi;
                                    });
                                    this.proceedToNavigation();
                                });
                        } else {
                            params.workOrder = selectedRecord ? selectedRecord.workOrder : null;
                            params.routeCode = selectedRecord.templateRouteCodeUsed;
                            params.routeNumber = selectedRecord.templateRouteNumberUsed;
                            this.angularDataService.getWorkInstructionList(params).pipe(map(response => response.body))
                                .subscribe(data2 => {
                                    this.domain.workInstructions.update(wi => {
                                        wi.specificInstructionList = data2.specInstructionList;
                                        return wi;
                                    });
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
        if (this.tipSharedService.navigationService.getCurrentState().name.includes("/app/workinstruction/workinstructionsteprelation")) {
            this.navigateWithReload('/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritlist', {});
        } else if (this.tipSharedService.navigationService.getCurrentState().name.includes("/app/workinstruction/workordersteprelation")) {
            this.navigateWithReload('/app/workinstruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritlist', {});
        }
    }

    navigateToSpecificInstructionTab () {
        if (this.tipSharedService.navigationService.getCurrentState().name.includes("/app/workinstruction/workinstructionsteprelation")) {
            this.navigate(['/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionslist'], {});
        } else if (this.tipSharedService.navigationService.getCurrentState().name.includes("/app/workinstruction/workordersteprelation")) {
            this.navigate(['/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionslist'], {});
        } else if (this.tipSharedService.navigationService.getCurrentState().name.includes("/app/workinstruction/workinstructionlist")) {
            if (this.domain.workInstructions().queryType == "routing") {
                this.navigate(['/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionslist'], {});
            } else {
                this.navigate(['/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionslist'], {});
            }
        }
    }

    handleUpdatedWorkOrders(updatedWorkOrderList) { // this function has also been passed to mass update directive
        if (updatedWorkOrderList) {
            updatedWorkOrderList.forEach(wo => {
                let woInList = this.domain.workInstructions().workOrderList.find(r => r.workOrder == wo.workOrder);
                this.updateWorkOrderData(woInList, wo);
            });
        }
    }

    updateWorkOrderData(targetWorkOrderObj, sourceWorkOrderObj) {
        if (targetWorkOrderObj && sourceWorkOrderObj) {
            let keysToUpdate = [ "holdStepOrder", "holdStepOrderSub", "auditTrailRevision", "workOrderRevision", "whoModifiedRouting", "dateModifiedRouting", "planApprovalStatus", "changeEventParentWorkOrder", "changeEventNum" ];
            let nullAllowed = new Set([ "holdStepOrder", "holdStepOrderSub", "changeEventParentWorkOrder" ]);
            keysToUpdate
                .filter(key => sourceWorkOrderObj[key] != null || nullAllowed.has(key))
                .forEach(key => targetWorkOrderObj[key] = sourceWorkOrderObj[key]);
        }
    }

    setWorkOrderMaxStepAndSubStep(opStepsList) {
        this.domain.woMaxStepOrder.set(0);
        this.domain.woMaxStepOrderSub.set(0);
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
                this.domain.woMaxStepOrder.set(opStep.stepOrder);
                this.domain.woMaxStepOrderSub.set(opStep.stepOrderSub);
            }
        }
    }

    getWoStepRelation ( req, fromChangeEvent?: boolean ) {
        return new Promise<boolean>((resolve, reject) => {
            let params = {
                "workOrder":    req.workOrder,
                "auditTrailRevision":     req.auditTrailRevision,
                "businessUnit": this.userData.businessUnit
            };
    
            this.angularDataService.getWoOpStepRel( params ).pipe(map(response => response.body))
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        showModal( '#generalWorkInstructionWarningModal' );
                        reject(false);
                    } else {
                        this.domain.workInstructions.update(wi => {
                            wi.opListGridData = data.woOpStepList;
                            return wi;
                        });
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
                if ( data.message ) {
                    this.warningMessage = data.message;
                    showModal( '#generalWorkInstructionWarningModal' );
                } else {
                    this.domain.workInstructions.update(wi => {
                        wi.specificInstructionList = data.specInstructionList;
                        return wi;
                    });
                }
            } );
    }

    getRoutingStepRelation ( req ) {
        return new Promise<void>((resolve, reject) => {
            let params = {
                "businessUnit":      this.userData.businessUnit,
                "routeCode":         req.routeCode,
                // "auditTrailRevision": req.auditTrailRevision,
                "routeNumber":       req.routeNumber,
                "routingSequenceId": req.routingSequenceId,
                "planNumber":        req.planNumber,
                "planRevision":      req.planRevision,
                // TFS-2434522 / TFS-2506384: Changed from mrpRouteRev to routingRevision to match RoutingDataRequestDTO
                "routingRevision":   req.routingRevision
            };
            this.angularDataService.getRoutingStepRelation(params)
                .subscribe( data => {
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        showModal( '#generalWorkInstructionWarningModal' );
                        reject();
                    } else {
                        this.domain.workInstructions.update(wi => {
                            wi.opListGridData = data.operationSteps;
                            wi.header.routingNumber = data.gRouteCode ? data.gRouteCode.routeNumber : null;
                            return wi;
                        });
                        resolve();
                    }
                } );

        });
    }

    loadChangeComments(): void {
        let mtsn = this.domain.workInstructions().header.changeCommentsMtsn;
        if(!mtsn) {
            this.domain.workInstructions.update(wi => {
                wi.header.changeCommentsText = "";
                return wi;
            });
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
                    this.domain.workInstructions.update(wi => {
                        wi.header.changeCommentsText = lodash.cloneDeep(data.text);
                        wi.selectedWo.changeCommentsText = lodash.cloneDeep(data.text);
                        return wi;
                    });
                } else {
                    this.domain.workInstructions.update(wi => {
                        wi.header.changeCommentsText = "";
                        wi.selectedWo.changeCommentsText = "";
                        return wi;
                    });
                }
            });
    }

    updateChangeCommentsAttachSettings(attachGrp: number) {
        this.domain.changeCommentsAttachSettings.update(settings => {
            settings.attachmentGrp = attachGrp ? attachGrp : 0;
            return settings;
        });
    }

    updateChangeCommentsViewOnlyState() {
        if(this.domain.changeCommentsAttachSettings()) {
            const isDisabled = this.domain.screenIsViewOnly() || this.domain.workInstructions().selectedWo.planApprovalStatus !== "NEW";
            this.domain.changeCommentsAttachSettings.update(settings => {
                settings.isViewOnly = isDisabled;
                return settings;
            });
        }
    }

    isChangeCommentsDisabled(): boolean {
        return this.domain.screenIsViewOnly() || this.domain.workInstructions().selectedWo.planApprovalStatus !== "NEW";
    }

    prevRecord() {
        let index = (this.domain.workInstructions().queryType == 'workOrder') ? this.domain.workInstructions().selectedWoIndex : this.domain.workInstructions().selectedRoutingIndex;
        this.setCurrentRecord(index - 1);
    }

    nextRecord() {
        let index = (this.domain.workInstructions().queryType == 'workOrder') ? this.domain.workInstructions().selectedWoIndex : this.domain.workInstructions().selectedRoutingIndex;
        this.setCurrentRecord(index + 1);
    }

    firstRecord() {
        this.setCurrentRecord(0);
    }

    lastRecord() {
        let index = (this.domain.workInstructions().queryType == 'workOrder') ? this.domain.woListGridData().length - 1
            : this.domain.routeListGridData().length - 1;
        this.setCurrentRecord(index);
    }

    setCurrentRecord(index: number) {
        index = (index < 0) ? 0 : index;
        let isRecordChanged = false;
        if (this.domain.workInstructions().queryType == 'workOrder' && this.domain.woListGridData() && this.domain.woListGridData().length > 1) {
            index = (index > this.domain.woListGridData().length - 1) ? this.domain.woListGridData().length - 1 : index;
            this.domain.workInstructions.update(wi => {
                wi.selectedWoIndex = index;
                wi.selectedWo = this.domain.woListGridData()[wi.selectedWoIndex];
                return wi;
            });
            isRecordChanged = true;
        } else if (this.domain.workInstructions().queryType == 'routing' && this.domain.routeListGridData() && this.domain.routeListGridData().length > 1) {
            index = (index > this.domain.routeListGridData().length - 1) ? this.domain.routeListGridData().length - 1 : index;
            this.domain.workInstructions.update(wi => {
                wi.selectedRoutingIndex = index;
                wi.selectedRouting = this.domain.routeListGridData()[wi.selectedRoutingIndex];
                return wi;
            });
            isRecordChanged = true;
        }
        if (isRecordChanged) {
            this.setHeader();
            this.domain.workInstructions.update(wi => {
                wi.disallowApprove = !this.allowApprovalTab();
                return wi;
            });
            this.domain.dispatchEvent("UPDATE_WORK_ORDER_SELECTION");
            this.domain.dispatchEvent("WO_RECORD_CHANGED", true);
            this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
        }
    }

    allowPrev() {
        let result = false;
        if (this.domain.workInstructions().queryType == 'workOrder') {
            result = this.domain.workInstructions().selectedWoIndex > 0;
        } else if (this.domain.workInstructions().queryType == 'routing') {
            result = this.domain.workInstructions().selectedRoutingIndex > 0;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.workInstructions().queryType == 'workOrder') {
            if ( this.domain.woListGridData() ) {
                result = (this.domain.workInstructions().selectedWoIndex < (this.domain.woListGridData().length - 1) ? true : false);
            }
        } else if (this.domain.workInstructions().queryType == 'routing') {
            if ( this.domain.workInstructions().routingList ) {
                result = (this.domain.workInstructions().selectedRoutingIndex < (this.domain.workInstructions().routingList.length - 1) ? true : false);
            }
        }
        return result;
    } 
   
}
