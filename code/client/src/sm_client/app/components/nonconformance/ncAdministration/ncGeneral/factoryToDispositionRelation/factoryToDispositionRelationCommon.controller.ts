import * as lodash from 'lodash';
import BaseComponentController from '../../../../baseComponent.controller';
import { FactoryToDispositionRelationDomain } from './factoryToDispositionRelation.domain'
import { FactoryToDispositionRelationService } from './factoryToDispositionRelation.svc'
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';
export class FactoryToDispositionRelationCommonController extends BaseComponentController {
    domain: FactoryToDispositionRelationDomain;
    factoryToDispositionRelationService: FactoryToDispositionRelationService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, factoryToDispositionRelationService: FactoryToDispositionRelationService, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, factoryToDispositionRelationDomain, tipSharedService, router);
        this.domain = factoryToDispositionRelationDomain;
        this.factoryToDispositionRelationService = factoryToDispositionRelationService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }

    getFactoryToDispositionRelData(factoryData: FactoryListRequestDTO) {
        this.fetchFactoryToDispositionRelDataFromDb(factoryData).then(success => {
            if (success) {
                this.domain.dispatchEvent("FACTORY_CHANGED");
            }
        });
    }

    fetchFactoryToDispositionRelDataFromDb(factoryData: FactoryListRequestDTO) {
        if (objectIsEmpty(factoryData)) {
            this.domain.factoryDispositionData = [];
            return Promise.resolve(false);
        } else {
            let params: FactoryListRequestDTO = {
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? factoryData.businessUnit : this.userData.businessUnit,
                "factoryCode":  factoryData.factoryCode,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            return firstValueFrom(this.factoryToDispositionRelationService.getFactoryDispCommentsData(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return Promise.resolve(false);
                        });
                    } else {                        
                        this.domain.factoryDispositionData = lodash.get(data, 'factoryDispositionData', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }
}