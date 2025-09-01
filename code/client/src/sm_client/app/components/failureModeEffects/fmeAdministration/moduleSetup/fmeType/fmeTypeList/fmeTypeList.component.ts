'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FmeTypeCommonController } from '../fmeTypeCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FmeTypeService } from '../fmeType.service';
import { FmeTypeDomain } from '../fmeType.domain';
import { GridComponent, getGridInstance, gridCellDoubleClick, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { FmeTypeExtendedType } from './../fmeTypeCommon.controller';
import { FmeTypeListService } from './fmeTypeList.service';
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';

@Component({
	selector: 'fme-type-list',
	templateUrl: './fmeTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ]
})

export class FmeTypeListComponent extends FmeTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeTypeListGridHelper: GridHelper;
    fmeTypeListGridContainer: string;
    fmeTypeListGenericName: string;
    fmeTypeRowData: FmeTypeExtendedType;
    isFilteredOrSorted: boolean;
    gridListConfig: TipGridConfig<FmeTypeExtendedType>; 

    @ViewChild(GridComponent) fmeTypeListGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(private fmeTypeListService: FmeTypeListService, public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, private router: Router) {
        super("fmeTypeList", domain, tipSharedService, fmeTypeService);
        
        this.fmeTypeListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_LIST_GRID_CONTAINER;
        this.fmeTypeListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_LIST_GRID_GENERIC_NAME;
        
        this.isFilteredOrSorted = false;
        this.loadData();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "FME_TYPE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "FME_SHOW_HISTORY_CHANGED", () => {
            this.domain.createMapSource();
            this.fmeTypeListGrid.getGridInstance().refresh();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeTypeListGridHelper = new GridHelper(this.angularDataService, this.fmeTypeListGridContainer, this.fmeTypeListGenericName, this.fmeTypeListGrid.getGridInstance());
        this.gridListConfig = this.getFmeTypeListCurrentGridConfig();
    }

    compareNumericIgnoringNull(value1: number, value2: number) {   
        if (value1 === null) {
            return 1;
        }

        if (value2 === null) {
            return -1;
        }

        if (value1 === value2) {
            return 0;
        }

        return value1 < value2 ? -1 : 1;
    }

    sortGridDataByDisplayOrder() {
        this.domain.fmeTypeGridOriginalData.sort((fmeType1, fmeType2) => this.compareNumericIgnoringNull(fmeType1.typeOrder, fmeType2.typeOrder));
        this.domain.fmeTypeGridData.sort((fmeType1, fmeType2) => this.compareNumericIgnoringNull(fmeType1.typeOrder, fmeType2.typeOrder));
        this.domain.fmeTypeGridResults.sort((fmeType1, fmeType2) => this.compareNumericIgnoringNull(fmeType1.typeOrder, fmeType2.typeOrder));
    }

    loadData() {
        if (!this.domain.showHistory) {
            if (this.domain.fmeTypeGridData.length == 0) {
                let params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.fmeTypeListService.getFmeTypeList(params).subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.fmeTypeList) {
                            let dateModifiedData = data.fmeTypeList.map(row => {
                                let rowData: FmeTypeExtendedType = lodash.cloneDeep(row);        
                                this.convertDataForUi(rowData);
                                rowData.dateModified = dateToFrmtDateDetailed(row.dateModified);
                                return rowData;
                            });
                            this.domain.fmeTypeGridOriginalData = lodash.cloneDeep(dateModifiedData);
                            this.domain.fmeTypeGridData = lodash.cloneDeep(dateModifiedData);
                            this.sortGridDataByDisplayOrder();
                            this.domain.createMapSource();
                        } else {
                            this.domain.fmeTypeGridData = [];
                        }
                        this.domain.firstLoad = true;
                    }
                });
            } else {
                this.sortGridDataByDisplayOrder();
                this.domain.createMapSource();
            }
        }
    }

    getFmeTypeListCurrentGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeTypeListGridContainer);
        gridConfig.columns = this.fmeTypeListService.getFmeTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.fmeTypeListGrid.getGridInstance();
            if (this.domain.fmeTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.fmeTypeRowData = e.component.getSelectedRowsData()[0];
                    if (this.fmeTypeRowData) {
                        this.setRecord(this.fmeTypeRowData);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }
                this.domain.mapSource.filter(filter ? filter : null);
                this.domain.mapSource.sort(sortOptions ? sortOptions : null);
                this.domain.fmeTypeGridResults = (this.domain.mapSource.store() as any)._array.slice();
                if (filter || sortOptions || this.isFilteredOrSorted) {
                    this.isFilteredOrSorted = filter || sortOptions;
                    this.domain.mapSource.load().then((items) => {
                        this.domain.fmeTypeGridResults = items;
                        if (!this.domain.firstLoad) {
                            let oldCurrentRecordIndex = this.domain.currentRecordIndex;
                            let oldCurrentSelectedRecord = this.domain.currentSelectedRecord;
                            this.domain.currentRecordIndex = this.domain.fmeTypeGridResults.indexOf(this.domain.currentSelectedRecord);
                            if (this.domain.currentRecordIndex < 0) {
                                this.domain.currentRecordIndex = 0;
                                this.domain.currentSelectedRecord = null;
                            } else {
                                this.setRecord(this.domain.fmeTypeGridResults[this.domain.currentRecordIndex]);
                                if (this.domain.currentRecordIndex != oldCurrentRecordIndex || this.domain.currentSelectedRecord != oldCurrentSelectedRecord) {
                                    this.changeSelectedRow();
                                }
                            }
                        } else {
                            this.domain.firstLoad = false;
                        }
                    });
                }
            }
        };
        gridConfig.stateStoring = this.fmeTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.fmeTypeListGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.fmetype.fmetypeactivation')]))
                } else {
                    this.setRecord(e.data);
                    this.domain.currentRecordIndex = this.domain.fmeTypeGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.fmeTypeListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('FME', businessUnit, selectedModuleType);
    }
}// Missing CommonModule export
