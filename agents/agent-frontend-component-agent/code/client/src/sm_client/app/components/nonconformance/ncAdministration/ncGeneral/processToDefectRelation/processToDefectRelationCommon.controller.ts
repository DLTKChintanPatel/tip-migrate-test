'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import {ProcessToDefectRelationDomain} from './processToDefectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ProcessToDefectRelationService } from './processToDefectRelation.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import $log from 'hlog';
import { ProcessListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processListRequestDTO.model';
import { NcGeneralProcessDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProcessDataDTO.model';

export class ProcessToDefectRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    processToDefectRelationService: ProcessToDefectRelationService;
    domain: ProcessToDefectRelationDomain;

    constructor(name: string, processToDefectRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, processToDefectRelationDomain: ProcessToDefectRelationDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, processToDefectRelationDomain, tipSharedService);
        this.domain = processToDefectRelationDomain;
        this.processToDefectRelationService = processToDefectRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    
    getProcessDefectData(processData: NcGeneralProcessDataDTO) {
        this.fetchProcessToDefectRelationDataFromDb(processData).then(success => {
            if (success) {
                this.domain.dispatchEvent("PROCESS_CODE_CHANGED");
            }
        });
    }

    fetchProcessToDefectRelationDataFromDb(processData: NcGeneralProcessDataDTO) {
        let params: ProcessListRequestDTO = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                processData.businessUnit : this.userData.businessUnit,
            "processCode":  processData.processCode,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        return firstValueFrom(this.processToDefectRelationService.getProcessDefectData(params))
            .then(data => {
                $log.info('ProcessDefectData: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.domain.processDefectData = lodash.get(data, 'processDefectData', []);
                    return true;
                }
            });
    }
}
