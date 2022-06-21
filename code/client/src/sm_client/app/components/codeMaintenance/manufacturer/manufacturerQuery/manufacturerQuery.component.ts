// LINT_TAG B16734025D5901F0414D152F4D5841DF07ABA09F835A0D1D2CCA422FFB59071B
'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild } from '@angular/core';
import $log from 'hlog';
import { openCountryCodeFindForm } from "../../../common/countryCodeFindForm/countryCodeFindForm.controller";
import { ManufacturerCommonController } from '../manufacturerCommon.controller';
import DataService from '../../../../common/dataservice/dataService';
import { ManufacturerQueryService } from './manufacturerQuery.service';
import {ManufacturerDomain} from '../manufacturer.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { UIRouter } from '@uirouter/core';
import { CountryCodeFindFormComponent } from '../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component';
// import { WorkOrderFindFormComponent } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { WorkShiftFindFormComponent } from '../../../common/findFormAngular/workShiftFindForm/workShiftFindForm.component';

@Component({
    selector: 'manufacturer-query',
    templateUrl: './manufacturerQuery.html',
})

export class ManufacturerQuery extends ManufacturerCommonController implements OnInit, OnDestroy {
    manufacturerQueryService: ManufacturerQueryService;
    dataService: DataService;
    domain: ManufacturerDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    @ViewChild(CountryCodeFindFormComponent) countryCodeFindFormComponent : CountryCodeFindFormComponent;
    @ViewChild(WorkShiftFindFormComponent) temp : WorkShiftFindFormComponent;

    constructor(manufacturerQueryService: ManufacturerQueryService, dataService: DataService,
        manufacturerDomain: ManufacturerDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any){
        super('manufacturerQuery', dataService, uiRouter, manufacturerDomain, rootScope);
        
        this.manufacturerQueryService = manufacturerQueryService;
        this.dataService = dataService;
        this.domain = manufacturerDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        if(!rootScope.previousState.name.includes('app.codemaintenance.manufacturer')) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {
            manufacturer: '',
            manufacturerDesc: '',
            city: '',
            state: '',
            zip: '',
            country: '',
            issuingAgencyCode: '',
            enterpriseIdentifier: '',
            usingChildren: false,
        };
        this.domain.active = true;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            manufacturer:         this.domain.queryData.manufacturer,
            manufacturerDesc:     this.domain.queryData.manufacturerDesc,
            city:                 this.domain.queryData.city,
            state:                this.domain.queryData.state,
            zip:                  this.domain.queryData.zip,
            country:              this.domain.queryData.country,
            issuingAgencyCode:    this.domain.queryData.issuingAgencyCode,
            enterpriseIdentifier: this.domain.queryData.enterpriseIdentifier,
            rStatus:              this.domain.active == true ? "A" : "I",
            businessUnit:         this.userData.businessUnit,
            queryLbu:             this.domain.queryData.usingChildren
        }
        this.manufacturerQueryService.getManufacturerList(params)
            .subscribe(data => {
                $log.info('manufacturerList: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.manufacturer ? data.manufacturer : [];
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            });
    }

    queryIssuingDisabled() { 
        return this.domain.screenReadOnly && true 
    }

    openCountryCodeFindForm() {
        // angular.element('#countryCodeQuery').modal('show');
        // this.countryCodeFindFormComponent.showFindForm();
        this.temp.showFindForm();
    }

    countryCodeGridClickOK(data) {
        // this.domain.queryData.country = data[0].countryCode;
        this.domain.queryData.country = data[0].workOrder;
    }
}
