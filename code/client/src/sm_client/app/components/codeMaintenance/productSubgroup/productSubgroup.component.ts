import { RouterModule } from '@angular/router';// LINT_TAG 5BE30DE3831C1155925F87A59B45226AA921206523C9E42EEB7AD420E7F969C8
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {ProductSubgroupCommonController} from "./productSubgroupCommon.controller";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ProductSubgroupDomain} from "./productSubgroup.domain";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {ProductSubgroupService} from "./productSubgroup.service";
import {ProductSubgroupUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/productSubgroupUpdateRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'product-subgroup',
    templateUrl: './productSubgroup.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class ProductSubgroup extends ProductSubgroupCommonController implements OnInit, OnDestroy{
    productSubgroupService: ProductSubgroupService;
    angularDataService: AngularDataService;
    domain: ProductSubgroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(productSubgroupService: ProductSubgroupService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, productSubgroupDomain: ProductSubgroupDomain, messageDialogBoxService: MessageDialogBoxService) {
        super('productSubgroupQuery', angularDataService, navigationService, productSubgroupDomain, messageDialogBoxService, tipSharedService);
        this.domain = productSubgroupDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.productSubgroupService = productSubgroupService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( );
        }
    }

    ngOnInit() {
        super.onInit();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', (event: any) => {
            this.saveData(event.payload.record);
        })
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('VALIDATE_SAVE_DATA');
    }

    saveData(record) {
        let params : ProductSubgroupUpdateRequestDTO = {
            "isNew":                 this.domain.newRecord,
            "productSubgroupRecord": record,
            "businessUnit":          this.userData.businessUnit,
            "isReactivating":        false
        };

        this.productSubgroupService.saveUpdateProductSubgroup( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'productSubgroup: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage('PRODUCT_SUBGROUP'));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let productSubgroupRecord = data.productSubgroupRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(productSubgroupRecord);
                        this.domain.gridDataResults.push(productSubgroupRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, productSubgroupRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = productSubgroupRecord;
                    }
                    this.domain.currentSelectedRecord = productSubgroupRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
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
        this.warningMessage = this.getVariMessage("DELETE_RECORD_CONFIRM");
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let params : ProductSubgroupUpdateRequestDTO = {
            "isNew":                 false,
            "productSubgroupRecord": this.domain.currentSelectedRecord,
            "businessUnit":          this.userData.businessUnit,
            "isReactivating":        false
        };
        params.productSubgroupRecord.rstatus = "I";

        this.productSubgroupService.saveUpdateProductSubgroup( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'productSubgroup: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage('PRODUCT_SUBGROUP'));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE");
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('PRODUCT_SUBGROUP'));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params : ProductSubgroupUpdateRequestDTO = {
                        "isNew":                 false,
                        "productSubgroupRecord": this.domain.currentSelectedRecord,
                        "businessUnit":          this.userData.businessUnit,
                        "isReactivating":        true
                    };
                    params.productSubgroupRecord.rstatus = "A";

                    this.productSubgroupService.saveUpdateProductSubgroup( params )
                        .subscribe( data => {
                            // TODO: Fix hlog usage - $log.info( 'productSubgroup: ', data );
                            if ( data.message ) {
                                this.domain.currentSelectedRecord.rstatus = "I";
                                let warningMessage = this.getVariMessage(data.message);
                                warningMessage = warningMessage.replace("%1%", this.getVariMessage('PRODUCT_SUBGROUP'));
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
            this.navToListTab();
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
