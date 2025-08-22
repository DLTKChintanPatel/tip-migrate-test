import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES } from "src/sm_client/app/components/common/enums-angular";
import { CodeMaintenanceGridInfo } from "./genericCodeMaintenance.types";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
// TODO: Fix hlog import - import $log from "hlog";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridDataSource } from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CodeMaintenanceDomainInterface } from "src/sm_client/app/interfaces/codeMaintenanceDomain.interface";

export class GenericCodeMaintenanceUtils {
    constructor() {

    }

    /**
    * @param  baseUrl  the state url of the parent module, i.e. countryCode.module
    * @param  formViewTitle  the title of the formView tab shown in the screen
    * @returns tab info for 3 tabs - query, list, form view
    */
    static getDefaultTabInfoList(baseUrl: string, formViewTitle?: string, formViewUrl?: string) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        formViewUrl = formViewUrl ? formViewUrl : "formview";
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
                "url":      baseUrl + formViewUrl,
                "title":    formViewTitle ? formViewTitle : "FORM_VIEW"
            }
        ]
    }

    /**
     * getCustomTabInfoList can generate a large amount of tabs when needed by the user. Simply declare a list of tab settings and a base URL
     * provide it to this method and apply it to the tabInfoList of generic module.
     * @param baseUrl the state url of the parent module, i.e. countryCode.module
     * @param settings Settings array for the tabs to be displayed.
     */
    static getCustomTabInfoList(baseUrl: string, settings: CustomTabInfoListSettings) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        
        let tabInfoList = [];
        for(let setting of settings) {
            tabInfoList.push({
                name: setting.name,
                url: baseUrl + setting.url,
                title: setting.title,
            });
        }
        
        return tabInfoList;
    }

    /**
    * @param  gridInfo  CodeMaintenanceGridInfo, it contains the gridContainer and gridGenericName
    * @param  angularDataService  injected AngularDataService to the module
    * @param  domain  the domain of the module
    * @param  changeSelectedRow method which is to be called when row selection is changed
    * @param  columns  column list for the module grid
    * @param  navToTab  method which is used to navigate to a tab
    * @returns gridInfo which contains necessary info for a code maintenance grid
    */
    static prepareDefaultCodeMaintenanceGrid<T, R>(gridInfo: CodeMaintenanceGridInfo<T>, angularDataService: AngularDataService, 
            domain: CodeMaintenanceDomainInterface<T, R>, changeSelectedRow: (record: T) => any, columns: TipGridColumn[], navToTab: Function) {
                
        gridInfo.gridHelper = new GridHelper(angularDataService, gridInfo.gridContainer, gridInfo.gridGenericName, domain.getDataGrid().getGridInstance());
        gridInfo.gridDataSource  = new TipGridDataSource(
            domain.getOriginalGridData.bind(domain),
            domain.getCurrentGridResults.bind(domain),
            domain.getCurrentSelectedRecord.bind(domain),
            domain.getCurrentRecordIndex.bind(domain),
            domain.setCurrentGridResults.bind(domain),
            domain.setCurrentSelectedRecord.bind(domain),
            domain.setCurrentRecordIndex.bind(domain)
        )
        gridInfo.gridConfig = this.getDefaultCodeMaintenanceGridConfig<T, R>(gridInfo, columns, changeSelectedRow, domain, navToTab);
        return gridInfo;
    }

    /**
    * @param  gridInfo  CodeMaintenanceGridInfo, it contains the gridContainer, gridGenericName, gridHelper, gridDataSource
    * @param  columns  column list for the module grid
    * @param  changeSelectedRow  method which is to be called when row selection is changed
    * @param  domain  the domain of the module
    * @param  navToTab  method which is used to navigate to a tab
    * @returns  gridConfig  default grid configuration for a code maintenance grid
    */
    static getDefaultCodeMaintenanceGridConfig<T, R>(gridInfo: CodeMaintenanceGridInfo<T>, columns: TipGridColumn[],  
            changeSelectedRow: (record?: T) => any, domain: CodeMaintenanceDomainInterface<T, R>, navToTab: Function) {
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
             // TODO: Fix hlog usage - $log.info('onContentReady');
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
                    domain.setCurrentSelectedRecord(e.data);
                    domain.setCurrentRecordIndex(domain.getCurrentGridResults().indexOf(e.data));
                    changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}

/** 
 * @param name is the name of the tab, i.e. CODE_MAINTENANCE_TABS.QUERY or "query"
 * @param url is the url to be appended to the baseUrl, i.e. "query"
 * @param title is the title of the tab to be displayed.
*/
export type CustomTabInfoListSettings = {
    name: string, 
    url: string, 
    title: string,
}[];