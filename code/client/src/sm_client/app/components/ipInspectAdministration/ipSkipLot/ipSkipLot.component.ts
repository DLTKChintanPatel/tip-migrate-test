'use strict';
import { IpSkipLotDomain } from './ipSkipLot.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { IpSkipLotService } from './ipSkipLot.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { IpSkipLotCommonController } from './ipSkipLotCommon.controller';
import { IpSkipLotSaveUpdateRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipSkipLotSaveUpdateRequestResponseDTO.model';
import * as lodash from 'lodash';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { IpSkipLot } from "src/sm_client/app/common/dataservice/domain/ipSkipLot.model";
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'ip-skip-lot',
    templateUrl: './ipSkipLot.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class IpSkipLotComponent extends IpSkipLotCommonController implements OnInit, OnDestroy {
    domain: IpSkipLotDomain;
    vari: any[];
    scope: any;
    ipSkipLotPk: any;
    businessUnit: string;
    messageDialogBoxService: MessageDialogBoxService;
    prevState: string;

    constructor(ipSkipLotDomain: IpSkipLotDomain, tipSharedService: TipSharedService, private ipSkipLotService: IpSkipLotService, protected router: Router) {
        super("ipSkipLot", ipSkipLotDomain, tipSharedService, router);

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = ipSkipLotDomain;
        this.prevState = tipSharedService.stateInfoService.getPreviousState();
    }
    ngOnInit(): void {
        super.onInit();

        if (this.userData && this.userData.menuAccessMap.IPfrmIpSkipLot121.accessType == "E") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }

        if (isNullOrEmpty(this.domain.ipGlobalSetup) || !this.prevState.includes('/app/ipskiplot')) {
            this.getIpGlobalSetupParam();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1 && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1 && this.domain.currentRecordIndex < (this.domain.gridVisibleItems.length - 1);
    }

    prevRecord() {
        if (this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1 && this.domain.currentRecordIndex < this.domain.gridVisibleItems.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.gridVisibleItems && this.domain.gridVisibleItems.length > 1) {
            this.domain.currentRecordIndex = this.domain.gridVisibleItems.length - 1;
            this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: IpSkipLot) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    createNewRecord() {
        this.domain.createRecord();
        this.domain.dispatchEvent('CREATE_DATA');
        this.navToFormViewTab();
    }

    cancelChanges() {
        this.domain.saveCancel();
        this.domain.dispatchEvent('CANCEL_CHANGES');
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    formatRecordToView(record: IpSkipLot) {
        if (record) {
            let dateFields = [ 'lastSkipDate', 'lastInspection', 'dateModified' ];

            dateFields.forEach(fieldName => {
                record[fieldName] = frmtDateToDate(record[fieldName]);
            });
        }

        return record;
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_SELECTED_SKIP_LOT_RECORD"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteIpSkipLotRecord();
            }
        });
    }

    deleteIpSkipLotRecord() {
        let params: IpSkipLotSaveUpdateRequestResponseDTO = {
            "newRecord":       false,
            "ipSkipLotRecord": lodash.cloneDeep(this.formatRecordToSave(this.domain.currentSelectedRecord)),
            "businessUnit":    this.userData.businessUnit
        };
        params.ipSkipLotRecord.rStatus = "I";

        this.ipSkipLotService.saveOrUpdateIpSkipLot(params)
            .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.gridVisibleItems.splice(this.domain.currentRecordIndex, 1);
                this.domain.originalGridData = this.domain.originalGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord));
                if (this.domain.gridVisibleItems.length == 0) {
                    this.domain.currentRecordIndex = 0;
                    this.setRecord({});
                } else if (this.domain.currentRecordIndex == this.domain.gridVisibleItems.length) {
                    this.domain.currentRecordIndex--;
                    this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
                } else {
                    this.setRecord(this.domain.gridVisibleItems[this.domain.currentRecordIndex]);
                }
                this.domain.saveCancel();
            }
        });
    }

    getIpGlobalSetupParam() {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.ipSkipLotService.getIpGlobalSetupParam(params)
            .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ipGlobalSetup = (data.ipSetup) ? data.ipSetup : {};
            }
        });
    }

}
