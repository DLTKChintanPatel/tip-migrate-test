'use strict';
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CountryCodeQueryService } from './countryCodeQuery.service';
import {CountryCodeDomain} from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { CountryCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/countryCodeQueryRequestDTO.model';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'country-code-query',
	templateUrl: './countryCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class CountryCodeQuery extends BaseComponentController {
    countryCodeQueryService: CountryCodeQueryService;
    angularDataService: AngularDataService;
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(countryCodeQueryService: CountryCodeQueryService, angularDataService: AngularDataService,
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("countryCodeQuery", angularDataService, navigationService, countryCodeDomain, tipSharedService, router);

        this.countryCodeQueryService = countryCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = countryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    queryData() {
        let params: CountryCodeQueryRequestDTO = {
            countryCode: this.domain.queryData.countryCode,
            countryName: this.domain.queryData.countryName,
            rstatus: this.domain.queryData.active ? 'A' : 'I'
        };

        this.countryCodeQueryService.getCountryCodeList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = (data.countryCodeList || []).map(record => {
                        record.dateModifiedValue = dateToFrmtDateDetailed(record.dateModified);
                        return record;
                    });
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
