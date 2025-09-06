'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { WorkCenterDomain } from '../workCenter.domain';
import { WorkCenterCommonController } from '../workCenterCommon.controller';
import { WorkCenterQueryService } from './workCenterQuery.service';

@Component({
    selector: 'work-center-query',
    templateUrl: './workCenterQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ],  })
export class WorkCenterQuery extends WorkCenterCommonController implements OnInit, OnDestroy {
    workCenterQueryService: WorkCenterQueryService;
    dataSerice: AngularDataService;
    domain: WorkCenterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    workCenterMRUValues: any;

    constructor(workCenterQueryService: WorkCenterQueryService, angularDataService: AngularDataService, workCenterDomain: WorkCenterDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('workCenterQuery', angularDataService, navigationService, workCenterDomain, tipSharedService, router);
        this.workCenterQueryService = workCenterQueryService;
        this.angularDataService = angularDataService;
        this.domain = workCenterDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        });
    }
 
    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.userData = {
            usingChildren: false,
            workCenter: null,
            wcDesc: null,
        };
        this.domain.active = true;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        if (this.domain.userData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.userData.workCenter);
        }
        let params = {
            "workCenter":   this.domain.userData.workCenter,
            "description":  this.domain.userData.wcDesc,
            "businessUnit": this.userData.businessUnit,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "queryLbu":     this.domain.userData.usingChildren
        };
        this.workCenterQueryService.findWorkCenterList( params ).toPromise()
            .then( data => {
                // TODO: Fix hlog usage - $log.info( 'getWorkCenterList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.workCenterList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}// Missing CommonModule export
