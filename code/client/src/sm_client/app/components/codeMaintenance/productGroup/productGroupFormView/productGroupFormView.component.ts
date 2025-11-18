'use strict';
import { ProductGroupCommonController } from '../productGroupCommon.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductGroupFormViewService } from './productGroupFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProductGroupDomain } from '../productGroup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {  ChProductGroup } from 'src/sm_client/app/common/dataservice/domain/chProductGroup.model';
import * as lodash from 'lodash';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { DxCheckBoxModule } from 'devextreme-angular';

@Component({
	selector: 'product-group-form-view',
	templateUrl: './productGroupFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class ProductGroupFormView extends ProductGroupCommonController implements OnInit, OnDestroy {
    productGroupFormViewService: ProductGroupFormViewService;
    domain: ProductGroupDomain;
    record: ChProductGroup;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(productGroupFormViewService: ProductGroupFormViewService, angularDataService: AngularDataService, productGroupDomain: ProductGroupDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('productGroupFormView', angularDataService, navigationService, productGroupDomain, tipSharedService, router);

        this.productGroupFormViewService = productGroupFormViewService;
        this.domain = productGroupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else if (this.domain.newRecord && !this.record) {
            this.record = lodash.cloneDeep(this.getNewProductGroupRecord());
            this.isViewOnly();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.record = lodash.clone(this.domain.currentSelectedRecord);
            this.isViewOnly();

        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.productGroup && this.record.productGroup != "") {
                this.saveData(this.record);
            } else {
                this.messageDialogBoxService.show(this.vari[0].ENTER_PRODUCT_GROUP, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.record = lodash.clone(this.domain.currentSelectedRecord);
            this.isViewOnly();

        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.record = lodash.cloneDeep(this.getNewProductGroupRecord());
            this.isViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.record = lodash.clone(this.domain.currentSelectedRecord);
            this.isViewOnly();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    isViewOnly(): void {
        if (this.userData.menuAccessMap.MDfrmProductGroup953 && this.userData.menuAccessMap.MDfrmProductGroup953.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }

    getNewProductGroupRecord() {
        return {
            businessUnit: this.userData.businessUnit,
            rstatus: 'A',
            productGroup: "",
            productGroupDesc: ""
        }
    }

    saveData(record) {
        let params = {
            "isNew":              this.domain.newRecord,
            "productGroupRecord": record,
            "businessUnit":       this.userData.businessUnit,
            "isReactivating":     false
        };

        this.productGroupFormViewService.saveUpdateProductGroup( params )
            .subscribe( data => {
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PRODUCT_GROUP);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let productGroupRecord = data.productGroupRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(productGroupRecord);
                        this.domain.currentGridDataResults.push(productGroupRecord);
                        this.domain.currentRecordIndex = this.domain.currentGridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, productGroupRecord);
                        }
                        this.domain.currentGridDataResults[this.domain.currentRecordIndex] = productGroupRecord;
                    }
                    this.domain.currentSelectedRecord = productGroupRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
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

}

