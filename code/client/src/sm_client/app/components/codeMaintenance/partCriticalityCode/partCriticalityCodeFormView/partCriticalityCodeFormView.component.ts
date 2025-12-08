'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PartCriticalityCodeCommonController } from '../partCriticalityCodeCommon.controller';
import { PartCriticalityCodeFormViewService } from './partCriticalityCodeFormView.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service'; 
import { PartCriticalityCodeDomain } from '../partCriticalityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { PartCriticalityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partCriticalityUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
    selector: 'part-criticality-code-form-view',
    templateUrl: './partCriticalityCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class PartCriticalityCodeFormView extends PartCriticalityCodeCommonController implements OnInit, OnDestroy {
    partCriticalityCodeFormViewService: PartCriticalityCodeFormViewService;
    angularDataService: AngularDataService;
    domain: PartCriticalityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;

    constructor(partCriticalityCodeFormViewService: PartCriticalityCodeFormViewService, angularDataService: AngularDataService, partCriticalityCodeDomain: PartCriticalityCodeDomain, 
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("partCriticalityCodeFormView", angularDataService, navigationService, partCriticalityCodeDomain, tipSharedService, router);
        
        this.partCriticalityCodeFormViewService = partCriticalityCodeFormViewService;
        this.angularDataService = angularDataService;
        this.domain = partCriticalityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewPartCriticalityCodeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'PART_CRITICALITY_CODE_RECORD_CHANGED', () => {
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewPartCriticalityCodeRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'SAVE_PART_CRITICALITY_CODE_CHANGES', () => {
            this.saveData();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNewPartCriticalityCodeRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        setTimeout(() => {
            this.record = lodash.cloneDeep(record);
            if (this.userData.menuAccessMap.MDfrmPartCriticalityCode953 && this.userData.menuAccessMap.MDfrmPartCriticalityCode953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.RStatus != "I") {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.partCriticalityCode) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_PART_CRITICALITY_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_PART_CRITICALITY_CODE_BEFORE_CONTINUING : "PLEASE_ENTER_A_PART_CRITICALITY_CODE_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == MESSAGE_DIALOG_BOX.OK) {
                    $("#partCriticality").focus();
                }
            });
        } else if (!this.record.partCriticalityDesc) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING : "PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == MESSAGE_DIALOG_BOX.OK) {
                    $("#description").focus();
                }
            });
        }

        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params : PartCriticalityUpdateRequestDTO = {
            partCriticality: { ...this.record },
            businessUnit: this.record.businessUnit,
            isNew: this.domain.newRecord,
            isReactivating: false
        };

        this.partCriticalityCodeFormViewService.saveOrUpdatePartCriticality( params )
            .subscribe(data => {
                if (data.message) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PART_CRITICALITY_CODE);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    $("#partCriticality").focus();
                } else if (data.partCriticality) {
                    this.domain.currentSelectedRecord = data.partCriticality;
                    let index = this.domain.originalGridData.findIndex(item => item.gpartCriticalityPk == this.domain.currentSelectedRecord.gpartCriticalityPk);
                    if (index != -1) {
                        this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                    } else {
                        this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                    }

                    index = this.domain.originalGridDataResults.findIndex(item => item.gpartCriticalityPk == this.domain.currentSelectedRecord.gpartCriticalityPk);
                    if (index != -1) {
                        this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                    } else {
                        this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                    }
                    this.domain.createMapSource();
                    this.changeRecordTo(this.domain.currentSelectedRecord);
                    this.clearFlags();
                }
            });
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
