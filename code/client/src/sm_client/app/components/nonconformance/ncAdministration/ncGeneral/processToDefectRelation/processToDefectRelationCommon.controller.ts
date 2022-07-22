'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {ProcessToDefectRelationDomain} from './processToDefectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { objectIsEmpty } from '../../../../../utils/objectUtils';
import lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ProcessToDefectRelationService } from './processToDefectRelation.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
 
export class ProcessToDefectRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    processToDefectRelationService: ProcessToDefectRelationService;
    domain: ProcessToDefectRelationDomain;

    constructor(name: string, processToDefectRelationService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, processToDefectRelationDomain: ProcessToDefectRelationDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, processToDefectRelationDomain, tipSharedService);
        this.domain = processToDefectRelationDomain;
        this.processToDefectRelationService = processToDefectRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
}
