// LINT_TAG 12425DF078C4D65C94A2BBCCFBD1A4E39BFAF31153FE0C15188048750D478BB3
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductGroupCommonController } from './productGroupCommon.controller'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import  { ProductGroupService } from './productGroup.service'
import  { ProductGroupDomain } from './productGroup.domain'
import * as lodash from 'lodash';

@Component({
	selector: 'product-group',
    templateUrl: './productGroup.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class ProductGroup extends ProductGroupCommonController implements OnInit, OnDestroy {
    
    domain: ProductGroupDomain;
    angularDataService: AngularDataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    userData: any;
    productGroupService: ProductGroupService;
   
    constructor(productGroupService: ProductGroupService, angularDataService: AngularDataService, productGroupDomain: ProductGroupDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('productGroup', angularDataService, navigationService, productGroupDomain, tipSharedService);
        this.domain = productGroupDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.productGroupService = productGroupService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        super.activate();
        super.setAccess();

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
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
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(result => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    deleteSegment() {
        let params = {
            "isNew":              false,
            "productGroupRecord": this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit,
            "isReactivating":     false
        };
        params.productGroupRecord.rstatus = "I";

        this.productGroupService.deleteOrReactivateProductGroup( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'productGroup: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PRODUCT_GROUP);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PRODUCT_GROUP);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":              false,
                        "productGroupRecord": this.domain.currentSelectedRecord,
                        "businessUnit":       this.userData.businessUnit,
                        "isReactivating":     true
                    };
                    params.productGroupRecord.rstatus = "A";

                    this.productGroupService.deleteOrReactivateProductGroup( params )
                        .subscribe( data => {
                            // TODO: Fix hlog usage - $log.info( 'productGroup: ', data );
                            if ( data.message ) {
                                this.domain.currentSelectedRecord.rstatus = "I";
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                let warningMessage = this.getVariMessage(data.message);
                                warningMessage = warningMessage.replace("%1%", this.vari[0].PRODUCT_GROUP);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        if (this.domain.currentGridDataResults.length > 0) {
            this.domain.currentGridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.currentGridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.domain.dispatchEvent('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = {};
            this.domain.saveCancel();
            this.navToListTab();
        }
    }

    isRecordInactive() {
        return (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.rstatus == 'I');

    }

}
