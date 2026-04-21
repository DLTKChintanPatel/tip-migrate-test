'use strict';

import {Component, OnDestroy, OnInit, ViewChild, signal} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {LetterListService} from './letterList.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import {SupplierCommunicationDetailRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierCommunicationDetailRequestDTO.model";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import * as lodash from 'lodash';
import {SrVendorLetter} from "src/sm_client/app/common/dataservice/domain/srVendorLetter.model";

@Component({
    selector: 'supplier-comm-admin-letter-list',
    templateUrl: './letterList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class LetterList extends SupplierCommAdminCommonController implements OnInit, OnDestroy {
    supplierCommAdminListService: LetterListService;
    domain: SupplierCommAdminDomain;
    gridContainer: string;
    gridGenericName: string;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<SrVendorLetter>;
    gridDataSource: TipGridDataSource<SrVendorLetter>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    refreshDataSource = signal<number>(0);

    constructor(supplierCommAdminListService: LetterListService, supplierCommAdminDomain: SupplierCommAdminDomain,
                tipSharedService: TipSharedService, protected router: Router) {
        super("commLetterList", supplierCommAdminDomain, tipSharedService, router);

        this.supplierCommAdminListService = supplierCommAdminListService;

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SM_LETTER_TYPE_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SM_LETTER_TYPE_LIST_GENERIC_NAME;
        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.newRecord = false;
        this.domain.recordEdited = false;
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setupGrid() {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
        this.loadGridData();
    }

    loadGridData() {
        if (this.domain.originalGridData.length == 0) {
            this.domain.originalGridData = [];
        }
        this.gridConfig = this.getListGridConfig();
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.supplierCommAdminListService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                })
                this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                });
            }
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToTab('header');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        this.getLetterSetupDetails(this.domain.currentSelectedRecord);
    }

    loadData() {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "allowQueryLbu": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
        };
        this.domain.letterSetupData = this.supplierCommAdminListService.getLetterSetupListData(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.letterSetupList;
                    this.domain.currentGridResults = lodash.cloneDeep(data.letterSetupList);
                    this.domain.gridSettings = {};
                    this.setupGrid();
                    this.refreshDataSource.update(v => v + 1);
                }
            });
    }

    getLetterSetupDetails(rowData) {
        if (!this.domain.newRecord) {
            let params: SupplierCommunicationDetailRequestDTO = {
                "configName": rowData.configName,
                "businessUnit": rowData.businessUnit,
                "srVendorLetterPk": rowData.srVendorLetterPk,
                "addressMtsn": rowData.addressMtsn,
                "introMtsn": rowData.introMtsn,
                "trendsMtsn": rowData.trendsMtsn,
                "goalsMtsn": rowData.goalsMtsn,
                "closeMtsn": rowData.closeMtsn
            };
            this.supplierCommAdminListService.getLetterSetupDetails(params, true)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.domain.letterSetupQmData = data.letterSetupQm;
                    this.domain.commAdminMemoData = data.memoText;
                    this.domain.origCommAdminData = JSON.stringify(this.domain.currentSelectedRecord);
                    this.domain.origCommAdminMemoData = JSON.stringify(this.domain.commAdminMemoData);
                    this.domain.origLetterSetupQmData = JSON.stringify(this.domain.letterSetupQmData);
                });
        }
    }
}
