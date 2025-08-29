// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CountryCodeQueryService } from './countryCodeQuery.service';
import {CountryCodeDomain} from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import {dateToFrmtDateDetailed} from '../../../../../../sm_client/app/utils/dateUtils'; 
import { CountryCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/countryCodeQueryRequestDTO.model';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CountryCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'country-code-query',
	templateUrl: './countryCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceComponent, 
        FormsModule, 
        GenericCodeMaintenanceQueryComponent, 
        GenericCodeMaintenanceQueryButtonRowComponent,
        CountryCodeFindFormComponent,
        TipInfoDrilldownComponent
    ]
})
export class CountryCodeQuery extends BaseComponentController {
    countryCodeQueryService: CountryCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(countryCodeQueryService: CountryCodeQueryService, angularDataService: AngularDataService, 
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("countryCodeQuery", angularDataService, navigationService, countryCodeDomain, tipSharedService);
        
        this.countryCodeQueryService = countryCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = countryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: CountryCodeQueryRequestDTO = {
            countryCode: this.domain.userData.countryCode,
            countryName: this.domain.userData.countryName,
            rstatus: this.domain.userData.rstatus
        };

        this.countryCodeQueryService.getCountryCodeList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.countryCodeList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
