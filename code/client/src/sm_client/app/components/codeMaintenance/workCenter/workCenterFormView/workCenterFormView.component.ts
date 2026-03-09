'use strict';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, computed, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GWorkCenter } from 'src/sm_client/app/common/dataservice/domain/gWorkCenter.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { WorkCenterDomain } from '../workCenter.domain';
import { WorkCenterCommonController } from '../workCenterCommon.controller';
import { WorkCenterFormViewService } from './workCenterFormView.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'work-center-form-view',
    templateUrl: './workCenterFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkCenterFormView extends WorkCenterCommonController implements OnInit, OnDestroy {
    // Signal properties
    record = signal<GWorkCenter>({});
    workCenterMRUValues = signal<any[]>([]);

    // Computed properties
    readOnly = computed<boolean>(() => {
        const rec = this.record();
        return objectIsEmpty(rec) && !this.domain.newRecord;
    });

    // Non-signal properties
    workCenterFormViewService: WorkCenterFormViewService;
    dataSerice: AngularDataService;
    domain: WorkCenterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRecord: GWorkCenter;

    constructor(
        workCenterFormViewService: WorkCenterFormViewService,
        angularDataService: AngularDataService,
        workCenterDomain: WorkCenterDomain,
        messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super('workCenterFormView', angularDataService, navigationService, workCenterDomain, tipSharedService, router);
        this.workCenterFormViewService = workCenterFormViewService;
        this.angularDataService = angularDataService;
        this.domain = workCenterDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        this.workCenterMRUValues.set(this.angularDataService.getMRUList("workCenterMRU"));
        this.setCurrentRecord();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", (event) => {
            const rec = this.record();
            if (rec.workCenter && rec.workCenter != "") {
                this.saveData(rec);
            } else {
                let warningMessage = this.getVariMessage(this.lang().ENTER_WORK_CENTER);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", (event) => {
            this.setCurrentRecord();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });
    }
 
    ngOnDestroy(): void {
        super.onDestroy();
    }

    setCurrentRecord() {
        this.newRecord = {
            workCenter: null,
            wcDesc: null,
            businessUnit: this.userData.businessUnit,
        };
        if (this.domain.newRecord) {
            this.setRecord(this.newRecord);
        } else {
            this.setRecord(this.domain.currentSelectedRecord);
        }
    }

    setRecord(record) {
        this.record.set(record ? lodash.cloneDeep(record) : {});
        this.cdr.markForCheck();
    }

    // Helper method for updating record properties
    onRecordPropertyChange(property: string, value: any): void {
        this.record.update(r => {
            r[property] = value;
            return r;
        });
        this.domain.recordIsEdited();
    }

    saveData(record) {
        let params = {
            "isNew":        this.domain.newRecord,
            "workRecord":   record,
            "businessUnit": this.userData.businessUnit,
            "reactivating": false
        };

        if (this.domain.newRecord && record.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', record.workCenter);
        }

        this.workCenterFormViewService.saveUpdateWorkCenter( params ).toPromise()
            .then( data => {
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.lang()[data.message];
                    warningMessage = warningMessage.replace("%1%", this.lang().WORK_CENTER);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let workRecord = data.workRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(workRecord);
                        this.domain.gridDataResults.push(workRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, workRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = workRecord;
                    }
                    this.domain.currentSelectedRecord = workRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
                this.cdr.markForCheck();
            } );
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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