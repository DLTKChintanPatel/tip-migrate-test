// LINT_TAG 855F6574D051B2BE0C03C891FCCB4EF645D545AC8AC7F7EAC60F744FEF7B2BC
'use strict';
import $log from 'hlog';
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import {ComplaintCodeService} from "./complaintCode.service";
import DataService from "../../../common/dataservice/dataService";
import {ComplaintCodeDomain} from "./complaintCode.domain";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import {ComplaintCodeCommonController} from "./complaintCodeCommon.controller";
import {MESSAGE_DIALOG_BOX} from "../../common/enums-angular";
import { ComplaintCodeUpdateRequestDTO } from "../../../common/dataservice/dto/complaintCodeUpdateRequestDTO.model";

@Component({
    selector: 'complaint-code',
    templateUrl: './complaintCode.html',
})

export class ComplaintCode extends ComplaintCodeCommonController implements OnInit, OnDestroy {
    complaintCodeService: ComplaintCodeService;
    dataService: DataService;
    domain: ComplaintCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    constructor(complaintCodeService: ComplaintCodeService, dataService: DataService,  complaintCodeDomain: ComplaintCodeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super(complaintCodeService, dataService, uiRouter, complaintCodeDomain,rootScope, messageDialogBoxService);
        this.domain = complaintCodeDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.complaintCodeService = complaintCodeService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        this.setAccess();
        super.activate();
    }

    ngOnInit(): void {
        super.onInit();

        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, "UPDATE_LANG", (event) => {
            this.vari = this.dataService.returnLanguage();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('SAVE_DATA');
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
                $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].COMPLAINT_CODE);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COMPLAINT_CODE);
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
                            $log.info( 'saveUpdateComplaintCode: ', data );
                            if ( data.message ) {
                                params.complaintRecord.RStatus = "I";
                                let warningMessage = this.vari[0][data.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].COMPLAINT_CODE);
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
