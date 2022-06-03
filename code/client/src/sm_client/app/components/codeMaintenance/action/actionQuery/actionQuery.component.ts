'use strict';
import $log from 'hlog';
import { ActionCommonController } from '../actionCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { ActionQueryService } from './actionQuery.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { ActionDomain } from '../action.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 

@Component({
	selector: 'action-query',
	templateUrl: './actionQuery.html'
})
export class ActionQuery extends ActionCommonController implements OnInit, OnDestroy {
    actionQueryService: ActionQueryService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(actionQueryService: ActionQueryService, dataService: DataService, 
        actionDomain: ActionDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("actionQuery", dataService, uiRouter, actionDomain, rootScope);

        this.actionQueryService = actionQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {
            "active":        true,
            "usingChildren": false
        };
    }

    query() {
        $log.info( 'query' );
        let params = {
            "actionCode":          this.domain.query.actionCode,
            "actionCodeDesc":      this.domain.query.actionCodeDesc,
            "isReplacementAction": this.domain.query.isReplacementAction ? 'T' : !this.isNullOrUndefined(this.domain.query.isReplacementAction) ? 'F' : null,
            "rstatus":             this.domain.query.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.query.usingChildren
        };
        this.actionQueryService.listActionCodes(params)
            .subscribe( data => {
                $log.info( 'actionList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.actionCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.uiRouter.stateService.go('app.codemaintenance.action.actionlist');
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
