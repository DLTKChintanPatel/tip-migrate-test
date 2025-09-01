// LINT_TAG 55D64DD3012C4C04D007548D159EFE616909F9B52120E3866C086F0425C66629
'use strict';
import { GetContractRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getContractRequestDTO.model';
import { ProjectQueryService } from './projectQuery.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { ProjectCommonController } from '../projectCommon.controller';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { ProjectDomain } from '../project.domain';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
// TODO: Fix hlog import - import $log from "hlog";
import { showModal } from '../../../../utils/htmlComponentUtils';

@Component({
	selector: 'project-query',
	templateUrl: './projectQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],  })
export class ProjectQuery extends ProjectCommonController implements OnInit, OnDestroy {
    projectQueryService: ProjectQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProjectDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    constructor(projectQueryService: ProjectQueryService, angularDataService: AngularDataService, projectDomain: ProjectDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
            super("projectQuery",projectQueryService, angularDataService,messageDialogBoxService, navigationService, projectDomain, tipSharedService);
            this.projectQueryService = projectQueryService;
            this.angularDataService = angularDataService;
            this.domain = projectDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.active = true;
        this.domain.userData = {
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
        // TODO: Fix hlog usage - $log.info('queryData');
        let params = {
            "project":         this.domain.userData.project,
            "projectDesc":     this.domain.userData.projectDesc,
            "contract":        this.domain.userData.contract,
            "priorityRating":  this.domain.userData.priorityRating,
            "contractType":    this.domain.userData.contractType,
            "appliesToFracas": this.domain.userData.appliesToFracas == true ? 'T' : (this.domain.userData.appliesToFracas == false ? 'F' : null),
            "RStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "loginId":         this.userData.loginId,
            "queryLbu":        this.domain.userData.usingChildren
        };
        this.projectQueryService.getProjectList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('projectList: ', data);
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
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.project.projectlist')]));
                }
            });
    }
    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
