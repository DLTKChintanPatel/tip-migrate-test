// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipPartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipPartNumberFindForm/tipPartNumberFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import {NcNcToCaRelationService} from './ncNcToCaRelation.service';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProcessFindFormComponent, ProcessFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcReportsDomain } from '../ncReports.domain';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NcToCaReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncToCaReportRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

@Component({
	selector: 'nc-nc-to-ca-relation',
    templateUrl: './ncNcToCaRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        TipPartNumberFindFormComponent,        TipDownloadFileComponent,        FormsModule
    ],    
  })
export class NcNcToCaRelation extends NcReportsCommonController implements OnInit, OnDestroy{
    ncNcToCaRelationService: NcNcToCaRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindFormComponent.componentSetter(element);
    }

    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(element);
    }

    processFindFormComponent = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processFindFormInit(element: ProcessFindFormComponent) {
        this.processFindFormComponent.componentSetter(element);
    }

    record: NcToCaReportRequestDTO;
    partNumberMRUValues: string[];
    ncNumberMRUValues: string[];
    findFormLoaded : {
        locationCode?: boolean,
        processCode?: boolean,
        partNumber?: boolean,
    } = {};

    constructor(ncNcToCaRelationService: NcNcToCaRelationService, angularDataService: AngularDataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncNcToCaRelation", ncNcToCaRelationService, angularDataService, messageDialogBoxService, navigationService, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncNcToCaRelationService = ncNcToCaRelationService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        this.record = {};
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.ncNumberMRUValues = this.angularDataService.getMRUList("ncNumberMRU");
        this.activate();
        this.resetFields();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
    }

    chooseDownloadReportType() {
        this.domain.downloadParams = {method: "PUT", name: 'nc/ncToCaRelation', fields: this.prepParamsForReport()};
        showModal('#downloadCommentsModel');
    }

    // downloadReport() {
    //     hideModal('#downloadCommentsModel');
    //     this.tipDownloadFileComponent
    //     .downloadFileFromServer({method: "PUT", name: 'nc/ncToCaRelation', fields: this.prepParamsForReport()});
    // }

    prepParamsForReport () {
        if (this.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.ncNumber) {
            this.angularDataService.addMRUEntry('ncNumberMRU', this.record.ncNumber);
        }
        let params : any = {};
        params.businessUnit = this.userData.businessUnit;
        params.ncNumber = this.record.ncNumber ? this.record.ncNumber : "";
        params.ncLocation = this.record.locationCode ? this.record.locationCode : "";
        params.ncPn = this.record.partNumber ? this.record.partNumber : "";
        params.processCode = this.record.processCode ? this.record.processCode : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.locationCode = null;
        this.record.partNumber = null;
        this.record.processCode = null;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
    }

    //Find Form Start
    openLocationFindForm() {
        let findFormParams : any = {};
        findFormParams.moduleType = "NC";
        this.locationFindFormComponent.loadComponent()
        .then( component => {
            component.showFindForm(findFormParams)
        })
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        this.record.locationCode = data[0].locateCode;
    }

    openPartFind () {
        this.partNumberFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK ( rowData: PartNumberFindFormEvent ) {
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
        }
    }

    openProcessCodeFindForm () {
        this.processFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    processCodeFindFormGridClickOK ( selectedRow: ProcessFindFormEvent ) {
        this.record.processCode = selectedRow[0].processCode;
    }
    //Find Form End
}
