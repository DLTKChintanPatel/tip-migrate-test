'use strict';
import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BinLocationCommonController } from './BinLocationCommon.controller'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import  { BinLocationService} from './binLocation.service'
import  { BinLocationDomain } from './binLocation.domain'
import { GBinLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gBinLocationCodes.model';
import * as lodash from 'lodash';

@Component({
	selector: 'bin-location',
    templateUrl: './binLocation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class BinLocation extends BinLocationCommonController implements OnInit, OnDestroy {
    domain: BinLocationDomain;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    userData: any;
    binLocationService: BinLocationService;
    
    constructor(binlocationservice: BinLocationService, angularDataService: AngularDataService, binlocationDomain: BinLocationDomain, messageDialogBoxService: MessageDialogBoxService,  navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('binLocation', angularDataService, navigationService, binlocationDomain, tipSharedService, router);
        this.domain = binlocationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.binLocationService = binlocationservice;
        this.messageDialogBoxService = messageDialogBoxService;

        super.activate();
        this.setAccess();
  
        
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
        if (this.domain.newRecord()) {
            if (this.domain.currentSelectedRecord()) {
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

    // Helper methods for template to access signals
    get recordEdited(): boolean {
        return this.domain.recordEdited();
    }

    get newRecord(): boolean {
        return this.domain.newRecord();
    }

    get viewOnly(): boolean {
        return this.domain.viewOnly();
    }

    get currentSelectedRecord(): GBinLocationCodes {
        return this.domain.currentSelectedRecord();
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        this.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    isRecordInactive() {
        return (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().RStatus == 'I');
    }

    deleteSegment() {
        let params = {
            "isNew":          false,
            "binRecord":      this.domain.currentSelectedRecord(),
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.binRecord.RStatus = "I";

        this.binLocationService.deleteOrReactivateBinLocation( params )
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message];
                    warningMessage = warningMessage.replace("%1%", this.lang().BIN_LOCATION);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {});
                } else {
                    this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
                    this.domain.originalGridData.set(this.domain.originalGridData().filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord())));
                    if (this.domain.originalGridDataResults.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord.set(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord.set(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
                        }
                        this.domain.saveCancel();
                        this.domain.dispatchEvent('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord.set({} as GBinLocationCodes);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().BIN_LOCATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":          false,
                        "binRecord":      this.domain.currentSelectedRecord(),
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.binRecord.RStatus = "A";

                    this.binLocationService.deleteOrReactivateBinLocation( params )
                        .subscribe( data => {
                            if ( data.message ) {
                                params.binRecord.RStatus = "I";
                                let warningMessage = this.lang()[data.message];
                                warningMessage = warningMessage.replace("%1%", this.lang().BIN_LOCATION);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {});
                            } else {
                                this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
                                this.domain.originalGridData.set(this.domain.originalGridData().filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord())));
                                   if (this.domain.originalGridData().length > 0) {
                                    if (this.domain.currentRecordIndex == 0) {
                                        this.domain.currentSelectedRecord.set(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
                                    } else {
                                        this.domain.currentRecordIndex--;
                                        this.domain.currentSelectedRecord.set(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
                                    }
                                    this.domain.saveCancel();
                                    this.domain.dispatchEvent('DELETE_DATA');
                                } else {
                                    this.domain.currentSelectedRecord.set({} as GBinLocationCodes);
                                    this.domain.saveCancel();
                                    this.navToListTab();
                                }
                            }
                        } );
                }
            });
    }

}

