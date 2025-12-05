'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {WorkOrderTypeDomain} from "../workOrderType.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeCommonController} from "../workOrderTypeCommon.controller";
import * as lodash from 'lodash';
import {WorkOrderTypeFormViewService} from "./workOrderTypeFormView.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'work-order-type-form-view',
    templateUrl: './workOrderTypeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class WorkOrderTypeFormView extends WorkOrderTypeCommonController implements OnInit, OnDestroy {
    workOrderTypeFormViewService: WorkOrderTypeFormViewService;
    angularDataService: AngularDataService;
    domain: WorkOrderTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;

    constructor(workOrderTypeFormViewService: WorkOrderTypeFormViewService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("workOrderTypeFormView", angularDataService, navigationService, workOrderTypeDomain,  messageDialogBoxService, tipSharedService, router)

        this.workOrderTypeFormViewService = workOrderTypeFormViewService;
        this.domain = workOrderTypeDomain;
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
        this.record = {};
    }

    ngOnInit() {
        super.onInit();

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }
        if (this.domain.recordEdited) {
            this.record = {
                businessUnit: this.userData.businessUnit,
                autoAssignSerialNumbers: "F",
                suppressAutoCreateTc: "F",
                updateUidOnReassign: "F",
            }
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'VALIDATE_SAVE_DATA', () => {
            if (this.record.workOrderType && this.record.workOrderType != "") {
                this.domain.dispatchEvent("SAVE_DATA", this.record);
            } else {
                let warningMessage = this.getVariMessage("ENTER_WORK_ORDER_TYPE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                businessUnit: this.userData.businessUnit,
                autoAssignSerialNumbers: "F",
                suppressAutoCreateTc: "F",
                updateUidOnReassign: "F",
            };
        })

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })
    }

    ngOnDestroy() {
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
