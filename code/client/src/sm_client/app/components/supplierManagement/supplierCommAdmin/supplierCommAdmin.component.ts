// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SupplierCommAdminService} from './supplierCommAdmin.service';
import {SupplierCommAdminDomain} from './supplierCommAdmin.domain';
import {SupplierCommAdminCommonController} from "./supplierCommAdminCommon.controller";
import {SupplierCommunicationSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierCommunicationSaveRequestDTO.model";
import {SupplierCommunicationDuplicateCheckRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierCommunicationDuplicateCheckRequestDTO.model";
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';

@Component({
    selector: 'supplier-comm-admin',
    templateUrl: './supplierCommAdmin.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule
    ]
})
export class SupplierCommAdmin extends SupplierCommAdminCommonController implements OnInit, OnDestroy {
    supplierCommAdminService: SupplierCommAdminService;
    domain: SupplierCommAdminDomain;
    tipSharedService: TipSharedService;

    constructor(supplierCommAdminService: SupplierCommAdminService, supplierCommAdminDomain: SupplierCommAdminDomain,
                tipSharedService: TipSharedService) {
        super("supplierCommAdmin", supplierCommAdminDomain, tipSharedService);

        this.domain = supplierCommAdminDomain;
        this.userData = this.angularDataService.getUser().getUserData();
        this.supplierCommAdminService = supplierCommAdminService;
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNewLetterType() {
        this.domain.newRecord = true;
        this.domain.resetCommAdminData();
        this.domain.resetLetterSetupQmData();
        this.domain.resetCommAdminMemoData();
        this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;
        this.domain.letterSetupQmData.businessUnit = this.userData.businessUnit;
        this.domain.recordEdited = true;
        this.navToTab("header");
    }

    openDeleteConfirm() {
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteLetterType();
                }
            });
    }

    deleteLetterType() {
        this.domain.newRecord = false;
        let params: SupplierCommunicationSaveRequestDTO = {
            "letterSetup": this.domain.currentSelectedRecord,
            "letterSetupQm": this.domain.letterSetupQmData
        };
        this.supplierCommAdminService.deleteLetterSetup(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (data.isSuccess) {
                    this.removeFromGrid();
                }
            });
    }

    removeFromGrid() {
        this.domain.getCurrentGridResults().splice(this.domain.getCurrentRecordIndex(), 1);
        this.domain.setOriginalGridData(this.domain.getOriginalGridData().filter((item) => item !== this.domain.getCurrentSelectedRecord()));
        if (this.domain.getCurrentGridResults().length == 0) {
            this.domain.setCurrentRecordIndex(0);
            this.domain.setCurrentSelectedRecord(null);
            this.navToTab('letterlist');
        } else if (this.domain.getCurrentRecordIndex() == this.domain.getCurrentGridResults().length) {
            this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        }
        this.domain.dataGrid.getGridInstance().deselectAll();
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
    }

    saveLetterType() {
        let changesMade = this.domain.recordEdited || this.domain.commAdminMemoData.updateAddressText ||
            this.domain.commAdminMemoData.updateIntroText || this.domain.commAdminMemoData.updateTrendsText ||
            this.domain.commAdminMemoData.updateGoalsText || this.domain.commAdminMemoData.updateCloseText;
        if (changesMade) {
            if (isNullOrEmpty(this.domain.currentSelectedRecord.configName)) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_LETTER_SETUP_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.domain.newRecord) {
                    this.domain.currentSelectedRecord.configName = this.domain.currentSelectedRecord.configName.toUpperCase();
                    this.domain.letterSetupQmData.configName = this.domain.currentSelectedRecord.configName;
                    let typeParams: SupplierCommunicationDuplicateCheckRequestDTO = {
                        "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                        "configName": this.domain.currentSelectedRecord.configName
                    };
                    this.supplierCommAdminService.checkForDuplicateLetterType(typeParams).subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.processSaveLetterType();
                        }
                    });
                } else {
                    this.processSaveLetterType();
                }
            }
        }
    }

    processSaveLetterType() {
        let params: SupplierCommunicationSaveRequestDTO = {
            "letterSetup": this.domain.currentSelectedRecord,
            "letterSetupQm": this.domain.letterSetupQmData,
            "memoText": this.domain.commAdminMemoData,
            "loginId": this.userData.loginId,
            "databaseType": this.userData.setupObj.dbType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.supplierCommAdminService.saveLetterSetup(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (data.isSuccess) {
                    this.domain.mtsnFlagMap.forEach((mtsn, flag) => {
                        this.domain.currentSelectedRecord[mtsn] = this.domain.commAdminMemoData[flag] ?
                            data.letterSetup[mtsn] : this.domain.currentSelectedRecord[mtsn];
                        this.domain.commAdminMemoData[flag] = false;
                    })
                    if (this.domain.newRecord) {
                        this.domain.letterSetupQmData = data.letterSetupQm;
                        this.domain.currentSelectedRecord = data.letterSetup;
                    }
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                    this.domain.origCommAdminData = JSON.stringify(this.domain.currentSelectedRecord);
                    this.domain.origCommAdminMemoData = JSON.stringify(this.domain.commAdminMemoData);
                    this.domain.origLetterSetupQmData = JSON.stringify(this.domain.letterSetupQmData);
                }
            });
    }

    cancelChanges() {
        this.domain.newRecord = false;
        this.domain.recordEdited = false;
        this.domain.currentSelectedRecord = JSON.parse(this.domain.origCommAdminData);
        this.domain.commAdminMemoData = JSON.parse(this.domain.origCommAdminMemoData);
        this.domain.letterSetupQmData = JSON.parse(this.domain.origLetterSetupQmData);
    }

    isConfigDisabled() {
        return this.isFieldReadOnly() || !this.domain.newRecord;
    }
}
