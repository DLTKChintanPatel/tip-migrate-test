// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {CountryCodeService} from './countryCode.service';
import {CountryCodeDomain} from './countryCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { SaveCountryCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveCountryCodeRequestDTO.model';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'country-code',
    templateUrl: './countryCode.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class CountryCode extends BaseComponentController implements OnInit, OnDestroy{
    countryCodeService: CountryCodeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(countryCodeService: CountryCodeService, angularDataService: AngularDataService,
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("countryCode", angularDataService, navigationService, countryCodeDomain, tipSharedService);

        this.domain = countryCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.countryCodeService = countryCodeService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.countrycode")) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COUNTRY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
            
    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params : SaveCountryCodeRequestDTO = {
            "gCountryCode": {
                ...this.domain.currentSelectedRecord,
                "rstatus": isReactivating ? "A" : "I"
            }
        };

        this.countryCodeService.deleteOrReactivateCountryCodeRecord(params)
            .subscribe(data => {
                if (!data.success) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                    this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
