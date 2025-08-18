'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { SubscriptionIdentifierDomain } from '../subscriptionIdentifier.domain';
import { SubscriptionIdentifierCommonController } from '../subscriptionIdentifierCommon.controller';
import { SubscriptionIdentifierQueryService } from './subscriptionIdentifierQuery.service';

@Component({
    selector: 'subscription-identifier-query',
    templateUrl: './subscriptionIdentifierQuery.html'
  })
export class SubscriptionIdentifierQuery extends SubscriptionIdentifierCommonController implements OnInit, OnDestroy {
    subscriptionIdentifierQueryService: SubscriptionIdentifierQueryService;
    dataSerice: AngularDataService;
    domain: SubscriptionIdentifierDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    subscriptionIdentifierMRUValues: any;

    constructor(subscriptionIdentifierQueryService: SubscriptionIdentifierQueryService, angularDataService: AngularDataService, subscriptionIdentifierDomain: SubscriptionIdentifierDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('subscriptionIdentifierQuery', angularDataService, navigationService, subscriptionIdentifierDomain, tipSharedService);
        this.subscriptionIdentifierQueryService = subscriptionIdentifierQueryService;
        this.angularDataService = angularDataService;
        this.domain = subscriptionIdentifierDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.active = true;
        this.domain.queryData = {
            includeChild: false,
            subscriptionIdent: null,
            subscriptionDesc: null,
        }
    }

    queryData() {
        $log.info('queryData');
        let params = {
            subscriptionIdent: this.domain.queryData.subscriptionIdent,
            subscriptionDesc: this.domain.queryData.subscriptionDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.queryData.includeChild,
        };
        this.subscriptionIdentifierQueryService.getSubscriptionIdentifierList(params)
            .subscribe(data => {
                $log.info('subscriptionIdentifierList: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = lodash.cloneDeep(data.subscriptionIdentifierList);
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.uiRouter.stateService.go('app.codemaintenance.subscriptionidentifier.subscriptionidentifierlist');
                }
            });
    }

}