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
    
    getDefectData(defectData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? defectData.businessUnit : this.userData.businessUnit,
            "defectCode":   defectData.defectCode,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.defectToFactoryRelationService.getDefectFactoryData(params)
            .subscribe(data => {
                $log.info('defectFactoryData: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.defectFactoryData) {
                        this.domain.defectFactoryData = data.defectFactoryData;
                    } else {
                        this.domain.defectFactoryData = [];
                    }

                    if (onClick) {
                        this.navigateToFactoryCodeRelTab();
                    } else {
                        this.domain.dispatchEvent('DEFECT_CODE_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.uiRouter.stateService.go('app.defecttofactoryrelation.defecttofactoryrelationlist');
    }

    navigateToFactoryCodeRelTab() {
        this.uiRouter.stateService.go('app.defecttofactoryrelation.defecttofactoryrelationfactorycode');
    }
}
