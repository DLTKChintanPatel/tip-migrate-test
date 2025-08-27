import { RouterModule } from '@angular/router';// LINT_TAG 48242B530A2603C8ABD2BCDD4B21BD2BC9F88606F3503CCC569A2FE651271C8A
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {FracasDomain} from "./fracas.domain";
import {FracasService} from "./fracas.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {FracasCommonController} from "./fracasCommon.controller";
import {MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import {FracasIdentifierRequestDTO} from "src/sm_client/app/common/dataservice/dto/fracasIdentifierRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'fracas',
    templateUrl: './fracas.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class Fracas extends FracasCommonController implements OnInit, OnDestroy {
    fracasService: FracasService;
    angularDataService: AngularDataService;
    domain: FracasDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(fracasService: FracasService, angularDataService: AngularDataService, fracasDomain: FracasDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("fracas", angularDataService, navigationService, fracasDomain, messageDialogBoxService, tipSharedService);
        this.domain = fracasDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.fracasService = fracasService;

        if ( !this.vari ) {
            this.initLanguage();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", (event: any) => {
            this.saveData(event.payload.record);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('VALIDATE_SAVE_DATA');
    }

    saveData(record) {
        let params : FracasIdentifierRequestDTO = {
            "gFracasIdentifierPk": record.gfracasIdentifierPk,
            "fracasIdentifier":    record.fracasIdentifier,
            "businessUnit":        this.userData.businessUnit,
            "rStatus":             record.rstatus,
            "description":         record.description,
            "reactivating":        false
        };

        this.fracasService.saveUpdateFracasIdentifier(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveFracasIdentifier: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage("FRACAS_IDENTIFIER"));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let gFracasIdentier = data.gFracasIdentier;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(gFracasIdentier);
                        this.domain.gridDataResults.push(gFracasIdentier);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, gFracasIdentier);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = gFracasIdentier;
                    }
                    this.domain.currentSelectedRecord = gFracasIdentier;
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
        let warningMessage = this.getVariMessage("DELETE_RECORD_CONFIRM");
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let params : FracasIdentifierRequestDTO = {
            "gFracasIdentifierPk": this.domain.currentSelectedRecord.gfracasIdentifierPk,
            "fracasIdentifier":    this.domain.currentSelectedRecord.fracasIdentifier,
            "businessUnit":        this.userData.businessUnit,
            "description":         this.domain.currentSelectedRecord.description,
            "reactivating":        false
        };
        params.rStatus = "I";

        this.fracasService.saveUpdateFracasIdentifier( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveFracasIdentifier: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage("FRACAS_IDENTIFIER"));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE");
        warningMessage = warningMessage.replace("%1%", this.getVariMessage("FRACAS_IDENTIFIER"));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params : FracasIdentifierRequestDTO = {
                        "gFracasIdentifierPk": this.domain.currentSelectedRecord.gfracasIdentifierPk,
                        "fracasIdentifier":    this.domain.currentSelectedRecord.fracasIdentifier,
                        "businessUnit":        this.userData.businessUnit,
                        "description":         this.domain.currentSelectedRecord.description,
                        "reactivating":        true
                    };
                    params.rStatus = "A";

                    this.fracasService.saveUpdateFracasIdentifier( params )
                        .subscribe( data => {
                            // TODO: Fix hlog usage - $log.info( 'saveFracasIdentifier: ', data );
                            if ( data.message ) {
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                let warningMessage = this.getVariMessage(data.message);
                                warningMessage = warningMessage.replace("%1%", this.getVariMessage("FRACAS_IDENTIFIER"));
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

}// Missing CommonModule export
