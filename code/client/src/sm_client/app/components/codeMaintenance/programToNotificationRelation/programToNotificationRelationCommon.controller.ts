import * as lodash from 'lodash';
import { GtProgramToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginRequestDTO.model';
import { GtProgramToLoginResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginResponseDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ProgramToNotificationRelationDomain } from './programToNotificationRelation.domain';
import { ProgramToNotificationRelationService } from './programToNotificationRelation.svc';

export class ProgramToNotificationRelationCommonController extends BaseComponentController {
    domain: ProgramToNotificationRelationDomain;
    programToNotificationRelationService: ProgramToNotificationRelationService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, programToNotificationRelationDomain: ProgramToNotificationRelationDomain, programToNotificationRelationService: ProgramToNotificationRelationService, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, programToNotificationRelationDomain, tipSharedService, router);
        this.domain = programToNotificationRelationDomain;
        this.programToNotificationRelationService = programToNotificationRelationService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }

    getProgramToNotificationRelData(programData: GtProgramToLoginResponseDTO) {
        this.fetchProgramToNotificationRelDataFromDb(programData).then(success => {
            if (success) {
                this.domain.dispatchEvent('PROGRAM_CODE_CHANGED');
            }
        });
    }

    fetchProgramToNotificationRelDataFromDb(programData: GtProgramToLoginResponseDTO) {
        if (objectIsEmpty(programData)) {
            this.domain.programToNotificationData = [];
            return Promise.resolve(false);
        } else {
            let params: GtProgramToLoginRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "programCode":  programData.programCode,
            };
            return firstValueFrom(this.programToNotificationRelationService.getProgramToLoginRelList(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return Promise.resolve(false);
                        });
                    } else {                        
                        this.domain.programToNotificationData = lodash.get(data, 'gtProgramToLoginList', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }
}