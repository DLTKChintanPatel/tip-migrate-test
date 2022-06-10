// LINT_TAG C4DA510EFDFF77C270222147D8E8613AF193E7E7EA50280CA697EC40B7765F85
'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { DefectLocationListService } from './defectLocationList.service';
import {DefectLocationDomain} from '../defectLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from '../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';
import { DefectLocationCommonController } from '../defectLocationCommon.controller';
import $log from 'hlog';

import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'defect-location-list',
	templateUrl: './defectLocationList.html'
  })
export class DefectLocationList extends DefectLocationCommonController implements OnInit, OnDestroy, AfterViewInit {
    defectLocationListService: DefectLocationListService;
    gridListContainer: string;
    gridListGenericName: string;
    defectLocationGridData: any[];
    defectLocationGridDataSource: TipGridDataSource<any>;
    domain: DefectLocationDomain;
    gridListConfig: TipGridConfig<any>;
    defectLocationGridHelper: GridHelper;
    dataService: DataService;
    uiRouter: UIRouter;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(defectLocationListService: DefectLocationListService, dataService: DataService,
        defectLocationDomain: DefectLocationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("defectLocationList", dataService, uiRouter, defectLocationDomain, rootScope);

        this.defectLocationListService = defectLocationListService;

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_DEFECT_LOCATION_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_DEFECT_LOCATION_GENERIC_NAME;

        this.domain = defectLocationDomain;
        this.defectLocationGridData = [];
        this.uiRouter = uiRouter;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.defectLocationGridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.defectLocationGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.domain.gridDataResults = this.domain.originalGridData;
        } else {
            this.domain.gridDataResults = [];
        }

        this.gridListConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.defectLocationListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.export = {
            "enabled": true,
            "fileName": "DataFile",
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.defectLocationGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.defectLocationGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.defectLocationGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };

        gridConfig.stateStoring = this.defectLocationGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.defectLocationGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.clearDomainFlags();
                    this.uiRouter.stateService.go("app.codemaintenance.defectlocation.defectlocationformview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    // getListGridColumns(lang) {
    //     let columns = [
    //         {
    //             "alignment": 'center',
    //             "dataField": 'defectLocation',
    //             "caption":   lang.DEFECT_LOCATION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'defectLocDesc',
    //             "caption":   lang.DESCRIPTION
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'appliesToCa',
    //             "caption":            lang.APPLIES_TO_CA,
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'appliesToIp',
    //             "caption":            lang.APPLIES_TO_IP,
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'appliesToNc',
    //             "caption":            lang.APPLIES_TO_NC,
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'appliesToRi',
    //             "caption":            lang.APPLIES_TO_RI,
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'appliesToSfe',
    //             "caption":            lang.APPLIES_TO_SFE,
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.appliesToSfe == 'T' || data.appliesToSfe == true) ? true : false;
    //                 return cellvalue;
    //             },
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'businessUnit',
    //             "caption":   lang.BUSINESS_UNIT
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'revisedBy',
    //             "caption":   lang.REVISED_BY
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataType":  'date',
    //             "dataField": 'dateRevised',
    //             "format":    'MM/dd/yyyy HH:mm:ss',
    //             "caption":   lang.DATE_REVISED
    //         }
    //     ];
    //     return columns;
    // }
}
