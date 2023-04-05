// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {LocationCodeService} from './locationCode.service';
import {LocationCodeDomain} from './locationCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import $log from 'hlog';
import { SaveLocationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLocationCodeRequestDTO.model';


@Component({
	selector: 'location-code',
    templateUrl: './locationCode.html'
  })
export class LocationCode extends BaseComponentController implements OnInit, OnDestroy{
    locationCodeService: LocationCodeService;
    dataService: DataService;
    vari: any[];
    domain: LocationCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(locationCodeService: LocationCodeService, dataService: DataService,
        locationCodeDomain: LocationCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("locationCode", dataService, uiRouter, locationCodeDomain, tipSharedService);

        this.domain = locationCodeDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.locationCodeService = locationCodeService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].LOCATION_CODE);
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
        let params: SaveLocationCodeRequestDTO = {
            "isNew":          false,
            "locCode":        this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.locCode.RStatus = isReactivating == true ? "A" : "I";

        this.locationCodeService.saveUpdateLocationCode( params )
            .subscribe( data => {
                $log.info( 'saveUpdateLocationCode: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = this.warningMessage.replace("%1%", this.vari[0].LOCATION);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            })
     
    }
}
