import angular from "angular";
import { hideModal, showModal } from "../../../../../sm_client/app/utils/htmlComponentUtils";
import DataService from "../../../../../sm_client/app/common/dataservice/dataService";
import { StateStoringConfig, ToolbarConfig } from "./grid.types";
import $log from 'hlog'
import dxDataGrid from 'devextreme/ui/data_grid';
import CustomStore from "devextreme/data/custom_store"
import dxSelectBox from "devextreme/ui/select_box";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";

export class GridHelper {
    gridContainer: string;
    genericConfigName: string;
    lang: any;
    gridConfigList: any[];
    configListMap: Map<number, any>;
    userData: any;
    selectBoxInstance: dxSelectBox;
    securityGroups: any;
    selectedGridLayoutConfig: any;
    gridInstance: dxDataGrid;
    warningMessage: string;
    selectedGridColumnsWithOriginalOrder: any;

    constructor(private dataService: DataService, gridContainer: string, genericConfigName: string, gridInstance: dxDataGrid) {
        this.gridContainer = gridContainer;
        this.genericConfigName = genericConfigName;
        this.gridInstance = gridInstance;
        const vari = dataService.returnLanguage();
        if(vari) {
            this.lang = vari[0];
        }
        this.gridConfigList = [];
        this.configListMap = new Map();
        this.userData = dataService.getUser().getUserData();
        this.securityGroups = {};
        this.selectedGridLayoutConfig = {}
    }

    getUser() {
        return this.dataService.getUser();
    }

    getCustomStore() {
        return new CustomStore({
            load: () => Promise.resolve({data: this.gridConfigList})
        });
    }

    initGridStateStoring(predefinedState?) {
        let config: StateStoringConfig = {
            "enabled": true,
            "savingTimeout": 5000,
            "type": 'custom',
            "customLoad": () => {
                return !objectIsEmpty(predefinedState) ? Promise.resolve(predefinedState): this.dataService.getGridLayout(this.dataService.getUser(), this.genericConfigName, null);
            },
            "customSave": (e) => {
                return this.dataService.setGridLayout(this.dataService.getUser(), this.genericConfigName, null, e);
            }
        };
        return config;
    }

