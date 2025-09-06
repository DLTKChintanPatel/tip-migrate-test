'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {FactoryToDefectRelationDomain} from './factoryToDefectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { NcGeneralContractDataDTO } from 'src/sm_client/app/common/dataservice/dto/NcGeneralContractDataDTO.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import * as lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { FactoryToDefectRelationService } from './factoryToDefectRelation.service';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
 
export class FactoryToDefectRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    factoryToDefectRelationService: FactoryToDefectRelationService;
    domain: FactoryToDefectRelationDomain;

    constructor(name: string, factoryToDefectRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, factoryToDefectRelationDomain: FactoryToDefectRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, factoryToDefectRelationDomain, tipSharedService, router);
        this.domain = factoryToDefectRelationDomain;
        this.factoryToDefectRelationService = factoryToDefectRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    
    getFactoryCodeRelData(factoryData: NcGeneralContractDataDTO) {
        this.fetchFactoryToDefectRelDataFromDb(factoryData).then(success => {
            if (success) {
                this.domain.dispatchEvent("FACTORY_CHANGED");
            }
        });
    }

    fetchFactoryToDefectRelDataFromDb(factoryData: FactoryListRequestDTO) {
        if (objectIsEmpty(factoryData)) {
            this.domain.currentDefectCodeData = [];
            return Promise.resolve(false);
        } else {
            let params: FactoryListRequestDTO = {
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? factoryData.businessUnit : this.userData.businessUnit,
                "factoryCode":  factoryData.factoryCode,
                "queryLbu":     this.domain.userData.usingChildren
            };
            return firstValueFrom(this.factoryToDefectRelationService.getFactoryDefectData(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return Promise.resolve(false);
                        });
                    } else {                        
                        this.domain.currentDefectCodeData = lodash.get(data, 'factoryDefectData', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }
}
