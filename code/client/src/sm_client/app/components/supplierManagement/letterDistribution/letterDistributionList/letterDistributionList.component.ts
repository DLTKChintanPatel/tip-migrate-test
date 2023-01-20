// LINT_TAG 4563001D9A1687B6A01626AD334C3AD24447A6D791D8FEBF426B80BC5A70D01E
'use strict';
import $log from 'hlog';
import { OnInit, OnDestroy, ViewChild, Component, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LetterDistributionCommonController } from '../letterDistributionCommon.controller';
import { LetterDistributionDomain, LetterDistributionDomainEventTypes, LetterDistributionGridDataType } from '../letterDistribution.domain';
import { LetterDistributionService } from '../letterDistribution.svc';
import { LetterDistributionListService } from './letterDistributionList.svc';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { CodeMaintenanceGridInfo } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';

@Component({
    selector: 'letter-distribution-list',
    templateUrl: './letterDistributionList.html'
})
export class LetterDistributionListComponent extends LetterDistributionCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    gridInfo: CodeMaintenanceGridInfo<LetterDistributionGridDataType> = {};
    letterDistributionListService: LetterDistributionListService;
    // letterDistributionGridConfig: TipGridConfig<LetterDistributionGridDataType>;
    // letterDistributionGridHelper: GridHelper;
    // letterDistributionGridDataSource: TipGridDataSource<LetterDistributionGridDataType>;
    // letterDistributionGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    // letterDistributionGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    // letterDistributionListData: LetterDistributionGridDataType[];
    // letterDistributionRowData: LetterDistributionGridDataType;
    
    constructor(letterDistributionDomain: LetterDistributionDomain, letterDistributionService: LetterDistributionService, letterDistributionListService: LetterDistributionListService, tipSharedService: TipSharedService) {
        super("letterdistributionlist", letterDistributionDomain, letterDistributionService, tipSharedService);
        this.letterDistributionListService = letterDistributionListService
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadData();
        });
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_LETTER_DISTRIBUTION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_LETTER_DISTRIBUTION_GENERIC_NAME;
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        // this.domain.dataGrid = this.dataGrid;
        // this.letterDistributionGridHelper = new GridHelper(this.dataService, this.letterDistributionGridContainer, this.letterDistributionGenericName, this.dataGrid.getGridInstance());
        // this.loadData();
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<LetterDistributionGridDataType, LetterDistributionDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.letterDistributionListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    loadData() {
        this.domain.originalGridData.forEach(letterDistribution => {
            let supplierTypeObj = this.domain.supplierTypeList.find(supplierTypeItem => {
                if (letterDistribution.supplierType === null) {
                    return "";
                }
                return letterDistribution.supplierType == supplierTypeItem.vendorType;
            }) || {};
            letterDistribution.supplierTypeDesc = supplierTypeObj.vendorTypeDesc || "";

            let setupTypeObj = this.domain.letterSetupTypeList.find(setupTypeItem => {
                if (letterDistribution.setupType === null) {
                    return "";
                }
                return letterDistribution.setupType == setupTypeItem.configName;
            }) || {};
            letterDistribution.setupType = setupTypeObj.configName || "";

            let srCategoryObj = this.domain.srCategoryList.find(srCategoryItem => {
                if (letterDistribution.srCategory === null) {
                    return "";
                }
                return letterDistribution.srCategory == srCategoryItem.srCategory;
            }) || {};
            letterDistribution.srCategory = srCategoryObj.srCategory || "";
        });
    }

    // loadData() {
    //     if (this.domain.originalGridData) {
    //         this.letterDistributionListData = this.domain.originalGridData;
    //         this.letterDistributionListData.forEach(letterDistribution => {
    //             let supplierTypeObj = this.domain.supplierTypeList.find(supplierTypeItem => {
    //                 if (letterDistribution.supplierType === null) {
    //                     return "";
    //                 }
    //                 return letterDistribution.supplierType == supplierTypeItem.vendorType;
    //             }) || {};
    //             //letterDistribution.supplierTypeDesc = supplierTypeObj.vendorTypeDesc || "";

    //             let setupTypeObj = this.domain.letterSetupTypeList.find(setupTypeItem => {
    //                 if (letterDistribution.setupType === null) {
    //                     return "";
    //                 }
    //                 return letterDistribution.setupType == setupTypeItem.configName;
    //             }) || {};
    //             //letterDistribution.setupType = setupTypeObj.configName || "";

    //             let srCategoryObj = this.domain.srCategoryList.find(srCategoryItem => {
    //                 if (letterDistribution.srCategory === null) {
    //                     return "";
    //                 }
    //                 return letterDistribution.srCategory == srCategoryItem.srCategory;
    //             }) || {};
    //             //letterDistribution.srCategory = srCategoryObj.srCategory || "";
    //         });
    //     } else {
    //         this.letterDistributionListData = [];
    //     }
        // this.letterDistributionGridDataSource = new TipGridDataSource(
        //     this.domain.getOriginalGridData.bind(this.domain),
        //     this.domain.getCurrentGridResults.bind(this.domain),
        //     this.domain.getCurrentSelectedRecord.bind(this.domain),
        //     this.domain.getCurrentRecordIndex.bind(this.domain),
        //     this.domain.setCurrentGridResults.bind(this.domain),
        //     this.domain.setCurrentSelectedRecord.bind(this.domain),
        //     this.domain.setCurrentRecordIndex.bind(this.domain)
        // );
        // this.letterDistributionGridConfig = this.getListGridConfig();
    // }

    // changeSelectedRow() {
    //     let dataGrid = this.dataGrid.getGridInstance();
    //     dataGrid.selectRows([this.domain.currentSelectedRecord], false);
    //     GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
    // }

    // getListGridConfig() {
    //     let gridConfig = GridComponent.getGridDefaultConfig(this.letterDistributionGridContainer);
    //     gridConfig.columns = this.letterDistributionListService.getListGridColumns(this.vari[0]);
    //     gridConfig.scrolling = {
    //         "mode": '          standard',
    //         "showScrollbar": ' always',
    //         "useNative":       false,
    //         "scrollByContent": true,
    //         "scrollByThumb":   true
    //     };
    //     gridConfig.height = 500;
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady');
    //         e.component.beginUpdate();
    //         superOnContentReady(e);
    //         this.letterDistributionGridDataSource.initializeSelectionOnContentReady(e.component, {
    //             forceSelection: true, changeRecordSelection: this.changeSelectedRow.bind(this)
    //         });
    //         this.letterDistributionGridDataSource.applyFilterAndSortingChanges(e.component, {
    //             changeRecordSelection: this.changeSelectedRow.bind(this)
    //         });
    //         e.component.endUpdate();
    //         this.letterDistributionGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
    //     };
    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             if (gridDoubleClick(e)) {
    //                 //this.$state.go('app.suppliermanagement.letterdistribution.letterdistributionformview');
    //             } else {
    //                 this.domain.currentSelectedRecord = e.data;
    //                 this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
    //                 this.changeSelectedRow();
    //             }
    //         }
    //     };
    //     gridConfig.stateStoring = this.letterDistributionGridHelper.initGridStateStoring(this.domain.gridSettings);
    //     gridConfig.toolbar = this.letterDistributionGridHelper.getToolBarConfig(gridConfig.columns);
    //     return gridConfig;
    // }
}
