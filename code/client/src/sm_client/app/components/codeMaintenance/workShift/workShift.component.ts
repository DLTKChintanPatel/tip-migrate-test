// LINT_TAG AA971EF3F28F8ABC703F667767E88605895F2C004E01FE12E5F2856FB6A36106
'use strict';
import { RouterModule } from '@angular/router';
import {WorkShiftCommonController} from "./workShiftCommon.controller";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {WorkShiftService} from "./workShift.service";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import {WorkShiftDomain} from "./workShift.domain";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {WorkShiftUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/workShiftUpdateRequestDTO.model";

@Component({
    selector: 'work-shift',
    templateUrl: './workShift.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class WorkShift extends WorkShiftCommonController implements OnInit, OnDestroy{
	workShiftService: WorkShiftService;
    angularDataService: AngularDataService;
    domain: WorkShiftDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
	// showTest: boolean;
	constructor(workShiftService : WorkShiftService, angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, workShiftDomain: WorkShiftDomain, messageDialogBoxService: MessageDialogBoxService, private router: Router) {
		super('workShift', angularDataService, navigationService, workShiftDomain, messageDialogBoxService, tipSharedService);
        this.workShiftService = workShiftService;
        this.angularDataService = angularDataService;
		this.domain = workShiftDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        console.log("WorkShift:", this);

		if (!tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.workshift")) {
            this.domain.clear();
        }
        // this.showTest = false;
    }

	ngOnInit() {
        super.onInit();
        this.setAccess();
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
		this.setAccess();
        this.domain.dispatchEvent('WORK_SHIFT_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_SHIFT);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params: WorkShiftUpdateRequestDTO = {
                        "workShiftRecord": {
                            ...this.domain.currentSelectedRecord,
                            "rstatus": 'A'
                        },
                        "isNew":      false,
                        "reactivate": true
                    };

                    this.workShiftService.deleteOrReactivateWorkShiftRecord(params).subscribe(data => {
                        if (data.message) {
                            let message = data.message;
                            let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_SHIFT);
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params: WorkShiftUpdateRequestDTO = {
            "workShiftRecord": {
                ...this.domain.currentSelectedRecord,
                "rstatus": 'I'
            },
            "isNew":      false,
            "reactivate": false
        };

        this.workShiftService.deleteOrReactivateWorkShiftRecord(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !lodash.isEqual(record, this.domain.currentSelectedRecord));
        if (this.domain.gridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.gridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.dispatchEvent('DELETE_WORK_SHIFT_RECORD');
    }

    createNewWorkShift() {
        this.domain.newRecord = true;
		this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.workshift.workshiftformview')]));
        this.domain.dispatchEvent('CREATE_WORK_SHIFT_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent('CANCEL_WORK_SHIFT_CHANGES');
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_WORK_SHIFT_CHANGES');
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    // // test conversion button
    // openFileConversion() {
    //     this.filePath = "";
    //     angular.element("#testConversion").modal("show");
    // }

    // testFileConversion() {
    //     angular.element("#testConversion").modal("hide");
    //     let params = {};
    //     params.filePath = this.filePath;
    //     this.angularDataService.testConversion(params).then( result => {
    //         let data = result.data;
    //         if (data.message) {
    //             this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             this.messageDialogBoxService.show("Success", this.enums.MESSAGE_DIALOG_BOX.OK);
    //         }
    //     });
    // }

    allowPrev() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1);
    }
}
