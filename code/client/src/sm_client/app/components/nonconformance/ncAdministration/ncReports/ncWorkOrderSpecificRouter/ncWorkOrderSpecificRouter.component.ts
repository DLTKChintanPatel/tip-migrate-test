// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipWorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipWorkOrderFindForm/tipWorkOrderFindForm.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import {NcWorkOrderSpecificRouterService} from './ncWorkOrderSpecificRouter.service';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { WorkOrderSpecificRouterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderSpecificRouterRequestDTO.model';
import { NcReportsDomain } from '../ncReports.domain';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

@Component({
	selector: 'nc-work-order-specific-router',
    templateUrl: './ncWorkOrderSpecificRouter.html',
    standalone: true,
    imports: [
        CommonModule,
        TipWorkOrderFindFormComponent,        FormsModule
    ],    
  })
export class NcWorkOrderSpecificRouter extends NcReportsCommonController implements OnInit, OnDestroy{
    ncWorkOrderSpecificRouterService: NcWorkOrderSpecificRouterService;
    angularDataService: AngularDataService;
    vari: any[];
    findFormLoaded : {
        workOrder?: boolean,
    } = {};
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

   // @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }
    workOrderMRUValues: string[];
    record: WorkOrderSpecificRouterRequestDTO;
    domain: NcReportsDomain;
    constructor(ncWorkOrderSpecificRouterService: NcWorkOrderSpecificRouterService, angularDataService: AngularDataService,ncReportsDomain: NcReportsDomain,
         messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncWorkOrderSpecificRouter",ncWorkOrderSpecificRouterService, angularDataService, messageDialogBoxService, navigationService, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncWorkOrderSpecificRouterService = ncWorkOrderSpecificRouterService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.activate();
        this.resetFields();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    activate() {
        super.activate();
    }

    chooseDownloadReportType() {
        if (this.record.workOrder) {
            this.domain.downloadParams = {method: "PUT", name: 'nc/ncWorkOrderSpecificRouter', fields: this.prepParamsForReport()};
            showModal('#downloadCommentsModel');
        } else {
            this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_WORK_ORDER, MESSAGE_DIALOG_BOX.OK);
        }
    }

    // downloadReport() {
    //     hideModal('#downloadCommentsModel');
    //     this.tipDownloadFileComponent
    //     .downloadFileFromServer({method: "PUT", name: 'nc/ncWorkOrderSpecificRouter', fields: this.prepParamsForReport()});
    // }

    prepParamsForReport() {
        if (this.record.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        
        let params : WorkOrderSpecificRouterRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.workOrder = this.record.workOrder ? this.record.workOrder : "";
        params.showSqlQuery = this.record.showSqlQuery;

        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        return params;
    }

    resetFields() {
        this.record.workOrder = null;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': this.getVariMessage("PDF_FILE") };
    }

    //Find Form Start

    openWorkOrderFindForm () {
        this.workOrderFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    selectWorkOrderFind(selectedRow: WorkOrderFindFormEvent) {
        this.record.workOrder = selectedRow.workOrder;
    }
    //Find Form End
}
