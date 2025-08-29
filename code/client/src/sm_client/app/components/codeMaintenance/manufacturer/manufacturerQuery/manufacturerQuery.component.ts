// LINT_TAG B16734025D5901F0414D152F4D5841DF07ABA09F835A0D1D2CCA422FFB59071B
'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { ManufacturerCommonController } from '../manufacturerCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ManufacturerQueryService } from './manufacturerQuery.service';
import {ManufacturerDomain} from '../manufacturer.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { CountryCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'manufacturer-query',
    templateUrl: './manufacturerQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        CountryCodeFindFormComponent
    ]
})

export class ManufacturerQuery extends ManufacturerCommonController implements OnInit, OnDestroy {
    manufacturerQueryService: ManufacturerQueryService;
    angularDataService: AngularDataService;
    domain: ManufacturerDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    previousState: string;
    @ViewChild(CountryCodeFindFormComponent) countryCodeFindFormComponent : CountryCodeFindFormComponent;

    constructor(manufacturerQueryService: ManufacturerQueryService, angularDataService: AngularDataService,
        manufacturerDomain: ManufacturerDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService){
        super('manufacturerQuery', angularDataService, navigationService, manufacturerDomain, tipSharedService);
        
        this.manufacturerQueryService = manufacturerQueryService;
        this.angularDataService = angularDataService;
        this.domain = manufacturerDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('app.codemaintenance.manufacturer')) {
            this.domain.clear();
        }

        this.previousState = tipSharedService.stateInfoService.getPreviousState();

        console.log(tipSharedService.stateInfoService.getPreviousState());
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.userData = {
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
        // TODO: Fix hlog usage - $log.info('queryData');
        let params = {
            manufacturer:         this.domain.userData.manufacturer,
            manufacturerDesc:     this.domain.userData.manufacturerDesc,
            city:                 this.domain.userData.city,
            state:                this.domain.userData.state,
            zip:                  this.domain.userData.zip,
            country:              this.domain.userData.country,
            issuingAgencyCode:    this.domain.userData.issuingAgencyCode,
            enterpriseIdentifier: this.domain.userData.enterpriseIdentifier,
            rStatus:              this.domain.active == true ? "A" : "I",
            businessUnit:         this.userData.businessUnit,
            queryLbu:             this.domain.userData.usingChildren
        }
        this.manufacturerQueryService.getManufacturerList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('manufacturerList: ', data);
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
        this.countryCodeFindFormComponent.showFindForm();
    }

    countryCodeGridClickOK(data) {
        this.domain.userData.country = data[0].countryCode;
    }
}
