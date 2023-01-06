import BaseComponentController from '../../../../baseComponent.controller';
import DataService from '../../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { FactoryToDispositionRelationDomain } from './factoryToDispositionRelation.domain'
import { FactoryToDispositionRelationService } from './factoryToDispositionRelation.svc'
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { objectIsEmpty } from '../../../../../utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import lodash from 'lodash';

export class FactoryToDispositionRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    factoryToDispositionRelationService: FactoryToDispositionRelationService;
    domain: FactoryToDispositionRelationDomain;

    constructor(name: string, factoryToDispositionRelationService: FactoryToDispositionRelationService, dataService: DataService, uiRouter: UIRouter, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, rootScope: any, messageDialogBoxService: MessageDialogBoxService) {
        super(name, dataService, uiRouter, factoryToDispositionRelationDomain, rootScope);
        this.domain = factoryToDispositionRelationDomain;
        this.factoryToDispositionRelationService = factoryToDispositionRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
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