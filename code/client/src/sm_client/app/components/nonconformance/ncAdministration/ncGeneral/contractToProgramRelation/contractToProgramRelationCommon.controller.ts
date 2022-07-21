'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { NcGeneralContractDataDTO } from '../../../../../common/dataservice/dto/NcGeneralContractDataDTO.model';
import { objectIsEmpty } from '../../../../../utils/objectUtils';
import lodash from 'lodash';
import $log from 'hlog';
import { ContractToProgramRelationDomain } from './contractToProgramRelation.domain';
import { ContractToProgramRelationService } from './contractToProgramRelation.service';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
 
export class ContractToProgramRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    contractToProgramRelationService: ContractToProgramRelationService;
    domain: ContractToProgramRelationDomain;

    constructor(name: string, contractToProgramRelationService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, contractToProgramRelationDomain: ContractToProgramRelationDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, contractToProgramRelationDomain, tipSharedService);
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
                "queryLbu":     this.domain.queryData.usingChildren
            };
            return firstValueFrom(this.contractToProgramRelationService.getContractProgramData(params))
                .then(data => {
                    $log.info('contractProgramData: ', data);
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
