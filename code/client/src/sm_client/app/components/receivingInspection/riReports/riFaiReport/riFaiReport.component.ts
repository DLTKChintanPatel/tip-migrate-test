// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';


import {UIRouter} from '@uirouter/angular';
import {RiFaiReportService} from './riFaiReport.service';
import {RiFaiReportDomain} from './riFaiReport.domain';

import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent } from '../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';

import {fillUpFromToDatesIfNull} from '../../../../utils/tipElementUtils'
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';


import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import $log from 'hlog';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { RiFaiReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiReportRequestDTO.model';
import { GManufacturer } from 'src/sm_client/app/common/dataservice/domain/gManufacturer.model';

@Component({
	selector: 'ri-fai-report',
    templateUrl: './riFaiReport.html'
  })
export class RiFaiReport extends BaseComponentController implements OnInit, OnDestroy{
    riFaiReportService: RiFaiReportService;
    dataService: DataService;
    vari: any[];
    domain: RiFaiReportDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;

    @ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;

    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    findFormLoaded: any;
    partNumberMRUValues: any;
    supplierMRUValues: any;
    firstDateFrom: string;
    firstDateTo: string;
    params: RiFaiReportRequestDTO;
    siteCodeList: string[];

    constructor(riFaiReportService: RiFaiReportService, dataService: DataService,
        riFaiReportDomain: RiFaiReportDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("riFaiReport", dataService, uiRouter, riFaiReportDomain, tipSharedService);

        this.domain = riFaiReportDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.riFaiReportService = riFaiReportService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        this.findFormLoaded = {};
        this.clearFields();

        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    validateFaiDateRange() {
        if (this.firstDateFrom && this.firstDateTo && this.validateDateRange(this.firstDateFrom,this.firstDateTo) < 0) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    $('#firstDateFrom').trigger('focus');
                });
            return false;
        }
        return true;
    }

    runReport() {
        this.params.firstDateFrom = this.firstDateFrom;
        this.params.firstDateTo = this.firstDateTo;
        fillUpFromToDatesIfNull(this.params, "firstDateFrom", "firstDateTo");
        this.firstDateFrom = this.params.firstDateFrom;
        this.firstDateTo = this.params.firstDateTo;
        // validate
        if ( this.params.risn || this.params.partNumber || this.params.partRevision || this.firstDateFrom || this.firstDateTo ||
                this.params.serialNum || this.params.reviewedBy || this.params.receiverNum || this.params.manufacturer ||
                this.params.vNumber || this.params.siteCode ) {
            this.params.firstDateFrom = dateToFrmtDate(this.params.firstDateFrom);
            this.params.firstDateTo = dateToFrmtDate(this.params.firstDateTo);
            if (this.validateFaiDateRange()) {
                if (this.params.partNumber) {
                    this.dataService.addMRUEntry('partNumberMRU', this.params.partNumber);
                }
                if (this.params.vNumber) {
                    this.dataService.addMRUEntry('supplierMRU', this.params.vNumber);
                }
                this.getFaiReport();
            }
        } else {
            this.messageDialogBoxService.show("RPT_GEN_AT_LEAST_ONE", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    getFaiReport() {
        this.tipDownloadFileComponent
        .downloadFileFromServer({method: "PUT", name: 'ri/getFaiReport', fields: this.params});
    }

    clearFields() {
        this.params = {};
        this.firstDateFrom = null;
        this.firstDateTo = null;
        this.params.businessUnit = this.userData.businessUnit;
        this.params.loginId = this.userData.loginId;
    }

    partNumberFind() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.partNumberFindFormComponent.showFindForm();
        }, 0);
    }

    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        this.params.partNumber = rows[0].partNumber;
        this.params.partRevision = rows[0].partRevision;
    }

    manufacturerFind() {
        this.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.manufacturerFindFormComponent.showFindForm();
        }, 0);
    }

    manufacturerFindFormGridClickOK(rows: GManufacturer[]) {
        this.params.manufacturer = rows[0].manufacturer;
    }

    supplierFind() {
        this.findFormLoaded.supplier = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.supplierFindFormComponent.showFindForm();
        }, 0);
    }

    supplierFindFormGridClickOK(row: SupplierFindFormEvent) {
        this.params.vNumber = row[0].supplierNumber;
        let params : SupplierNameRequestDTO = {
            "businessUnit": row[0].businessUnit,
            "supplier":     row[0].supplier
        };
        this.riFaiReportService.getSupplierName(params).subscribe(data => {
            $log.info("getSupplierName result: ", data);
            this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
        });
    }
}
