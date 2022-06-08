'use strict';
import $log from 'hlog';
import { EndUsePartModelCommonController } from '../endUsePartModelCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { endUsePartModelQueryService } from './endUsePartModelQuery.service';
import DataService from '../../../../common/dataservice/dataService';
import { EndUsePartModelDomain } from '../endUsePartModel.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import lodash from 'lodash';

@Component({
	selector: 'end-use-part-model-query',
	templateUrl: './endUsePartModelQuery.html'
})
export class EndUsePartModelQuery extends EndUsePartModelCommonController implements OnInit, OnDestroy {
    endUsePartModelQueryService: endUsePartModelQueryService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(endUsePartModelQueryService: endUsePartModelQueryService, dataService: DataService, 
        endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("endUsePartModelQuery", dataService, uiRouter, endUsePartModelDomain, rootScope, messageDialogBoxService);

        this.endUsePartModelQueryService = endUsePartModelQueryService;
        if (!rootScope.previousState.name.includes("app.codemaintenance.endusepartmodel")) {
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
        $log.info('clearQuery');
        this.domain.queryData = {};
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "modelNumber":  this.domain.queryData.modelNumber,
            "modelDesc":    this.domain.queryData.modelDesc,
            "loginid":      this.domain.queryData.loginid,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.endUsePartModelQueryService.getEndUsePartModelList(params)
            .subscribe(data => {
                $log.info('endUsePartModelList: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let temp = data.endUsePartModelList;
                    for (let i = 0; i < 20; i++) {
                        temp.forEach(row => row.modelDesc = row.modelDesc+i);
                        this.domain.originalGridData.push(...lodash.cloneDeep(temp))
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.uiRouter.stateService.go('app.codemaintenance.endusepartmodel.endusepartmodellist');
                }
            });
    }
}
