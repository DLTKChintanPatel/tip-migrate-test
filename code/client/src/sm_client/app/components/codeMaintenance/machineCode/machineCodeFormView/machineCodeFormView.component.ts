'use strict';
import { Component, OnInit, OnDestroy, signal, ChangeDetectionStrategy } from '@angular/core';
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MachineCodeFormView extends MachineCodeCommonController implements OnInit, OnDestroy{
    machineCodeFormViewService: MachineCodeFormViewService;
    angularDataService: AngularDataService;
    domain: MachineCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record = signal<any>({});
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

    // Signal update helper methods
    onRecordChange(property: string, event: any): void {
        this.updateRecordProperty(property, event);
        this.dataModified();
    }

    updateRecordProperty(property: string, value: any): void {
        this.record.update(r => {
            r[property] = value;
            return r;
        });
    }

    getNewMachineCodeRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        setTimeout(() => {
            this.record.set(lodash.cloneDeep(record));
            const currentRecord = this.record();
            if (this.userData.menuAccessMap.MDfrmMachineCode953 && this.userData.menuAccessMap.MDfrmMachineCode953.accessType == 'E' && this.userData.businessUnit == currentRecord.businessUnit && currentRecord.rstatus != "I") {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        const currentRecord = this.record();
        if (!currentRecord.machine) {
            let warningMessage = this.lang().PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING ? this.lang().PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        const currentRecord = this.record();
        let params = {
            spcMachine: { ...currentRecord },
            isNew:        this.domain.newRecord,
            businessUnit: currentRecord.businessUnit
        };

        this.machineCodeFormViewService.saveOrUpdateSpcMachine(params).subscribe(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.lang().MACHINE_CODE);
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
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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
