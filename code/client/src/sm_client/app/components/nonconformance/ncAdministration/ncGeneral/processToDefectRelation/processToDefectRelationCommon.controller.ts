'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {ProcessToDefectRelationDomain} from './processToDefectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import * as lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ProcessToDefectRelationService } from './processToDefectRelation.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ProcessListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processListRequestDTO.model';
import { NcGeneralProcessDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProcessDataDTO.model';

export class ProcessToDefectRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    processToDefectRelationService: ProcessToDefectRelationService;
    domain: ProcessToDefectRelationDomain;

    constructor(name: string, processToDefectRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, processToDefectRelationDomain: ProcessToDefectRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, processToDefectRelationDomain, tipSharedService, router);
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
            "queryLbu":     this.domain.userData.usingChildren
        };
        return firstValueFrom(this.processToDefectRelationService.getProcessDefectData(params))
            .then(data => {
                // TODO: Fix hlog usage - $log.info('ProcessDefectData: ', data);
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
