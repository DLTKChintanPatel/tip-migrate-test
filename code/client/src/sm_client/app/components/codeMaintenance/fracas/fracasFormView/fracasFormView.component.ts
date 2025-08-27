// LINT_TAG 7326AED60CF52C95723C44088C52430E5F804E1F82E78B9265237BF69FF51F5A
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {FracasCommonController} from "../fracasCommon.controller";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {FracasFormViewService} from "./fracasFormView.service";
import {FracasDomain} from "../fracas.domain";
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'fracas-form-view',
    templateUrl: './fracasFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})

export class FracasFormView extends FracasCommonController implements OnInit, OnDestroy {
    fracasFormViewService: FracasFormViewService;
    angularDataService: AngularDataService;
    domain: FracasDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    constructor(fracasFormViewService: FracasFormViewService, angularDataService: AngularDataService, fracasDomain: FracasDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {

        super("fracasFormView", angularDataService, navigationService, fracasDomain, messageDialogBoxService, tipSharedService);
        this.fracasFormViewService = fracasFormViewService;
        this.domain = fracasDomain;

        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.rstatus = "A";
            this.record.businessUnit = this.userData.businessUnit;
        }
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "VALIDATE_SAVE_DATA", () => {
            if (this.record.fracasIdentifier && this.record.fracasIdentifier != "") {
                this.domain.dispatchEvent("SAVE_DATA", {record: this.record});
            } else {
                let warningMessage = this.vari[0].ENTER_FRACAS_IDENTIFIER;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.record = [];
            this.record = {
                "rstatus":      "A",
                "businessUnit": this.userData.businessUnit,
            };
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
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
