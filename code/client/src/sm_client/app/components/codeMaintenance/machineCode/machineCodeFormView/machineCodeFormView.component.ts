'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MachineCodeDomain } from '../machineCode.domain';
import { MachineCodeCommonController } from '../machineCodeCommon.controller';
import { MachineCodeFormViewService } from './machineCodeFormView.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'machine-code-form-view',
    templateUrl: './machineCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class MachineCodeFormView extends MachineCodeCommonController implements OnInit, OnDestroy{
    machineCodeFormViewService: MachineCodeFormViewService;
    angularDataService: AngularDataService;
    domain: MachineCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any = {};
    vari: any[];

    constructor(machineCodeFormViewService: MachineCodeFormViewService, angularDataService: AngularDataService,
        machineCodeDomain: MachineCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('machineCodeFormView', angularDataService, navigationService, machineCodeDomain, tipSharedService, router);
        
        this.machineCodeFormViewService = machineCodeFormViewService;
        this.domain = machineCodeDomain;
        this.angularDataService = angularDataService;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewMachineCodeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        this.vari = this.angularDataService.languageObject;
        this.navigationService = navigationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit() : void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'MACHINE_CODE_RECORD_CHANGED', () => {
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewMachineCodeRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_MACHINE_CODE_CHANGES', () => {
            this.saveData();
        });
    }

    ngOnDestroy() : void {
        super.onDestroy();
    }

    getNewMachineCodeRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        setTimeout(() => {
            this.record = lodash.cloneDeep(record);
            if (this.userData.menuAccessMap.MDfrmMachineCode953 && this.userData.menuAccessMap.MDfrmMachineCode953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.rstatus != "I") {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.machine) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            spcMachine: { ...this.record },
            isNew:        this.domain.newRecord,
            businessUnit: this.record.businessUnit
        };

        this.machineCodeFormViewService.saveOrUpdateSpcMachine(params).subscribe(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].MACHINE_CODE);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.spcMachine) {
                this.domain.currentSelectedRecord = data.spcMachine;
                let index = this.domain.originalGridData.findIndex(item => item.spcMachinesPk == this.domain.currentSelectedRecord.spcMachinesPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.spcMachinesPk == this.domain.currentSelectedRecord.spcMachinesPk);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }

                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags(); // PARENT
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
