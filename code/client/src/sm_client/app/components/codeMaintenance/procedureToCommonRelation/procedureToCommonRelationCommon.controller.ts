'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import * as lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ProcedureToCommonRelationService } from './procedureToCommonRelation.service';
import { GtCommToCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommToCritRequestDTO.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ProcedureToCommonRelationDomain } from './procedureToCommonRelation.domain';
import { GtCommCodeReponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCodeReponseDTO.model';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
 
export class ProcedureToCommonRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    procedureToCommonRelationService: ProcedureToCommonRelationService;
    domain: ProcedureToCommonRelationDomain;

    constructor(name: string, procedureToCommonRelationService: any, procedureToCommonRelationDomain: ProcedureToCommonRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, procedureToCommonRelationDomain, tipSharedService, router);
        this.domain = procedureToCommonRelationDomain;
        this.procedureToCommonRelationService = procedureToCommonRelationService;
        this.angularDataService = tipSharedService.angularDataService;
        // Removed UI-Router reference - replaced with NavigationService
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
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
                "businessUnit": this.userData.businessUnit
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

    prevRecord() {
        if (lodash.size(this.domain.currentGridResults) > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (lodash.size(this.domain.currentGridResults) > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (lodash.size(this.domain.currentGridResults) > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (lodash.size(this.domain.currentGridResults) > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: GtCommCodeReponseDTO) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    allowFirst(): boolean {
        let result: boolean = (this.domain.currentRecordIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev(): boolean {
        let result: boolean = (this.domain.currentRecordIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext(): boolean {
        let result: boolean = false;
        if (this.domain.currentGridResults) {
            result = (this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast(): boolean {
        let result: boolean = false;
        if (this.domain.currentGridResults) {
            result = (this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

}
