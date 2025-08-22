// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {InspectionLevelService} from './inspectionLevel.service';
import {InspectionLevelDomain} from './inspectionLevel.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { InspectionLevelUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelUpdateRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'inspection-level',
    templateUrl: './inspectionLevel.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class InspectionLevel extends BaseComponentController implements OnInit, OnDestroy{
    inspectionLevelService: InspectionLevelService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: InspectionLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(inspectionLevelService: InspectionLevelService, angularDataService: AngularDataService,
        inspectionLevelDomain: InspectionLevelDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("inspectionLevel", angularDataService, navigationService, inspectionLevelDomain, tipSharedService);

        this.domain = inspectionLevelDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.inspectionLevelService = inspectionLevelService;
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].INSPECTION_LEVEL);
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

    // Defaulting to use as a delete as this component does not have active/inactive records.
    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        if (this.domain.currentSelectedRecord.tipDefault == 'T') {
            this.warningMessage = this.getVariMessage('CANNOT_DELETE_A_TIP_DEFAULT_INSPECTION_LEVEL');
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params : InspectionLevelUpdateRequestDTO = {
            inspectionLevel: {
                ...this.domain.currentSelectedRecord,
            },
            businessUnit: this.userData.businessUnit,
            isNew:        false,
            isDeleting:   true
        };

        this.inspectionLevelService.saveOrUpdateRecord(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
                this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}
