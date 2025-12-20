'use strict';
import { TaskCodeCommonController } from '../taskCodeCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  TaskCodeQueryService } from './taskCodeQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TaskCodeDomain } from '../taskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { SkillLevelFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'task-code-query',
	templateUrl: './taskCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        SkillLevelFindFormModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class TaskCodeQuery extends TaskCodeCommonController implements OnInit, OnDestroy {
    taskCodeQueryService:  TaskCodeQueryService;
    domain: TaskCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;

    constructor(taskCodeQueryService:  TaskCodeQueryService, angularDataService: AngularDataService, taskCodeDomain: TaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('taskCodeQuery', angularDataService, navigationService, taskCodeDomain, tipSharedService, router);

        this.taskCodeQueryService = taskCodeQueryService;
        this.domain = taskCodeDomain;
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
        this.domain.queryData = {
            "active": true,
            "usingChildren": false
        };
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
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

