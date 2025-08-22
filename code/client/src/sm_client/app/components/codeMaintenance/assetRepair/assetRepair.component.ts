// LINT_TAG E31B4367EF1907015F2870C4515DB1684151D660409FBF2B07C0C4F8B2291F44
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {AssetRepairService} from './assetRepair.service';
import {AssetRepairDomain} from './assetRepair.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { AssetRepairRequestDTO } from 'src/sm_client/app/common/common/dataservice/dto/assetRepairRequestDTO.model';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/common/dataservice/dto/gtTypeGetRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'asset-repair',
    templateUrl: './assetRepair.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
})

export class AssetRepair extends BaseComponentController implements OnInit, OnDestroy{
    assetRepairService: AssetRepairService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetRepairDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(assetRepairService: AssetRepairService, angularDataService: AngularDataService, assetRepairDomain: AssetRepairDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super('assetRepair', angularDataService, navigationService, assetRepairDomain, tipSharedService);
        this.domain = assetRepairDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.assetRepairService = assetRepairService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.assetrepair")) {
            this.domain.clear();
        }
        super.activate();
    }

    ngOnInit(): void {
        super.onInit();
        this.getGtType();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_REPAIR);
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
        let params: AssetRepairRequestDTO = {
            "isNew":            false,
            "businessUnit":     this.userData.businessUnit,
            "toolNum":          this.domain.currentSelectedRecord.toolNum,
            "repairStartDate":  dateToFrmtDate(this.domain.currentSelectedRecord.repairStartDate),
            "repairHrs":        this.domain.currentSelectedRecord.repairHrs,
            "repairEndDate":    dateToFrmtDate(this.domain.currentSelectedRecord.repairEndDate),
            "repairCost":       this.domain.currentSelectedRecord.repairCost,
            "repairCode":       this.domain.currentSelectedRecord.repairCode,
            "loginid":          this.domain.currentSelectedRecord.loginid,
            "repairMtsn":       this.domain.currentSelectedRecord.repairMtsn,
            "ncsn":             this.domain.currentSelectedRecord.ncsn,
            "repairedBy":       this.domain.currentSelectedRecord.repairedBy,
            "repairSn":         this.domain.currentSelectedRecord.repairSn,
            "workOrder":        this.domain.currentSelectedRecord.workOrder,
            "attachmentGrp":    this.domain.currentSelectedRecord.attachmentGrp,
            "gtype":            this.domain.currentSelectedRecord.gtype,
            "replaceByToolNum": this.domain.currentSelectedRecord.replaceByToolNum,
            "purchaseOrder":    this.domain.currentSelectedRecord.purchaseOrder,
            "ncRequired":       this.domain.currentSelectedRecord.ncRequired,
            "replaceAction":    this.domain.currentSelectedRecord.replaceAction,
            "RStatus":          isReactivating ? "A" : "I",
            "warningAccepted":  [],
            "isDeletingOrReactivating" : true
        };

        this.assetRepairService.saveUpdateAssetRepair(params)
            .subscribe( data => {
                console.log( 'deleteAssetRepair: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                    this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    getGtType() {
        let params: GtTypeGetRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.assetRepairService.getGtType(params).subscribe(result => {
            this.domain.gtSetup = result.gtType;
        });
    }
}
