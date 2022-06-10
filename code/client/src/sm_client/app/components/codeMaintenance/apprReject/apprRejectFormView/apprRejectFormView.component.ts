// LINT_TAG 75E0411C8A088AEF0EC8D8292CB7B292C3F6B3400A3DB88114CE30D60510147B
'use strict';
import $log from 'hlog';
import { ApprRejectCommonController } from '../apprRejectCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { ApprRejectFormViewService } from './apprRejectFormView.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { ApprRejectDomain } from '../apprReject.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import {UIRouter} from '@uirouter/angular';
import lodash from "lodash"
import { GApprReject } from '../../../../common/dataservice/domain/gApprReject.model';


@Component({
	selector: 'appr-reject-form-view',
	templateUrl: './apprRejectFormView.html'
})

export class ApprRejectFormView extends ApprRejectCommonController implements OnInit, OnDestroy {

    apprRejectFormViewService: ApprRejectFormViewService;
    domain: ApprRejectDomain;
    record: GApprReject;
    rootScope: any;
    messageDialogBoxService: MessageDialogBoxService;
    checkbox: Checkbox;
    appliesToCa: boolean;
    appliesToCh: boolean;
    appliesToDm: boolean;
    appliesToNc: boolean;

    

    constructor(apprRejectFormViewService: ApprRejectFormViewService, dataService: DataService, apprRejectDomain: ApprRejectDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super('apprRejectFormView', dataService, uiRouter, apprRejectDomain, rootScope);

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
                    setTimeout(() => {
                        $('#apprRejectReason').focus();
                    }, 0);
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
        if (this.userData.menuAccessMap.MDfrmAction953 && this.userData.menuAccessMap.MDfrmAction953.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        this.appliesToCa = record.appliesToCa == "T";
        this.appliesToCh = record.appliesToCh == "T";
        this.appliesToDm = record.appliesToDm == "T";
        this.appliesToNc = record.appliesToNc == "T";
    }


    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData(record) {

        record.appliesToCa = this.appliesToCa == true ? "T" : "F";
        record.appliesToCh = this.appliesToCh == true ? "T" : "F";
        record.appliesToDm = this.appliesToDm == true ? "T" : "F";
        record.appliesToNc = this.appliesToNc == true ? "T" : "F";

        let params = {
            "isNew":          this.domain.newRecord,
            "apprReject":     record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };


        this.dataService.updateSaveApprReject( params )
            .then( data => {
                $log.info( 'apprReject: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.apprReject );
                        this.domain.currentGridDataResults.push(data.data.apprReject);
                        this.domain.currentRecordIndex = ( this.domain.currentGridDataResults.length - 1 );
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index > -1) {
                            this.domain.originalGridData[index] = data.data.apprReject;
                        }
                        this.domain.currentGridDataResults[this.domain.currentRecordIndex] = data.data.apprReject;
                    }
                    this.domain.currentSelectedRecord = data.data.apprReject;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    dataModified() {

    }

  

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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


interface Checkbox {
    appliesToCa?: boolean,
    appliesToCh?: boolean,
    appliesToDm?: boolean,
    appliesToNc?: boolean
}

