'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {FactoryToDefectRelationService} from './factoryToDefectRelation.service';
import {FactoryToDefectRelationDomain} from './factoryToDefectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { FactoryToDefectRelationCommonController } from './factoryToDefectRelationCommon.controller';
import { DOMAIN_EVENT_TYPES } from '../../../../common/enums-angular';

@Component({
	selector: 'factory-to-defect-relation',
    templateUrl: './factoryToDefectRelation.html'
  })
export class FactoryToDefectRelation extends FactoryToDefectRelationCommonController implements OnInit, OnDestroy{
    factoryToDefectRelationService: FactoryToDefectRelationService;
    dataService: DataService;
    vari: any[];
    domain: FactoryToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(factoryToDefectRelationService: FactoryToDefectRelationService, dataService: DataService,
        factoryToDefectRelationDomain: FactoryToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("factoryToDefectRelation", factoryToDefectRelationService, dataService, messageDialogBoxService, uiRouter, factoryToDefectRelationDomain, tipSharedService);

        this.domain = factoryToDefectRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.factoryToDefectRelationService = factoryToDefectRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getFactoryCodeRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
