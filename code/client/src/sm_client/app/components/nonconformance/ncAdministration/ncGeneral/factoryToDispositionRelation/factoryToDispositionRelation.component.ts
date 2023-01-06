// LINT_TAG 51F18EF5D640F4553E943F1F3664929A7275E22F4F6B620B1AB7C767964D8AAC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {FactoryToDispositionRelationService} from './factoryToDispositionRelation.svc';
import {FactoryToDispositionRelationDomain} from './factoryToDispositionRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { FactoryToDispositionRelationCommonController } from './factoryToDispositionRelationCommon.controller';
import { DOMAIN_EVENT_TYPES } from '../../../../common/enums-angular';

@Component({
    selector: 'factory-to-disposition-relation',
    templateUrl: './factoryToDispositionRelation.html'
})
export class FactoryToDispositionRelation extends FactoryToDispositionRelationCommonController  implements OnInit, OnDestroy {
    dataService: DataService;
    vari: any[];
    domain: FactoryToDispositionRelationDomain;
    factoryToDispositionRelationService: FactoryToDispositionRelationService
    messageDialogBoxService: MessageDialogBoxService;

    constructor(factoryToDispositionRelationService: FactoryToDispositionRelationService, dataService: DataService, uiRouter: UIRouter, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService) {
        super('factoryToDispositionRelation', factoryToDispositionRelationService, dataService, uiRouter, factoryToDispositionRelationDomain, tipSharedService, messageDialogBoxService);

        this.domain = factoryToDispositionRelationDomain;
        this.dataService = dataService;
        this.factoryToDispositionRelationService = factoryToDispositionRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getFactoryToDispositionRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}