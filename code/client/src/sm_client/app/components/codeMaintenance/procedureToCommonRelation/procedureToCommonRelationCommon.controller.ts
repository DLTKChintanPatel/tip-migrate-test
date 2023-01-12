'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ProcedureToCommonRelationService } from './procedureToCommonRelation.service';
import { GtCommToCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/GtCommToCritRequestDTO.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { FactoryToDefectRelationDomain } from '../../nonconformance/ncAdministration/ncGeneral/factoryToDefectRelation/factoryToDefectRelation.domain';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { ProcedureToCommonRelationDomain } from './procedureToCommonRelation.domain';
import { GtCommCodeReponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCodeReponseDTO.model';
 
export class ProcedureToCommonRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    procedureToCommonRelationService: ProcedureToCommonRelationService;
    domain: ProcedureToCommonRelationDomain;

    constructor(name: string, procedureToCommonRelationService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, procedureToCommonRelationDomain: ProcedureToCommonRelationDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, procedureToCommonRelationDomain, tipSharedService);
        this.domain = procedureToCommonRelationDomain;
        this.procedureToCommonRelationService = procedureToCommonRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    
   getProcedureCodeRelData(procedureData: GtCommCodeReponseDTO) {
        this.fetchProcedureToCommonRelationListFromDb(procedureData).then(success => {
            if (success) {
                this.domain.dispatchEvent("PROCEDURE_CHANGED");
            }
        });
    } 

    fetchProcedureToCommonRelationListFromDb(commonCode: any) {
        if (objectIsEmpty(commonCode)) {
            this.domain.procedureToCommonRelationGridData = [];
            return Promise.resolve(false);
        } else {
            let params: GtCommToCritRequestDTO = {
                "commRefNum":   commonCode.commRefNum,
                "businessUnit": commonCode.businessUnit
            };
            return firstValueFrom(this.procedureToCommonRelationService.getCommToCritData(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return Promise.resolve(false);
                        });
                    } else {                        
                        this.domain.currentProcedureData = lodash.get(data, 'gtCommToCritList', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }

}
