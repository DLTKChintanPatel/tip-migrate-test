// LINT_TAG 9BF0B7F6266207BA7C789FC0156AF396F7653C2A12B4C016A7B4E17976F6F4F8
'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { UIRouter } from '@uirouter/core';

import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ProcessCodeCommonController } from './processCodeCommon.controller';
import { ProcessCodeService } from './processCode.service';
import { ProcessCodeDomain } from './processCode.domain';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
    selector: 'process-code',
    templateUrl: './processCode.html',
})

export class ProcessCode extends ProcessCodeCommonController implements OnInit, OnDestroy {
    processCodeService: ProcessCodeService;
    dataService: DataService;
    domain: ProcessCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    constructor(processCodeService: ProcessCodeService, dataService: DataService,
        processCodeDomain: ProcessCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any){
            super('processCode', dataService, uiRouter, processCodeDomain, rootScope);

            this.processCodeService = processCodeService;
            this.dataService = dataService;
            this.domain = processCodeDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.uiRouter = uiRouter;
            this.vari = this.dataService.languageObject;

            this.validateUnAuthorizedAccess("MDfrmProcess953", "NOT_AUTHORIZED");
            this.domain.viewOnly = this.userData.menuAccessMap.MDfrmProcess953.accessType == 'E' ? false : true;
    }

    //     let self = this;
    //     $scope.$on('UPDATE_LANG', function ( ) {
    //         self.vari = self.dataService.returnLanguage();
    //     });
    //     $scope.$on('tip:logout', ( ) => {
    //         $log.info("ProcessCodeController tip:logout");
    //         this.removeOrAddListeners(false);
    //         var doLogout = this.cleanup("tip:logout");
    //         if ( angular.isUndefined(doLogout) ) {
    //             doLogout = true;
    //         }
    //         if (doLogout) {
    //             this.logout(true);
    //         } else {
    //             this.springlogout();
    //         }
    //     });
    // }
    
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
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) this.deleteSegment();
            });
    }

    deleteSegment() {
        let params = {
            isNew:          false,
            processRecord:  this.domain.currentSelectedRecord,
            businessUnit:   this.userData.businessUnit,
            isReactivating: false
        };
        params.processRecord.rstatus = "I";

        this.processCodeService.saveUpdateProcessCode( params )
            .subscribe( data => {
                $log.info( 'saveUpdateProcessCode: ', data );
                if (data?.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PROCESS_CODE);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PROCESS_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        isNew:          false,
                        processRecord:  this.domain.currentSelectedRecord,
                        businessUnit:   this.userData.businessUnit,
                        isReactivating: true
                    };
                    params.processRecord.RStatus = "A";
                    params.processRecord.rstatus = "A";

                    this.processCodeService.saveUpdateProcessCode( params )
                        .subscribe( data => {
                            $log.info( 'saveUpdateProcessCode: ', data );
                            if (data?.message ) {
                                this.domain.currentSelectedRecord.RStatus = "I";
                                this.domain.currentSelectedRecord.rstatus = "I";
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                let warningMessage = this.vari[0][data.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].PROCESS_CODE);
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }
}