    getToolBarConfig(gridColumns): ToolbarConfig {
        this.gridConfigList = [];
        // predefined items can be found in https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxDataGrid/Configuration/toolbar/items/
        let toolbar: ToolbarConfig["items"] = [
            "groupPanel",
            {
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": this.lang.DELETE_GRID_CONFIG,
                    "icon": "trash",
                    "onClick": (e) => {
                        this.onGridConfigDeleteClick(false, gridColumns);
                    }
                }
            },{
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": this.lang.SAVE_GRID_CONFIG,
                    "icon": "save",
                    "onClick": (e) => {
                        showModal('#' + this.gridContainer + 'Config');
                    }
                }
            },
            {
                "location": "after",
                "widget": "dxSelectBox",
                "options": {
                    "width": 200,
                    "dataSource": this.getCustomStore(),
                    // "items": this.gridConfigList,
                    "displayExpr": "text",
                    "valueExpr": "value",
                    // value: "config1",
                    "onInitialized": (e) => {
                        this.onInitializedGridConfigList(this.gridConfigList, e.component);
                    },
                    "onValueChanged": (e) => {
                        this.onValueChangedGridConfig(e.value);
                    }
                }
            },{
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": this.lang.CLEAR_FILTERS,
                    "icon": "clearformat",
                    "onClick": () => {
                        this.gridInstance.clearFilter();
                        this.flashSelectedGridConfig();
                    }
                }
            },
            "exportButton",
            "columnChooserButton",
        ];
        return {
            items: toolbar
        }
    }
    
    flashSelectedGridConfig() {
        let newConfig = {
            "configName":   "",
            "configPk":     0,
            "canEdit":      true,
            "hasSecGroups": true
        };
        //Update the map with changed configuration
        this.configListMap.delete(newConfig.configPk)
        this.configListMap.set(newConfig.configPk, newConfig);
        this.selectedGridLayoutConfig = angular.copy(newConfig);

        this.gridConfigList = this.gridConfigList.filter((x) => {
            if (x.value !== newConfig.configPk) {
                return x;
            }
        });
        //Update the selectBox data Source
        this.selectBoxInstance.getDataSource().reload();
        //Set current config as active in select box
        this.selectBoxInstance.reset();
    }

    onGridConfigDeleteClick(confirm, gridColumns) {
        hideModal('#' + this.gridContainer + 'DeletePrompt')
        if (!confirm
            && this.gridConfigList.length > 0
            && this.selectedGridLayoutConfig
            && this.selectedGridLayoutConfig.configPk) {
            this.warningMessage = this.lang.DELETE_CONFIG_WARN;
            showModal('#' + this.gridContainer + 'DeletePrompt');
            this.selectedGridColumnsWithOriginalOrder = gridColumns;
            return;
        }
        if (this.selectedGridLayoutConfig && this.selectedGridLayoutConfig.configPk && !this.selectedGridLayoutConfig.canEdit && this.gridConfigList.length > 0) {
            $log.warn('You can not delete this public config.');
            this.warningMessage = this.lang.CAN_NOT_DELETE_WARN;
            showModal('#' + this.gridContainer + 'Warn');
            return;
        }
        if (this.selectedGridLayoutConfig && this.selectedGridLayoutConfig.configPk) {
            this.dataService.deleteGridLayoutCofig(this.selectedGridLayoutConfig.configPk).then(result => {
                if (!result.data.message) {
                    this.gridConfigList = this.gridConfigList.filter((el) => {
                        return el.value !== this.selectedGridLayoutConfig.configPk;
                    });
                    this.selectBoxInstance.getDataSource().reload();
                    this.configListMap.delete(this.selectedGridLayoutConfig.configPk);
                    this.mapSecurityGroupAndSelectGridLayoutConfig();
                    this.restoreOriginalGridConfig();
                    this.selectBoxInstance.reset()
                }
            });
        }
    }

    restoreOriginalGridConfig() {
        let dataGrid = this.gridInstance;
        if (!dataGrid) {
            return;
        }

        let columns = [];
        if (this.selectedGridColumnsWithOriginalOrder && this.selectedGridColumnsWithOriginalOrder.length > 0) {
            columns = this.selectedGridColumnsWithOriginalOrder;
        } else {
            columns = dataGrid.option("columns");
        }

        dataGrid.beginUpdate();
        dataGrid.clearGrouping();
        dataGrid.clearSorting();
        dataGrid.clearFilter();

        let columnSize = columns.length;
        for (let columnIndex = 0; columnIndex < columnSize; columnIndex++) {
            dataGrid.columnOption(columns[columnIndex].dataField, "visibleIndex", columnIndex);
            dataGrid.columnOption(columns[columnIndex].dataField, "visible", true);
        }
        let visibleColumns = dataGrid.getVisibleColumns();
        dataGrid.option().customizeColumns(visibleColumns);
        dataGrid.option("columns", visibleColumns);

        dataGrid.endUpdate();
        dataGrid.refresh();
    }


    onInitializedGridConfigList(configList, selectBoxInstance) {
        this.selectBoxInstance = selectBoxInstance;
        this.gridConfigList = configList;
        this.configListMap.clear();
        this.dataService.getGridLayoutConfigList(this.getUser(), this.genericConfigName).then(data => {
            if (data) {
                this.userData = this.dataService.getUser().getUserData();
                //Create a configuration list to display in dropdown list
                for (let i = 0; i < data.length; i++) {
                    this.gridConfigList.push({ "value": data[i].gUserSettingsPk, "text": data[i].configName });
                }
                this.selectBoxInstance.getDataSource().reload();
                //Create map of grid config list where id is primary key of gUserSettings and value is grid config object
                let tempLayoutArray = data;
                for (let j = 0; j < tempLayoutArray.length; j++) {
                    tempLayoutArray[j].ldata = JSON.parse(tempLayoutArray[j].ldata);
                    let canEdit = true;
                    let secGroupCount = 0;
                    for (let securityGroup in tempLayoutArray[j].securityGroups) {
                        for (let k = 0; k < this.userData.secGrpToGridConfig.length; k++) {
                            if (tempLayoutArray[j].securityGroups[securityGroup] === this.userData.secGrpToGridConfig[k].securityGroup && this.userData.secGrpToGridConfig[k].alllowMaintainPublicGrid) {
                                secGroupCount++;
                            }
                        }
                    }
                    if (tempLayoutArray[j].securityGroups && secGroupCount !== tempLayoutArray[j].securityGroups.length) {
                        canEdit = false;
                    }
                    tempLayoutArray[j].canEdit = canEdit;
                    this.configListMap.set(tempLayoutArray[j].gUserSettingsPk, tempLayoutArray[j]);
                }
            }
        });
        this.mapSecurityGroupAndSelectGridLayoutConfig();
    }

    mapSecurityGroupAndSelectGridLayoutConfig() {
        //Create a map of security group associated to login id and mark value to true if grid config applies to that securtiy group
        this.securityGroups = {};
        this.selectedGridLayoutConfig = {};
        if (this.userData) {
            for (let i = 0; i < this.userData.secGrpToGridConfig.length; i++) {
                if (this.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid) {
                    let index = this.selectedGridLayoutConfig.securityGroups ? this.selectedGridLayoutConfig.securityGroups.indexOf(this.userData.secGrpToGridConfig[i].securityGroup) : -1;
                    let isEnabled = (index < 0) ? false : true;
                    let securityGroup = this.userData.secGrpToGridConfig[i].securityGroup;
                    this.securityGroups[securityGroup] = isEnabled;

                    //Allow user to select grid config as public if permitted
                    this.selectedGridLayoutConfig.canEdit = true;
                }
            }
        }
        this.selectedGridLayoutConfig.hasSecGroups = !angular.equals(this.securityGroups, {});
    }

    onValueChangedGridConfig(selectedValue) {
        if(selectedValue) {
            this.selectedGridLayoutConfig.configPk = this.configListMap.get(selectedValue).gUserSettingsPk;
            this.selectedGridLayoutConfig.configName = this.configListMap.get(selectedValue).configName;
            this.selectedGridLayoutConfig.isPublic = this.configListMap.get(selectedValue).isPublic;
            this.selectedGridLayoutConfig.securityGroups = this.configListMap.get(selectedValue).securityGroups;
            this.selectedGridLayoutConfig.canEdit = this.configListMap.get(selectedValue).canEdit;
            //Create a map of security group associated to login id and mark value to true if grid config applies to that securtiy group
            this.securityGroups = {};
            for (let i = 0; i < this.userData.securityGroups.length; i++) {
                if (this.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid) {
                    let index = this.selectedGridLayoutConfig.securityGroups ? this.selectedGridLayoutConfig.securityGroups.indexOf(this.userData.secGrpToGridConfig[i].securityGroup) : -1;
                    let isEnabled = (index < 0) ? false : true;
                    let securityGroup = this.userData.secGrpToGridConfig[i].securityGroup;
                    this.securityGroups[securityGroup] = isEnabled;
                }
            }
            this.selectedGridLayoutConfig.hasSecGroups = !angular.equals(this.securityGroups, {});
            //Get the grid config from map
            this.gridInstance.state(this.configListMap.get(selectedValue).ldata);
        }
    }

    saveGridConfigOkClick(confirm, pivot) {
        hideModal('#' + this.gridContainer + 'Config');
        hideModal('#' + this.gridContainer + 'SavePrompt');
        let overWriteConfigPk = null;
        for (let [config] of this.configListMap) {
            if (this.configListMap.get(config).configName === this.selectedGridLayoutConfig.configName) {
                if (!confirm) {
                    this.warningMessage = this.lang.CONFIG_OVERWRITE_WARN;
                    showModal('#' + this.gridContainer + 'SavePrompt');
                    return;
                } else {
                    if (!this.configListMap.get(config).canEdit) {
                        this.warningMessage = this.lang.CAN_NOT_CHANGE_WARN;
                        showModal('#' + this.gridContainer + 'Warn');
                        return;
                    } else {
                        overWriteConfigPk = config;
                    }
                }
            }
        }
        let gridSetting = {};
        if (pivot) {
            gridSetting = pivot.pivotgridfieldchooser.dataSource.state();
        } else {
            gridSetting = this.gridInstance.state();
        }
        //Create list of security group in which grid config is set as public
        let securityGroups = [];
        for (let element in this.securityGroups) {
            if (this.securityGroups[element]) {
                securityGroups.push(element);
            }
        }
        if (this.selectedGridLayoutConfig.isPublic && securityGroups.length == 0) {
            this.warningMessage = this.lang.SELECT_SECURITY_GROUP;
            showModal('#' + this.gridContainer + 'Warn');
            return;
        }
        let configPk = this.selectedGridLayoutConfig.configPk || overWriteConfigPk;
        //Save the settings in database
        this.dataService.updateGridLayoutCofig(this.getUser(), this.genericConfigName, configPk, this.selectedGridLayoutConfig.configName, gridSetting, this.selectedGridLayoutConfig.isPublic, securityGroups).then(result => {
            if (!result.data.message && result.data.success) {
                let newConfig = {
                    "configName":      this.selectedGridLayoutConfig.configName,
                    "gUserSettingsPk": result.data.gUserSettingsPk,
                    "isPublic":        this.selectedGridLayoutConfig.isPublic,
                    "ldata":           gridSetting,
                    "canEdit":         this.selectedGridLayoutConfig.canEdit,
                    "securityGroups":  securityGroups
                };
                //Update the map with changed configuration
                this.configListMap.delete(result.data.gUserSettingsPk);
                this.configListMap.set(result.data.gUserSettingsPk, newConfig);
                this.selectedGridLayoutConfig.configPk = result.data.gUserSettingsPk;

                //If created config is new then add it in dropdown selection list
                let found = false;
                for (let elem in this.gridConfigList) {
                    if (this.gridConfigList[elem].value === this.selectedGridLayoutConfig.configPk) {
                        found = true;
                    }
                }
                if (!found) {
                    this.gridConfigList.push({
                        "value": this.selectedGridLayoutConfig.configPk,
                        "text":  this.selectedGridLayoutConfig.configName
                    });
                }
                if (!found || confirm) {
                    //Update the selectbox datasource
                    this.selectBoxInstance.getDataSource().reload();
                    //Set current config as active in select box
                    this.selectBoxInstance.option("value", this.selectedGridLayoutConfig.configPk);
                }
            }
        });
    }

    static scrollToSelectedListRowAndPage (dataGrid: dxDataGrid, rowIndex: number, selectedRow: any) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex ).then(() => {
                    this.scrollToSelectedListRowStandard(dataGrid, selectedRow);
                })
            } else {
                this.scrollToSelectedListRowStandard(dataGrid);
            }
        }
    }

    static scrollToSelectedListRowStandard (dataGrid: dxDataGrid, rowKey?: any) {
        if(!rowKey) {
            rowKey = dataGrid.getSelectedRowKeys()[0]
        }
        dataGrid.navigateToRow(rowKey);
    }
}
