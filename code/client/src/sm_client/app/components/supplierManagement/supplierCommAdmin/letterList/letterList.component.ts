// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { LetterListService } from './letterList.service';
import {SupplierCommAdminDomain, SupplierCommAdminDomainEventTypes} from '../supplierCommAdmin.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";

@Component({
	selector: 'supplier-comm-admin-letter-list',
	templateUrl: './letterList.html'
  })
export class LetterList extends SupplierCommAdminCommonController implements OnInit, OnDestroy, AfterViewInit {
    supplierCommAdminListService: LetterListService;
    domain: SupplierCommAdminDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(supplierCommAdminListService: LetterListService, dataService: DataService,
                supplierCommAdminDomain: SupplierCommAdminDomain,
                uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("supplierCommAdminList", dataService, uiRouter, supplierCommAdminDomain, tipSharedService);

        this.supplierCommAdminListService = supplierCommAdminListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_COMM_ADMIN_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_COMM_ADMIN_GRID_GENERIC_NAME;

        this.domain = supplierCommAdminDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, SupplierCommAdminDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.supplierCommAdminListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


    loadData() {
        var params = {
            "businessUnit":  this.userData.businessUnit,
            "allowQueryLbu": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
        };
        this.domain.letterSetupData = this.supplierCommAdminListService.getLetterSetupListData(params)
            .subscribe(data => {
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.supplierCommAdminService.letterSetupData = data.letterSetupList;
                this.letterSetupListData = this.supplierCommAdminService.letterSetupData;
            });
    }

    getLetterSetupDetails(rowData) {
        if (!this.domain.newRecord) {
            var params = {
                "configName":       rowData.configName,
                "businessUnit":     rowData.businessUnit,
                "srVendorLetterPk": rowData.srVendorLetterPk,
                "addressMtsn":      rowData.addressMtsn,
                "introMtsn":        rowData.introMtsn,
                "trendsMtsn":       rowData.trendsMtsn,
                "goalsMtsn":        rowData.goalsMtsn,
                "closeMtsn":        rowData.closeMtsn
            };
            this.supplierCommAdminListServicedomain.getLetterSetupDetails(params, true)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    }
                    this.supplierCommAdminService.letterSetupQmData = data.letterSetupQm;
                    this.supplierCommAdminService.commAdminMemoData = data.memoText;
                    this.supplierCommAdminService.origCommAdminData = JSON.stringify(this.supplierCommAdminService.commAdminData);
                    this.supplierCommAdminService.origCommAdminMemoData = JSON.stringify(this.supplierCommAdminService.commAdminMemoData);
                    this.supplierCommAdminService.origLetterSetupQmData = JSON.stringify(this.supplierCommAdminService.letterSetupQmData);
                });
        }
    }
}
