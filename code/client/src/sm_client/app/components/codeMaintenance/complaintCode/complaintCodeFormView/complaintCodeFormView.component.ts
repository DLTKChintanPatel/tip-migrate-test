// LINT_TAG 2A5B73BADA0F7A4206CE34AD51FC7AF4926E01CA780403D88544438125B5659B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ComplaintCodeCommonController} from "../complaintCodeCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ComplaintCodeDomain} from "../complaintCode.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ComplaintCodeFormViewService} from "./complaintCodeFormView.service";
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'complaint-code-form-view',
    templateUrl: './complaintCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})

export class ComplaintCodeFormView extends ComplaintCodeCommonController implements OnInit, OnDestroy{
    complaintCodeFormViewService: ComplaintCodeFormViewService;
    angularDataService: AngularDataService;
    domain: ComplaintCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    constructor( complaintCodeFormViewService: ComplaintCodeFormViewService, angularDataService: AngularDataService,navigationService : NavigationService,
                tipSharedService: TipSharedService, complaintCodeDomain: ComplaintCodeDomain, messageDialogBoxService: MessageDialogBoxService) {
        super("complaintCodeFormView", angularDataService, navigationService, complaintCodeDomain, messageDialogBoxService, tipSharedService);
        this.complaintCodeFormViewService = complaintCodeFormViewService;
        this.domain = complaintCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }

    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'VALIDATE_SAVE_DATA', () => {
            if (this.record.complaintCode && this.record.complaintCode != "") {
                this.domain.dispatchEvent("SAVE_DATA", {record: this.record});
            } else {
                let warningMessage = this.getVariMessage("ENTER_COMPLAINT_CODE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        })

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })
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
                    let warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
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
