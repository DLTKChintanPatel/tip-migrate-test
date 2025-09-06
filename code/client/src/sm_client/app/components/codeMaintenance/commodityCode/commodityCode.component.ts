'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {CommodityCodeService} from './commodityCode.service';
import {CommodityCodeDomain} from './commodityCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CommCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeUpdateRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'commodity-code',
    templateUrl: './commodityCode.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
  })
export class CommodityCode extends BaseComponentController implements OnInit, OnDestroy{
    commodityCodeService: CommodityCodeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CommodityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(commodityCodeService: CommodityCodeService, angularDataService: AngularDataService,
        commodityCodeDomain: CommodityCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("commodityCode", angularDataService, navigationService, commodityCodeDomain, tipSharedService, router);

        this.domain = commodityCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.commodityCodeService = commodityCodeService;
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].COMMODITY_CODE);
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
        let params : CommCodeUpdateRequestDTO = {
            "isNew":          false,
            "commRecord":     this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.commRecord.RStatus = isReactivating == true ? "A" : "I";

        this.commodityCodeService.saveUpdateCommodityCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateCommodityCode: ', data );
                if ( data.message ) {
                    let warningMessageParent = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessageParent = warningMessageParent.replace("%1%", this.vari[0].COMMODITY_CODE);
                    this.messageDialogBoxService.show(warningMessageParent, MESSAGE_DIALOG_BOX.OK);

                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            } );
       
    }
}
