// LINT_TAG 75E0411C8A088AEF0EC8D8292CB7B292C3F6B3400A3DB88114CE30D60510147B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { ApprRejectCommonController } from '../apprRejectCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApprRejectFormViewService } from './apprRejectFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApprRejectDomain } from '../apprReject.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash'
import { GApprReject } from 'src/sm_client/app/common/dataservice/domain/gApprReject.model';

@Component({
	selector: 'appr-reject-form-view',
	templateUrl: './apprRejectFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})

export class ApprRejectFormView extends ApprRejectCommonController implements OnInit, OnDestroy {

    apprRejectFormViewService: ApprRejectFormViewService;
    domain: ApprRejectDomain;
    record: GApprReject;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(apprRejectFormViewService: ApprRejectFormViewService, angularDataService: AngularDataService, apprRejectDomain: ApprRejectDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super('apprRejectFormView', angularDataService, navigationService, apprRejectDomain, tipSharedService);

        this.apprRejectFormViewService = apprRejectFormViewService;
        this.domain = apprRejectDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        else if(this.domain.newRecord && !this.record) {
            this.changeRecordTo(this.getNewApprRejectRecord());
        }

    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.apprRejectReason && this.record.apprRejectReason != "") {
                this.saveData(this.record);
            } else {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_AN_APPROVAL_REJECTION_REASON_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {       
                        $('#apprRejectReason').focus();
                });
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);

        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.changeRecordTo(this.getNewApprRejectRecord());

        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);

        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    getNewApprRejectRecord() {
        return {
            "businessUnit": this.userData.businessUnit,
            "rStatus": 'A',
            "apprRejectReason": "",
            "apprRejectDesc": "",
            "appliesToCa":  'F',
            "appliesToCh":  'F',
            "appliesToDm":  'F',
            "appliesToNc":  'F'

        }
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
        if (this.userData.menuAccessMap.MDfrmApprReject953 && this.userData.menuAccessMap.MDfrmApprReject953.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData(record) {

        let params = {
            "isNew":          this.domain.newRecord,
            "apprReject":     record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.apprRejectFormViewService.saveUpdateApprReject( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'apprReject: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.apprReject );
                        this.domain.currentGridDataResults.push(data.apprReject);
                        this.domain.currentRecordIndex = ( this.domain.currentGridDataResults.length - 1 );
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index > -1) {
                            this.domain.originalGridData[index] = data.apprReject;
                        }
                        this.domain.currentGridDataResults[this.domain.currentRecordIndex] = data.apprReject;
                    }
                    this.domain.currentSelectedRecord = data.apprReject;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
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

