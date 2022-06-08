// LINT_TAG 401B4B1937EE32E4273E6F7A50E75BFA84C6534C1927C4F1557FD05AB3BF8812
'use strict'
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import $log from 'hlog';
import { BinLocationCommonController } from './binLocationCommon.controller'
import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import  { BinLocationService} from './binLocation.service'
import  { BinLocationDomain } from './binLocation.domain'
import lodash from "lodash"

@Component({
	selector: 'bin-location',
    templateUrl: './binLocation.html'
  })

export class BinLocation extends BinLocationCommonController implements OnInit, OnDestroy {
    
    domain: BinLocationDomain;
    dataService: DataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    userData: any;
    binLocationService: BinLocationService;
    rootScope: any;
    
    constructor(binlocationservice: BinLocationService, dataService: DataService, binlocationDomain: BinLocationDomain, messageDialogBoxService: MessageDialogBoxService,  uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super('binLocation', dataService, uiRouter, binlocationDomain, rootScope);
        this.domain = binlocationDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.binLocationService = binlocationservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.rootScope = rootScope;

        super.activate();

        this.setAccess();
  
        rootScope.$on('UPDATE_LANG', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        });

        // $sc.$on('tip:logout', (event) => {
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
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
    }

    isRecordInactive() {
        return (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.RStatus == 'I');

    }

    deleteSegment() {
        let params = {
            "isNew":          false,
            "binRecord":      this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.binRecord.RStatus = "I";

        this.binLocationService.deleteOrReactivateBinLocation( params )
            .subscribe( data => {
                $log.info( 'binLocation: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].BIN_LOCATION);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {});
                } else {
                    this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
                    this.domain.originalGridData = this.domain.originalGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord));
                    if (this.domain.originalGridDataResults.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridDataResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridDataResults[this.domain.currentRecordIndex];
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].BIN_LOCATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "binRecord":      this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.binRecord.RStatus = "A";

                    this.binLocationService.deleteOrReactivateBinLocation( params )
                        .subscribe( data => {
                            $log.info( 'binLocation: ', data );
                            if ( data.message ) {
                                params.binRecord.RStatus = "I";
                                let warningMessage = this.vari[0][data.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].BIN_LOCATION);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {});
                            } else {
                                this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
                                this.domain.originalGridData = this.domain.originalGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord));  
                                   if (this.domain.originalGridData.length > 0) {
                                    if (this.domain.currentRecordIndex == 0) {
                                        this.domain.currentSelectedRecord = this.domain.originalGridDataResults[this.domain.currentRecordIndex];
                                    } else {
                                        this.domain.currentRecordIndex--;
                                        this.domain.currentSelectedRecord = this.domain.originalGridDataResults[this.domain.currentRecordIndex];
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

}


