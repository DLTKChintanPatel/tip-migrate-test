'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';

import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';

import { DefectToFactoryRelationService } from './defectToFactoryRelation.service';
import { DefectToFactoryRelationDomain } from './defectToFactoryRelation.domain';
import $log from 'hlog';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
 
export class DefectToFactoryRelationCommonController extends BaseComponentController {
    defectToFactoryRelationService: DefectToFactoryRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectToFactoryRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(name: string,defectToFactoryRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter,
        defectToFactoryRelationDomain: DefectToFactoryRelationDomain,
        tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, defectToFactoryRelationDomain, tipSharedService);

        this.domain = defectToFactoryRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.defectToFactoryRelationService = defectToFactoryRelationService;
        this.vari = this.angularDataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    navigateToListTab() {
        this.uiRouter.stateService.go('app.defecttofactoryrelation.defecttofactoryrelationlist');
    }

    navigateToFactoryCodeRelTab() {
        this.uiRouter.stateService.go('app.defecttofactoryrelation.defecttofactoryrelationfactorycode');
    }
}
