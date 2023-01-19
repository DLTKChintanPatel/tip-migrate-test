// LINT_TAG 77EFC01410040178F119BD25841AE7546A2DAA04D6424B5495586CF365E0ECB9
'use strict';
import $log from 'hlog';
import BaseComponentController from '../baseComponent.controller';
import DataService from '../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { workordertravellerService } from './workOrderTraveller.service';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from '../common/findFormAngular/projectFindForm/projectFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from '../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { RouteCodeFindFormComponent } from '../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { hideModal } from '../../utils/htmlComponentUtils';
import { DownloadAttachmentHttpParams, TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { WorkOrderTravellerValidationResponseDTO } from '../../common/dataservice/dto/workOrderTravellerValidationResponseDTO.model';
import { WorkOrderQueryRequestDTO } from '../../common/dataservice/dto/workOrderQueryRequestDTO.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { MESSAGE_DIALOG_BOX } from '../common/enums-angular';

@Component({
    selector: 'work-order-traveller',
    templateUrl: './workordertraveller.html'
})
export class workOrderTraveller extends BaseComponentController implements OnInit, OnDestroy {
    dataService: DataService;
    vari: any[];
    partNumberMRUValues: any[];
    workOrderMRUValues: any[];
    workCenterMRUValues: any[];
    includeBatchData: boolean;
    includeInstructions: boolean;
    includeTimeCharges: boolean;
    record: WorkOrderQueryRequestDTO;
    printableWorkOrderList: string[];
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    routeCodeFindFormComponent = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(e);
    }

    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(e: WorkOrderFindFormComponent) {
        this.workOrderFindFormComponent.componentSetter(e);
    }

    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(e);
    }

    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(e: ProjectFindFormComponent) {
        this.projectFindFormComponent.componentSetter(e);
    }

    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(e: RouteCodeFindFormComponent) {
        this.routeCodeFindFormComponent.componentSetter(e);
    }

    constructor(tipSharedService: TipSharedService) {
        super('workOrderTraveller', tipSharedService.dataService, tipSharedService.uiRouter, null/* no domain */, tipSharedService);

        this.dataService = tipSharedService.dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.record = {};
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.record.printOneReportForEachSerial = false;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");

        this.includeBatchData = window.localStorage.getItem('includeBatchData') == "false" ? false : true;
        this.includeInstructions = window.localStorage.getItem('includeInstructions') == "false" ? false : true;
        this.includeTimeCharges = window.localStorage.getItem('includeTimeCharges') == "false" ? false : true;

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.printableWorkOrderList = [];
    }
    ngOnInit(): void {
        super.onInit();
        this.activate();

        this.validateUnAuthorizedAccess("SFEfrmSfeWOTravelerRpt858");
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    openPartNumberFindForm(): void {
        this.partNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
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
        this.record.workOrder = rowData[0].workOrder;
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
            this.warningMessage = this.vari[0].ENTER_WORK_ORDER_IF_SERIAL_NUMBER_IS_POPULATED;
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (this.isInputEmpty()) {
            this.messageDialogBoxService
                .show(this.getVariMessage("SELECT_ATLEAST_ONE_CRITERIA_TO_PROCEED"), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        let params: WorkOrderQueryRequestDTO = this.prepParamsForReport();

        let reportCheckResult: WorkOrderTravellerValidationResponseDTO =  await firstValueFrom(this.tipSharedService.angularDataService.checkForPrintableWOTravelerReports( params ));
        if (reportCheckResult) {
            $log.info("checkForPrintableWOTravelerReportsResult: ", reportCheckResult);
            this.printableWorkOrderList = reportCheckResult.approvedWorkOrderList;
            if (reportCheckResult.message) {
                let warningMessage = this.getVariMessage(reportCheckResult.message);
                if (reportCheckResult.planApprovalStatus != null) {
                    warningMessage = warningMessage.replace("%1%", reportCheckResult.planApprovalStatus);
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
            name: 'sfe/workOrderTravelerReport',
            method: "POST",
            fields: this.prepParamsForReport()            
        }
        this.tipDownloadFileComponent.downloadFileFromServer(downloadParams);
    }

    prepParamsForReport (): WorkOrderQueryRequestDTO {
        if (this.record.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        let params: WorkOrderQueryRequestDTO = {};
        params.workOrder = this.record.workOrder ? this.record.workOrder : "";
        params.businessUnit = this.userData.businessUnit;
        params.partNumber = this.record.partNumber ? this.record.partNumber : "";
        params.schCompleteDateTo = this.record.schCompleteDateTo ? this.record.schCompleteDateTo : "";
        params.partRevision = this.record.partRevision ? this.record.partRevision : "";
        params.project = this.record.project ? this.record.project : "";
        params.jobDate = this.record.jobDate ? this.record.jobDate : "";
        params.printOneReportForEachSerial = this.record.printOneReportForEachSerial ? this.record.printOneReportForEachSerial : false;
        params.workCenter = this.record.workCenter ? this.record.workCenter : "";
        params.serialNmber = this.record.serialNmber ? this.record.serialNmber : "";
        params.templateRouteCodeUsed = this.record.templateRouteCodeUsed ? this.record.templateRouteCodeUsed : "";
        params.includeBatchData = this.includeBatchData;
        params.includeInstructions = this.includeInstructions;
        params.includeTimeCharges = this.userData.businessUnitObj.activateTimeCharging == 'T' ? this.includeTimeCharges : false;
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

    warningClickOk (): void {
        hideModal('#warningMessWoTraveller');
    }
}
