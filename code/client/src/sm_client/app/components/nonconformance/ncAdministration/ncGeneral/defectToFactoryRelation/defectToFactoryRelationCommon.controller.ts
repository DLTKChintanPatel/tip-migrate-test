'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';

import { DefectToFactoryRelationService } from './defectToFactoryRelation.service';
import { DefectToFactoryRelationDomain } from './defectToFactoryRelation.domain';
// TODO: Fix hlog import - import $log from "hlog";
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
 
export class DefectToFactoryRelationCommonController extends BaseComponentController {
    defectToFactoryRelationService: DefectToFactoryRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectToFactoryRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(name: string,defectToFactoryRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService,
        defectToFactoryRelationDomain: DefectToFactoryRelationDomain,
        tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, defectToFactoryRelationDomain, tipSharedService);

        this.domain = defectToFactoryRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.defectToFactoryRelationService = defectToFactoryRelationService;
        this.vari = this.angularDataService.returnLanguage();
        // Removed UI-Router reference - replaced with NavigationService
    }

    navigateToListTab() {
        this.navigationService.goToState('app.defecttofactoryrelation.defecttofactoryrelationlist');
    }

    navigateToFactoryCodeRelTab() {
        this.navigationService.goToState('app.defecttofactoryrelation.defecttofactoryrelationfactorycode');
    }
}
