// LINT_TAG B6156555CEF9797D7F16E9125A2BD9B208C5DF60A538EE9BFCC541E3252EC5F1
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { TmPersonnelTypeCommonController } from '../tmPersonnelTypeCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  TmPersonnelTypeQueryService } from './tmPersonnelTypeQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmPersonnelTypeDomain } from '../tmPersonnelType.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'tm-personnel-type-query',
	templateUrl: './tmPersonnelTypeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],    
})
export class TmPersonnelTypeQuery extends TmPersonnelTypeCommonController implements OnInit, OnDestroy{
   
    tmPersonnelTypeQueryService: TmPersonnelTypeQueryService;
    domain: TmPersonnelTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(tmPersonnelTypeQueryService: TmPersonnelTypeQueryService, tmPersonnelTypeDomain: TmPersonnelTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('tmPersonnelTypeQueryService', navigationService, tmPersonnelTypeDomain, tipSharedService);
        this.angularDataService = tipSharedService.angularDataService;
        this.tmPersonnelTypeQueryService = tmPersonnelTypeQueryService;
        this.domain = tmPersonnelTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'RECORD_CHANGED', ()=> {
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
        this.domain.queryData.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "personnelType":     this.domain.queryData.personnelType,
            "personnelTypeDesc": this.domain.queryData.personnelTypeDesc,
            "rStatus":           this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit,
            "queryLbu":          this.domain.queryData.usingChildren
        };
        this.tmPersonnelTypeQueryService.getPersonnelTypeList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getTmPersonnelTypeList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.personnelTypeList;
                    this.domain.currentGridResults = data.personnelTypeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = {};
                    this.navToListTab();
                }
            } );
    }
}

