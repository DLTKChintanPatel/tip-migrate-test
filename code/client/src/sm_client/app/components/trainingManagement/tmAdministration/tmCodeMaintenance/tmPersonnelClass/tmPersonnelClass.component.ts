// LINT_TAG 61B1054A412181A1EA0D30192D29E004E5AC9ECEE7D09283763777B0008BCE6
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import DataService from '../../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { TmJobTypeDomain } from './tmJobType.domain';
import {TmJobTypeService} from './tmJobType.service';
import { TmJobTypeCommonController } from './tmJobTypeCommon.controller';
import $log from 'hlog';
import { dateToFrmtDateDetailed } from '../../../../../utils/dateUtils';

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

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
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
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let record = angular.copy(this.domain.currentSelectedRecord);
        record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":                false,
            "personnelClassRecord": record,
            "businessUnit":         this.userData.businessUnit
        };
        params.personnelClassRecord.RStatus = "I";

        this.dataService.saveUpdateTmPersonnelClass( params )
            .then( data => {
                $log.info( 'saveUpdateTmPersonnelClass: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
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
                        this.segmentScope.$broadcast('DELETE_DATA');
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].PERSONNEL_CLASS);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let record = angular.copy(this.domain.currentSelectedRecord);
                    record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
                    let params = {
                        "isNew":                false,
                        "personnelClassRecord": record,
                        "businessUnit":         this.userData.businessUnit,
                        "reactivating":         true
                    };
                    params.personnelClassRecord.RStatus = "A";

                    this.dataService.saveUpdateTmPersonnelClass( params )
                        .then( data => {
                            $log.info( 'saveUpdateTmPersonnelClass: ', data );
                            if ( data.data.message ) {
                                let message = this.getVariMessage(data.data.message);
                                // DUPLICATE_RECORD_IN_OTHER_BU
                                message = message.replace("%1%", this.vari[0].PERSONNEL_CLASS);
                                this.segmentScope.$emit("SET_WARNING_MESS", message);
                                angular.element('#warningMess').modal('show');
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
                                    this.segmentScope.$broadcast('DELETE_DATA');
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

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

}
