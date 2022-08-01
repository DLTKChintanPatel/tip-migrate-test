// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {CommodityCodeService} from './commodityCode.service';
import {CommodityCodeDomain} from './commodityCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import $log from 'hlog';
import { CommCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeUpdateRequestDTO.model';


@Component({
	selector: 'commodity-code',
    templateUrl: './commodityCode.html'
  })
export class CommodityCode extends BaseComponentController implements OnInit, OnDestroy{
    commodityCodeService: CommodityCodeService;
    dataService: DataService;
    vari: any[];
    domain: CommodityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(commodityCodeService: CommodityCodeService, dataService: DataService,
        commodityCodeDomain: CommodityCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("commodityCode", dataService, uiRouter, commodityCodeDomain, tipSharedService);

        this.domain = commodityCodeDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.commodityCodeService = commodityCodeService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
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
                $log.info( 'saveUpdateCommodityCode: ', data );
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
