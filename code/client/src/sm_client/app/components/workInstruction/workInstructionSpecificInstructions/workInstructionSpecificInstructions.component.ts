import { Router, RouterModule } from '@angular/router';
'use strict';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { RouteCodeFindFormComponent  } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import { OperationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { workInstructionSpecificInstructionsService } from "./workInstructionSpecificInstructions.service";
import { WorkInstructionDomain } from "../workInstruction.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { workInstructionService } from "../workInstruction.service";
import { NotificationService } from "../../../common/notification/notification.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { getFirstTinyMCEEditorHtmlElement, removeSpanElementIfRedundant, shouldRemoveSpanElementIfRedundant, showModal } from "../../../utils/htmlComponentUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'work-instruction-specific-instructions',
    templateUrl: './workInstructionSpecificInstructions.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        RouterOutlet,
        RouterLink,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        RouteCodeFindFormComponent,
        OperationFindFormComponent,
        TipAttributeDirectivesModule
    ]
})
export class WorkInstructionSpecificInstructionsComponent extends WorkInstructionCommonController implements OnInit, OnDestroy  {

    displaySpecInstDetail: boolean;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    detailsState: string;
    listState: string;
    customDataCaptureView: any;
    elementsToSuppress: any;
    updatedOpSteps: any;
    findFormParams: any;

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(element: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(element);
    }

    constructor(public workInstructionSpecificinstructionsService: workInstructionSpecificInstructionsService, public workInstructionService: workInstructionService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, private elementRef: ElementRef, public notificationService: NotificationService, protected router: Router) {
        super( 'workInstructionSpecificinstructions', domain, tipSharedService, workInstructionService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }

    ngOnDestroy(): void {
        const specInstSn = this.domain.workInstructions.specificInstructions?.specInstSn;
        this.unlockSpecInstRecordOnExit(specInstSn);
        this.unsubscribeSpecInstRecord(specInstSn);
        this.domain.clearSpecificInstructionLockState(true);
        super.onDestroy();
    }

    onConstructor(): void {
        this.domain.allAttachmentBars = [];
        if ( !this.vari ) {
            this.initLanguage( );
        }

        if (!this.domain.workInstructions.specificInstructionsHeader) {
            this.domain.workInstructions.specificInstructionsHeader = null;
        }

        if (this.displaySpecInstDetail == null) {
            this.displaySpecInstDetail = false;
        }
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.initializeStateVariables();
    }

    navToSpecificInstructions(): void {
        this.navigate([this.detailsState], {});
    }

    //navigation
    prevRecord(): void {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 1 && this.domain.workInstructions.specificInstructionsIndex > 0) {
            this.domain.workInstructions.specificInstructionsIndex--;
            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
        }
    }

