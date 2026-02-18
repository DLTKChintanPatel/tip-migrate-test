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
import { workInstructionService } from './workInstruction.service';
import { NotificationService } from "../../common/notification/notification.service";

export class WorkInstructionCommonController extends  BaseComponentController  {

    pnData: GItemMaster;
    pnQueryRouteCode: string;
    private currentSubscribedWorkOrder: string; // Track current WebSocket subscription for cleanup

    //@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;

    constructor(public name: string, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, public workInstructionService: workInstructionService, public notificationService: NotificationService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.activate();
    }
    
    navigateToListTab () {
        // Only block if currently on step order/work instruction page with unsaved changes
        const currentState = this.tipSharedService.navigationService.getCurrentState().name;
        const isOnStepOrderPage = currentState.includes('workordersteprelation') ||
                                  currentState.includes('workinstructionsteprelation');

        if (isOnStepOrderPage && this.isStepOrderOrSpecificInstructionsDirty()) return;

        this.navigate(['/app/workinstruction/workinstructionlist'], {});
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
            default: //, TODO: Fix hlog usage - $log.info( "We somehow have not picked a queryType.");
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
        if (this.tipSharedService.navigationService.getCurrentState().name.includes('/app/workinstruction/workinstructionquery')) {
            return false;
        }
        if (this.domain.workInstructions.queryType == 'routing') {
            if (this.domain.workInstructions.selectedRouting && this.domain.workInstructions.selectedRouting.planNumber) {
                return true;
            } else {
                return false;
            }
        } else {
            if (this.domain.workInstructions.selectedWo) {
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
            if (this.domain.workInstructions.queryType == "routing") {
                this.navigate(['/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionslist'], {});
            } else {
                this.navigate(['/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionslist'], {});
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
            let keysToUpdate = [ "holdStepOrder", "holdStepOrderSub", "auditTrailRevision", "workOrderRevision", "whoModifiedRouting", "dateModifiedRouting", "planApprovalStatus", "changeEventParentWorkOrder", "changeEventNum" ];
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
                "auditTrailRevision":     req.auditTrailRevision,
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
        this.domain.changeCommentsAttachSettings.attachmentGrp = attachGrp ? attachGrp : 0;
    }

    isChangeCommentsDisabled(): boolean {
        let isDisabled: boolean = this.domain.screenIsViewOnly ||
                                  this.domain.workInstructions.selectedWo.planApprovalStatus !== "NEW" ||
                                  this.domain.wiLockState.lockedByOther === true;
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
            this.performSINavigationLockSequence();
            if (this.domain.workInstructions.queryType == 'workOrder' && this.domain.workInstructions.selectedWo?.workOrder) {
                this.performNavigationLockSequence(this.domain.workInstructions.selectedWo.workOrder);
            }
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

    hasWorkOrderLock(): boolean {
      return this.domain.wiLockState.pendingSaveCount > 0;
  }

  isStepOrderOrSpecificInstructionsDirty(): boolean {
      if (this.domain.wiLockState.isStepOrderDirty) {
          this.tipSharedService.messageDialogBoxService.show(
              this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"),
              this.enums.MESSAGE_DIALOG_BOX.OK
          );
          return true; // Blocked
      }
      return false; // Not blocked
  }

  override hasUnsavedChanges(): boolean {
      return this.hasWorkOrderLock();
  }

  override unlockRecordsOnExit(): void {
          this.unlockAndResetState(undefined, true);
  }

  private setLockState(workOrder: string, lockedByOther: boolean): void {
      this.domain.wiLockState.lockedWorkOrder = workOrder;
      this.domain.wiLockState.lockedByOther = lockedByOther;
  }

  private setLockStateWithMessage(lockStatusData: any, workOrder: string, lockedByOther: boolean): void {
      this.domain.wiLockState.recordLockStatusMessage = this.generateRecordLockInfoMessage(lockStatusData);
      this.setLockState(workOrder, lockedByOther);

      const woForCache = this.domain.workInstructions.selectedWo?.workOrder;

      if (lockedByOther && woForCache && !this.domain.wiLockState.lockedWorkOrdersByOthers.includes(woForCache)) {
          this.domain.wiLockState.lockedWorkOrdersByOthers.push(woForCache);
      }
  }

  private clearLockState(): void {
      this.domain.wiLockState.lockedWorkOrder = '';
      this.domain.wiLockState.lockedByOther = false;
      this.domain.wiLockState.recordLockStatusMessage = '';
  }

  clearLockedWorkOrdersCache(): void {
      this.domain.wiLockState.lockedWorkOrdersByOthers = [];
      this.domain.wiSpecInstLockState.lockedWorkOrdersByOthers = [];
  }

  private buildLockParams(workOrder: string): any {
      const params = {
          "businessUnit": this.userData.businessUnit,
          "loginId": this.userData.loginId,
          "lockSN": 0,
          "lockValue": workOrder,
          "moduleCode": this.domain.wiLockModuleCode
      };
      return params;
  }

  private performNavigationLockSequence(newWorkOrder: string): void {
      const previousWO = this.domain.wiLockState.lastWorkOrder;
      if (previousWO && previousWO !== newWorkOrder) {
          this.unlockAndResetState(previousWO);
      }

      this.unsubscribeFromTopic(this.domain.wiLockModuleCode + previousWO + this.userData.businessUnit);
      this.clearLockState();

      if (newWorkOrder) {
          const isInLockedCache = this.domain.wiLockState.lockedWorkOrdersByOthers.includes(newWorkOrder);

          if (isInLockedCache) {
              this.domain.wiLockState.lockedWorkOrder = newWorkOrder;
              this.domain.wiLockState.lockedByOther = true;
              this.domain.wiLockState.recordLockStatusMessage = 'This record is locked by another user.';
              if (this.notificationService) {
                  const topic = this.domain.wiLockModuleCode + newWorkOrder + this.userData.businessUnit;
                  this.manageSubscription(topic, this, this.domain.topicSubscribers, this.notificationService);
              }
          } else {
              this.checkWorkInstructionLockStatus(newWorkOrder);
          }
      }
      this.domain.wiLockState.lastWorkOrder = newWorkOrder;
  }

  private async fetchWorkInstructionLockStatus(workOrder: string): Promise<any> {
      const response = await this.angularDataService.recordLockStatusWithValue(this.buildLockParams(workOrder)).toPromise();
      return response?.body;
  }

  acquireLockAndMarkDirty(
      sectionName: string,
      dirtyFlagGetter: () => boolean,
      dirtyFlagSetter: (value: boolean) => void,
      isDisabled: boolean | (() => boolean),
      onPrepare?: () => void
  ): void {
    const workOrder = this.domain.workInstructions.selectedWo?.workOrder;
    const disabled = typeof isDisabled === 'function' ? isDisabled() : isDisabled;

      if (dirtyFlagGetter() === true ||
      this.domain.screenIsViewOnly ||
      !workOrder ||
      disabled ||
      (this.domain.wiLockState.pendingSaveCount === 0 && this.hasWorkOrderLock())) {return;}

      if (this.domain.wiLockState.pendingSaveCount === 0) {

          this.lockWorkInstruction(workOrder).then(
              lockStatus => {
                  if (lockStatus && lockStatus.lockedBy === this.userData.loginId) {
                      if (onPrepare) {onPrepare();}
                      if (!dirtyFlagGetter()) {
                          this.domain.wiLockState.pendingSaveCount++;
                      }
                      dirtyFlagSetter(true);
                  }
              },
              error => {
                  console.error(`Error acquiring lock for ${sectionName}:`, error);
              }
          );
      } else {
          if (onPrepare) {onPrepare();}
          if (!dirtyFlagGetter()) {
              this.domain.wiLockState.pendingSaveCount++;
          }
          dirtyFlagSetter(true);
      }
  }

  releaseLockAndMarkClean(
      sectionName: string,
      dirtyFlagGetter: () => boolean,
      dirtyFlagSetter: (value: boolean) => void,
      onCleanup?: () => void
  ): void {
      if (dirtyFlagGetter() && this.domain.wiLockState.pendingSaveCount > 0) {
          this.domain.wiLockState.pendingSaveCount--;
        if (this.domain.wiLockState.pendingSaveCount === 0) {
              this.unlockAndResetState();
          }
      }
      dirtyFlagSetter(false);
      if (onCleanup) {onCleanup();}
  }

  lockWorkInstruction(workOrder: string): Promise<any> {

      if (workOrder && workOrder !== '') {
          return this.angularDataService.lockRecordWithValue(this.buildLockParams(workOrder)).toPromise().then(response => {
              const data = response?.body || response;
              if (data) {
                  if (data.success && !data.lockStatus) {
                      data.lockStatus = {
                          lockedBy: this.userData.loginId,
                          lockedInOtherSession: 'F',
                          isLocked: true,
                          lockSn: workOrder,
                          moduleCode: 'WI'
                      };
                  }

                  if (data.lockStatus) {
                      const lockedByOther = data.lockStatus.lockedBy != this.userData.loginId || data.lockStatus.lockedInOtherSession === 'T';
                      const woToSet = (data.lockStatus.lockedBy == this.userData.loginId && data.lockStatus.lockedInOtherSession !== 'T') ? workOrder : '';

                      this.setLockStateWithMessage(data.lockStatus, woToSet, lockedByOther);

                      if (data.lockStatus.lockedBy == this.userData.loginId && data.lockStatus.lockedInOtherSession === 'T') {
                          this.tipSharedService.messageDialogBoxService.show(
                              this.domain.wiLockState.recordLockStatusMessage,
                              this.enums.MESSAGE_DIALOG_BOX.OK
                          );
                      }

                      return data.lockStatus;
                  }
              }
              return null;
          });
      }
      return Promise.resolve(null);
  }


  unlockAndResetState(workOrder?: string, cleanup?: boolean): void {
      let woToUnlock = workOrder || this.domain.workInstructions.selectedWo?.workOrder;

      if (!woToUnlock || woToUnlock == '' || this.domain.wiLockState.lockedWorkOrder == '') {return;}

          this.domain.wiLockState.pendingSaveCount = 0;

          this.domain.dispatchEvent("RESET_ALL_DIRTY_FLAGS");

          this.angularDataService.unLockRecord(this.buildLockParams(woToUnlock), cleanup).subscribe(
              () => {},
              (error) => {
                  console.error('Failed to unlock WI record:', woToUnlock, error);
              }
          );
          if (!this.domain.wiLockState.lockedByOther) {
              this.clearLockState();
          }

          if (this.currentSubscribedWorkOrder === woToUnlock) {
              const topic = this.domain.wiLockModuleCode + woToUnlock + this.userData.businessUnit;
              this.unsubscribeFromTopic(topic);
              this.currentSubscribedWorkOrder = undefined;
          }

  }

  private performSINavigationLockSequence(): void {
      const previousSI = this.domain.wiSpecInstLockState.lastCheckedLockSn;

      // Only unlock if THIS USER has the lock (not if we just checked status)
      if (previousSI && previousSI > 0 && !this.domain.wiSpecInstLockState.lockedByOther) {
          this.unsubscribeFromSpecInstTopic(previousSI);

          const requestBody = {
              businessUnit: this.userData.businessUnit,
              loginId: this.userData.loginId,
              lockSN: previousSI,
              moduleCode: this.domain.wiSpecInstLockModuleCode
          };

          this.angularDataService.unLockRecord(requestBody, false).subscribe(
              () => {},
              (error) => {
                  console.error('Failed to unlock SI record during navigation:', previousSI, error);
              }
          );
      }

      this.domain.clearSpecificInstructionLockState(true);
      this.domain.wiSpecInstLockState.lastCheckedLockSn = this.domain.wiSpecInstLockState.lockedSn;
  }

  sendNotificationWithValue(lockSN: number, lockValue: string, moduleCode: string): void {
      const params = {
          businessUnit: this.userData.businessUnit,
          loginId: this.userData.loginId,
          lockSN: lockSN,
          lockValue: lockValue,
          moduleCode: moduleCode
      };

      this.angularDataService.recordNotify(params).subscribe();
  }

  private cleanupSubscription(topic: string, subscribersArray: any[]): void {
      if (this.notificationService) {
          const index = subscribersArray.findIndex(item => item.topic === topic);
          if (index !== -1) {
              const subscriber = subscribersArray[index];
              this.notificationService.unsubscribe(topic, subscriber.scope);
              subscribersArray.splice(index, 1);
          }
      }
  }

  private unsubscribeFromTopic(topic: string): void {
      this.cleanupSubscription(topic, this.domain.topicSubscribers);
  }

  private unsubscribeFromSpecInstTopic(specInstSn: number): void {
      if (specInstSn > 0) {
          const topic = this.domain.wiSpecInstLockModuleCode + specInstSn + this.userData.businessUnit;
          this.cleanupSubscription(topic, this.domain.wiSpecInstTopicSubscribers);
      }
  }

  async checkWorkInstructionLockStatus(workOrder: string): Promise<void> {

    if(!workOrder || workOrder == ''){return;}

      if (this.currentSubscribedWorkOrder && this.currentSubscribedWorkOrder !== workOrder) {
          const oldTopic = this.domain.wiLockModuleCode + this.currentSubscribedWorkOrder + this.userData.businessUnit;
          this.unsubscribeFromTopic(oldTopic);
      }
      this.currentSubscribedWorkOrder = workOrder;

      try {
          const lockStatus = await this.fetchWorkInstructionLockStatus(workOrder);

          if (lockStatus && lockStatus.isLocked && lockStatus.lockValue === workOrder) {
              const lockedByOther = lockStatus.lockedBy !== this.userData.loginId || lockStatus.lockedInOtherSession === 'T';
              const woToSet = (lockStatus.lockedBy === this.userData.loginId && lockStatus.lockedInOtherSession !== 'T') ? workOrder : '';
              this.setLockStateWithMessage(lockStatus, woToSet, lockedByOther);
          }

          if (this.notificationService) {
              const topic = this.domain.wiLockModuleCode + workOrder + this.userData.businessUnit;

              this.manageSubscription(
                  topic,
                  this,
                  this.domain.topicSubscribers,
                  this.notificationService
              );
          }

      } catch (error) {
          console.error('Error checking lock status:', error);
      }

  }

  generateRecordLockInfoMessage(lockStatus: any): string {
      if (!lockStatus || !lockStatus.isLocked) {
          return '';
      }
      const lockedBy = lockStatus.lockedBy || 'Unknown';
      const lockedByName = lockStatus.lockedByName && lockStatus.lockedByName !== lockStatus.lockedBy && lockStatus.lockedByName !== 'null' && lockStatus.lockedByName !== null ? ` (${lockStatus.lockedByName})` : '';
      return `Locked by: ${lockedBy}${lockedByName} on ${lockStatus.dateLocked ? new Date(lockStatus.dateLocked).toLocaleString() : ''}`;
  }

  /**
   * Verifies lock status before proceeding with critical operation.
   * Use it with await
   EG: if (!await this.verifyLockAndProceed()) return;
   **/
  async verifyLockAndProceed(): Promise<boolean> {
      let workOrder = this.domain.workInstructions.selectedWo?.workOrder;
      if (!workOrder) {
          return false;
      }
      try {
          const lockStatus = await this.fetchWorkInstructionLockStatus(workOrder);
          if (lockStatus && lockStatus.isLocked && lockStatus.lockValue === workOrder) {
              if (lockStatus.lockedBy !== this.userData.loginId || lockStatus.lockedInOtherSession === 'T') {
                  let message = this.generateRecordLockInfoMessage(lockStatus);
                  this.tipSharedService.messageDialogBoxService.show(
                      message,
                      this.enums.MESSAGE_DIALOG_BOX.OK
                  );
                  return false;
              }
          }

          return true;
      } catch (error) {
          console.error('Error verifying lock status:', error);
          this.tipSharedService.messageDialogBoxService.show(
              'Unable to verify lock status. Please try again.',
              this.enums.MESSAGE_DIALOG_BOX.OK
          );
          return false;
      }
  }

  onNotificationArrived(data: any): void {
      // Check for record notifications (lockSn: 0) first
      console.log("Before handleRecordNotificationWI - WI Common", { data });
      if (this.handleRecordNotificationWI(data)) {
          return;
      }

      const currentWorkOrder = this.domain.workInstructions.selectedWo?.workOrder;

      if (!currentWorkOrder || !data.lockValue || data.lockValue !== currentWorkOrder) {return;}

      if (data.isLocked && data.lockedBy != this.userData.loginId) {
          const wasAlreadyLocked = this.domain.wiLockState.lockedByOther;
          this.setLockStateWithMessage(data, '', true);
          // Prevent duplicate lock modals: if modal exists AND we were already locked, skip
          const modalRef = this.tipSharedService.messageDialogBoxService.bsModalRef;
          const isLockModalAlreadyShowing = modalRef && wasAlreadyLocked;

          if (!isLockModalAlreadyShowing) {
              this.tipSharedService.messageDialogBoxService.show(
                  this.domain.wiLockState.recordLockStatusMessage,
                  this.enums.MESSAGE_DIALOG_BOX.OK
              );
          }

      } else if (data.isLocked && data.lockedBy == this.userData.loginId) {

          this.handleRecordLockForSameUserOnNotificationArrived(data, this.domain.wiLockModuleCode, {
              "showPromptIfLockedInOtherSession": true,
              "messageDialogBoxService": this.tipSharedService.messageDialogBoxService,
              "handleLockInOtherSession": () => {
                  this.setLockState('', true);
              },
              "onClickOkInPrompt": () => {
              }
          }, true);
      }

  }

  /**
   * Handle record notifications for Work Instructions (lockSn: 0)
   * Checks both Work Order and Specific Instruction locks
   */
  handleRecordNotificationWI(data: any): boolean {
      if (data && data.lockSn === 0) {
          // Check if it's for the Work Order
          const workOrder = this.domain.workInstructions.header?.workOrder;
          console.log("handleRecordNotificationWI - WO check", {
              lockValue: data.lockValue,
              currentWO: workOrder,
              matches: data.lockValue == workOrder
          });
          if (data.lockValue && data.lockValue == workOrder) {
              console.log("LOCKING Work Order!");
              this.domain.wiLockState.lockedByOther = true;
              this.domain.screenIsViewOnly = true;
              const message = 'Record is locked by ' + (data.lockedBy || 'another user');
              this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
              return true;
          }

          // Check if it's for the Specific Instruction
          const specInstSn = this.domain.workInstructions.specificInstructions?.specInstSn;
          console.log("handleRecordNotificationWI - SI check", {
              lockValue: data.lockValue,
              currentSI: specInstSn,
              matches: data.lockValue == specInstSn
          });
          if (data.lockValue && data.lockValue == specInstSn) {
              console.log("LOCKING Specific Instruction!");
              this.domain.wiSpecInstLockState.lockedByOther = true;
              this.domain.wiSpecInstLockState.lockedSn = specInstSn;
              const message = 'Record is locked by ' + (data.lockedBy || 'another user');
              this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
              return true;
          }

          console.log("No match - returning true (handled but no lock)");
          return true;
      }
      return false;
  }

}
