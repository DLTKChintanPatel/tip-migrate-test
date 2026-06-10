import {Component, OnDestroy, OnInit, signal, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {CustomerMasterDomain} from '../customerMaster.domain';
import {CustomerMasterCommonController} from "../customerMasterCommon.controller";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import * as lodash from 'lodash';
import {GCustomer} from "src/sm_client/app/common/dataservice/domain/gCustomer.model";
import {isNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import {CustomerMasterGeneralService} from "./customerMasterGeneral.service";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {CustomerFindFormComponent,} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import {DOMAIN_EVENT_TYPES} from "src/sm_client/app/components/common/enums-angular";
import {CustomerMasterSaveGeneralRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterSaveGeneralRequestDTO.model";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'customer-master-general',
    templateUrl: './customerMasterGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CustomerFindFormComponent,
        TipDateFieldModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class CustomerMasterGeneral extends CustomerMasterCommonController implements OnInit, OnDestroy {
    domain: CustomerMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    customerMasterGeneralService: CustomerMasterGeneralService
    copyGeneralData: GCustomer;
    generalDataObj: GCustomer;
    accessType: string;
    currentScreenViewOnly: boolean;
    refreshDataSource = signal<number>(0);

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();

    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(e: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(e);
    }

    constructor(customerMasterGeneralService: CustomerMasterGeneralService, customerMasterDomain: CustomerMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("customerMasterGeneral", customerMasterDomain, tipSharedService, router);
        this.domain = customerMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.customerMasterGeneralService = customerMasterGeneralService;
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeData();

        this.accessType = this.userData.menuAccessMap.MDtsGCustGeneral964.accessType;
        this.setIsCurrentScreenViewOnly();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            if (isNullOrEmpty(this.generalDataObj.customerNumber) ) {
                this.messageDialogBoxService.show("WARRING_PLEASE_ENTER_CUSTOMER", this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (isNullOrEmpty(this.generalDataObj.customerName)) {
                this.messageDialogBoxService.show("PLEASE_ENTER_CUSTOMER_NAME_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveData(this.generalDataObj);
            }
        });
        
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.generalDataObj = lodash.cloneDeep(this.copyGeneralData);
            this.setIsCurrentScreenViewOnly();
            this.refreshDataSource.update(val => val + 1);
        });
        
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.copyGeneralData  = lodash.cloneDeep(this.generalDataObj);
            this.generalDataObj = {
                "businessUnit":    this.userData.businessUnit,
                "gcustomerPk":     0,
                "appliesToFracas": "F",
                "RStatus":         "A",
            };
            this.domain.newRecord = true;
            this.setIsCurrentScreenViewOnly();
            this.refreshDataSource.update(val => val + 1);
        });
        
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.generalDataObj = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.copyGeneralData = lodash.cloneDeep(this.generalDataObj);
            this.domain.recordEdited = false;
            this.loadCustomerSiteData(false);
            this.setIsCurrentScreenViewOnly();
            this.refreshDataSource.update(val => val + 1);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    dataModified() : void {
        this.domain.recordEdited = true;
    }

    initializeData() : void {
        this.copyGeneralData = {};
        if (this.domain.currentSelectedRecord) {
            this.generalDataObj = this.domain.currentSelectedRecord;
            this.copyGeneralData = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.generalDataObj = {};
        }

        if (this.domain.newRecord) {
            this.generalDataObj = {};
            this.generalDataObj = {
                "businessUnit":    this.userData.businessUnit,
                "gcustomerPk":     0,
                "appliesToFracas": "F",
                "RStatus":         "A",
            };
            this.domain.newRecord = true;
        }
    }

    setIsCurrentScreenViewOnly() : void {
        this.currentScreenViewOnly = this.isCurrentScreenViewOnly(this.accessType, "MDtsGCustGeneral964");
    }

    saveData(record) : void {
        if (record.customerNumber && record.customerName) {
            let params : CustomerMasterSaveGeneralRequestDTO = {
                "gCustomer": record
            };

            this.customerMasterGeneralService.saveUpdateGeneralCustomerData( params ).subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = data.gCustomer;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.gCustomer );
                        this.domain.currentGridResults.push( data.gCustomer );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        let index = this.domain.originalGridData.findIndex(customer => customer.customerNumber == this.domain.currentSelectedRecord.customerNumber
                            && customer.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, this.domain.currentSelectedRecord);
                        }
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
                    }
                    this.domain.clearFlags();
                    this.generalDataObj = this.domain.currentSelectedRecord;
                    this.copyGeneralData = lodash.cloneDeep(this.generalDataObj);
                    this.setRecord(this.domain.currentSelectedRecord);
                }
            } );
        } else {
            this.messageDialogBoxService.show("WARRING_PLEASE_ENTER_CUSTOMER", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    //Find Form Start
    openCustomerFindForm() : void {
        if (!this.currentScreenViewOnly) {
            this.customerFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    customerFindFormGridClickOK(selectedRows) : void {
        if (selectedRows != null && selectedRows[0] != null) {
            this.generalDataObj.customerNumber = selectedRows[0].customer;
        }
    }

    cleanup(eventType, transitionInfo?) : boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}
