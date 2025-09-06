'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {DefectLocationToDefectRelationDomain} from './defectLocationToDefectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import * as lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { DefectLocationToDefectRelationService } from './defectLocationToDefectRelation.service';
import { NcGeneralDefectLocationDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralDefectLocationDataDTO.model';
import { MdDefectLocationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mdDefectLocationListRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
 
export class DefectLocationToDefectRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    defectLocationToDefectRelationService: DefectLocationToDefectRelationService;
    domain: DefectLocationToDefectRelationDomain;

    constructor(name: string, defectLocationToDefectRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, defectLocationToDefectRelationDomain: DefectLocationToDefectRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, defectLocationToDefectRelationDomain, tipSharedService, router);
        this.domain = defectLocationToDefectRelationDomain;
        this.defectLocationToDefectRelationService = defectLocationToDefectRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    getDefectCodeRelData(defectLocationData: NcGeneralDefectLocationDataDTO) {
        this.fetchDefectLocationToDefectRelationDataFromDb(defectLocationData).then(success => {
            if (success) {
                this.domain.dispatchEvent("DEFECT_LOCATION_CHANGED");
            }
        });
    }

    fetchDefectLocationToDefectRelationDataFromDb(defectLocationData: NcGeneralDefectLocationDataDTO) {
        if (objectIsEmpty(defectLocationData)) {
            this.domain.defectLocationDefectData = [];
            return Promise.resolve(false);
        } else {
            let params: MdDefectLocationListRequestDTO = {
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                    defectLocationData.businessUnit : this.userData.businessUnit,
                "defectLocation": defectLocationData.defectLocation,
                "queryLbu":     this.domain.userData.usingChildren
            };
            return firstValueFrom(this.defectLocationToDefectRelationService.getDefectLocationDefectData(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK).then(() => {
                            return Promise.resolve(false);
                        });
                    } else {                        
                        this.domain.defectLocationDefectData = lodash.get(data, 'defectLocationDefectData', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }
}
