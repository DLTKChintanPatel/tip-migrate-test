// LINT_TAG 100F34AC0E9C81CFD00B485A1F4F06709A415441B8F6582F7002C8992C2FD713
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { WorkCenterDomain } from '../workCenter.domain';
import { WorkCenterCommonController } from '../workCenterCommon.controller';
import { WorkCenterQueryService } from './workCenterQuery.service';

@Component({
    selector: 'work-center-query',
    templateUrl: './workCenterQuery.html'
  })
export class WorkCenterQuery extends WorkCenterCommonController implements OnInit, OnDestroy {
    workCenterQueryService: WorkCenterQueryService;
    dataSerice: DataService;
    domain: WorkCenterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    rootScope: any;
    vari: any[];
    workCenterMRUValues: any;

    constructor(workCenterQueryService: WorkCenterQueryService, dataService: DataService, workCenterDomain: WorkCenterDomain,
        messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super('workCenterQuery', dataService, uiRouter, workCenterDomain, rootScope);
        this.workCenterQueryService = workCenterQueryService;
        this.dataService = dataService;
        this.domain = workCenterDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.rootScope = rootScope;
        this.vari = this.dataService.languageObject;

        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            $log.info( 'recordChanged' );
        });
    }
 
    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            usingChildren: false,
            workCenter: null,
            wcDesc: null,
        };
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        if (this.domain.queryData.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        let params = {
            "workCenter":   this.domain.queryData.workCenter,
            "description":  this.domain.queryData.wcDesc,
            "businessUnit": this.userData.businessUnit,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.workCenterQueryService.findWorkCenterList( params ).toPromise()
            .then( data => {
                $log.info( 'getWorkCenterList: ', data );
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
}