    nextRecord(): void {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 1 && this.domain.workInstructions.specificInstructionsIndex < this.domain.workInstructions.specificInstructionList.length - 1) {
            this.domain.workInstructions.specificInstructionsIndex++;
            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
        }
    }

    firstRecord(): void {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 1) {
            this.domain.workInstructions.specificInstructionsIndex = 0;
            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
        }
    }

    lastRecord(): void {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 1) {
            this.domain.workInstructions.specificInstructionsIndex = this.domain.workInstructions.specificInstructionList.length - 1;
            this.setSpecificInstruction(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex]);
        }
    }

    allowFirst(): boolean {
        let result = (this.domain.workInstructions.specificInstructionsIndex > 0 ? true : false);
        // PHASE 4: Disable if recordEdited OR you have a lock (hybrid check)
        if (this.domain.workInstructions.recordEdited == true ||
            (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)) {
            result = false;
        }
        return result;
    }

    allowPrev(): boolean {
        let result = (this.domain.workInstructions.specificInstructionsIndex > 0 ? true : false);
        // PHASE 4: Disable if recordEdited OR you have a lock (hybrid check)
        if (this.domain.workInstructions.recordEdited == true ||
            (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)) {
            result = false;
        }
        return result;
    }

    allowNext(): boolean {
        let result = false;
        if ( this.domain.workInstructions.specificInstructionList ) {
            result =  (this.domain.workInstructions.specificInstructionsIndex < (this.domain.workInstructions.specificInstructionList.length - 1) ? true : false);
        }
        // PHASE 4: Disable if recordEdited OR you have a lock (hybrid check)
        if (this.domain.workInstructions.recordEdited == true ||
            (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)) {
            result = false;
        }
        return result;
    }

    allowLast(): boolean {
        let result = false;
        if ( this.domain.workInstructions.specificInstructionList ) {
            result =  (this.domain.workInstructions.specificInstructionsIndex < (this.domain.workInstructions.specificInstructionList.length - 1) ? true : false);
        }
        // PHASE 4: Disable if recordEdited OR you have a lock (hybrid check)
        if (this.domain.workInstructions.recordEdited == true ||
            (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)) {
            result = false;
        }
        return result;
    }

    setSpecificInstruction(data: any): void {
        this.domain.workInstructions.specificInstructions = this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex];
        this.domain.workInstructions.specificInstructionsHeader = lodash.cloneDeep(this.domain.workInstructions.specificInstructions);
        this.getInstructionText();

        // PHASE 2: Check lock status when navigating to a Specific Instruction
        const specInstSn = this.domain.workInstructions.specificInstructions?.specInstSn;
        this.checkAndSubscribeToLock(specInstSn);

        this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
    }

    cancelChanges(): void {
        // PHASE 2: Unlock the Specific Instruction when cancelling
        this.unlockSpecInstRecord(this.domain.workInstructions.specificInstructions?.specInstSn);

        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.domain.workInstructions.specificInstructionsHeaderText = "";
            this.domain.workInstructions.specificInstructionsHeader = lodash.cloneDeep(this.domain.workInstructions.specificInstructions);
            this.domain.workInstructions.specificInstructionsHeaderText = lodash.cloneDeep(this.domain.workInstructions.specificInstructionsText);
            this.domain.workInstructions.recordEdited = false;
            this.domain.workInstructions.textEdited = false;
            this.displaySpecInstDetail = false;
            this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
        });
    }

    getInstructionText(): any {
        if (this.domain.workInstructions.specificInstructions && this.domain.workInstructions.specificInstructions.specInstMtsn) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.workInstructions.specificInstructions.specInstMtsn,
                "businessUnit": this.domain.workInstructions.specificInstructions.businessUnit
            };

            if (memoTextReqDto.mtsn && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.angularDataService.getMemo(memoTextReqDto).pipe(map(response => response.body))
                    .subscribe(data => {
                        if (data && !this.isNullOrEmpty(data.memoHtml)) {
                            this.domain.workInstructions.recordEdited = false;
                            data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                            this.domain.workInstructions.specificInstructionsText = data.memoHtml;
                            this.domain.workInstructions.specificInstructionsHeaderText = lodash.cloneDeep(this.domain.workInstructions.specificInstructionsText);
                        }
                    });
            } else {
                this.domain.workInstructions.recordEdited = false;
                this.domain.workInstructions.specificInstructionsText = "";
                this.domain.workInstructions.specificInstructionsHeaderText = "";
            }
        }
    }

    createSpecificInstruction(): void {
        this.displaySpecInstDetail = true;
        if (this.domain.workInstructions.queryType == 'routing' || !this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk) {
            this.createSpecInstruction();
        } else {
            this.loadElement();
        }
    }

    createSpecInstruction(): void {
        this.domain.workInstructions.header.workOrder = this.domain.workInstructions.selectedOperationStep.workOrder;
        let params: any = {
            "operationCode":         this.domain.workInstructions.selectedOperationStep ? this.domain.workInstructions.selectedOperationStep.operationCode : null,
            "stepOrder":             this.domain.workInstructions.selectedOperationStep ? this.domain.workInstructions.selectedOperationStep.stepOrder : null,
            "stepOrderSub":          this.domain.workInstructions.selectedOperationStep ? this.domain.workInstructions.selectedOperationStep.stepOrderSub : null,
            "partNumber":            this.domain.workInstructions.header.partNumber ? this.domain.workInstructions.header.partNumber : null,
            "workOrder":             this.domain.workInstructions.header.workOrder ? this.domain.workInstructions.header.workOrder : null,
            "partRevision":          this.domain.workInstructions.header.partRevision  ? this.domain.workInstructions.header.partRevision : null,
            "attachmentGrp":         ( this.domain.workInstructions.specificInstructionsHeader && this.domain.workInstructions.specificInstructionsHeader.attachmentGrp) ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrp : 0,
            "attachmentGrpViewable": ( this.domain.workInstructions.specificInstructionsHeader && this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable) ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable : 0,
            "businessUnit":          this.userData.businessUnit,
            "snSpecInstructionsPk":  0,
            "RStatus":               "A",
            "planNumber":            this.domain.workInstructions.header.planNumber ? this.domain.workInstructions.header.planNumber : null,
            "planRevision":          this.domain.workInstructions.header.planRevision ? this.domain.workInstructions.header.planRevision : null,
            "changeEventNum":        this.domain.workInstructions.selectedWo ? this.domain.workInstructions.selectedWo.changeEventNum : 0,
        };

        this.domain.workInstructions.specificInstructionsHeader = params;
        this.domain.workInstructions.recordEdited = true;
        this.domain.workInstructions.textEdited = true;

        if (this.domain.workInstructions.queryType == 'routing') {
            params = {
                ...params,
                "routeCode":   this.domain.workInstructions.header.routeCode ? this.domain.workInstructions.header.routeCode : null,
                "routeNumber": this.domain.workInstructions.header.routingNumber ? this.domain.workInstructions.header.routingNumber : null
            };
            this.concatenateAllSpecificInstructions();
            this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
            this.navToSpecificInstructions();
        } else {
            this.concatenateSpecificInstructionsForWoSpec().then(() => {
                this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
                this.navToSpecificInstructions();
            });
        }
    }

    loadElement () {
        if (this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 0) {
            let requestDTOs = this.domain.workInstructions.specificInstructionList.map(inst => {
                return {
                    "moduleFk":   inst.snSpecInstructionsPk,
                    "moduleRev":  inst.specInstRev,
                    "moduleName": "SNS",
                    "screenName": "specificInstructions"
                };
            });
            let params = {
                "requestDTOs":  requestDTOs,
                "businessUnit": this.userData.businessUnit
            };
            if (params.requestDTOs && params.requestDTOs.length > 0) {
                // TODO: Fix hlog usage - $log.info("params: ", params);
                this.angularDataService.getAllCustomElementsInBatch(params).pipe(map(response => response.body)).subscribe(data => {
                    // TODO: Fix hlog usage - $log.info("getAllCustomElements: ", data);
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        showModal('#generalWorkInstructionDataWarningModal');
                    } else {
                        this.domain.customDataCaptureView = [];
                        this.elementsToSuppress = [];
                        if (data.responseDTOList && data.responseDTOList.length > 0) {
                            data.responseDTOList.forEach(response => {
                                if (response.elements && response.elements.length > 0) {
                                    response.elements.forEach(element => {
                                        element.embeddedHtml = true;
                                        element.isVisible = true;
                                        element.isReadOnly = true;
                                        this.domain.customDataCaptureView.findIndex(cust => cust.elementId == element.elementId);
                                        if (this.domain.customDataCaptureView.findIndex(cust => cust.elementId == element.elementId) == -1) {
                                            this.domain.customDataCaptureView.push(element);
                                        } else {
                                            this.elementsToSuppress.push({
                                                "elementId":          element.elementId,
                                                "firstInstanceAdded": false
                                            });
                                        }
                                    });
                                }
                            });
                        }
                        this.createSpecInstruction();
                    }
                });
            }
        } else {
            this.createSpecInstruction();
        }
    }

    toggleHeader(): void {
        this.displaySpecInstDetail = !this.displaySpecInstDetail;
    }

    canEditOrDeleteSpecificInstruction(): boolean {
        if (this.domain.wiSpecInstLockState.lockedByOther) {return false;}
        let record = this.domain.workInstructions.specificInstructionsHeader;
        let header = this.domain.workInstructions.header;
        let clonedRecord = this.domain.workInstructions.specificInstructions;
        return !this.domain.screenIsViewOnly && !this.objectIsEmpty(record) && (record.snSpecInstructionsPk == 0
        || (this.domain.workInstructions.queryType == 'routing'
        && clonedRecord.routeCode == header.routeCode && clonedRecord.routeNumber == header.routingNumber)
        || (this.domain.workInstructions.queryType == 'workOrder'
        && (record.workOrder == header.workOrder))
        && (this.domain.workInstructions.selectedOperationStep && ((this.domain.workInstructions.selectedOperationStep.operationStatus == 'W' || this.domain.workInstructions.selectedOperationStep.operationStatus == 'A') && this.domain.canEditCurrentOperationStep)
        && (this.domain.workInstructions.selectedWo && (this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "F" || this.domain.workInstructions.selectedWo.planApprovalStatus != "APPROVED")))
        ) && (this.domain.workInstructions.queryType != 'routing' || !this.domain.workInstructions.selectedRouting ||
        this.domain.workInstructions.selectedRouting.planNumber === 0)
        && this.isEditableBasedOnHoldStep()
        && this.isEditableBasedOnOpStep();
    }

    isEditableBasedOnHoldStep () {
        return this.domain.workInstructions.queryType == 'routing' || (this.domain.workInstructions && !super.isOperationStepOnHold(this.domain.workInstructions.selectedOperationStep));
    }

    isEditableBasedOnOpStep(): boolean {
        return !this.domain.alwEditRouteInspStepOnly || this.domain.allowedOpMethods.includes(lodash.get(this.domain, "workInstructions.selectedOperationStep.launchExternalType", ""));
    }

    isSpecificInstructionCreateDisabled(): boolean {
        // PHASE 4: Disable if recordEdited OR you have a lock OR locked by other (hybrid check)
        return this.domain.workInstructions.recordEdited
                 || this.domain.wiSpecInstLockState.lockedByOther
                 || (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)
                 || this.domain.accessType != 'E'
                 || (this.domain.workInstructions.selectedOperationStep && (this.domain.workInstructions.selectedOperationStep.operationStatus != 'W' && this.domain.workInstructions.selectedOperationStep.operationStatus != null && this.domain.workInstructions.selectedOperationStep.operationStatus != 'A'))
                 || (this.domain.workInstructions.selectedWo && (this.domain.workInstructions.selectedWo.manufacturingPlanRequired == 'T' && this.domain.workInstructions.selectedWo.planApprovalStatus == 'APPROVED'))
                 || (this.domain.workInstructions.specificInstructionsHeader && this.domain.workInstructions.header && (this.domain.workInstructions.specificInstructionsHeader.workOrder && this.domain.workInstructions.specificInstructionsHeader.workOrder === this.domain.workInstructions.header.workOrder && this.domain.workInstructions.queryType != 'routing'))
                 || (this.domain.workInstructions.queryType == 'routing' && this.domain.workInstructions.selectedRouting && this.domain.workInstructions.selectedRouting.planNumber !== 0)
                 || this.hasChangeEventParent()
                 || !this.isEditableBasedOnHoldStep()
                 || !this.isEditableBasedOnOpStep();
    }

    isSpecificInstructionDeleteDisabled(): boolean {
        // PHASE 4: Disable if recordEdited OR you have a lock OR locked by other (hybrid check)
        return this.domain.workInstructions.recordEdited
                 || this.domain.wiSpecInstLockState.lockedByOther
                 || (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)
                 || this.domain.accessType != 'E'
                 || !this.canEditOrDeleteSpecificInstruction()
                 || this.hasChangeEventParent();
    }

    concatenateAllSpecificInstructions(): void {
        let promiseList = this.getTextsForAllInstructions();

        if (promiseList.length) {
            Promise.all(promiseList).then(data => {
                setTimeout(()=>{
                    this.domain.workInstructions.specificInstructionsHeaderText = data.join('\n\n');
                }, 0);
            });
        } else {
            setTimeout(() => {
                this.domain.workInstructions.specificInstructionsHeaderText = "";
            }, 0);
        }
    }

    copyHeaderSpecificInstruction(): void {
        let params = {
            "operationCode":         this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.operationCode : null,
            "stepOrder":             this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.stepOrder : null,
            "stepOrderSub":          this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.stepOrderSub : null,
            "partNumber":            this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.partNumber : null,
            "workOrder":             this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.workOrder : null,
            "partRevision":          this.domain.workInstructions.specificInstructionsHeader  ? this.domain.workInstructions.specificInstructionsHeader.partRevision : null,
            "routeCode":             this.domain.workInstructions.specificInstructionsHeader  ? this.domain.workInstructions.specificInstructionsHeader.routeCode : null,
            "routeNumber":           this.domain.workInstructions.specificInstructionsHeader  ? this.domain.workInstructions.specificInstructionsHeader.routeNumber : null,
            "attachmentGrp":         0,
            "attachmentGrpViewable": 0,
            "businessUnit":          this.userData.businessUnit,
            "snSpecInstructionsPk":  0,
            "RStatus":               "A"
        };
        this.domain.workInstructions.specificInstructionsHeader = params;
        this.domain.workInstructions.specificInstructionsHeaderText = "";
        this.domain.workInstructions.recordEdited = true;

        this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
        this.navToSpecificInstructions();
    }

    saveSpecificInstruction(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.domain.workInstructions.specificInstructionsHeader.whoModified = this.userData.loginId;

            if (this.domain.workInstructions.specificInstructionsHeader.workOrder) {
                this.angularDataService.addMRUEntry('workOrderMRU', this.domain.workInstructions.specificInstructionsHeader.workOrder);
            }
            if (this.domain.workInstructions.specificInstructionsHeader.partNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.domain.workInstructions.specificInstructionsHeader.partNumber);
            }

            let params: any = {
                "isSpecificInstructionDetailUpdated":  true,
                "isSpecificInstructionCommentUpdated": this.domain.workInstructions.textEdited == true ? true : false,
                "specificInstructionCommentText":      this.updateHtml5ToSave(),
                "snSpecificInstruction":               this.domain.workInstructions.specificInstructionsHeader,
                "attachmentGrpList":                   this.domain.attachmentGrpList,
                "visibleAttachmentGrpList":            this.domain.visibleAttachmentGrpList,
            };

            this.angularDataService.saveOrUpdateSpecificInstructionData(params).pipe(map(response => response.body))
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('workInstructionSave: ', data);
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#generalWorkSpecInstructionWarningModal');
                    } else {
                        if (this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk == 0) {
                            this.domain.workInstructions.specificInstructionList = [];
                            this.domain.workInstructions.specificInstructionsIndex = 0;
                            this.domain.workInstructions.specificInstructionList.push(data.snSpecificInstruction);
                            this.domain.workInstructions.specificInstructions = data.snSpecificInstruction;
                            this.domain.workInstructions.specificInstructionsHeader = lodash.cloneDeep(this.domain.workInstructions.specificInstructions);
                            this.domain.dispatchEvent('SAVE_ELEMENT_REL');
                        } else {
                            if (!this.domain.workInstructions.specificInstructionList) {
                                this.domain.workInstructions.specificInstructionList = [];
                                this.domain.workInstructions.specificInstructionsIndex = 0;
                            }
                            this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex] = data.snSpecificInstruction;
                            this.domain.workInstructions.specificInstructions = data.snSpecificInstruction;
                            this.domain.workInstructions.specificInstructionsHeader = lodash.cloneDeep(this.domain.workInstructions.specificInstructions);
                            this.domain.dispatchEvent('SAVE_ELEMENT_REL');
                        }
                        if (data.planApprovalStatus) {
                            this.setWorkOrderApprovalStatus(data.planApprovalStatus);
                        }

                        // PHASE 2: Unlock after successful save, and re-check lock status
                        const specInstSn = this.domain.workInstructions.specificInstructions?.specInstSn;
                        this.checkAndSubscribeToLock(specInstSn);
                        if (this.domain.wiSpecInstLockState.lockedSn === specInstSn) {
                            this.unlockSpecInstRecord(specInstSn);
                        }

                        this.domain.workInstructions.recordEdited = false;
                        this.domain.workInstructions.textEdited = false;
                        //this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
                        if (this.domain.workInstructions) {
                            this.saveOperationStepForChangeEvent();
                        }
                    }
                });
        });
    }

    updateHtml5ToSave(): any {
        let saveHtml: any = "";
        let editorElement = getFirstTinyMCEEditorHtmlElement();//getSummernoteEditorHtmlElement(this.elementRef);

        // Check if editor element exists
        if (!editorElement) {
            // Editor not initialized yet, return existing text or empty string
            return lodash.cloneDeep(this.domain.workInstructions.specificInstructionsHeaderText) || "";
        }

        saveHtml = this.getInstructionHtmlAfterRemovingSpecInstDataSegmentTag(editorElement);
        if (saveHtml == null || saveHtml == "" || !lodash.isString(saveHtml)) {
            saveHtml = lodash.cloneDeep(this.domain.workInstructions.specificInstructionsHeaderText);
        }
        let elements: any = editorElement.getElementsByClassName("customElement");
        let redundantElementIds = [];
        for (let i = 0; i < elements.length; i++) {
            if (elements[i].id != 0) {
                saveHtml = saveHtml.replace( elements[i].innerHTML, "" );
                if(shouldRemoveSpanElementIfRedundant(elements[i].id, redundantElementIds, this.domain.customDataCaptureView)) {
                    saveHtml = removeSpanElementIfRedundant(saveHtml, elements[i].id);
                    continue;
                }
                let wrapped = $("<div>" + saveHtml + "</div>");
                wrapped.find('div.atchbar').remove();
                wrapped.find('div#cdc-' + elements[i].id).remove();
                wrapped.find('div#tle-' + elements[i].id).remove();
                redundantElementIds.push(elements[i].id);
                saveHtml  = wrapped.html();
            }
        }
        // remove comment tags from the html string
        saveHtml = saveHtml.replace(/<!--.*?-->/g, "");
        // remove unnecesary white spaces between the tags
        saveHtml = saveHtml.replace(/>[\s]*(&|<)/g, ">$1");
        saveHtml = this.removeDeleteButtonFromSpecInst(saveHtml);

        // Remove invalid dotted border space holder
        while (saveHtml.includes('<span style="padding-top:12px"')) {
            //only a single span with the custom element id will be saved in db
            // all other html elements need to be cleared before saving, they will be added on runtime while rendering the instructon
            let startIdx = saveHtml.indexOf('<span style="padding-top:12px"');
            //closing tags of tipquai
            let closingString = "</tipqaui></span></span></span></span>";
            let endIdx = saveHtml.substring(startIdx).indexOf(closingString);
            saveHtml = saveHtml.replace(saveHtml.substring(startIdx, startIdx + endIdx + closingString.length), "");
        }

        return saveHtml;
    }

    generalWorkSpecInstructionWarningModalClickOK(): void {
        if (this.warningMessage == this.vari[0].PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING) {
            setTimeout(()=> {
                $('#workInstructionSpecificInstructionRouteCode').focus();
            }, 200);
        }
    }

    deleteSpecificInstruction(): void {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.requestServerToDeleteSpecificInstruction();
            }
        });
    }

    requestServerToDeleteSpecificInstruction(): void {
        // Save the specInstSn before delete (needed for unlock)
        const deletedSpecInstSn = this.domain.workInstructions.specificInstructions?.specInstSn;

        let params = {
            "specInstructions": this.domain.workInstructions.specificInstructions,
        };
        this.angularDataService.deletespecificinstructiondata(params).pipe(map(response => response.body))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('workInstructiondelete: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#generalWorkSpecInstructionWarningModal');
                } else {
                    // Record was deleted - unlock and send notification to other users
                    if (deletedSpecInstSn && deletedSpecInstSn > 0) {
                        this.unlockSpecInstRecordOnExit(deletedSpecInstSn);

                        // Send notification to other users viewing this record
                        setTimeout(() => {
                            const notifyParams = {
                                businessUnit: this.userData.businessUnit,
                                loginId: this.userData.loginId,
                                lockSN: 0,
                                lockValue: deletedSpecInstSn.toString(),
                                moduleCode: this.domain.wiSpecInstLockModuleCode
                            };
                            this.angularDataService.recordNotify(notifyParams).subscribe();
                        }, 500);
                    }

                    //After deleting wo specific instruction, non wo specific instructions should be fetched.
                    this.getSpecificInstructionList(this.domain.workInstructions.selectedOperationStep);
                }
            });

        this.domain.workInstructions.recordEdited = false;
        this.domain.workInstructions.textEdited = false;
    }

    openPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows: any[]): void {
        if (partNumberSelectedRows.length > 0) {
            this.domain.workInstructions.specificInstructionsHeader.partNumber = partNumberSelectedRows[0].partNumber;
        }
    }

    openOperationFindForm(): void {
        this.findFormParams =  {
            "appliesTo": [ "APPLIES_TO_ROUTING" ],
        }
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectOperationFind(selectRow: any[]): void {
        this.domain.workInstructions.specificInstructionsHeader.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm(): void {
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectWorkOrderFind(selectedRow: any): void {
        this.domain.workInstructions.specificInstructionsHeader.workOrder = selectedRow.workOrder;
    }

    openRouteCodeFindForm(): void {
        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(selectedRow: any): void {
        this.domain.workInstructions.specificInstructionsHeader.routeCode = selectedRow.routeCode;
        this.domain.workInstructions.specificInstructionsHeader.routeNumber = selectedRow.routeNumber;
    }

    initializeStateVariables(): void {
        if (this.tipSharedService.navigationService.getCurrentState().name.includes("/app/workinstruction/workinstructionsteprelation")) {
            this.listState = "/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionslist";
            this.detailsState = "/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionsdata";
        } else {
            this.listState = "/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionslist";
            this.detailsState = "/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionsdata";
        }
    }

    getRouterLink(state: string): string[] {
        // Convert UI-Router state names to Angular Router paths
        const statePath = state.replace(/^app\./, '/').replace(/\./g, '/');
        return [statePath];
    }

    saveOperationStepForChangeEvent(): void {
        this.updatedOpSteps = [];
        this.domain.workInstructions.selectedOperationStep.changeEventNum = this.domain.workInstructions.selectedWo.changeEventNum;
        this.updatedOpSteps.push(this.domain.workInstructions.selectedOperationStep);
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "isNew":                false,
            "workOrderRecord":      this.convertDatesForServer(lodash.cloneDeep(this.domain.workInstructions.selectedWo)),
            "woOperationStepsList": this.updatedOpSteps,
            "skipSpecificRouting":  true,
        };
        params.workOrderRecord.workOrderRevision = -1;
        this.angularDataService.saveOrUpdateWorkOrderData(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.workInstructions.opListGridData = data.woOperationStepsList;
                    this.postWorkOrderUpdate(data.workOrder);
                    if (data.workOrder && data.workOrder.planApprovalStatus) {
                        this.setWorkOrderApprovalStatus(data.workOrder.planApprovalStatus);
                    }
                }
            });
    }

    convertDatesForServer(elem: any): any {
        let newElem = lodash.cloneDeep(elem);
        if (newElem.adddate) {
            newElem.adddate = dateToFrmtDate(newElem.adddate);
        }
        if (newElem.jobdate) {
            newElem.jobdate = dateToFrmtDate(newElem.jobdate);
        }
        if (newElem.schCompleteDate) {
            newElem.schCompleteDate = dateToFrmtDate(newElem.schCompleteDate);
        }
        if (newElem.configEffDate) {
            newElem.configEffDate = dateToFrmtDate(newElem.configEffDate);
        }
        if (newElem.dateModifiedRouting) {
            newElem.dateModifiedRouting = dateToFrmtDate(newElem.dateModifiedRouting);
        }
        if (newElem.hostLastImportDate) {
            newElem.hostLastImportDate = dateToFrmtDate(newElem.hostLastImportDate);
        }
        return newElem;
    }

    convertDates(elem: any): void {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = new Date(elem.dateModifiedRouting);
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    updateWorkOrder(): void {
        if (this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.workOrder) {
            let params = {
                "workOrder":    this.domain.workInstructions.selectedWo.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.getWorkOrder(params).pipe(map(response => response.body)).subscribe(data => {
                if (data.workOrder) {
                    this.postWorkOrderUpdate(data.workOrder);
                }
            });
        }
    }

    postWorkOrderUpdate(workOrder: any): void {
        if (this.domain.current?.gridResults && this.domain.current.gridResults.length > this.domain.current.recordIndex) {
            this.domain.current.gridResults[this.domain.current.recordIndex] = workOrder;
        }
        let manufacturingPlanRequired = lodash.cloneDeep(this.domain.workInstructions.selectedWo.manufacturingPlanRequired);
        this.domain.workInstructions.selectedWo = workOrder;
        this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
        this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
        this.domain.workInstructions.selectedWo.manufacturingPlanRequired = manufacturingPlanRequired;
        this.convertDates(this.domain.workInstructions.selectedWo);
        if (this.domain.workInstructions.workOrderList) {
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
        }
    }

    getConcatSeparator(): string {
        return "<p style=\"margin-bottom:11px;\"><span style=\"font-family:'Open Sans',sans-serif;color:#000000;font-size:14px;\">*************************************************</span></p>";
    }

    suppressElementIfNeeded(text: any): any {
        if (this.elementsToSuppress && this.elementsToSuppress.length > 0) {
            this.elementsToSuppress.forEach(element => {
                if (this.textIncludesElement(text, element.elementId)) {
                    if (element.firstInstanceAdded) {
                        text = text.replace(this.getHtmlToRemove(element.elementId), "");
                    } else {
                        element.firstInstanceAdded = true;
                    }
                }
            });
        }
        return text;
    }

    textIncludesElement(text: string, elementId: string): boolean {
        return text.includes('id="' + elementId + '"');
    }

    getHtmlToRemove(elementId: string): string {
        return '<span id="' + elementId + '" class="customElement" contenteditable="false" ng-model="input"></span>';
    }

    concatenateSpecificInstructionsForWoSpec(): Promise<void> {
        let promiseList = this.getTextsForAllInstructions();

        return new Promise<void>((resolve) => {
            if (promiseList.length) {
                Promise.all(promiseList).then(data => {
                    this.domain.workInstructions.specificInstructionsHeaderText = data.join(this.getConcatSeparator());
                    setTimeout(()=> {
                    }, 10);
                    resolve();
                });
            } else {
                this.domain.workInstructions.specificInstructionsHeaderText = "";
                resolve();
            }
        });
    }

    getTextsForAllInstructions(): any[] {
        let promiseList = [];
        if (this.domain.workInstructions.specificInstructionList) {
            this.domain.workInstructions.specificInstructionList.forEach(instruction => {
                if (instruction.specInstMtsn && instruction.specInstMtsn != 0 ) {
                    let memoTextReqDto = {
                        "moduleType":   "SN",
                        "rStatus":      "A",
                        "mtsn":         instruction.specInstMtsn,
                        "businessUnit": instruction.businessUnit
                    };
                    let newPromise: any = firstValueFrom(this.angularDataService.getMemo(memoTextReqDto).pipe(map(response => response.body)))
                        .then(data => {
                            if (data.memoHtml) {
                                return this.domain.workInstructions.queryType == 'routing' ?
                                    data.memoHtml : this.suppressElementIfNeeded(data.memoHtml);
                            } else {
                                return "";
                            }
                        });
                    promiseList.push(newPromise);
                }
            });
        }

        return promiseList;
    }
    getInstructionHtmlAfterRemovingSpecInstDataSegmentTag(editorElement: any): any {
        // Safety check: return empty string if editorElement is null/undefined
        if (!editorElement) {
            return "";
        }

        let editorElementCopy = $(editorElement).clone(true);
        if ($(editorElementCopy).find('spec-inst-with-ds-element').length > 0) {
            $(editorElementCopy).find('spec-inst-with-ds-element').remove();
        }
        $(editorElementCopy).removeClass('specInstWithDataSegments');

        // Safety check: return empty string if clone failed
        return editorElementCopy[0]?.innerHTML || "";
    }

    // ========== PHASE 1: Lock Infrastructure Methods ==========
    // These methods handle Specific Instruction locking (MODULE_NAME.SN)
    // Independent from Work Order locks (MODULE_NAME.WO)

    /**
     * Check lock status and subscribe to notifications for a Specific Instruction
     */
    checkAndSubscribeToLock(specInstSn: number): void {
        if (!specInstSn || specInstSn <= 0) {
            return;
        }

        if (specInstSn !== this.domain.wiSpecInstLockState.lastCheckedLockSn) {
            this.cleanupSpecInstSubscriptions();
            this.lockStatusCheckForSpecInst(specInstSn);
            this.domain.wiSpecInstLockState.lastCheckedLockSn = specInstSn;
        } else if (this.domain.wiSpecInstLockState.lockedByOther) {
            // Already know it's locked by other, no need to check again
            return;
        }
    }

    /**
     * Check if Specific Instruction is locked by another user
     */
    private lockStatusCheckForSpecInst(specInstSn: number): void {
        const params = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            lockSN: specInstSn,
            moduleCode: this.domain.wiSpecInstLockModuleCode
        };

        this.angularDataService.recordLockStatus(params).pipe(map(response => response.body)).subscribe(
            (data: any) => {
                if (data) {
                    // Check if locked by another user OR same user in different session
                    const isLockedByOther = data.isLocked && (data.lockedBy != this.userData.loginId || data.lockedInOtherSession === 'T');

                    if (isLockedByOther) {
                        this.domain.wiSpecInstLockState.lockedSn = specInstSn;
                        this.domain.wiSpecInstLockState.lockedByOther = true;
                        this.domain.wiSpecInstLockState.recordLockStatusMessage =
                            this.generateRecordLockInfoMessage(data);

                        this.tipSharedService.messageDialogBoxService.show(
                            this.domain.wiSpecInstLockState.recordLockStatusMessage,
                            this.enums.MESSAGE_DIALOG_BOX.OK
                        );
                    } else if (!data.isLocked) {
                        this.domain.clearSpecificInstructionLockState(true);  // Reset lastCheckedLockSn too
                    }

                    const topic = this.domain.wiSpecInstLockModuleCode + specInstSn + this.userData.businessUnit;
                    this.manageSubscriptionForSpecInst(topic);
                }
            }
        );
    }

    /**
     * Manage WebSocket subscription for Specific Instruction lock notifications
     */
    private manageSubscriptionForSpecInst(topic: string): void {
        if (!topic) {
            return;
        }

        let index = this.domain.wiSpecInstTopicSubscribers.findIndex(item => item.topic === topic);
        if (index != -1) {
            this.notificationService.unsubscribe(this.domain.wiSpecInstTopicSubscribers[index].topic, this.domain.wiSpecInstTopicSubscribers[index].scope);
            this.domain.wiSpecInstTopicSubscribers.splice(index, 1);
        }
        this.domain.wiSpecInstTopicSubscribers.push({ topic, scope: this });
        this.notificationService.subscribe(topic, this);
    }

    /**
     * Clean up all Specific Instruction subscriptions
     */
    private cleanupSpecInstSubscriptions(): void {
        while (this.domain.wiSpecInstTopicSubscribers.length > 0) {
            const sub = this.domain.wiSpecInstTopicSubscribers.pop();
            this.notificationService.unsubscribe(sub.topic, sub.scope);
        }
    }

    /**
     * Handle WebSocket notifications for Specific Instruction locks
     */
    onNotificationArrived(data: any, topic?: string, domain?: any): void {
        if (topic && topic.startsWith(this.domain.wiSpecInstLockModuleCode)) {
            try {
                if (data) {
                    const specInstSn = this.domain.workInstructions.specificInstructions?.specInstSn;

                    // Use helper method to handle record notifications
                    console.log("Before handleRecordNotificationWI - WI SI Parent", { data, specInstSn });
                    if (this.handleRecordNotificationWI(data)) {
                        return;
                    }

                    if (data.isLocked && data.lockedBy != this.userData.loginId) {
                        // Different user locked it - set lock state and show message
                        this.domain.wiSpecInstLockState.lockedSn = specInstSn;
                        this.domain.wiSpecInstLockState.lockedByOther = true;
                        let warningMessage = this.generateRecordLockInfoMessage(data);
                        this.domain.wiSpecInstLockState.recordLockStatusMessage = warningMessage;

                        this.tipSharedService.messageDialogBoxService.show(
                            warningMessage,
                            this.enums.MESSAGE_DIALOG_BOX.OK
                        );
                    } else if (data.isLocked && data.lockedBy === this.userData.loginId && !data.lockedInOtherSession) {
                        // Same user, but lockedInOtherSession is null - verify via API call
                        this.lockStatusCheckForSpecInst(specInstSn);
                    }
                }
            } catch (error) {
                console.error('Error handling SI notification:', error);
            }
        } else {
            // Not a Specific Instruction topic, delegate to parent (only pass data)
            super.onNotificationArrived(data);
        }
    }

    /**
     * Lock a Specific Instruction record
     */
    lockSpecInstRecord(specInstSn: number): void {
        if (!specInstSn ||
            specInstSn <= 0 ||
            this.domain.wiSpecInstLockState.lockedSn === specInstSn ||
            this.domain.wiSpecInstLockState.lockedByOther) {
            return;
        }

        const requestBody = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            lockSN: specInstSn,
            moduleCode: this.domain.wiSpecInstLockModuleCode
        };

        this.angularDataService.lockRecord(requestBody).subscribe(
            (response: any) => {
                if (response && response.body) {
                    this.domain.wiSpecInstLockState.lockedSn = specInstSn;
                    // NOTE: In Phase 1, we don't change recordEdited yet
                }
            },
            (error) => {
                console.error('Failed to lock SI record:', specInstSn, error);
            }
        );
    }

    /**
     * Unlock a Specific Instruction record
     */
    unlockSpecInstRecord(specInstSn: number): void {
        if (!specInstSn ||
            specInstSn <= 0 ||
            this.domain.wiSpecInstLockState.lockedSn !== specInstSn) {
            return;
        }

        const requestBody = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            lockSN: specInstSn,
            moduleCode: this.domain.wiSpecInstLockModuleCode
        };

        this.angularDataService.unLockRecord(requestBody, false).subscribe(
            (response: any) => {
                this.domain.clearSpecificInstructionLockState();
                // NOTE: In Phase 1, we don't change recordEdited yet
            },
            (error) => {
                console.error('Failed to unlock SI record:', specInstSn, error);
            }
        );
    }

    /**
     * Unlock Specific Instruction record on component exit
     */
    unlockSpecInstRecordOnExit(specInstSn: number): void {
        if (!specInstSn ||
            specInstSn <= 0 ||
            this.domain.wiSpecInstLockState.lockedSn !== specInstSn) {
            return;
        }

        const requestBody = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            lockSN: specInstSn,
            moduleCode: this.domain.wiSpecInstLockModuleCode
        };

        this.angularDataService.unLockRecord(requestBody, true).subscribe(
            (response: any) => {
                this.domain.clearSpecificInstructionLockState(true);
            },
            (error) => {
                console.error('Failed to unlock SI record on exit:', specInstSn, error);
            }
        );
    }

    /**
     * Unsubscribe from Specific Instruction notifications
     */
    unsubscribeSpecInstRecord(specInstSn: number): void {
        if (!specInstSn || specInstSn <= 0) {
            return;
        }
        const topic = this.domain.wiSpecInstLockModuleCode + specInstSn + this.userData.businessUnit;
        this.notificationService.unsubscribe(topic, this);
        this.cleanupSpecInstSubscriptions();
    }
}
