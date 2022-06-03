// LINT_TAG B7E29A92042C148F7F3714D1E528D807057D909100E6AE1F8F4C7D365103EB8B
'use strict';
import $log from 'hlog';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {DefectCodeService} from './defectCode.service';
import {DefectCodeDomain} from './defectCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DefectCodeCommonController } from './defectCodeCommon.controller';
import { showModal } from '../../../utils/htmlComponentUtils';
import {dataServiceProvider} from '../../../common/ajs-upgraded-providers';
// import { SaveDefectCodeResponseDTO } from '../../../common/dataservice/dto/saveDefectCodeResponseDTO.model';
// import { SaveDefectCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDefectCodeRequestDTO.model';

@Component({
	selector: 'defect-code',
    templateUrl: './defectCode.html',
    providers: [dataServiceProvider]
  })
export class DefectCode extends DefectCodeCommonController implements OnInit, OnDestroy{
    domain : DefectCodeDomain;
    dataService : DataService;
    defectCodeService : DefectCodeService;
    vari : any[];
    messageDialogBoxService : MessageDialogBoxService;
    uiRouter : UIRouter;
    rootScope: any;

    constructor(defectCodeService: DefectCodeService, dataService: DataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("defectCode", dataService, uiRouter, defectCodeDomain, rootScope);
        this.domain = defectCodeDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.defectCodeService = defectCodeService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.rootScope = rootScope;

        // if ( !this.vari ) {
        //     this.initLanguage( $timeout );
        // }

        this.validateUnAuthorizedAccess("MDfrmDefect953", "NOT_AUTHORIZED");
        // if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
        //     this.domain.viewOnly = false;
        // } else {
        //     this.domain.viewOnly = true;
        // }

        // let self = this;
        // $scope.$on('UPDATE_LANG', function (event, arg) {
        //     self.vari = self.dataService.returnLanguage();
        // });
        // $scope.$on('tip:logout', (event) => {
        //     $log.info("OperationCodeController tip:logout");
        //     this.removeOrAddListeners(false);
        //     var doLogout = this.cleanup("tip:logout");
        //     if ( angular.isUndefined(doLogout) ) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         this.logout(true);
        //     } else {
        //         this.springlogout();
        //     }
        // });
    }

    ngOnInit(): void {
        super.onInit();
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
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        showModal("#cmWarningDelete");
    }

    deleteSegment() {
        let params = {
            "isNew":          false,
            "defectRecord":   this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.defectRecord.RStatus = "I";

        this.dataService.saveUpdateDefectCode( params )
            .then( data => {
                $log.info( 'saveUpdateDefectCode: ', data );
                if ( data.data.message ) {
                    params.defectRecord.RStatus = "A";
                    let warningMessage = this.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].DEFECT_CODE);
                    this.rootScope.$broadcast("SET_WARNING_MESS", warningMessage);
                    showModal("#warningMess");
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].DEFECT_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "defectRecord":   this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.defectRecord.RStatus = "A";

                    this.dataService.saveUpdateDefectCode( params )
                        .then( data => {
                            $log.info( 'saveUpdateDefectCode: ', data );
                            if ( data.data.message ) {
                                params.defectRecord.RStatus = "I";
                                let warningMessage = this.getVariMessage(data.data.message);
                                warningMessage = warningMessage.replace("%1%", this.vari[0].DEFECT_CODE);
                                this.rootScope.$broadcast("SET_WARNING_MESS", warningMessage);
                                showModal("#warningMess");
                            } else {
                                this.removeFromGrid();
                            }
                        } );
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.domain.dispatchEvent('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }
}
