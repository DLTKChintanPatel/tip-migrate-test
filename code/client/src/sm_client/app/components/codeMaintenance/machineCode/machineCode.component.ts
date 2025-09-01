import { RouterModule } from '@angular/router';// LINT_TAG 1103D02AD93C15716A7329673C35B4DE7F60E23C7B2A3F9AED6E8CCE0066BF51
'use strict';
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MachineCodeDomain } from './machineCode.domain';
import { MachineCodeService } from './machineCode.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MachineCodeCommonController } from './machineCodeCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'machine-code',
    templateUrl: './machineCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class MachineCode extends MachineCodeCommonController implements OnInit, OnDestroy {
    machineCodeService: MachineCodeService;
    angularDataService: AngularDataService;
    domain: MachineCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(machineCodeService: MachineCodeService, angularDataService: AngularDataService, machineCodeDomain: MachineCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router){
            super('machineCode', angularDataService, navigationService, machineCodeDomain, tipSharedService);
            
            this.machineCodeService = machineCodeService;
            this.angularDataService = angularDataService;
            this.domain = machineCodeDomain;
            this.userData = this.angularDataService.getUser().getUserData();
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;

            this.setAccess();
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    allowNext() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('MACHINE_CODE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSpcMachine();
                }
            });
    }

    openReactiveConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].MACHINE_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSpcMachine();
                }
            });
    }

    deleteOrReactivateSpcMachine() {
        let params = {
            "machine":      this.domain.currentSelectedRecord.machine,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.machineCodeService.deleteOrReactivateSpcMachine(params).subscribe(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message];
                warningMessage = warningMessage.replace("%1%", this.vari[0].MACHINE_CODE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.machinecode.machinecodelist')]), { queryParams: {}, {'reload': 'app.codemaintenance.machinecode.machinecodelist'} });
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => item !== this.domain.currentSelectedRecord);
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.domain.dispatchEvent('MACHINE_CODE_RECORD_CHANGED');
    }

    createNewMachineCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('MACHINE_CODE_RECORD_CHANGED');
        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.machinecode.machinecodeformview')]));
    }

    cancelChanges() {
        this.clearFlags();
        this.domain.dispatchEvent('MACHINE_CODE_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_MACHINE_CODE_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
}

