import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild, ChangeDetectorRef, effect } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { SfePriority } from "src/sm_client/app/common/dataservice/domain/sfePriority.model";
import { GetSfePriorityRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSfePriorityRequestDTO.model";
import { SaveWorkOrderDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { SfePriorityResponseDTO } from "src/sm_client/app/common/dataservice/dto/sfePriorityResponseDTO.model";
import { UpdateOrSaveSfePriorityRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateOrSaveSfePriorityRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "../mdWorkOrder.domain";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { WOPriorityService } from "./woPriority.service";
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
    selector: 'work-order-priority',
    templateUrl: './woPriority.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CapitalizeDirective,
        ValidateNumber,
        ContractFindFormComponent,
        ProjectFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WOPriorityComponent extends MdWorkOrderCommonController implements OnInit, OnDestroy {

    // Signal properties
    recordEditedSignal = signal<boolean>(false);
    sfePrioritySignal = signal<SfePriority>({});
    curresntSfePrioritySignal = signal<SfePriority>({});
    workOrderDataSignal = signal<WorkOrderQueryResultMod>({});
    prioritySequenceSignal = signal<number>(null);
    isLoadingSignal = signal<boolean>(false);

    // Backward-compatible getters and setters
    get recordEdited(): boolean { return this.recordEditedSignal(); }
    set recordEdited(value: boolean) { this.recordEditedSignal.set(value); }

    get sfePriority(): SfePriority { return this.sfePrioritySignal(); }
    set sfePriority(value: SfePriority) { this.sfePrioritySignal.set(value); }

    get curresntSfePriority(): SfePriority { return this.curresntSfePrioritySignal(); }
    set curresntSfePriority(value: SfePriority) { this.curresntSfePrioritySignal.set(value); }

    get workOrderData(): WorkOrderQueryResultMod { return this.workOrderDataSignal(); }
    set workOrderData(value: WorkOrderQueryResultMod) { this.workOrderDataSignal.set(value); }

    get prioritySequence(): number { return this.prioritySequenceSignal(); }
    set prioritySequence(value: number) { this.prioritySequenceSignal.set(value); }

    get isLoading(): boolean { return this.isLoadingSignal(); }
    set isLoading(value: boolean) { this.isLoadingSignal.set(value); }

    private sfePriorityEdited: boolean = false;

    // Signal-based ViewChild
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormComponent = viewChild<ProjectFindFormComponent>(ProjectFindFormComponent);

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormComponent = viewChild<ContractFindFormComponent>(ContractFindFormComponent);

    constructor(
        private readonly woPriorityService: WOPriorityService,
        public readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        protected readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super("woPriority", domain, tipSharedService, router);

        // Effects needed for LazyLoadedChildHelper pattern
        effect(() => {
            const element = this.projectFindFormComponent();
            if (element) {
                this.projectFindForm.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.contractFindFormComponent();
            if (element) {
                this.contractFindForm.componentSetter(element);
            }
        });
    }

    // Helper functions for signal updates
    onSfePriorityChange(property: string, event: any): void {
        this.updateSfePriorityProperty(property, event);
        this.dataChanged();
    }

    onWorkOrderDataChange(property: string, event: any): void {
        this.updateWorkOrderDataProperty(property, event);
        this.dataChangedForWO();
    }

    updateSfePriorityProperty(property: string, value: any): void {
        this.sfePrioritySignal.update(sp => {
            sp[property] = value;
            return sp;
        });
    }

    updateWorkOrderDataProperty(property: string, value: any): void {
        this.workOrderDataSignal.update(wo => {
            wo[property] = value;
            return wo;
        });
    }

    updatePrioritySequence(value: number): void {
        this.prioritySequenceSignal.set(value);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain,'WO_RECORD_CHANGED',  () => {
            this.loadData();
        });

        this.subscribeToEventQueueService(this.domain,'WORK_ORDER_CHANGED',  () => {
            this.loadData();
        });

        this.subscribeToEventQueueService(this.domain,'WORK_ORDER_SAVE',  () => {
            this.saveRecord();
        });

        this.subscribeToEventQueueService(this.domain, 'WORK_ORDER_CHANGED',  () => {
            this.loadData();
        });

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        this.recordEdited = false;
        this.sfePriorityEdited = false;
        this.sfePriority = {};
        this.curresntSfePriority = {};
        this.loadData();
    }

    loadData(): void {
        let currentSelectedWorkOrder = lodash.cloneDeep(this.getCurrentSelectedWorkOrder());
        if (currentSelectedWorkOrder) {
            this.workOrderData = currentSelectedWorkOrder;
            this.getProjectData(false);
            this.loadSfePriority();
        }
    }

    loadSfePriority(): void {
        let params: GetSfePriorityRequestDTO = {
            "workOrder":    this.workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
        };
        this.woPriorityService.getSfePriority(params)
            .subscribe(data=> {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setSfePriority(data);
                }
            });
    }

    addNewSfeWoPriority(): void {
        this.sfePriority = {
            "prioritySn":   null,
            "dateAdded":    "",
            "addedBy":      "",
            "dateModified": "",
            "whoModified":  "",
            "priority":     ""
        };
        this.prioritySequence = null;
        this.dataChanged();
    }

    dataChanged(): void {
        this.recordEdited = true;
        this.sfePriorityEdited = true;
    }

    setSfePriority(sfePriorityData: SfePriorityResponseDTO) {
        this.sfePriority = sfePriorityData.sfePriority ? sfePriorityData.sfePriority : {};
        this.prioritySequence = sfePriorityData.prioritySequence;
        this.curresntSfePriority = lodash.cloneDeep(this.sfePriority);
    }

    cancelChange(): void {
        this.recordEdited = false;
        this.sfePriorityEdited = false;
        this.sfePriority = lodash.cloneDeep(this.curresntSfePriority);
        this.workOrderData = lodash.cloneDeep(this.getCurrentSelectedWorkOrder());
        this.domain.recordEdited = false;
    }

    getCurrentSelectedWorkOrder(): WorkOrderQueryResultMod {
        if (this.domain.currentGridResults.length > 0) {
            return this.domain.currentGridResults[this.domain.currentWoRecordIndex];
        } else {
            return {};
        }
    }

    checkIfWorkOrderIsNotApproved(): boolean {
        if (this.workOrderData.changeEventNum > 0 && this.workOrderData.planApprovalStatus != 'APPROVED') {
            return true;
        }
        return false;
    }

    isSfePriorityExist(): boolean {
        return !objectIsEmpty(this.sfePriority) && !isNullOrEmpty(this.sfePriority.priority);
    }

    saveSfePriorityRecord(): void {
        let params: UpdateOrSaveSfePriorityRequestDTO = {
            "workOrder":    this.workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
            "priority":     this.sfePriority.priority
        };
        this.woPriorityService.updateSaveSfePriority(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setSfePriority(data);
                    this.sfePriorityEdited = false;
                    if (!this.domain.recordEdited) {
                        this.recordEdited = false;
                    }
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].priority = this.sfePriority.priority;
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].prioritySequence = this.prioritySequence;
                    this.domain.selectedListRow = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentWoRecordIndex]);
                }
            });
    }

    save(): void {
        if (this.domain.recordEdited) {
            this.saveRecord();
        }
        if (this.sfePriorityEdited) {
            this.saveSfePriorityRecord();
        }
    }

    openDeleteConfirmModal(): void {
        let warningMessage = this.lang().DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSfePriority();
                }
            });
    }

    deleteSfePriority(): void {
        let params: UpdateOrSaveSfePriorityRequestDTO = {
            "workOrder":    this.workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
        };
        this.woPriorityService.deleteSfePriority(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setSfePriority({
                        "sfePriority": {}
                    });
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].priority = null;
                    this.domain.selectedListRow = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentWoRecordIndex]);
                }
            });
    }

    isViewOnlyWorkOrder(): boolean {
        const isScreenViewOnly = this.domain.fromSfeWoPriorty ? this.domain.isReadOnlyFromSfeWoPriority : this.domain.screenIsViewOnly;
        return isScreenViewOnly
            || !this.domain.active
            || this.workOrderData?.businessUnit != this.userData.businessUnit
            || this.checkWorkOrderCancelled(this.domain.selectedListRow)
            || this.checkIfWorkOrderIsNotApproved();

    }

    saveRecord(): void {
        let params: SaveWorkOrderDataRequestDTO = {
            "businessUnit":    this.userData.businessUnit,
            "workOrderRecord": this.convertDatesForServer(this.workOrderData),
        };
        this.woPriorityService.updateWorkOrder(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.workOrderData = lodash.cloneDeep(data.workOrder);
                this.convertDates(this.workOrderData);
                this.domain.currentGridResults[this.domain.currentWoRecordIndex] = lodash.cloneDeep(this.workOrderData);
                if (this.domain.selectedListRow == null) {
                    this.domain.selectedListRow = {};
                }
                if (data.workOrder == null) {
                    data.workOrder = {};
                }
                this.domain.selectedListRow = {
                    ...this.domain.selectedListRow,
                    ...data.workOrder
                };
                this.domain.recordEdited = false;
                if (!this.sfePriorityEdited) {
                    this.recordEdited = false;
                }
                this.getProjectData(false);
            }
        });
    }

    getProjectData(isProjectChanged: boolean): void {
        if (!isNullOrEmpty(this.workOrderData.project)) {
            let params = {
                "project":      this.workOrderData.project,
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    let projectList = data.projectList;
                    if (projectList && projectList.length > 0) {
                        this.workOrderData.projectDesc = projectList[0].projectDesc;
                        this.workOrderData.projectPriorityRating = projectList[0].priorityRating;
                        if (isProjectChanged) {
                            this.workOrderData.contract = projectList[0].contract;
                        }
                    }
                }
            });
        }
    }

    openProjectFindForm(): void {

        this.projectFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    projectFindFormGridClickOK(data: ProjectFindFormEvent): void {
        this.workOrderData.project = data[0].project;
        this.workOrderData.contract = data[0].contract;
        this.workOrderData.projectPriorityRating = data[0].priorityRating;
        this.workOrderData.projectDesc = data[0].projectDesc;
        this.dataChangedForWO();
    }

    openContractFindForm(): void {
        this.contractFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    contractFindFormGridClickOK (data: ContractFindFormEvent): void {
        this.workOrderData.contract = data[0].contract;
        this.dataChangedForWO();
    }

    dataChangedForWO(): void {
        if (!this.isLoading) {
            this.domain.recordEdited = true;
            this.recordEdited = true;
        }
    }
}
