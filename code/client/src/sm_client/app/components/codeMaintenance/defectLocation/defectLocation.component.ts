// LINT_TAG FF346D369478105374AF51DC8B727E80AF893DFF78C5DC9A70DA73FA75664A4D
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { RouterModule } from '@angular/router';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { DefectLocationService } from './defectLocation.service';
import { DefectLocationDomain } from './defectLocation.domain';
import { DefectLocationCommonController } from './defectLocationCommon.controller';
import { DefectLocationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationUpdateRequestDTO.model';

@Component({
	selector: 'defect-location',
    templateUrl: './defectLocation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
  export class DefectLocation extends DefectLocationCommonController implements OnInit, OnDestroy{
    defectLocationService: DefectLocationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;

    constructor(defectLocationService: DefectLocationService, angularDataService: AngularDataService,
        defectLocationDomain: DefectLocationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("defectLocation", angularDataService, navigationService, defectLocationDomain, tipSharedService);
        this.domain = defectLocationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.defectLocationService = defectLocationService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.defectlocation")) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
        let menuItem = "MDfrmDefectLocation953";
        this.validateUnAuthorizedAccess(menuItem, "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap[menuItem].accessType == "E");

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", (data: any) => {
            this.saveData(data.payload);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('VALIDATE_SAVE_DATA');
    }

    saveData(record) {
        let params: DefectLocationUpdateRequestDTO = {
            "isNew":          this.domain.newRecord,
            "defectRecord":   record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.defectLocationService.saveUpdateDefectLocation( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateDefectLocation: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].DEFECT_LOCATION));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                } else {
                    let defectRecord = data.defectRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(defectRecord);
                        this.domain.gridDataResults.push(defectRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, defectRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = defectRecord;
                    }
                    this.domain.currentSelectedRecord = defectRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        let warningMessage = this.getVariMessage(this.vari[0].DELETE_RECORD_CONFIRM);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) this.deleteSegment();
                });
    }

    deleteSegment() {
        let params: DefectLocationUpdateRequestDTO = {
            "isNew":          false,
            "defectRecord":   this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.defectRecord.RStatus = "I";

        this.defectLocationService.saveUpdateDefectLocation( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateDefectLocation: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].DEFECT_LOCATION);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.getVariMessage(this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE);
        warningMessage = warningMessage.replace("%1%", this.vari[0].DEFECT_LOCATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params: DefectLocationUpdateRequestDTO = {
                        "isNew":          false,
                        "defectRecord":   this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.defectRecord.RStatus = "A";

                    this.defectLocationService.saveUpdateDefectLocation( params )
                        .subscribe(data => {
                            // TODO: Fix hlog usage - $log.info( 'saveUpdateDefectLocation: ', data );
                            if ( data.message ) {
                                params.defectRecord.RStatus = "I";
                                let warningMessage = this.vari[0][data.message];
                                warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].DEFECT_LOCATION));
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                            } else {
                                this.removeFromGrid();
                            }
                        } );
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.domain.dispatchEvent('RECORD_CHANGED');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToListTab();
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }
}
