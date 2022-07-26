'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {ProgramToPlanApprovalRelationDomain} from './programToPlanApprovalRelation.domain';
import lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ProgramToPlanApprovalRelationService } from './programToPlanApprovalRelation.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { GdProgramToLoginListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gdProgramToLoginListRequestDTO.model';
 
export class ProgramToPlanApprovalRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    programToPlanApprovalRelationService: ProgramToPlanApprovalRelationService;
    domain: ProgramToPlanApprovalRelationDomain;

    constructor(name: string, programToPlanApprovalRelationService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, programToPlanApprovalRelationDomain: ProgramToPlanApprovalRelationDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, programToPlanApprovalRelationDomain, tipSharedService);
        this.domain = programToPlanApprovalRelationDomain;
        this.programToPlanApprovalRelationService = programToPlanApprovalRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    
    getProgramCodeRelData(programCodeData: GProgramCode) {
        this.fetchProgramToPlanApprovalRelDataFromDb(programCodeData).then(success => {
            if (success) {
                this.domain.dispatchEvent("PLAN_APPROVAL_CHANGED");
            }
        });
    }

    fetchProgramToPlanApprovalRelDataFromDb(programCodeData: GProgramCode) {
        if (objectIsEmpty(programCodeData)) {
            this.domain.currentLoginIdData = [];
            return Promise.resolve(false);
        } else {
            let params: GdProgramToLoginListRequestDTO = {
                "programCode":  programCodeData.programCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            return firstValueFrom(this.programToPlanApprovalRelationService.getGdProgramToLoginList(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return Promise.resolve(false);
                        });
                    } else {                        
                        this.domain.currentLoginIdData = lodash.get(data, 'gdProgrmaToLoginList', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }
}
