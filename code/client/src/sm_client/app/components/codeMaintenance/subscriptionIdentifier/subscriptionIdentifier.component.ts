import { RouterModule } from '@angular/router';'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { SubscriptionIdentifierDomain } from './subscriptionIdentifier.domain';
import { SubscriptionIdentifierService } from './subscriptionIdentifier.service';
import { SubscriptionIdentifierCommonController } from './subscriptionIdentifierCommon.controller';

@Component({
    selector: 'subscription-identifier',
    templateUrl: './subscriptionIdentifier.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class SubscriptionIdentifier extends SubscriptionIdentifierCommonController implements OnInit, OnDestroy {
    subscriptionIdentifierService: SubscriptionIdentifierService;
    dataSerice: AngularDataService;
    domain: SubscriptionIdentifierDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    constructor(subscriptionIdentifierService: SubscriptionIdentifierService, angularDataService: AngularDataService, subscriptionIdentifierDomain: SubscriptionIdentifierDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('subscriptionIdentifier', angularDataService, navigationService, subscriptionIdentifierDomain, tipSharedService);
        this.subscriptionIdentifierService = subscriptionIdentifierService;
        this.angularDataService = angularDataService;
        this.domain = subscriptionIdentifierDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        this.domain.viewOnly = this.userData.menuAccessMap.ACfrmGSubscriptionIdent330.accessType == 'E' ? false : true;
        this.domain.businessUnit = this.userData.businessUnit;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSubscriptionIdentifierGridResults && this.domain.currentSubscriptionIdentifierGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSubscriptionIdentifierGridResults && this.domain.currentSubscriptionIdentifierGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSubscriptionIdentifierGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSubscriptionIdentifierGridResults && this.domain.currentSubscriptionIdentifierGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentSubscriptionIdentifierGridResults && this.domain.currentSubscriptionIdentifierGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSubscriptionIdentifierGridResults.length - 1;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('SUBSCRIPTION_IDENTIFIER_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SUBSCRIPTION_IDENTIFIER);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "subscriptionIdentifierRecord": {
                            ...this.domain.currentSelectedRecord,
                            "tipDefault": this.domain.currentSelectedRecord.tipDefault,
                            "rstatus":    'A'
                        },
                        "isNew":          false,
                        "isReactivating": true
                    };

                    this.subscriptionIdentifierService.deleteOrReactivateSubscriptionIdentifierRecord(params)
                        .subscribe(data => {
                            if (data.message) {
                                let message = data.message;
                                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                warningMessage = warningMessage.replace("%1%", this.vari[0].SUBSCRIPTION_IDENTIFIER);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.removeFromGrid();
                            }
                        });
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "subscriptionIdentifierRecord": {
                ...this.domain.currentSelectedRecord,
                "tipDefault": this.domain.currentSelectedRecord.tipDefault,
                "rstatus":    'I'
            },
            "isNew": false
        };

        this.subscriptionIdentifierService.deleteOrReactivateSubscriptionIdentifierRecord(params)
            .subscribe(data => {
                if (data.message) {
                    let message = data.message;
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            });
    }

    removeFromGrid() {
        this.domain.currentSubscriptionIdentifierGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !lodash.isEqual(record, this.domain.currentSelectedRecord));
        if (this.domain.currentSubscriptionIdentifierGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentSubscriptionIdentifierGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.dispatchEvent('DELETE_SUBSCRIPTION_IDENTIFIER_RECORD');
    }

    createNewSubscriptionIdentifier() {
        this.domain.newRecord = true;
        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.subscriptionidentifier.subscriptionidentifierformview')]));
        this.domain.dispatchEvent('CREATE_SUBSCRIPTION_IDENTIFIER_RECORD');
    }

    cancelChanges() {
        this.domain.clearDomainFlags();
        this.domain.dispatchEvent('CANCEL_SUBSCRIPTION_IDENTIFIER_CHANGES');
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_SUBSCRIPTION_IDENTIFIER_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowPrev() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1);
    }
}// Missing CommonModule export
