import { RouterModule } from '@angular/router';// LINT_TAG 855F6574D051B2BE0C03C891FCCB4EF645D545AC8AC7F7EAC60F744FEF7B2BC
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ComplaintCodeService} from "./complaintCode.service";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ComplaintCodeDomain} from "./complaintCode.domain";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {ComplaintCodeCommonController} from "./complaintCodeCommon.controller";
import {MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import { ComplaintCodeUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/complaintCodeUpdateRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'complaint-code',
    templateUrl: './complaintCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class ComplaintCode extends ComplaintCodeCommonController implements OnInit, OnDestroy {
    complaintCodeService: ComplaintCodeService;
    angularDataService: AngularDataService;
    domain: ComplaintCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(complaintCodeService: ComplaintCodeService, angularDataService: AngularDataService,  complaintCodeDomain: ComplaintCodeDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("complaintCode", angularDataService, navigationService, complaintCodeDomain, messageDialogBoxService, tipSharedService);
        this.domain = complaintCodeDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.complaintCodeService = complaintCodeService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', (event: any) => {
            this.saveData(event.payload.record);
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('VALIDATE_SAVE_DATA');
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
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    saveData(record) {
        let params: ComplaintCodeUpdateRequestDTO = {
            "isNew":           this.domain.newRecord,
            "complaintRecord": record,
            "businessUnit":    this.userData.businessUnit,
            "isReactivating":  false
        };

        this.complaintCodeService.saveUpdateComplaintCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage("COMPLAINT_CODE"));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let complaintRecord = data.complaintRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(complaintRecord);
                        this.domain.gridDataResults.push(complaintRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, complaintRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = complaintRecord;
                    }
                    this.domain.currentSelectedRecord = complaintRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    deleteSegment() {
        let params: ComplaintCodeUpdateRequestDTO = {
            "isNew":           false,
            "complaintRecord": this.domain.currentSelectedRecord,
            "businessUnit":    this.userData.businessUnit,
            "isReactivating":  false
        };
        params.complaintRecord.RStatus = "I";

        this.complaintCodeService.saveUpdateComplaintCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage("COMPLAINT_CODE"));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE");
        warningMessage = warningMessage.replace("%1%", this.getVariMessage("COMPLAINT_CODE"));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params: ComplaintCodeUpdateRequestDTO = {
                        "isNew":           false,
                        "complaintRecord": this.domain.currentSelectedRecord,
                        "businessUnit":    this.userData.businessUnit,
                        "isReactivating":  true
                    };
                    params.complaintRecord.RStatus = "A";

                    this.complaintCodeService.saveUpdateComplaintCode( params )
                        .subscribe( data => {
                            // TODO: Fix hlog usage - $log.info( 'saveUpdateComplaintCode: ', data );
                            if ( data.message ) {
                                params.complaintRecord.RStatus = "I";
                                let warningMessage = this.getVariMessage(data.message);
                                warningMessage = warningMessage.replace("%1%", this.getVariMessage("COMPLAINT_CODE"));
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
            this.domain.dispatchEvent('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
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
