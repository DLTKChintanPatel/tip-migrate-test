// LINT_TAG F367C5F444C2840AC0C5419113D0AFF34711104A84C22355E1A5F4D459B1CE05
'use strict';
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import $log from 'hlog';
import { ApprRejectCommonController } from './apprRejectCommon.controller'
import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import  { ApprRejectService } from './apprReject.service'
import  { ApprRejectDomain } from './apprReject.domain'
import lodash from "lodash"

@Component({
	selector: 'appr-reject',
    templateUrl: './apprReject.html'
  })
 export class ApprReject extends ApprRejectCommonController implements OnInit, OnDestroy {
   
    domain: ApprRejectDomain;
    dataService: DataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    userData: any;
    apprRejectService: ApprRejectService;
    rootScope: any;
   
    constructor(apprRejectService: ApprRejectService, dataService: DataService, apprRejectDomain: ApprRejectDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super('apprReject', dataService, uiRouter, apprRejectDomain, rootScope);
        this.domain = apprRejectDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.apprRejectService = apprRejectService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        super.activate();
        super.setAccess();

       
        rootScope.$on('UPDATE_LANG', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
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
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    deleteSegment() {
        let params = {
            "isNew":          false,
            "apprReject":     this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.apprReject.rStatus = "I";

        this.dataService.updateSaveApprReject( params )
            .then( data => {
                $log.info( 'apprReject: ', data );
                if ( data.data.message ) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index > -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    this.domain.currentGridDataResults.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridDataResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridDataResults[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.domain.dispatchEvent('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "apprReject":     this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.apprReject.rStatus = "A";

                    this.dataService.updateSaveApprReject( params )
                        .then( data => {
                            $log.info( 'apprReject: ', data );
                            if ( data.data.message ) {
                                let warningMessage = this.getVariMessage(data.data.message);
                                warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                this.domain.currentSelectedRecord.rStatus = "I";
                            } else {
                                let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                                if (index > -1) {
                                    this.domain.originalGridData.splice(index, 1);
                                }
                                this.domain.currentGridDataResults.splice(this.domain.currentRecordIndex, 1);
                                if (this.domain.originalGridData.length > 0) {
                                    if (this.domain.currentRecordIndex == 0) {
                                        this.domain.currentSelectedRecord = this.domain.currentGridDataResults[this.domain.currentRecordIndex];
                                    } else {
                                        this.domain.currentRecordIndex--;
                                        this.domain.currentSelectedRecord = this.domain.currentGridDataResults[this.domain.currentRecordIndex];
                                    }
                                    this.domain.saveCancel();
                                    this.domain.dispatchEvent('DELETE_DATA');
                                } else {
                                    this.domain.currentSelectedRecord = null;
                                    this.domain.saveCancel();
                                    this.navToQueryTab();
                                }
                            }
                        } );
                }
            });
    }

    isRecordInactive() {
        return (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.rStatus == 'I');
    }

  
}

