// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import { NavigationService } from '../../../../../services/navigation.service';
import {NcNcToChRelationService} from './ncNcToChRelation.service';

import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcReportsDomain } from '../ncReports.domain';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NCToCHRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nCToCHRelationRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

@Component({
	selector: 'nc-nc-to-ch-relation',
    templateUrl: './ncNcToChRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        LocationFindFormComponent,
        TipDownloadFileComponent
    ],    
  })
export class NcNcToChRelation extends NcReportsCommonController implements OnInit, OnDestroy{
    ncNcToChRelationService: NcNcToChRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcReportsDomain;
    findFormLoaded : {
        locateCode?: boolean,
    } = {};
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    // @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindFormComponent.componentSetter(element);
    }

    record: NCToCHRelationRequestDTO;
    ncNumberMRUValues: string[];
    constructor(ncNcToChRelationService: NcNcToChRelationService, angularDataService: AngularDataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncNcToChRelation", ncNcToChRelationService, angularDataService, messageDialogBoxService, navigationService, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncNcToChRelationService = ncNcToChRelationService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
        this.record = {};
        this.activate();
        this.resetFields();
        this.ncNumberMRUValues = this.angularDataService.getMRUList("ncNumberMRU");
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
        this.domain.downloadParams = {method: "PUT", name: 'nc/ncToChRelation', fields: this.prepParamsForReport()};
        showModal('#downloadCommentsModel');
    }

    // downloadReport() {
    //     hideModal('#downloadCommentsModel');
    //     this.tipDownloadFileComponent
    //     .downloadFileFromServer({method: "PUT", name: 'nc/ncToChRelation', fields: this.prepParamsForReport()});
    // }

    prepParamsForReport () {
        if (this.record.ncNumber) {
            this.angularDataService.addMRUEntry('ncNumberMRU', this.record.ncNumber);
        }
        let params : NCToCHRelationRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.ncNumber = this.record.ncNumber ? this.record.ncNumber : "";
        params.ncLocation = this.record.locationCode ? this.record.locationCode : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.locationCode = null;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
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
    //Find Form End
}

