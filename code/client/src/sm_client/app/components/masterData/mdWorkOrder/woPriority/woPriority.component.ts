import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { SfePriority } from "src/sm_client/app/common/dataservice/domain/sfePriority.model";
import { GetSfePriorityRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSfePriorityRequestDTO.model";
import { SaveWorkOrderDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { SfePriorityResponseDTO } from "src/sm_client/app/common/dataservice/dto/sfePriorityResponseDTO.model";
import { UpdateOrSaveSfePriorityRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateOrSaveSfePriorityRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateDetailedToDate } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import BaseComponentController from "../../../baseComponent.controller";
import { ContractFindFormComponent, ContractFindFormEvent } from "../../../common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "../../../common/findFormAngular/projectFindForm/projectFindForm.component";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "../mdWorkOrder.domain";
import { WOPriorityService } from "./woPriority.service";


@Component({
    selector: 'work-order-priority',
    templateUrl: './woPriority.html'
})
export class WOPriorityComponent extends BaseComponentController implements OnInit, OnDestroy {
    
    recordEdited: boolean;
    sfePriority: SfePriority = {};
    curresntSfePriority: SfePriority = {};
    workOrderData: WorkOrderType = {};
    prioritySequence: number;
    isLoading: boolean;

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }

    constructor(private woPriorityService: WOPriorityService,public domain: MdWorkOrderDomain, tipSharedService: TipSharedService) {
        super("woPriority", tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService)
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
        this.sfePriority = {};
        this.curresntSfePriority = {};
        this.loadData();
    }

    loadData(): void {
        let currentSelectedWorkOrder = this.getCurrentSelectedWorkOrder();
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
    }

    setSfePriority(sfePriorityData: SfePriorityResponseDTO) {
        this.sfePriority = sfePriorityData.sfePriority ? sfePriorityData.sfePriority : {};
        this.prioritySequence = sfePriorityData.prioritySequence;
        this.curresntSfePriority = lodash.cloneDeep(this.sfePriority);
    }

    cancelChange(): void {
        this.recordEdited = false;
        this.sfePriority = lodash.cloneDeep(this.curresntSfePriority);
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
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setSfePriority(data);
                    this.recordEdited = false;
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].priority = this.sfePriority.priority;
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].prioritySequence = this.prioritySequence;
                    this.domain.selectedListRow = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentWoRecordIndex]);
                }
            });
    }

    openDeleteConfirmModal(): void {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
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

    isEditable(): boolean {
        if (this.domain.fromSfeWoPriorty) {
            return this.domain.isReadOnlyFromSfeWoPriority;
        }
        return this.domain.screenIsViewOnly
            || (this.workOrderData && this.workOrderData.businessUnit && this.workOrderData.businessUnit != this.userData.businessUnit)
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
                this.getProjectData(false);
            }
        });
    }

    convertDates( elem ): void {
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
            elem.dateModifiedRouting = frmtDateDetailedToDate(new Date(elem.dateModifiedRouting));
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    convertDatesForServer( elem ) {
        let newElem = lodash.cloneDeep(elem);
        if ( newElem.adddate ) {
            newElem.adddate = dateToFrmtDate(newElem.adddate);
        }
        if ( newElem.jobdate ) {
            newElem.jobdate = dateToFrmtDate(newElem.jobdate);
        }
        if ( newElem.schCompleteDate ) {
            newElem.schCompleteDate = dateToFrmtDate(newElem.schCompleteDate);
        }
        if ( newElem.configEffDate ) {
            newElem.configEffDate = dateToFrmtDate(newElem.configEffDate);
        }
        if ( newElem.dateModifiedRouting ) {
            newElem.dateModifiedRouting = frmtDateDetailedToDate(newElem.dateModifiedRouting);
        }
        if ( newElem.hostLastImportDate ) {
            newElem.hostLastImportDate = dateToFrmtDate(newElem.hostLastImportDate);
        }
        return newElem;
    }

    dateToFrmtDateDetailedWithoutAmPm(date: Date): string {
        return dateToFrmtDateDetailedWithoutAmPm(date)
    }

    getProjectData(isProjectChanged: boolean): void {
        if (!isNullOrEmpty(this.workOrderData.project)) {
            let params = {
                "project":      this.workOrderData.project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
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
        }
    }
}

interface WorkOrderType extends WorkOrderQueryResultMod {
    projectDesc?: string
} 

