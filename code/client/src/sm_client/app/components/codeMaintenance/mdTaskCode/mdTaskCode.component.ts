// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {MdTaskCodeService} from './mdTaskCode.service';
import {MdTaskCodeDomain} from './mdTaskCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SaveOrUpdateDmTaskCodeRequestDTO } from 'src/sm_client/app/common/common/dataservice/dto/saveOrUpdateDmTaskCodeReqeustDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'md-task-code',
    templateUrl: './mdTaskCode.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class MdTaskCode extends BaseComponentController implements OnInit, OnDestroy{
    mdTaskCodeService: MdTaskCodeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: MdTaskCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(mdTaskCodeService: MdTaskCodeService, angularDataService: AngularDataService,
        mdTaskCodeDomain: MdTaskCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("mdTaskCode", angularDataService, navigationService, mdTaskCodeDomain, tipSharedService);

        this.domain = mdTaskCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdTaskCodeService = mdTaskCodeService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TASK_CODE);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }      

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params : SaveOrUpdateDmTaskCodeRequestDTO = {
            gtaskCode: {
                ...this.domain.currentSelectedRecord,
                rstatus: 'A'
            },
            businessUnit:   this.userData.businessUnit,
            isNew:          false,
            isReactivating: isReactivating,
        };

        if(!isReactivating) {
            params.gtaskCode.rstatus = 'I';
        }

        this.mdTaskCodeService.updateSaveMdTaskCode(params).subscribe(data => {
            if (data?.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TASK_CODE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
                this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}
