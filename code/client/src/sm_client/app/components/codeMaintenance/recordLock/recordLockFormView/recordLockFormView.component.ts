'use strict';
import { Component, Inject, OnInit, OnDestroy } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import * as lodash from 'lodash';
import {RecordLockDomain} from "../recordLock.domain";
import { RecordLockCommonController } from "../recordLockCommon.controller";
import { RecordLockFormViewService } from "./recordLockFormView.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { GLockFile } from 'src/sm_client/app/common/dataservice/domain/gLockFile.model';
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'record-lock-form-view',
    templateUrl: './recordLockFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})

export class RecordLockFormView extends RecordLockCommonController implements OnInit, OnDestroy{
    //     this.changeRecordTo(this.domain.currentSelectedRecord); 
    recordLockFormViewService: RecordLockFormViewService;
    angularDataService: AngularDataService;
    domain: RecordLockDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: GLockFile;
    focusId: string;
    warningMessOkClickAction = null;
    constructor(recordLockFormViewService: RecordLockFormViewService, angularDataService: AngularDataService,
        recordLockDomain: RecordLockDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super("recordLockFormViewService", angularDataService, navigationService, recordLockDomain, tipSharedService, router);
    
        this.recordLockFormViewService = recordLockFormViewService;
        this.angularDataService = angularDataService;
        this.domain = recordLockDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        
        this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
    }
    
    ngOnInit(): void {
        super.onInit();  
        this.subscribeToEventQueueService(this.domain, 'RECORD_LOCK_RECORD_CHANGED', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_RECORD_LOCK_CHANGES', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_RECORD_LOCK_CHANGES', () => {
            this.saveData();
        });
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeRecordTo(record) {
        setTimeout(() => {
            this.record = lodash.cloneDeep(record);
        }, 0);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    saveData() {
        let params = {
            "recordLock": {
                ...this.record,
                "lockedForOffline": this.record.lockedForOfflineValue == true ? 'T' : 'F',
            }
        };

        this.recordLockFormViewService.saveOrUpdateRecordLock(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data?.recordLock) {
                let recordLock = data.recordLock;
                recordLock.lockDateValue = dateToFrmtDateDetailed(recordLock.lockDate);
                recordLock.lockedForOfflineValue = recordLock.lockedForOffline == 'T' ? true : false;

                let index = this.domain.originalGridData.findIndex(row => row.GLockFilePk == recordLock.GLockFilePk);
                if (index != -1) {
                    this.domain.originalGridData[index] = recordLock;
                }

                index = this.domain.currentRecordLockGridResults.findIndex(row => row.GLockFilePk == recordLock.GLockFilePk);
                if (index != -1) {
                    this.domain.currentRecordLockGridResults[index] = recordLock;
                }

                this.domain.currentSelectedRecord = recordLock;
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearDomainFlags();
            }
        });
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "tip:download":
                return false;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                return false;
        }
        return true;
    }
}
