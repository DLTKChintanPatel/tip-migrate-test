'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {ContractToLocationRelationDomain} from './contractToLocationRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { NcGeneralContractDataDTO } from 'src/sm_client/app/common/dataservice/dto/NcGeneralContractDataDTO.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import * as lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ContractToLocationRelationService } from './contractToLocationRelation.service';
 
export class ContractToLocationRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    contractToLocationRelationService: ContractToLocationRelationService;
    domain: ContractToLocationRelationDomain;

    constructor(name: string, contractToLocationRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, contractToLocationRelationDomain: ContractToLocationRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, contractToLocationRelationDomain, tipSharedService, router);
        this.domain = contractToLocationRelationDomain;
        this.contractToLocationRelationService = contractToLocationRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    
    getContractLocationRelData(contractData: NcGeneralContractDataDTO) {
        this.fetchContractToLocationRelDataFromDb(contractData).then(success => {
            if (success) {
                this.domain.dispatchEvent("CONTRACT_CHANGED");
            }
        });
    }

    fetchContractToLocationRelDataFromDb(contractData: NcGeneralContractDataDTO) {
        if (objectIsEmpty(contractData)) {
            this.domain.contractLocationData = [];
            return Promise.resolve(false);
        } else {
            let params = {
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                    contractData.businessUnit : this.userData.businessUnit,
                "contract":     contractData.contract,
                "queryLbu":     this.domain.userData.usingChildren
            };
            return firstValueFrom(this.contractToLocationRelationService.getContractLocationData(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return Promise.resolve(false);
                        });
                    } else {                        
                        this.domain.contractLocationData = lodash.get(data, 'contractLocationData', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }
}
