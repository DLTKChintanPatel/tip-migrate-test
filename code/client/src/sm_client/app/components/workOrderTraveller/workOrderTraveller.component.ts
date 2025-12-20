'use strict';
import BaseComponentController from '../baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { WorkOrderTravellerService } from './workOrderTraveller.service';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { hideModal } from '../../utils/htmlComponentUtils';
import { DownloadAttachmentHttpParams, TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { WorkOrderTravellerValidationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderTravellerValidationResponseDTO.model';
import { WorkOrderQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { Router, RouterLink } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'work-order-traveller',
    templateUrl: './workordertraveller.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        ProjectFindFormComponent,
        WorkCenterFindFormComponent,
        RouteCodeFindFormComponent,
        TipDownloadFileComponent,
        RouterLink,
        DxCheckBoxModule,
        CapitalizeDirective
    ]
})
export class WorkOrderTraveller extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    includeBatchData: boolean;
    includeInstructions: boolean;
    includeTimeCharges: boolean;
    printRelatedAttachments: boolean;
    printRelatedAttachmentsAndLinkedDm: boolean;
    record: WorkOrderQueryRequestDTO;
    printableWorkOrderList: string[];
    messageDialogBoxService: MessageDialogBoxService;
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    routeCodeFindFormComponent = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(element);
    }

    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindFormComponent.componentSetter(element);
    }

    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(element);
    }

    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindFormComponent.componentSetter(element);
    }

    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(element: RouteCodeFindFormComponent) {
        this.routeCodeFindFormComponent.componentSetter(element);
    }

    constructor(workOrderTravellerService: WorkOrderTravellerService, tipSharedService: TipSharedService, router: Router) {
        super('workOrderTraveller', tipSharedService.angularDataService, tipSharedService.navigationService, null/* no domain */, tipSharedService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.record = {};
        this.record.printOneReportForEachSerial = false;
        this.initializeMRULists();
        this.initializeVariables();

        this.printableWorkOrderList = [];

        this.validateUnAuthorizedAccess("SFEfrmSfeWOTravelerRpt858");
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeMRULists() {
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
    }

    initializeVariables() {
        this.includeBatchData = window.localStorage.getItem('includeBatchData') == "false" ? false : true;
        this.includeInstructions = window.localStorage.getItem('includeInstructions') == "false" ? false : true;
        this.includeTimeCharges = window.localStorage.getItem('includeTimeCharges') == "false" ? false : true;
    }

    openPartNumberFindForm(): void {
        this.partNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
        this.record.partNumber = selectedRow[0].partNumber;
        this.record.partRevision = selectedRow[0].partRevision;
    }

    openWorkOrderFindForm(): void {
        this.workOrderFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    selectWorkOrderFind(rowData: WorkOrderFindFormEvent): void {
        this.record.workOrder = rowData.workOrder;
    }

    openWorkCenterFindForm(): void {
        this.workCenterFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(res: WorkCenterFindFormEvent): void {
        this.record.workCenter = res[0].workCenter;
    }

    openProjectFindForm(): void {
        this.projectFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    projectFindFormGridClickOK(selectedRow: ProjectFindFormEvent): void {
        this.record.project = selectedRow[0].project;
        this.record.contract = selectedRow[0].contract;
    }

    openRouteCodeFindForm(): void {
        this.routeCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(selectedRow: any): void {
        if (selectedRow[0]) {
            this.record.templateRouteCodeUsed = selectedRow[0].routeCode;
        }
    }

    async processReport() {
        if (await this.validateData()) {
            this.downloadReport();
            return;
        }
    }

    async validateData() {
        if (this.record.serialNmber && !this.record.workOrder) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_WORK_ORDER_IF_SERIAL_NUMBER_IS_POPULATED"), MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.isInputEmpty()) {
            this.messageDialogBoxService.show(this.getVariMessage("SELECT_ATLEAST_ONE_CRITERIA_TO_PROCEED"), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        let params: WorkOrderQueryRequestDTO = this.prepParamsForReport();

        let reportCheckResult: WorkOrderTravellerValidationResponseDTO =  await firstValueFrom(this.tipSharedService.angularDataService.checkForPrintableWOTravelerReports( params ));
        if (reportCheckResult) {
            //, TODO: Fix hlog usage - $log.info("checkForPrintableWOTravelerReportsResult: ", reportCheckResult);
            this.printableWorkOrderList = reportCheckResult.approvedWorkOrderList;
            if (reportCheckResult.message) {
                let warningMessage = this.getVariMessage(reportCheckResult.message);
                if (reportCheckResult.planApprovalStatus != null) {
                    warningMessage = warningMessage.replace("%1%", reportCheckResult.planApprovalStatus);
                } else {
                    warningMessage = warningMessage.replace("%1%", null);
                }

                if (reportCheckResult.commaSeparatedUnApprovedWorkOrderList != null) {
                    warningMessage = warningMessage.replace("%2%", reportCheckResult.commaSeparatedUnApprovedWorkOrderList);
                }

                return this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then( () => {
                    if (reportCheckResult.approvedWorkOrderList.length > 0) {
                        return true;
                    } else {
                        return false;
                    }
                });
            } else {
                return true;
            }
        }
    }

    downloadReport (): void {
        hideModal('#processReport');
        let downloadParams: DownloadAttachmentHttpParams = {
    name: 'workOrderTravelerReport',
            method: "PUT",
            fields: this.prepParamsForReport()            
        }
        this.tipDownloadFileComponent.downloadFileFromServer(downloadParams);
    }

    prepParamsForReport (): WorkOrderQueryRequestDTO {
        if (this.record.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        let params: WorkOrderQueryRequestDTO = {};
        params.workOrder = this.record.workOrder ? this.record.workOrder : "";
        params.businessUnit = this.userData.businessUnit;
        params.partNumber = this.record.partNumber ? this.record.partNumber : "";
        params.schCompleteDateTo = this.record.schCompleteDateTo ? this.record.schCompleteDateTo : null;
        params.partRevision = this.record.partRevision ? this.record.partRevision : "";
        params.project = this.record.project ? this.record.project : "";
        params.jobDate = this.record.jobDate ? this.record.jobDate : null;
        params.printOneReportForEachSerial = this.record.printOneReportForEachSerial ? this.record.printOneReportForEachSerial : false;
        params.workCenter = this.record.workCenter ? this.record.workCenter : "";
        params.serialNmber = this.record.serialNmber ? this.record.serialNmber : "";
        params.templateRouteCodeUsed = this.record.templateRouteCodeUsed ? this.record.templateRouteCodeUsed : "";
        params.includeBatchData = this.includeBatchData;
        params.includeInstructions = this.includeInstructions;
        params.includeTimeCharges = this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges : false;
        params.printRelatedAttachments = this.printRelatedAttachments;
        params.printRelatedAttachmentsAndLinkedDm = this.printRelatedAttachmentsAndLinkedDm;
        if (this.printableWorkOrderList != null) {
            if (this.printableWorkOrderList.length == 1) {
                params.workOrder = this.printableWorkOrderList[0];
            } else {
                params.workOrderList = this.printableWorkOrderList;
            }
            this.printableWorkOrderList = [];
        }
        return params;
    }

    isInputEmpty(): boolean {
        return !(this.record.serialNmber || this.record.partNumber || this.record.partRevision
             || this.record.workOrder || this.record.workCenter || this.record.project || this.record.templateRouteCodeUsed);
    }

    updateLocalStorage(): void {
        window.localStorage.setItem('includeBatchData', String(this.includeBatchData));
        window.localStorage.setItem('includeInstructions', String(this.includeInstructions));
        window.localStorage.setItem('includeTimeCharges', String(this.includeTimeCharges));
    }
}
