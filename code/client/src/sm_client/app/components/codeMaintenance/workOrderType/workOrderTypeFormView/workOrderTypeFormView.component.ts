'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, computed, ChangeDetectorRef} from "@angular/core";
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
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'work-order-type-form-view',
    templateUrl: './workOrderTypeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkOrderTypeFormView extends WorkOrderTypeCommonController implements OnInit, OnDestroy {
    // Signal properties
    record = signal<any>({});

    // Computed properties
    readOnly = computed<boolean>(() => {
        const rec = this.record();
        return objectIsEmpty(rec) && !this.domain.newRecord;
    });

    // Non-signal properties
    workOrderTypeFormViewService: WorkOrderTypeFormViewService;
    angularDataService: AngularDataService;
    domain: WorkOrderTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(workOrderTypeFormViewService: WorkOrderTypeFormViewService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService, router: Router,
                private readonly cdr: ChangeDetectorRef) {
        super("workOrderTypeFormView", angularDataService, navigationService, workOrderTypeDomain,  messageDialogBoxService, tipSharedService, router)

        this.workOrderTypeFormViewService = workOrderTypeFormViewService;
        this.domain = workOrderTypeDomain;
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit() {
        super.onInit();

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record.set(lodash.cloneDeep(this.domain.currentSelectedRecord));
        }
        if (this.domain.recordEdited) {
            this.record.set({
                businessUnit: this.userData.businessUnit,
                autoAssignSerialNumbers: "F",
                suppressAutoCreateTc: "F",
                updateUidOnReassign: "F",
            });
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record.set(lodash.cloneDeep(this.domain.currentSelectedRecord));
        })

        this.subscribeToEventQueueService(this.domain, 'VALIDATE_SAVE_DATA', () => {
            const currentRecord = this.record();
            if (currentRecord.workOrderType && currentRecord.workOrderType != "") {
                this.domain.dispatchEvent("SAVE_DATA", currentRecord);
            } else {
                let warningMessage = this.getVariMessage("ENTER_WORK_ORDER_TYPE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record.set(lodash.cloneDeep(this.domain.currentSelectedRecord));
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record.set({
                businessUnit: this.userData.businessUnit,
                autoAssignSerialNumbers: "F",
                suppressAutoCreateTc: "F",
                updateUidOnReassign: "F",
            });
        })

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.record.set(lodash.cloneDeep(this.domain.currentSelectedRecord));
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

    // Helper method for updating record properties
    onRecordPropertyChange(property: string, value: any): void {
        this.record.update(r => {
            r[property] = value;
            return r;
        });
        this.domain.recordIsEdited();
    }
}
