'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { ManufacturerCommonController } from '../manufacturerCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ManufacturerQueryService } from './manufacturerQuery.service';
import {ManufacturerDomain} from '../manufacturer.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { CountryCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GCountryCode } from 'src/sm_client/app/common/dataservice/domain/gCountryCode.model';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
    selector: 'manufacturer-query',
    templateUrl: './manufacturerQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        CountryCodeFindFormComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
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
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super('manufacturerQuery', angularDataService, navigationService, manufacturerDomain, tipSharedService, router);
        
        this.manufacturerQueryService = manufacturerQueryService;
        this.angularDataService = angularDataService;
        this.domain = manufacturerDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('/app/codemaintenance/manufacturer')) {
            this.domain.clear();
        }

        this.previousState = tipSharedService.stateInfoService.getPreviousState();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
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

    countryCodeGridClickOK(data?: GCountryCode[]) {
        if(!listNullOrEmpty(data)) {
            this.domain.queryData.country = data[0].countryCode;
        }
    }
}
