'use strict';
import { UIRouter } from '@uirouter/angular';
import { IpSkipLotDomain } from './ipSkipLot.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { IpSkipLotService } from './ipSkipLot.service';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { PartNumberFindFormComponent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { OperationFindFormComponent } from '../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartGroupFindFormComponent } from '../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { IpSkipLotCommonController } from './ipSkipLotCommon.controller';
import { IpSkipLotSaveUpdateRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ipSkipLotSaveUpdateRequestResponseDTO.model';
import lodash from 'lodash';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { IpSkipLot } from "src/sm_client/app/common/dataservice/domain/ipSkipLot.model";

@Component({
    selector: 'ip-skip-lot',
    templateUrl: './ipSkipLot.html'
})
export class IpSkipLotComponent extends IpSkipLotCommonController implements OnInit, OnDestroy {
    // dataService: DataService;
    domain: IpSkipLotDomain;
    vari: any[];
    scope: any;
    $state: any;
    ipSkipLotPk: any;
    businessUnit: string;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(ipSkipLotDomain: IpSkipLotDomain, tipSharedService: TipSharedService, private ipSkipLotService: IpSkipLotService) {
            super("ipSkipLot", ipSkipLotDomain, tipSharedService);

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = ipSkipLotDomain;
        this.userData = this.tipSharedService.dataService.getUser().getUserData();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        if(!this.vari) {
            this.initLanguage();
        }
    }
    ngOnInit(): void {
        super.onInit();

        if (this.userData && this.userData.menuAccessMap.IPfrmIpSkipLot121.accessType == "E") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }

        if (this.objectIsEmpty(this.domain.ipGlobalSetup)) {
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

    setRecord(record: IpSkipLot) { // no type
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
                // this.domain.createMapSource();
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

    /* formatRecordToSave(record) {
        if (record) {
            let dateFields = [ 'lastSkipDate', 'lastInspection', 'dateModified' ];
            let upperCaseFields = [ 'partNumber', 'operationCode', 'partRevision', 'partGroup' ];

            dateFields.forEach(fieldName => {
                record[fieldName] = dateToFrmtDate(record[fieldName]);
            });

            upperCaseFields.forEach(fieldName => {
                record[fieldName] = isNullOrEmpty(record[fieldName]) ? "" : record[fieldName].toUpperCase();
            });
        }

        return record;
    } */
}
