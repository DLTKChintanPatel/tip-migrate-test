'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GSubscriptionIdent } from 'src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { SubscriptionIdentifierDomain } from '../subscriptionIdentifier.domain';
import { SubscriptionIdentifierCommonController } from '../subscriptionIdentifierCommon.controller';
import { SubscriptionIdentifierFormViewService } from './subscriptionIdentifierFormView.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'subscription-identifier-form-view',
    templateUrl: './subscriptionIdentifierFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class SubscriptionIdentifierFormView extends SubscriptionIdentifierCommonController implements OnInit, OnDestroy {
    subscriptionIdentifierFormViewService: SubscriptionIdentifierFormViewService;
    dataSerice: AngularDataService;
    domain: SubscriptionIdentifierDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    subscriptionIdentifierMRUValues: any;
    record: GSubscriptionIdent;
    newRecord: GSubscriptionIdent;
    readOnly: boolean;
    tipDefault: boolean;

    constructor(subscriptionIdentifierFormViewService: SubscriptionIdentifierFormViewService, angularDataService: AngularDataService, subscriptionIdentifierDomain: SubscriptionIdentifierDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('subscriptionIdentifierFormView', angularDataService, navigationService, subscriptionIdentifierDomain, tipSharedService, router);
        this.subscriptionIdentifierFormViewService = subscriptionIdentifierFormViewService;
        this.angularDataService = angularDataService;
        this.domain = subscriptionIdentifierDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        if (this.domain.newRecord) {
            this.createNewRecord();
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        this.readOnly = false;
        if (this.domain.viewOnly) {
            this.readOnly = true;
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "SUBSCRIPTION_IDENTIFIER_RECORD_CHANGED", (event) => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_SUBSCRIPTION_IDENTIFIER_CHANGES", (event) => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_SUBSCRIPTION_IDENTIFIER_RECORD", (event) => {
            this.createNewRecord();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_SUBSCRIPTION_IDENTIFIER_RECORD", (event) => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_SUBSCRIPTION_IDENTIFIER_CHANGES", (event) => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    createNewRecord() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        let newSubscriptionIdentifierRecord: GSubscriptionIdent = {
            businessUnit:       this.domain.newRecord ? this.userData.businessUnit : null,
            tipDefault:         "F",
            subscriptionIdent:  null,
            subscriptionDesc:   null,
            revisedBy:          null,
            dateRevised:        null,
        };
        this.changeRecordTo(newSubscriptionIdentifierRecord);
    }

    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.tipDefault = this.record.tipDefault == "T";
        this.readOnly = objectIsEmpty(record) && !this.domain.newRecord
    }

    valueChanged() {
        this.domain.recordIsEdited();
    }

    validationCheck() {
        if ( !this.record.subscriptionIdent ) {
            let warningMessage = this.vari[0].ENTER_SUBSCRIPTION_IDENTIFIER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if ( this.validationCheck() ) {
            return;
        }
        let params = {
            "subscriptionIdentifierRecord": {
                ...this.record,
                "subscriptionDesc": this.record.subscriptionDesc,
                "tipDefault":       this.record.tipDefault,
                "rstatus":          this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew": this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.subscriptionIdentifierRecord = {
                ...params.subscriptionIdentifierRecord,
                "subscriptionIdent": this.record.subscriptionIdent,
            };
        }

        this.subscriptionIdentifierFormViewService.saveOrUpdateRecord(params)
            .subscribe(data => {
                if (data.message) {
                    let message = data.message;
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    warningMessage = warningMessage.replace("%1%", this.vari[0].SUBSCRIPTION_IDENTIFIER);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.subscriptionIdentifierRecord) {
                    if (!params.isNew) {
                        let subscriptionIdentifierRecord = lodash.cloneDeep(data.subscriptionIdentifierRecord);
                        let index = this.domain.originalGridData.findIndex(row => lodash.isEqual(row, this.domain.currentSelectedRecord));
                        if (index != -1) {
                            this.domain.originalGridData[index] = subscriptionIdentifierRecord;
                        }
                        if (lodash.isEqual(this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                            this.domain.currentSubscriptionIdentifierGridResults[this.domain.currentRecordIndex] = subscriptionIdentifierRecord;
                        }
                        this.domain.currentSelectedRecord = subscriptionIdentifierRecord;
                        this.record = subscriptionIdentifierRecord;
                    } else {
                        this.record = lodash.cloneDeep(data.subscriptionIdentifierRecord);
                        this.domain.currentSubscriptionIdentifierGridResults.push(lodash.cloneDeep(this.record));
                        this.domain.originalGridData.push(lodash.cloneDeep(this.record));
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.record);
                        this.domain.currentRecordIndex = this.domain.currentSubscriptionIdentifierGridResults.length - 1;
                    }
                    this.domain.clearDomainFlags();
                }
            });
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date)
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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
}// Missing CommonModule export
