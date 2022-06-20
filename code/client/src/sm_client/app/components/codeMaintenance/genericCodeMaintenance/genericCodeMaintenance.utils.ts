import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES } from "../../common/enums-angular";
import { CodeMaintenanceGridInfo } from "./genericCodeMaintenance.types";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import $log from 'hlog';
import { GridComponent, gridDoubleClick } from "../../tipBasicComponents/grid/grid.component";
import { TipGridDataSource } from "../../tipBasicComponents/grid/gridDataSource.util";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import DataService from "src/sm_client/app/common/dataservice/dataService";

export class GenericCodeMaintenanceUtils {
    constructor() {

    }

    static getDefaultTabInfoList(baseUrl: string, formViewTitle?: string) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      baseUrl + "query",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      baseUrl + "list",
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      baseUrl + "formview",
                "title":    formViewTitle ? formViewTitle : "FORM_VIEW"
            }
        ]
    }

    static prepareDefaultCodeMaintenanceGrid(gridInfo: CodeMaintenanceGridInfo<any>, dataService: DataService, 
            domain: any, changeSelectedRow: (record: any) => any, columns: TipGridColumn[], navToTab: Function) {
                
        gridInfo.gridHelper = new GridHelper(dataService, gridInfo.gridContainer, gridInfo.gridGenericName, domain.dataGrid.getGridInstance());
        gridInfo.gridDataSource  = new TipGridDataSource(
            domain.getOriginalGridData.bind(domain),
            domain.getCurrentGridResults.bind(domain),
            domain.getCurrentSelectedRecord.bind(domain),
            domain.getCurrentRecordIndex.bind(domain),
            domain.setCurrentGridResults.bind(domain),
            domain.setCurrentSelectedRecord.bind(domain),
            domain.setCurrentRecordIndex.bind(domain)
        )
        gridInfo.gridConfig = this.getDefaultCodeMaintenanceGridConfig(gridInfo, columns, changeSelectedRow, domain, navToTab);
        return gridInfo;
    }

    static getDefaultCodeMaintenanceGridConfig(gridInfo: CodeMaintenanceGridInfo<any>, columns: TipGridColumn[],  
            changeSelectedRow: (record?: any) => any, domain: any, navToTab: Function) {
        let gridConfig = GridComponent.getGridDefaultConfig(gridInfo.gridContainer);
        gridConfig.columns = columns;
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
            gridInfo.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: changeSelectedRow
            });
            gridInfo.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: changeSelectedRow
            });
            e.component.endUpdate();
            gridInfo.gridDataSource.storeState(e.component, domain.setGridSetting.bind(domain))
        };

        gridConfig.stateStoring = gridInfo.gridHelper.initGridStateStoring(domain.getGridSetting());
        gridConfig.toolbar = gridInfo.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    domain.clearFlags();
                    navToTab(CODE_MAINTENANCE_TABS.FORM_VIEW);
                } else {
                    domain.currentSelectedRecord = e.data;
                    domain.currentRecordIndex = domain.originalGridData.indexOf(e.data);
                    changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}