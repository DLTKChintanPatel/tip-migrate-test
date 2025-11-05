'use strict';

import { ProjectQueryService } from './projectQuery.service';
import { ProjectCommonController } from '../projectCommon.controller';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { ProjectDomain } from '../Project.domain'
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';

@Component({
	selector: 'project-query',
	templateUrl: './projectQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ]
})
export class ProjectQuery extends ProjectCommonController implements OnInit, OnDestroy {
    projectQueryService: ProjectQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProjectDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    constructor(projectQueryService: ProjectQueryService, angularDataService: AngularDataService, projectDomain: ProjectDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
            super("projectQuery",projectQueryService, angularDataService,messageDialogBoxService, navigationService, projectDomain, tipSharedService, router);
            this.projectQueryService = projectQueryService;
            this.angularDataService = angularDataService;
            this.domain = projectDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;
    }

    clearQuery() {
        this.domain.active = true;
        this.domain.queryData = {
            "contractType":  "",
            "usingChildren": false
        };
        this.domain.active = true;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        let params = {
            "project":         this.domain.queryData.project,
            "projectDesc":     this.domain.queryData.projectDesc,
            "contract":        this.domain.queryData.contract,
            "priorityRating":  this.domain.queryData.priorityRating,
            "contractType":    this.domain.queryData.contractType,
            "appliesToFracas": this.domain.queryData.appliesToFracas == true ? 'T' : (this.domain.queryData.appliesToFracas == false ? 'F' : null),
            "RStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "loginId":         this.userData.loginId,
            "queryLbu":        this.domain.queryData.usingChildren
        };
        this.projectQueryService.getProjectList(params)
            .subscribe(data => {
                if (data.message && data.messageType != "INFO") {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.message && data.messageType == "INFO"){
                        let message = data.message;
                        this.warningMessage = this.getVariMessage(message);
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    let modifiedData = data.contractList.map(row => {
                        row.appliesToFracas = row.appliesToFracas == 'T' ? true : false;
                        row.useProjMrbAppr = row.useProjMrbAppr == 'T' ? true : false;
                        row.contractType = row.contractType ? row.contractType : '';
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.gridSettings = {};
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navigate([this.convertStateToRoute('app.codemaintenance.project.projectlist')]);
                }
            });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
