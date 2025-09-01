'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { EndUsePartModelCommonController } from '../endUsePartModelCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { endUsePartModelQueryService } from './endUsePartModelQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EndUsePartModelDomain } from '../endUsePartModel.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';

@Component({
	selector: 'end-use-part-model-query',
	templateUrl: './endUsePartModelQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class EndUsePartModelQuery extends EndUsePartModelCommonController implements OnInit, OnDestroy {
    endUsePartModelQueryService: endUsePartModelQueryService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(endUsePartModelQueryService: endUsePartModelQueryService, angularDataService: AngularDataService, endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("endUsePartModelQuery", angularDataService, navigationService, endUsePartModelDomain, tipSharedService, messageDialogBoxService);

        this.endUsePartModelQueryService = endUsePartModelQueryService;
        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.endusepartmodel")) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.userData = {};
        this.domain.userData.usingChildren = false;
        this.domain.userData.active = true;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info('queryData');
        let params = {
            "modelNumber":  this.domain.userData.modelNumber,
            "modelDesc":    this.domain.userData.modelDesc,
            "loginid":      this.domain.userData.loginid,
            "rStatus":      this.domain.userData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.userData.usingChildren
        };
        this.endUsePartModelQueryService.getEndUsePartModelList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('endUsePartModelList: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.endUsePartModelList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.endusepartmodel.endusepartmodellist')]));
                }
            });
    }
}
