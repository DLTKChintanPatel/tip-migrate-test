'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {RiFaiReportService} from './riFaiReport.service';

import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';

import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { RiFaiReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiReportRequestDTO.model';
import { GManufacturer } from 'src/sm_client/app/common/dataservice/domain/gManufacturer.model';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'ri-fai-report',
    templateUrl: './riFaiReport.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDateFieldComponent,
        TipDownloadFileComponent,
        CapitalizeDirective,
        SupplierFindFormComponent,
        ManufacturerFindFormComponent,
        PartNumberFindFormComponent
    ]})
export class RiFaiReport extends BaseComponentController implements OnInit, OnDestroy{
    riFaiReportService: RiFaiReportService;
    angularDataService: AngularDataService;
    vari: any[];

    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;

    @ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;

    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    findFormLoaded: Map<string,boolean>;
    partNumberMRUValues: string[];
    supplierMRUValues: string[];
    firstDateFrom: string;
    firstDateTo: string;
    params: RiFaiReportRequestDTO;
    siteCodeList: string[];

    constructor(riFaiReportService: RiFaiReportService, angularDataService: AngularDataService,
        messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riFaiReport", angularDataService, navigationService, null, tipSharedService, router);

        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.riFaiReportService = riFaiReportService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        this.findFormLoaded = new Map();
        this.clearFields();

        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
    }

    ngOnInit(): void {
        super.onInit();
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

    runReport(): void {
        this.params.firstDateFrom = this.firstDateFrom;
        this.params.firstDateTo = this.firstDateTo;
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
                    this.angularDataService.addMRUEntry('partNumberMRU', this.params.partNumber);
                }
                if (this.params.vNumber) {
                    this.angularDataService.addMRUEntry('supplierMRU', this.params.vNumber);
                }
                this.evaluateAndDownloadFaiReports();
            }
        } else {
            this.messageDialogBoxService.show("RPT_GEN_AT_LEAST_ONE", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    evaluateAndDownloadFaiReports (): void {
        this.riFaiReportService.evaluateRIFAIRecords(this.params).subscribe(result => {
            if (result.body.messageType == 'WARNING') {
              this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(result.body.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                  this.getFaiReport();
                }
              });
            } else if (result.body.messageType == 'ERROR') {
              this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(result.body.message), this.enums.MESSAGE_DIALOG_BOX.OK);
              return;
            } else {
              this.getFaiReport();
            }
            
        });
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
        this.siteCodeList = [];
    }

    partNumberFind() {
        this.findFormLoaded['partNumber'] = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.partNumberFindFormComponent.showFindForm();
        }, 0);
    }

    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        this.params.partNumber = rows[0].partNumber;
        this.params.partRevision = rows[0].partRevision;
    }

    manufacturerFind() {
        this.findFormLoaded['manufacturer'] = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.manufacturerFindFormComponent.showFindForm();
        }, 0);
    }

    manufacturerFindFormGridClickOK(rows: GManufacturer[]) {
        this.params.manufacturer = rows[0].manufacturer;
    }

    supplierFind() {
        this.findFormLoaded['supplier'] = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.supplierFindFormComponent.showFindForm();
        }, 0);
    }

    supplierFindFormGridClickOK(row: SupplierFindFormEvent) {
        this.params.vNumber = row[0].supplierNumber;
        let params : SupplierNameRequestDTO = {
            "businessUnit": row[0].businessUnit,
            "supplier":     row[0].supplierNumber
        };
        this.getSupplierSiteData(params);
    }

    getSupplierSiteData(params : SupplierNameRequestDTO) {
        if (this.params && this.params.vNumber) {
            if (!params) {
                params = {
                    "businessUnit": this.userData.businessUnit,
                    "supplier":     this.params.vNumber
                };
            }
            this.riFaiReportService.getSupplierName(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("getSupplierName result: ", data);
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
            });
        } else {
            this.siteCodeList = [];
        }
    }
}
