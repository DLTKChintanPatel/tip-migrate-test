// LINT_TAG 12A9AE175BF5F1A0DA728B43145739FE847A09B419CF8136B31D9BD5FB9C0398
'use strict';
import $log from 'hlog';
import DataSource from 'devextreme/data/data_source';
import { Component, OnDestroy, OnInit, Inject, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { DefectCodeListService } from './defectCodeList.service';
import {DefectCodeDomain} from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import {gridDoubleClick, getAllSortOptions} from '../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig, TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';

@Component({
	selector: 'defect-code-list',
	templateUrl: './defectCodeList.html'
  })
export class DefectCodeList extends DefectCodeCommonController implements OnInit, OnDestroy {
    defectCodeListService: DefectCodeListService;
    gridListContainer: string;
    gridListGenericName: string;
    gridDataResults: any[];
    mapSource: DataSource;
    domain: DefectCodeDomain;
    gridListConfig: TipGridConfig<any>;
    dataService: DataService;
    uiRouter: UIRouter;
    defectCodeRowData: any;
    vari: any[];
    defectCodeGridHelper: GridHelper;
    filter: any;
    sortOptions: any;
    firstLoad: boolean;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(defectCodeListService: DefectCodeListService, dataService: DataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("defectCodeList", dataService, uiRouter, defectCodeDomain, rootScope);
        
        this.defectCodeListService = defectCodeListService;
        this.domain = defectCodeDomain;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_DEFECT_CODE_LIST_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_DEFECT_CODE_LIST_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfigs(this);

        this.activate();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.updateGridRow();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.createMapSource();
            this.updateGridRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.defectCodeGridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.gridDataResults = this.domain.originalGridData;
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        // gridConfig.editing = {
        //     "mode": 'row'
        // };
        // gridConfig.paging = {
        //     "pageSize": 8
        // };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.gridDataResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.gridDataResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        // gridConfig.onSelectionChanged = ( e ) => {
        //     $log.info( 'onSelectionChanged', e );
        //     if (e.selectedRowsData.length > 0) {
        //         self.domain.currentSelectedRecord = e.selectedRowsData[0];
        //         self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
        //     }
        // };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.data);
                }
            }
        };
        // gridConfig.stateStoring = this.defectCodeGridHelper.initGridStateStoring();
        // gridConfig.toolbar = this.defectCodeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = this.domain.dataGrid.getGridInstance()
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.gridDataResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.gridDataResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    getListGridColumns(lang) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defLongDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            lang.APPLIES_TO_SN,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true) ? true : false;
                    return cellvalue;
                },
            },
            // {
            //     "alignment":          'center',
            //     "dataField":          'appliesToSpr',
            //     "caption":            lang.APPLIES_TO_SPR,
            //     "dataType":           'boolean',
            //     "calculateCellValue": function (data) {
            //         let cellvalue = (data.appliesToSpr == 'T' || data.appliesToSpr == true) ? true : false;
            //         return cellvalue;
            //     },
            // },
            {
                "alignment":          'center',
                "dataField":          'appliesToCh',
                "caption":            lang.APPLIES_TO_CH,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang.APPLIES_TO_CA,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToMtbfReporting',
                "caption":            lang.APPLIES_TO_MTBF_REPORTING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToMtbfReporting == 'T' || data.appliesToMtbfReporting == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'excludeFromDpm',
                "caption":            lang.EXCLUDE_THIS_DEFECT_FROM_CALCULATIONS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.excludeFromDpm == 'T' || data.excludeFromDpm == true) ? true : false;
                    return cellvalue;
                },
                "width": 168,
            },
            {
                "alignment":          'center',
                "dataField":          'forceFailChain',
                "caption":            lang.FORCE_CREATION_OF_FAILURE_CHAIN_TRANSACTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true) ? true : false;
                    return cellvalue;
                },
                "width": 183,
            },
            {
                "alignment":          'center',
                "dataField":          'forceNcCreation',
                "caption":            lang.FORCE_NC_CREATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceNcCreation == 'T' || data.forceNcCreation == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForExcessiveDelidding',
                "caption":            lang.DEFECT_TOWARDS_EXCESSIVE_DELIDDING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForExcessiveDelidding == 'T' || data.useForExcessiveDelidding == true) ? true : false;
                    return cellvalue;
                },
                "width": 227,
            },
            {
                "alignment":          'center',
                "dataField":          'useForEscessiveRework',
                "caption":            lang.DEFECT_TOWARDS_EXCESSIVE_REWORK,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForEscessiveRework == 'T' || data.useForEscessiveRework == true) ? true : false;
                    return cellvalue;
                },
                "width": 228,
            },
            {
                "alignment":          'center',
                "dataField":          'forceCompDetails',
                "caption":            lang.FORCE_ENTRY_OF_COMPONENT_PARTS_FOR_DEFECTS,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceCompDetails == 'T' || data.forceCompDetails == true) ? true : false;
                    return cellvalue;
                },
                "width": 308,
            },
            {
                "alignment":          'center',
                "dataField":          'componentDefect',
                "caption":            lang.COMPONENT,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.componentDefect == 'T' || data.componentDefect == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'assembly',
                "caption":            lang.ASSEMBLY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.assembly == 'T' || data.assembly == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'operErrorDefect',
                "caption":            lang.OPERATOR,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.operErrorDefect == 'T' || data.operErrorDefect == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        if (!this.userData.licenseInfo.fleetManagement) {
            // let index = columns.findIndex(column => column.dataField == 'appliesToMtbfReporting');
            // columns.splice(index, 1);
        }
        return columns;
    }
}
