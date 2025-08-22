// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmRoomSetupQueryService } from './tmRoomSetupQuery.service';
import {TmRoomSetupDomain} from '../tmRoomSetup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';
// TODO: Fix hlog import - import $log from "hlog";

@Component({
	selector: 'tm-room-setup-query',
	templateUrl: './tmRoomSetupQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class TmRoomSetupQuery extends BaseComponentController implements OnInit, OnDestroy {
    tmRoomSetupQueryService: TmRoomSetupQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmRoomSetupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(tmRoomSetupQueryService: TmRoomSetupQueryService, angularDataService: AngularDataService, 
        tmRoomSetupDomain: TmRoomSetupDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmRoomSetupQuery", angularDataService, navigationService, tmRoomSetupDomain, tipSharedService);
        
        this.tmRoomSetupQueryService = tmRoomSetupQueryService;
        this.angularDataService = angularDataService;
        this.domain = tmRoomSetupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "roomSetup":     this.domain.queryData.roomSetup,
            "roomSetupDesc": this.domain.queryData.roomSetupDesc,
            "rStatus":       this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.queryData.usingChildren
        };
        this.tmRoomSetupQueryService.getTmRoomSetupList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getTmRoomSetupList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setOriginalGridData(data.roomSetupList);
                    this.domain.setCurrentGridResults(data.roomSetupList);
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}
