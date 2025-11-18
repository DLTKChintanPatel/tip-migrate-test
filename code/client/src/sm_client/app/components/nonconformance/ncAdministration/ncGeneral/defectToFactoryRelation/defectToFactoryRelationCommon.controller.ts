'use strict';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { DefectToFactoryRelationService } from './defectToFactoryRelation.service';
import { DefectToFactoryRelationDomain } from './defectToFactoryRelation.domain';
 
export class DefectToFactoryRelationCommonController extends BaseComponentController {
    defectToFactoryRelationService: DefectToFactoryRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectToFactoryRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(name: string, defectToFactoryRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, defectToFactoryRelationDomain: DefectToFactoryRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, defectToFactoryRelationDomain, tipSharedService, router);

        this.domain = defectToFactoryRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.defectToFactoryRelationService = defectToFactoryRelationService;
        this.vari = this.angularDataService.returnLanguage();
    }

    navigateToListTab() {
        this.navigate(['/app/defecttofactoryrelation/defecttofactoryrelationlist']);
    }

    navigateToFactoryCodeRelTab() {
        this.navigate(['/app/defecttofactoryrelation/defecttofactoryrelationfactorycode']);
    }
}
