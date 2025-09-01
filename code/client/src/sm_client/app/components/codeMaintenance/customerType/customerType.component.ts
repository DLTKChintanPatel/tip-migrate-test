// LINT_TAG AC6BFA823882DE352E2224743A1CC044AFA895D145546DF691792EFF7EEADF45
'use strict';
import { RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { CustomerTypeCommonController } from './customerTypeCommon.controller';
import { CustomerTypeService } from './customerType.service';
import { CustomerTypeDomain } from './customerType.domain';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CustomerTypeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customerTypeUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'customer-type',
    templateUrl: './customerType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class CustomerType extends CustomerTypeCommonController implements OnInit, OnDestroy {
    customerTypeService: CustomerTypeService;
    angularDataService: AngularDataService;
    domain: CustomerTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    confirmDelete: any;
    constructor(customerTypeService: CustomerTypeService, angularDataService: AngularDataService, customerTypeDomain: CustomerTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router){
            super('customerType', angularDataService, navigationService, customerTypeDomain, tipSharedService);

            this.customerTypeService = customerTypeService;
            this.angularDataService = angularDataService;
            this.domain = customerTypeDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;
            
            if (this.userData.restrictCustomer) {
                this.router.navigate(['error'], { queryParams: { "data": this.getVariMessage('ACCESS_NOT_PERMITTED_WITH_CUSTOMER_RESTRICTED_ACCESS' }) } );
                return;
            }

            if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.customertype")) {
                this.domain.clear();
            }

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.originalGridData.length || this.domain.currentRecordIndex == this.domain.originalGridData.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.originalGridData.length || !this.domain.currentRecordIndex;
    }

    disableAdd() {
        return this.domain.recordEdited || this.userData.menuAccessMap.CHfrmChCustomerTypeCode509 == null || this.userData.menuAccessMap.CHfrmChCustomerTypeCode509.accessType != 'E';
    }

    disableDelete() {
        return this.domain.recordEdited || this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    disableSaveOrCancel() {
        return !this.domain.recordEdited || this.domain.isScreenReadOnly;
    }

    disableReactivate() {
        return this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('CUSTOMER_TYPE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('I');
                }
            });
    }

    openReactiveConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CUSTOMER_TYPE);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('A');
                }
            });
    }

    deleteOrReactivateSelectedRecord(rStatus) {
        let params : CustomerTypeUpdateRequestDTO = {
            customerType: {
                ...this.domain.currentSelectedRecord,
                rstatus: rStatus
            },
            businessUnit: this.userData.businessUnit,
            isNew:        false,
            isReactivating: false,
        };
        if (rStatus == "A") {
            params.isReactivating = true;
        }

        this.customerTypeService.updateSaveCustomerType(params).subscribe(data => {
            if (data?.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CUSTOMER_TYPE);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.domain.dispatchEvent('CUSTOMER_TYPE_RECORD_CHANGED');
    }

    createNewCustomerType() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('CUSTOMER_TYPE_RECORD_CHANGED');
        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.customertype.customertypeformview')]));
    }

    cancelChanges() {
        this.clearFlags();
        this.domain.dispatchEvent('CUSTOMER_TYPE_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_CUSTOMER_TYPE_CHANGES');
    }
}
