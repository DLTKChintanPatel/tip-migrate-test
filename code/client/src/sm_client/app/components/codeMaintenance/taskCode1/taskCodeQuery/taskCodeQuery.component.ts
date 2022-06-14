// LINT_TAG 1BADAA88F27711F3C759BAB524418E4E4BF90C06ACDFE243BEC98BC13D0D09A1
'use strict';
import $log from 'hlog';
import { TaskCodeCommonController } from '../taskCodeCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import {  TaskCodeQueryService } from './taskCodeQuery.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TaskCodeDomain } from '../taskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils'; 
import failureModeListService from '../../failureMode/failureModeList/failureModeList.svc';

@Component({
	selector: 'appr-reject-query',
	templateUrl: './taskCodeQuery.html'
})

export class TaskCodeQuery extends TaskCodeCommonController implements OnInit, OnDestroy {

    taskCodeQueryService:  TaskCodeQueryService;
    domain: TaskCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(taskCodeQueryService:  TaskCodeQueryService, dataService: DataService, taskCodeDomain: TaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super('taskCodeQuery', dataService, uiRouter, taskCodeDomain, rootScope);

        this.taskCodeQueryService = taskCodeQueryService;
        this.domain = taskCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;


        rootScope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "active": true,
            "usingChildren": false
        };
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "taskCode":     this.domain.queryData.taskCode,
            "taskDesc":     this.domain.queryData.taskDesc,
            "skillLevel":   this.domain.queryData.skillLevel,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.taskCodeQueryService.getDMTaskCode( params )
            .subscribe( data => {
                $log.info( 'getTaskCodeList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
                } else {
                    this.domain.originalGridData = data.taskRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    findSkillLevel() {
        // openSkillLevelFindForm(this);
        // angular.element("#skillLevelQuery").modal("show");
    }

    skillLevelFindFormGridClickOK(result) {
        this.domain.queryData.skillLevel = result.skillLevel;
        // angular.element("#skillLevelQuery").modal("hide");
    }
}

