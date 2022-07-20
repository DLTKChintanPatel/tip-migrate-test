'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {DefectLocationToDefectRelationDomain} from './defectLocationToDefectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { objectIsEmpty } from '../../../../../utils/objectUtils';
import lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { DefectLocationToDefectRelationService } from './defectLocationToDefectRelation.service';
 
export class DefectLocationToDefectRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    defectLocationToDefectRelationService: DefectLocationToDefectRelationService;
    domain: DefectLocationToDefectRelationDomain;

    constructor(name: string, defectLocationToDefectRelationService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, defectLocationToDefectRelationDomain: DefectLocationToDefectRelationDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, defectLocationToDefectRelationDomain, tipSharedService);
        this.domain = defectLocationToDefectRelationDomain;
        this.defectLocationToDefectRelationService = defectLocationToDefectRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
}
