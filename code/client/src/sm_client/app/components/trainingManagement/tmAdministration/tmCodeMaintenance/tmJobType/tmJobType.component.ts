// LINT_TAG 885D1B5605DE1E7E618ADFEF66C9ED2E010EA1EC55275DCB8A0888CDF10BEB1D
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { TmJobTypeDomain } from './tmJobType.domain';
import {TmJobTypeService} from './tmJobType.service';
import { TmJobTypeCommonController } from './tmJobTypeCommon.controller';
import $log from 'hlog';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';


@Component({
	selector: 'tm-job-type',
    templateUrl: './tmJobType.html'
  })
  export class TmJobType extends TmJobTypeCommonController implements OnInit, OnDestroy {
    tmJobTypeService: TmJobTypeService;
    dataService: DataService;
    vari: any[];
    domain: TmJobTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    readOnly: boolean;
    constructor(tmJobTypeService: TmJobTypeService, dataService: DataService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tmJobType", tmJobTypeService,dataService,messageDialogBoxService, uiRouter, tmJobTypeDomain, rootScope);
        this.domain = tmJobTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmJobTypeService = tmJobTypeService;
        this.vari = this.dataService.returnLanguage();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });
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
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    deleteSegment() {
        let record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        record.dateRevised = dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":         false,
            "jobTypeRecord": record,
            "businessUnit":  this.userData.businessUnit
        };
        params.jobTypeRecord.RStatus = "I";

        this.tmJobTypeService.saveUpdateTmJobCode( params )
            .subscribe( data => {
                $log.info( 'tmJobCode: ', data );
                if ( data.message ) {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.currentGridResults.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].JOB_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let record = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    record.dateRevised = dateToFrmtDateDetailed(record.dateRevised);
                    let params = {
                        "isNew":         false,
                        "jobTypeRecord": record,
                        "businessUnit":  this.userData.businessUnit,
                        "reactivating":  true
                    };
                    params.jobTypeRecord.RStatus = "A";

                    this.tmJobTypeService.saveUpdateTmJobCode( params )
                        .subscribe( data => {
                            $log.info( 'tmjobcode: ', data );
                            if ( data.message ) {
                                let message = this.getVariMessage(data.message);
                                // DUPLICATE_RECORD_IN_OTHER_BU
                                message = message.replace("%1%", this.vari[0].JOB_CODE);
                                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                let index = this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                                if (index != -1) {
                                    this.domain.originalGridData.splice(index, 1);
                                }
                                this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                                if (this.domain.currentGridResults.length > 0) {
                                    if (this.domain.currentRecordIndex == 0) {
                                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                                    } else {
                                        this.domain.currentRecordIndex--;
                                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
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

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }
}
