import { Router } from '@angular/router';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { Component, ElementRef, OnDestroy, OnInit, signal, effect, viewChild, ChangeDetectionStrategy } from "@angular/core";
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
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'work-instruction-specific-instructions',
    templateUrl: './workInstructionSpecificInstructions.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        RouterOutlet,
        RouterLink,
        RouterLinkActive,
        FormsModule,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        RouteCodeFindFormComponent,
        OperationFindFormComponent,
        TipAttributeDirectivesModule
    ]
})
export class WorkInstructionSpecificInstructionsComponent extends WorkInstructionCommonController implements OnInit, OnDestroy  {

    displaySpecInstDetail = signal<boolean>(false);
    partNumberMRUValues = signal<string[]>([]);
    workOrderMRUValues = signal<string[]>([]);
    detailsState = signal<string>('');
    listState = signal<string>('');
    customDataCaptureView = signal<any>(null);
    elementsToSuppress = signal<any>(null);
    updatedOpSteps = signal<any>(null);
    findFormParams = signal<any>(null);

    // Lazy-loaded find forms
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormRef = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormRef = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormRef = viewChild<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);

    constructor(public workInstructionSpecificinstructionsService: workInstructionSpecificInstructionsService, public workInstructionService: workInstructionService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, public notificationService: NotificationService, private elementRef: ElementRef, protected router: Router) {
        super( 'workInstructionSpecificinstructions', domain, tipSharedService, workInstructionService, notificationService, router);

        // Effects for lazy-loaded components
        effect(() => { const comp = this.workOrderFindFormRef(); if (comp) this.workOrderFindForm.componentSetter(comp); });
        effect(() => { const comp = this.partNumberFindFormRef(); if (comp) this.partNumberFindForm.componentSetter(comp); });
        effect(() => { const comp = this.operationFindFormRef(); if (comp) this.operationFindForm.componentSetter(comp); });
        effect(() => { const comp = this.routeCodeFindFormRef(); if (comp) this.routeCodeFindForm.componentSetter(comp); });
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }

    ngOnDestroy(): void {
        const specInstSn = this.domain.workInstructions().specificInstructions?.specInstSn;
        this.unlockSpecInstRecordOnExit(specInstSn);
        this.unsubscribeSpecInstRecord(specInstSn);
        this.domain.clearSpecificInstructionLockState(true);
        super.onDestroy();
    }

    onConstructor(): void {
        this.domain.allAttachmentBars = [];

        if (!this.domain.workInstructions().specificInstructionsHeader) {
            this.domain.workInstructions.update(wi => {
            wi.specificInstructionsHeader = null;
            return wi;
        });
        }

        this.displaySpecInstDetail.set(false);
        this.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
        this.workOrderMRUValues.set(this.angularDataService.getMRUList("workOrderMRU"));
        this.initializeStateVariables();
    }

    navToSpecificInstructions(): void {
        this.navigate([this.detailsState()], {});
    }

    //navigation
    prevRecord(): void {
        const wi = this.domain.workInstructions();
        if (wi.specificInstructionList && wi.specificInstructionList.length > 1 && wi.specificInstructionsIndex > 0) {
            this.domain.workInstructions.update(w => {
                w.specificInstructionsIndex--;
                return w;
            });
            const newIndex = this.domain.workInstructions().specificInstructionsIndex;
            this.setSpecificInstruction(this.domain.workInstructions().specificInstructionList[newIndex]);
        }
    }

    nextRecord(): void {
        const wi = this.domain.workInstructions();
        if (wi.specificInstructionList && wi.specificInstructionList.length > 1 && wi.specificInstructionsIndex < wi.specificInstructionList.length - 1) {
            this.domain.workInstructions.update(w => {
                w.specificInstructionsIndex++;
                return w;
            });
            const newIndex = this.domain.workInstructions().specificInstructionsIndex;
            this.setSpecificInstruction(this.domain.workInstructions().specificInstructionList[newIndex]);
        }
    }

    firstRecord(): void {
        const wi = this.domain.workInstructions();
        if (wi.specificInstructionList && wi.specificInstructionList.length > 1) {
            this.domain.workInstructions.update(w => {
                w.specificInstructionsIndex = 0;
                return w;
            });
            this.setSpecificInstruction(this.domain.workInstructions().specificInstructionList[0]);
        }
    }

    lastRecord(): void {
        const wi = this.domain.workInstructions();
        if (wi.specificInstructionList && wi.specificInstructionList.length > 1) {
            const lastIndex = wi.specificInstructionList.length - 1;
            this.domain.workInstructions.update(w => {
                w.specificInstructionsIndex = lastIndex;
                return w;
            });
            this.setSpecificInstruction(wi.specificInstructionList[lastIndex]);
        }
    }

    allowFirst(): boolean {
        const wi = this.domain.workInstructions();
        let result = (wi.specificInstructionsIndex > 0 ? true : false);
        // Disable if recordEdited OR you have a lock (hybrid check)
        if (wi.recordEdited == true ||
            (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)) {
            result = false;
        }
        return result;
    }

    allowPrev(): boolean {
        const wi = this.domain.workInstructions();
        let result = (wi.specificInstructionsIndex > 0 ? true : false);
        // Disable if recordEdited OR you have a lock (hybrid check)
        if (wi.recordEdited == true ||
            (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)) {
            result = false;
        }
        return result;
    }

    allowNext(): boolean {
        let result = false;
        const wi = this.domain.workInstructions();
        if ( wi.specificInstructionList ) {
            result =  (wi.specificInstructionsIndex < (wi.specificInstructionList.length - 1) ? true : false);
        }
        // Disable if recordEdited OR you have a lock (hybrid check)
        if (wi.recordEdited == true ||
            (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)) {
            result = false;
        }
        return result;
    }

    allowLast(): boolean {
        let result = false;
        const wi = this.domain.workInstructions();
        if ( wi.specificInstructionList ) {
            result =  (wi.specificInstructionsIndex < (wi.specificInstructionList.length - 1) ? true : false);
        }
        // Disable if recordEdited OR you have a lock (hybrid check)
        if (wi.recordEdited == true ||
            (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)) {
            result = false;
        }
        return result;
    }

    setSpecificInstruction(data: any): void {
        const wi = this.domain.workInstructions();
        this.domain.workInstructions.update(w => {
            w.specificInstructions = w.specificInstructionList[w.specificInstructionsIndex];
            w.specificInstructionsHeader = lodash.cloneDeep(w.specificInstructions);
            return w;
        });
        this.getInstructionText();

        // Check lock status when navigating to a Specific Instruction
        const specInstSn = this.domain.workInstructions().specificInstructions?.specInstSn;
        this.checkAndSubscribeToLock(specInstSn);

        this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
    }

    cancelChanges(): void {
        // Unlock the Specific Instruction when cancelling
        this.unlockSpecInstRecord(this.domain.workInstructions().specificInstructions?.specInstSn);

        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.domain.workInstructions.update(wi => {
                wi.specificInstructionsHeaderText = "";
                wi.specificInstructionsHeader = lodash.cloneDeep(wi.specificInstructions);
                wi.specificInstructionsHeaderText = lodash.cloneDeep(wi.specificInstructionsText);
                wi.recordEdited = false;
                wi.textEdited = false;
                return wi;
            });
            this.displaySpecInstDetail.set(false);
            this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
        });
    }

    getInstructionText(): any {
        const wi = this.domain.workInstructions();
        if (wi.specificInstructions && wi.specificInstructions.specInstMtsn) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         wi.specificInstructions.specInstMtsn,
                "businessUnit": wi.specificInstructions.businessUnit
            };

            if (memoTextReqDto.mtsn && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.angularDataService.getMemo(memoTextReqDto).pipe(map(response => response.body))
                    .subscribe(data => {
                        if (data && !this.isNullOrEmpty(data.memoHtml)) {
                            data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                            this.domain.workInstructions.update(w => {
                                w.recordEdited = false;
                                w.specificInstructionsText = data.memoHtml;
                                w.specificInstructionsHeaderText = lodash.cloneDeep(w.specificInstructionsText);
                                return w;
                            });
                        }
                    });
            } else {
                this.domain.workInstructions.update(w => {
                    w.recordEdited = false;
                    w.specificInstructionsText = "";
                    w.specificInstructionsHeaderText = "";
                    return w;
                });
            }
        }
    }

    createSpecificInstruction(): void {
        this.displaySpecInstDetail.set(true);
        const wi = this.domain.workInstructions();
        if (wi.queryType == 'routing' || !wi.specificInstructionsHeader.snSpecInstructionsPk) {
            this.createSpecInstruction();
        } else {
            this.loadElement();
        }
    }

    createSpecInstruction(): void {
        const wi = this.domain.workInstructions();
        this.domain.workInstructions.update(w => {
            w.header.workOrder = w.selectedOperationStep ? w.selectedOperationStep.workOrder : null;
            return w;
        });
        let params: any = {
            "operationCode":         wi.selectedOperationStep ? wi.selectedOperationStep.operationCode : null,
            "stepOrder":             wi.selectedOperationStep ? wi.selectedOperationStep.stepOrder : null,
            "stepOrderSub":          wi.selectedOperationStep ? wi.selectedOperationStep.stepOrderSub : null,
            "partNumber":            wi.header.partNumber ? wi.header.partNumber : null,
            "workOrder":             wi.header.workOrder ? wi.header.workOrder : null,
            "partRevision":          wi.header.partRevision  ? wi.header.partRevision : null,
            "attachmentGrp":         ( wi.specificInstructionsHeader && wi.specificInstructionsHeader.attachmentGrp) ? wi.specificInstructionsHeader.attachmentGrp : 0,
            "attachmentGrpViewable": ( wi.specificInstructionsHeader && wi.specificInstructionsHeader.attachmentGrpViewable) ? wi.specificInstructionsHeader.attachmentGrpViewable : 0,
            "businessUnit":          this.userData.businessUnit,
            "snSpecInstructionsPk":  0,
            "RStatus":               "A",
            "planNumber":            wi.header.planNumber ? wi.header.planNumber : null,
            "planRevision":          wi.header.planRevision ? wi.header.planRevision : null,
            "changeEventNum":        wi.selectedWo ? wi.selectedWo.changeEventNum : 0,
        };

        this.domain.workInstructions.update(w => {
            w.specificInstructionsHeader = params;
            w.recordEdited = true;
            w.textEdited = true;
            return w;
        });

        if (wi.queryType == 'routing') {
            params = {
                ...params,
                "routeCode":   wi.header.routeCode ? wi.header.routeCode : null,
                "routeNumber": wi.header.routingNumber ? wi.header.routingNumber : null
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
        const wi = this.domain.workInstructions();
        if (wi.specificInstructionList && wi.specificInstructionList.length > 0) {
            let requestDTOs = wi.specificInstructionList.map(inst => {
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
                this.angularDataService.getAllCustomElementsInBatch(params).pipe(map(response => response.body)).subscribe(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                        showModal('#generalWorkInstructionDataWarningModal');
                    } else {
                        this.domain.customDataCaptureView = [];
                        this.elementsToSuppress.set([]);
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
                                            const currentElements = this.elementsToSuppress();
                                            this.elementsToSuppress.set([...currentElements, {
                                                "elementId":          element.elementId,
                                                "firstInstanceAdded": false
                                            }]);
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
        this.displaySpecInstDetail.set(!this.displaySpecInstDetail());
    }

    canEditOrDeleteSpecificInstruction(): boolean {
        const wi = this.domain.workInstructions();
        let record = wi.specificInstructionsHeader;
        let header = wi.header;
        let clonedRecord = wi.specificInstructions;
        return !this.domain.screenIsViewOnly() && !this.objectIsEmpty(record) && (record.snSpecInstructionsPk == 0
        || (wi.queryType == 'routing'
        && clonedRecord.routeCode == header.routeCode && clonedRecord.routeNumber == header.routingNumber)
        || (wi.queryType == 'workOrder'
        && (record.workOrder == header.workOrder))
        && (wi.selectedOperationStep && ((wi.selectedOperationStep.operationStatus == 'W' || wi.selectedOperationStep.operationStatus == 'A') && this.domain.canEditCurrentOperationStep)
        && (wi.selectedWo && (wi.selectedWo.manufacturingPlanRequired == "F" || wi.selectedWo.planApprovalStatus != "APPROVED")))
        ) && (wi.queryType != 'routing' || !wi.selectedRouting ||
        wi.selectedRouting.planNumber === 0)
        && this.isEditableBasedOnHoldStep()
        && this.isEditableBasedOnOpStep();
    }

    isEditableBasedOnHoldStep () {
        const wi = this.domain.workInstructions();
        return wi.queryType == 'routing' || (wi && !super.isOperationStepOnHold(wi.selectedOperationStep));
    }

    isEditableBasedOnOpStep(): boolean {
        return !this.domain.alwEditRouteInspStepOnly() || this.domain.allowedOpMethods.includes(lodash.get(this.domain.workInstructions(), "selectedOperationStep.launchExternalType", ""));
    }

    isSpecificInstructionCreateDisabled(): boolean {
        const wi = this.domain.workInstructions();
        // Disable if recordEdited OR you have a lock OR locked by other (hybrid check)
        return wi.recordEdited
                 || this.domain.wiSpecInstLockState.lockedByOther
                 || (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)
                 || this.domain.accessType() != 'E'
                 || (wi.selectedOperationStep && (wi.selectedOperationStep.operationStatus != 'W' && wi.selectedOperationStep.operationStatus != null && wi.selectedOperationStep.operationStatus != 'A'))
                 || (wi.selectedWo && (wi.selectedWo.manufacturingPlanRequired == 'T' && wi.selectedWo.planApprovalStatus == 'APPROVED'))
                 || (wi.specificInstructionsHeader && wi.header && (wi.specificInstructionsHeader.workOrder && wi.specificInstructionsHeader.workOrder === wi.header.workOrder && wi.queryType != 'routing'))
                 || (wi.queryType == 'routing' && wi.selectedRouting && wi.selectedRouting.planNumber !== 0)
                 || this.hasChangeEventParent()
                 || !this.isEditableBasedOnHoldStep()
                 || !this.isEditableBasedOnOpStep();
    }

    isSpecificInstructionDeleteDisabled(): boolean {
        // Disable if recordEdited OR you have a lock OR locked by other (hybrid check)
        return this.domain.workInstructions().recordEdited
                 || this.domain.wiSpecInstLockState.lockedByOther
                 || (this.domain.wiSpecInstLockState.lockedSn > 0 && !this.domain.wiSpecInstLockState.lockedByOther)
                 || this.domain.accessType() != 'E'
                 || !this.canEditOrDeleteSpecificInstruction()
                 || this.hasChangeEventParent();
    }

    concatenateAllSpecificInstructions(): void {
        let promiseList = this.getTextsForAllInstructions();

        if (promiseList.length) {
            Promise.all(promiseList).then(data => {
                setTimeout(()=>{
                    this.domain.workInstructions.update(wi => {
                        wi.specificInstructionsHeaderText = data.join('\n\n');
                        return wi;
                    });
                }, 0);
            });
        } else {
            setTimeout(() => {
                this.domain.workInstructions.update(wi => {
                    wi.specificInstructionsHeaderText = "";
                    return wi;
                });
            }, 0);
        }
    }

    copyHeaderSpecificInstruction(): void {
        const wi = this.domain.workInstructions();
        let params = {
            "operationCode":         wi.specificInstructionsHeader ? wi.specificInstructionsHeader.operationCode : null,
            "stepOrder":             wi.specificInstructionsHeader ? wi.specificInstructionsHeader.stepOrder : null,
            "stepOrderSub":          wi.specificInstructionsHeader ? wi.specificInstructionsHeader.stepOrderSub : null,
            "partNumber":            wi.specificInstructionsHeader ? wi.specificInstructionsHeader.partNumber : null,
            "workOrder":             wi.specificInstructionsHeader ? wi.specificInstructionsHeader.workOrder : null,
            "partRevision":          wi.specificInstructionsHeader  ? wi.specificInstructionsHeader.partRevision : null,
            "routeCode":             wi.specificInstructionsHeader  ? wi.specificInstructionsHeader.routeCode : null,
            "routeNumber":           wi.specificInstructionsHeader  ? wi.specificInstructionsHeader.routeNumber : null,
            "attachmentGrp":         0,
            "attachmentGrpViewable": 0,
            "businessUnit":          this.userData.businessUnit,
            "snSpecInstructionsPk":  0,
            "RStatus":               "A"
        };
        this.domain.workInstructions.update(w => {
            w.specificInstructionsHeader = params;
            w.specificInstructionsHeaderText = "";
            w.recordEdited = true;
            return w;
        });

        this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
        this.navToSpecificInstructions();
    }

    saveSpecificInstruction(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            const wi = this.domain.workInstructions();
            this.domain.workInstructions.update(w => {
                w.specificInstructionsHeader.whoModified = this.userData.loginId;
                return w;
            });

            if (wi.specificInstructionsHeader.workOrder) {
                this.angularDataService.addMRUEntry('workOrderMRU', wi.specificInstructionsHeader.workOrder);
            }
            if (wi.specificInstructionsHeader.partNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', wi.specificInstructionsHeader.partNumber);
            }

            let params: any = {
                "isSpecificInstructionDetailUpdated":  true,
                "isSpecificInstructionCommentUpdated": wi.textEdited == true ? true : false,
                "specificInstructionCommentText":      this.updateHtml5ToSave(),
                "snSpecificInstruction":               wi.specificInstructionsHeader,
                "attachmentGrpList":                   this.domain.attachmentGrpList,
                "visibleAttachmentGrpList":            this.domain.visibleAttachmentGrpList,
            };

            this.angularDataService.saveOrUpdateSpecificInstructionData(params).pipe(map(response => response.body))
                .subscribe(data => {
                    if (data && data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        if (this.warningMessage && this.warningMessage.trim() && this.warningMessage !== '') {
                            this.refreshDataSource.update(v => v + 1);
                            setTimeout(() => {
                                showModal('#generalWorkSpecInstructionWarningModal');
                            }, 0);
                        }
                    } else {
                        const currentWi = this.domain.workInstructions();
                        if (currentWi.specificInstructionsHeader.snSpecInstructionsPk == 0) {
                            this.domain.workInstructions.update(wi => {
                                if (!wi.specificInstructionList) {
                                    wi.specificInstructionList = [];
                                }
                                wi.specificInstructionList.push(data.snSpecificInstruction);
                                wi.specificInstructionsIndex = wi.specificInstructionList.length - 1;
                                wi.specificInstructions = data.snSpecificInstruction;
                                wi.specificInstructionsHeader = lodash.cloneDeep(wi.specificInstructions);
                                return wi;
                            });
                            this.domain.dispatchEvent('SAVE_ELEMENT_REL');
                        } else {
                            this.domain.workInstructions.update(wi => {
                                if (!wi.specificInstructionList) {
                                    wi.specificInstructionList = [];
                                    wi.specificInstructionsIndex = 0;
                                }
                                wi.specificInstructionList[wi.specificInstructionsIndex] = data.snSpecificInstruction;
                                wi.specificInstructions = data.snSpecificInstruction;
                                wi.specificInstructionsHeader = lodash.cloneDeep(wi.specificInstructions);
                                return wi;
                            });
                            this.domain.dispatchEvent('SAVE_ELEMENT_REL');
                        }
                        if (data.planApprovalStatus) {
                            this.setWorkOrderApprovalStatus(data.planApprovalStatus);
                        }

                        // Unlock after successful save, and re-check lock status
                        const specInstSn = this.domain.workInstructions().specificInstructions?.specInstSn;
                        this.checkAndSubscribeToLock(specInstSn);
                        if (this.domain.wiSpecInstLockState.lockedSn === specInstSn) {
                            this.unlockSpecInstRecord(specInstSn);
                        }

                        this.domain.workInstructions.update(wi => {
                            wi.recordEdited = false;
                            wi.textEdited = false;
                            return wi;
                        });
                        //this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
                        if (this.domain.workInstructions()) {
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
            return lodash.cloneDeep(this.domain.workInstructions().specificInstructionsHeaderText) || "";
        }

        saveHtml = this.getInstructionHtmlAfterRemovingSpecInstDataSegmentTag(editorElement);
        if (saveHtml == null || saveHtml == "" || !lodash.isString(saveHtml)) {
            saveHtml = lodash.cloneDeep(this.domain.workInstructions().specificInstructionsHeaderText);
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
        if (this.warningMessage == this.lang().PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING) {
            setTimeout(()=> {
                $('#workInstructionSpecificInstructionRouteCode').focus();
            }, 200);
        }
    }

    deleteSpecificInstruction(): void {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.requestServerToDeleteSpecificInstruction();
            }
        });
    }

    requestServerToDeleteSpecificInstruction(): void {
        let params = {
            "specInstructions": this.domain.workInstructions().specificInstructions,
        };
        this.angularDataService.deletespecificinstructiondata(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#generalWorkSpecInstructionWarningModal');
                } else {
                    //After deleting wo specific instruction, non wo specific instructions should be fetched.
                    const specInstSn = this.domain.workInstructions().specificInstructions?.specInstSn;
                    this.sendNotificationWithValue(specInstSn, null, this.domain.wiSpecInstLockModuleCode);
                    this.getSpecificInstructionList(this.domain.workInstructions().selectedOperationStep);
                }
            });

        this.domain.workInstructions.update(wi => {
            wi.recordEdited = false;
            wi.textEdited = false;
            return wi;
        });
    }

    openPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows: any[]): void {
        if (partNumberSelectedRows.length > 0) {
            this.domain.workInstructions.update(wi => {
                wi.specificInstructionsHeader.partNumber = partNumberSelectedRows[0].partNumber;
                return wi;
            });
        }
    }

    openOperationFindForm(): void {
        this.findFormParams.set({
            "appliesTo": [ "APPLIES_TO_ROUTING" ],
        });
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectOperationFind(selectRow: any[]): void {
        this.domain.workInstructions.update(wi => {
            wi.specificInstructionsHeader.operationCode = selectRow[0].operationCode;
            return wi;
        });
    }

    openWorkOrderFindForm(): void {
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectWorkOrderFind(selectedRow: any): void {
        this.domain.workInstructions.update(wi => {
            wi.specificInstructionsHeader.workOrder = selectedRow.workOrder;
            return wi;
        });
    }

    openRouteCodeFindForm(): void {
        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(selectedRow: any): void {
        this.domain.workInstructions.update(wi => {
            wi.specificInstructionsHeader.routeCode = selectedRow.routeCode;
            wi.specificInstructionsHeader.routeNumber = selectedRow.routeNumber;
            return wi;
        });
    }

    initializeStateVariables(): void {
        if (this.tipSharedService.navigationService.getCurrentState().name.includes("/app/workinstruction/workinstructionsteprelation")) {
            this.listState.set("/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionslist");
            this.detailsState.set("/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionsdata");
        } else {
            this.listState.set("/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionslist");
            this.detailsState.set("/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionsdata");
        }
    }

    getRouterLink(state: string): string[] {
        // Convert UI-Router state names to Angular Router paths
        const statePath = state.replace(/^app\./, '/').replace(/\./g, '/');
        return [statePath];
    }

    saveOperationStepForChangeEvent(): void {
        this.updatedOpSteps.set([]);
        const wi = this.domain.workInstructions();
        this.domain.workInstructions.update(w => {
            if (w.selectedOperationStep) {
                w.selectedOperationStep.changeEventNum = w.selectedWo.changeEventNum;
            }
            return w;
        });
        const steps = this.updatedOpSteps();
        steps.push(this.domain.workInstructions().selectedOperationStep);
        this.updatedOpSteps.set(steps);
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "isNew":                false,
            "workOrderRecord":      this.convertDatesForServer(lodash.cloneDeep(wi.selectedWo)),
            "woOperationStepsList": this.updatedOpSteps(),
            "skipSpecificRouting":  true,
        };
        params.workOrderRecord.workOrderRevision = -1;
        this.angularDataService.saveOrUpdateWorkOrderData(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.workInstructions.update(w => {
                        w.opListGridData = data.woOperationStepsList;
                        return w;
                    });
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
        const wi = this.domain.workInstructions();
        if (wi.selectedWo && wi.selectedWo.workOrder) {
            let params = {
                "workOrder":    wi.selectedWo.workOrder,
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
        const wi = this.domain.workInstructions();
        let manufacturingPlanRequired = lodash.cloneDeep(wi.selectedWo.manufacturingPlanRequired);
        this.domain.workInstructions.update(w => {
            w.selectedWo = workOrder;
            this.domain.auditTrailRouteRev = w.selectedWo.auditTrailRevision;
            this.domain.maxRouteRev = w.selectedWo.auditTrailRevision;
            w.selectedWo.manufacturingPlanRequired = manufacturingPlanRequired;
            this.convertDates(w.selectedWo);
            if (w.workOrderList) {
                w.workOrderList[w.selectedWoIndex] = w.selectedWo;
            }
            return w;
        });
    }

    getConcatSeparator(): string {
        return "<p style=\"margin-bottom:11px;\"><span style=\"font-family:'Open Sans',sans-serif;color:#000000;font-size:14px;\">*************************************************</span></p>";
    }

    suppressElementIfNeeded(text: any): any {
        const elementsToSuppress = this.elementsToSuppress();
        if (elementsToSuppress && elementsToSuppress.length > 0) {
            elementsToSuppress.forEach(element => {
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
                    this.domain.workInstructions.update(wi => {
                        wi.specificInstructionsHeaderText = data.join(this.getConcatSeparator());
                        return wi;
                    });
                    setTimeout(()=> {
                    }, 10);
                    resolve();
                });
            } else {
                this.domain.workInstructions.update(wi => {
                    wi.specificInstructionsHeaderText = "";
                    return wi;
                });
                resolve();
            }
        });
    }

    getTextsForAllInstructions(): any[] {
        let promiseList = [];
        const wi = this.domain.workInstructions();
        if (wi.specificInstructionList) {
            wi.specificInstructionList.forEach(instruction => {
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
                                return wi.queryType == 'routing' ?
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

    // ========== Lock Infrastructure Methods ==========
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
                    if (data.isLocked && data.lockedBy != this.userData.loginId) {
                        this.domain.wiSpecInstLockState.lockedSn = specInstSn;
                        this.domain.wiSpecInstLockState.lockedByOther = true;
                        this.domain.wiSpecInstLockState.recordLockStatusMessage =
                            this.generateRecordLockInfoMessage(data);

                        this.tipSharedService.messageDialogBoxService.show(
                            this.domain.wiSpecInstLockState.recordLockStatusMessage,
                            this.enums.MESSAGE_DIALOG_BOX.OK
                        );
                    } else if (!data.isLocked) {
                        this.domain.clearSpecificInstructionLockState();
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
                    const specInstSn = this.domain.workInstructions().specificInstructions?.specInstSn;

                    if (data.isLocked && data.lockedBy != this.userData.loginId) {
                        // OTHER user locked it - set lock state and show message
                        this.domain.wiSpecInstLockState.lockedSn = specInstSn;
                        this.domain.wiSpecInstLockState.lockedByOther = true;
                        let warningMessage = this.generateRecordLockInfoMessage(data);
                        this.domain.wiSpecInstLockState.recordLockStatusMessage = warningMessage;

                        this.tipSharedService.messageDialogBoxService.show(
                            warningMessage,
                            this.enums.MESSAGE_DIALOG_BOX.OK
                        );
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