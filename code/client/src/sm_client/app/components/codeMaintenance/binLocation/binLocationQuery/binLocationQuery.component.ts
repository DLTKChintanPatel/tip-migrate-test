// LINT_TAG 2472B68ACCD9CEDEF7C3D3FA1E615AF13CCF58994A029DF91651F763E8645E27
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { BinLocationCommonController } from '../binLocationCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BinLocationQueryService } from './binLocationQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BinLocationDomain } from '../binLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'bin-location-query',
	templateUrl: './binLocationQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})

export class BinLocationQuery extends BinLocationCommonController implements OnInit, OnDestroy {
   
    binLocationQueryService: BinLocationQueryService;
    domain: BinLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;
   
    constructor(binLocationQueryService: BinLocationQueryService , angularDataService: AngularDataService, binLocationDomain: BinLocationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
       
        super("binLocationQuery",angularDataService, navigationService, binLocationDomain, tipSharedService);
        this.binLocationQueryService = binLocationQueryService;
        this.domain = binLocationDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.subscribeToEventQueueService(tipSharedService.appDomain,  'RECORD_CHANGED', ()=> {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        } );
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {};
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "binLocationCode":     this.domain.queryData.binLocationCode,
            "binLocationCodeDesc": this.domain.queryData.binLocationCodeDesc,
            "rStatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.binLocationQueryService.getBinLocationList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'binLocationList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {});
                } else {
                    this.domain.originalGridData = data.binRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.navToListTab();
                }
            } );
    }
}

