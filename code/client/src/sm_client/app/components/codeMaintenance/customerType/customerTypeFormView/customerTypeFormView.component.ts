// LINT_TAG 878C4040F605D615DA926F7B6B5E1AACE59B7907A9DE35D241948B0B8FCF13D0
'use strict';
import $log from 'hlog';
import { Component, Inject, OnInit, OnDestroy } from "@angular/core";
import { UIRouter } from "@uirouter/core";

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import lodash from 'lodash';
import { CustomerTypeDomain } from "../customerType.domain";
import { CustomerTypeCommonController } from "../customerTypeCommon.controller";
import { CustomerTypeFormViewService } from "./customerTypeFormView.service";
import { MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { ChCustomerType } from '../../../../common/dataservice/domain/chCustomerType.model';
import { CustomerTypeUpdateRequestDTO } from '../../../../common/dataservice/dto/customerTypeUpdateRequestDTO.model';

@Component({
    selector: "customer-type-form-view",
    templateUrl: "./customerTypeFormView.html",
})

export class CustomerTypeFormView extends CustomerTypeCommonController implements OnInit, OnDestroy {
    customerTypeFormViewService: CustomerTypeFormViewService;
    angularDataService: AngularDataService;
    domain: CustomerTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    record: ChCustomerType;
    focusId: string;
    warningMessOkClickAction = null;
    constructor(customerTypeFormViewService: CustomerTypeFormViewService, angularDataService: AngularDataService,
        customerTypeDomain: CustomerTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService){
        super("customerTypeFormViewService", angularDataService, uiRouter, customerTypeDomain, tipSharedService);
    
        this.customerTypeFormViewService = customerTypeFormViewService;
        this.angularDataService = angularDataService;
        this.domain = customerTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.angularDataService.languageObject;
        
        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewCustomerTypeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'CUSTOMER_TYPE_RECORD_CHANGED', () => {
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewCustomerTypeRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_CUSTOMER_TYPE_CHANGES', () => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNewCustomerTypeRecord() {
        return {
            businessUnit: this.userData.businessUnit
        };
    }

    isFieldReadOnly() {
        return this.domain.isScreenReadOnly ||
            (this.domain.newRecord == false &&
                (!this.domain.currentSelectedRecord ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    changeRecordTo(record) {
        setTimeout(() => {
            this.record = lodash.cloneDeep(record);
            if (this.userData.menuAccessMap.CHfrmChCustomerTypeCode509 && this.userData.menuAccessMap.CHfrmChCustomerTypeCode509.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }
    
    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        let validate = true;
        if (!this.record.customerType) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_CUSTOMER_TYPE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_CUSTOMER_TYPE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_CUSTOMER_TYPE_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            validate = false;
        }
        return validate;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params : CustomerTypeUpdateRequestDTO = {
            customerType: {
                ...this.record,
                rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
            },
            businessUnit: this.userData.businessUnit,
            isNew:        this.domain.newRecord
        };

        this.customerTypeFormViewService.updateSaveCustomerType(params).subscribe(data => {
            if (data?.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CUSTOMER_TYPE);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data?.customerType) {
                this.domain.currentSelectedRecord = data.customerType;
                let index = this.domain.originalGridData.findIndex(item => item.customerType == this.domain.currentSelectedRecord.customerType);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.customerType == this.domain.currentSelectedRecord.customerType);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
                }
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        });
    }

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.recordEdited && !transitionInfo.goingToState.includes("customertypeformview")) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "tip:download":
                return false;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                return false;
        }
        return true;
    }
}
