// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {AssetStatusService} from './assetStatus.service';
import {AssetStatusDomain} from './assetStatus.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'asset-status',
    templateUrl: './assetStatus.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class AssetStatus extends BaseComponentController implements OnInit, OnDestroy{
    assetStatusService: AssetStatusService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    systemGeneratedAssetStatuses : string[] = ['IE', 'IS', 'L', 'NEW', 'N', 'OC', 'OS', 'TI', 'TO'];
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(assetStatusService: AssetStatusService, angularDataService: AngularDataService,
        assetStatusDomain: AssetStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("assetStatus", angularDataService, navigationService, assetStatusDomain, tipSharedService);

        this.domain = assetStatusDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.assetStatusService = assetStatusService;
        this.vari = this.angularDataService.returnLanguage();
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_STATUS);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        if(this.systemGeneratedAssetStatuses.includes(this.domain.currentSelectedRecord.gtStatusCode)){
            let warningMessage = this.vari[0].SYSTEM_GENERATED_CODE_UNABLE_TO_REMOVE_MESSAGE;
            warningMessage = warningMessage.replace("%1%", this.vari[0].STATUS_CODE +" "+this.domain.currentSelectedRecord.gtStatusCode);
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }else{
            this.deleteOrReactivateSelectedRecord(false);
        }
    }

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params = {
            "isNew":                  false,
            "businessUnit":           this.userData.businessUnit,
            "gtStatusCode":           this.domain.currentSelectedRecord.gtStatusCode,
            "statusDesc":             this.domain.currentSelectedRecord.statusDesc,
            "status":                 isReactivating ? "A" : "I" ,
            "preventModUsage":        this.domain.currentSelectedRecord.preventModUsage,
            "preventTransChkOut":     this.domain.currentSelectedRecord.preventTransChkOut,
            "recalcCalDueChkOutEmp":  this.domain.currentSelectedRecord.recalcCalDueChkOutEmp,
            "recalcCalDueChkOutSup":  this.domain.currentSelectedRecord.recalcCalDueChkOutSup,
            "recalcCalDueTransOut":   this.domain.currentSelectedRecord.recalcCalDueTransOut,
            "preventToolsFromReport": this.domain.currentSelectedRecord.preventToolsFromReport,
            "preventCalib":           this.domain.currentSelectedRecord.preventCalib
        };

        this.assetStatusService.deleteOrReactivateAssetStatus( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TOOLCONSUMABLE_STATUS);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                    this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
