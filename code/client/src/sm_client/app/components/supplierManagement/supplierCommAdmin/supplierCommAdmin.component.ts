// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {SupplierCommAdminService} from './supplierCommAdmin.service';
import {SupplierCommAdminDomain} from './supplierCommAdmin.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import SupplierManagementController from "../supplierManagement.controller";

@Component({
	selector: 'supplier-comm-admin',
    templateUrl: './supplierCommAdmin.html'
  })
export class SupplierCommAdmin extends SupplierManagementController implements OnInit, OnDestroy{
    supplierCommAdminService: SupplierCommAdminService;
    dataService: DataService;
    vari: any[];
    domain: SupplierCommAdminDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    tipSharedService: TipSharedService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(supplierCommAdminService: SupplierCommAdminService, dataService: DataService,
        supplierCommAdminDomain: SupplierCommAdminDomain, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("supplierCommAdmin", dataService, uiRouter, supplierCommAdminDomain, tipSharedService);

        this.domain = supplierCommAdminDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.supplierCommAdminService = supplierCommAdminService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getIsScreenReadOnly() {
        return lodash.get(this.userData, 'menuAccessMap.SRfrmSrLetterText468.accessType') != 'E';
    }

    updateField() {
        this.domain.recordEdited = true;
    }

    getNewLetterType() {
        this.supplierCommAdminService.newRecord = true;
        this.supplierCommAdminService.isLetterReadOnly = false;
        this.domain.resetCommAdminData();
        this.domain.resetLetterSetupQmData();
        this.domain.resetCommAdminMemoData();
        this.domain.commAdminData.businessUnit = this.userData.businessUnit;
        this.domain.letterSetupQmData.businessUnit = this.userData.businessUnit;
        this.headerButtonRowComponent.navToTab("header");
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
        this.supplierCommAdminService.newRecord = false;
        var params = {
            "letterSetup":   this.supplierCommAdminService.commAdminData,
            "letterSetupQm": this.supplierCommAdminService.letterSetupQmData
        };
        this.supplierCommAdminService.deleteLetterSetup(params)
            .subscribe(data => {
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                if (data.isSuccess) {
                    let idx = this.domain.letterSetupData.findIndex(row => row.configName == this.supplierCommAdminService.commAdminData.configName);
                    if (idx >= 0) {
                        this.supplierCommAdminService.letterSetupData.splice(idx, 1);
                        if (this.supplierCommAdminService.letterSetupData.length == 0) {
                            this.supplierCommAdminService.reset();
                            this.supplierCommAdminService.recordEdited = false;
                            this.supplierCommAdminService.isLetterReadOnly = false;
                        } else if (idx < this.supplierCommAdminService.letterSetupData.length) {
                            this.supplierCommAdminService.commAdminData = this.supplierCommAdminService.letterSetupData[idx];
                        } else {
                            idx = this.supplierCommAdminService.letterSetupData.length - 1;
                            this.supplierCommAdminService.commAdminData = this.supplierCommAdminService.letterSetupData[idx];
                        }
                    }
                    angular.element('#tabLetterList').trigger('click');
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SUPPLIER_COMM_ADMIN);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
            

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // Add delete/reactivate logic here

        // Use following methods to remove row from grid and navigation
        this.headerButtonRowComponent.removeFromGrid();
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }
}
