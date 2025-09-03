// LINT_TAG 1BADAA88F27711F3C759BAB524418E4E4BF90C06ACDFE243BEC98BC13D0D09A1
'use strict';
import $log from 'hlog';
import { TaskCodeCommonController } from '../taskCodeCommon.controller';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {  TaskCodeQueryService } from './taskCodeQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TaskCodeDomain } from '../taskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import { SkillLevelFindFormComponent } from '../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
@Component({
    selector: 'task-code-query',
    templateUrl: './taskCodeQuery.html',
    standalone: false
})

export class TaskCodeQuery extends TaskCodeCommonController implements OnInit, OnDestroy {

    taskCodeQueryService:  TaskCodeQueryService;
    domain: TaskCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;
    

    constructor(taskCodeQueryService:  TaskCodeQueryService, angularDataService: AngularDataService, taskCodeDomain: TaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('taskCodeQuery', angularDataService, uiRouter, taskCodeDomain, tipSharedService);

        this.taskCodeQueryService = taskCodeQueryService;
        this.domain = taskCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'RECORD_CHANGED', ()=> {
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
        this.taskCodeQueryService.getTaskCodeList( params )
            .subscribe( data => {
                $log.info( 'getTaskCodeList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
                } else {
                    this.domain.originalGridData = data.taskRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = {};
                    this.navToListTab();
                }
            } );
    }
    
   openFindForm() {
      this.skillLevelFindFormComponent.showFindForm();
   }

   
  findFormOkClicked(rows) {
    this.domain.queryData.skillLevel = rows[0].skillLevel;
   }

}

