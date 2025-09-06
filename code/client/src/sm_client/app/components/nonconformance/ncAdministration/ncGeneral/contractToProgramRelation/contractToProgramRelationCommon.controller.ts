'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { NcGeneralContractDataDTO } from 'src/sm_client/app/common/dataservice/dto/NcGeneralContractDataDTO.model';
import * as lodash from 'lodash';
import { ContractToProgramRelationDomain } from './contractToProgramRelation.domain';
import { ContractToProgramRelationService } from './contractToProgramRelation.service';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
 
export class ContractToProgramRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    contractToProgramRelationService: ContractToProgramRelationService;
    domain: ContractToProgramRelationDomain;

    constructor(name: string, contractToProgramRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, contractToProgramRelationDomain: ContractToProgramRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, contractToProgramRelationDomain, tipSharedService, router);
        this.domain = contractToProgramRelationDomain;
        this.contractToProgramRelationService = contractToProgramRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    
    getContractData(contractData: NcGeneralContractDataDTO) {
        this.fetchContractToProgramDataFromDb(contractData).then(success => {
            if (success) {
                this.domain.dispatchEvent("CONTRACT_CHANGED");
            }
        });
    }

    fetchContractToProgramDataFromDb(contractData: NcGeneralContractDataDTO) {
        if (this.objectIsEmpty(contractData)) {
            this.domain.contractProgramData = [];
            return Promise.resolve(false);
        } else {
            let params = {
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                    contractData.businessUnit : this.userData.businessUnit,
                "contract":     contractData.contract,
                "queryLbu":     this.domain.userData.usingChildren
            };
            return firstValueFrom(this.contractToProgramRelationService.getContractProgramData(params))
                .then(data => {
                    // TODO: Fix hlog usage - $log.info('contractProgramData: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return Promise.resolve(false);
                        });
                    } else {
                        this.domain.contractProgramData = lodash.get(data, 'contractProgramData', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }

}
