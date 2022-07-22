'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';

import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';

import { DefectToFactoryRelationService } from './defectToFactoryRelation.service';
import { DefectToFactoryRelationDomain } from './defectToFactoryRelation.domain';
import $log from 'hlog';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
 
export class DefectToFactoryRelationCommonController extends BaseComponentController {
    defectToFactoryRelationService: DefectToFactoryRelationService;
    dataService: DataService;
    vari: any[];
    domain: DefectToFactoryRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(name: string,defectToFactoryRelationService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter,
        defectToFactoryRelationDomain: DefectToFactoryRelationDomain,
        tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, defectToFactoryRelationDomain, tipSharedService);

        this.domain = defectToFactoryRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.defectToFactoryRelationService = defectToFactoryRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    navigateToListTab() {
        this.uiRouter.stateService.go('app.defecttofactoryrelation.defecttofactoryrelationlist');
    }

    navigateToFactoryCodeRelTab() {
        this.uiRouter.stateService.go('app.defecttofactoryrelation.defecttofactoryrelationfactorycode');
    }
}
