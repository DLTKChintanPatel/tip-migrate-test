import { hideModal, showModal } from "../../../../../sm_client/app/utils/htmlComponentUtils";
import $log from 'hlog'
import dxDataGrid from 'devextreme/ui/data_grid';
import CustomStore from "devextreme/data/custom_store"
import dxSelectBox from "devextreme/ui/select_box";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import dxTreeList from "devextreme/ui/tree_list";
import { DxoStateStoringComponent, DxoToolbarComponent } from "devextreme-angular/ui/nested";
import lodash from 'lodash'
import dxPivotGrid from "devextreme/ui/pivot_grid";
import { TipPivotGridComponent } from "../tip-pivot-grid/tip-pivot-grid.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Subscription } from 'rxjs';
import { computed, signal } from '@angular/core';

export type CommonStateStoringConfig = {
    enabled?: DxoStateStoringComponent["enabled"];
    savingTimeout?: DxoStateStoringComponent["savingTimeout"];
    type?: DxoStateStoringComponent["type"];
    customLoad?: DxoStateStoringComponent["customLoad"];
    customSave?: DxoStateStoringComponent["customSave"];
}

export type CommonToolbarConfig = {
    items?: DxoToolbarComponent["items"]
}

export class TipDxListHelper {
    container: string;
    genericConfigName: string;
    readonly lang = computed(() => this.angularDataService?.languageObject()?.[0]);
    configList: any[];
    configListMap: Map<number, any>;
    userData: any;
    selectBoxInstance: dxSelectBox;
    securityGroups: any;
    selectedLayoutConfig: any;
    instance: dxDataGrid | dxTreeList | dxPivotGrid;
    warningMessage = signal<string>('');
    selectedGridColumnsWithOriginalOrder: any;

    // MEMORY LEAK FIX: Track all subscriptions for proper cleanup
    private subscriptions: Subscription[] = [];
    // Track custom stores to dispose them properly
    private customStores: CustomStore[] = [];

    constructor(private angularDataService: AngularDataService, container: string, genericConfigName: string, instance: dxDataGrid | dxTreeList| dxPivotGrid) {
        this.container = container;
        this.genericConfigName = genericConfigName;
        this.instance = instance;
        this.configList = [];
        this.configListMap = new Map();
        this.userData = angularDataService.getUser() ? angularDataService.getUser().getUserData() : null;
        this.securityGroups = {};
        this.selectedLayoutConfig = {};
        this.mapSecurityGroupAndSelectGridLayoutConfig();
    }

    getUser() {
        return this.angularDataService.getUser();
    }

    getCustomStore() {
        // MEMORY LEAK FIX: Track custom store for disposal
        const store = new CustomStore({
            load: () => Promise.resolve({data: this.configList})
        });
        this.customStores.push(store);
        return store;
    }

    initGridStateStoring(predefinedState?, setSelectedRowKeysEmpty?: boolean) {
        let config: CommonStateStoringConfig = {
            "enabled": true,
            "savingTimeout": 0,
            "type": 'custom',
            "customLoad": () => {
                if (!setSelectedRowKeysEmpty) {
                    return !objectIsEmpty(predefinedState) 
                        ? Promise.resolve(predefinedState) : this.getGridLayout();
                } else {
                    return !objectIsEmpty(predefinedState) 
                        ? Promise.resolve(predefinedState) 
                        : this.getGridLayout().then((state) => state.selectedRowKeys = []);
                }
                
            },
            "customSave": (e) => {
                return this.angularDataService.setGridLayout(this.angularDataService.getUser(), this.genericConfigName, null, e);
            }
        };
        return config;
    }

    initGridStateStoringForPagination(predefinedState?, setSelectedRowKeysEmpty?: boolean) {
        let config: CommonStateStoringConfig = {
            "enabled": true,
            "savingTimeout": 0,
            "type": 'custom',
            "customLoad": () => {
                const sessionState = sessionStorage.getItem(this.genericConfigName);
				if (sessionState) {
					const state = JSON.parse(sessionState);
					state.pageSize = !isNullOrEmpty(state.pageSize) ? state.pageSize : 20;
					return Promise.resolve(state);
				}

                return this.getGridLayout().then((state) => {
					state.pageSize = !isNullOrEmpty(state.pageSize) ? state.pageSize : 20; 
					return state;
				});
                
            },
            "customSave": (e) => {
                e.pageSize = !isNullOrEmpty(e.pageSize) ? e.pageSize : 20; 
				sessionStorage.setItem(this.genericConfigName, JSON.stringify(e));

                return this.angularDataService.setGridLayout(this.angularDataService.getUser(), this.genericConfigName, null, e);
            }
        };
        return config;
    } 

    getGridLayout (): Promise<any> {
        return this.angularDataService.getGridLayout(this.angularDataService.getUser(), this.genericConfigName, null);
    }

    handleGridConfigSaveClick() {
        showModal('#' + this.container + 'Config');
    }

    getToolBarConfig(gridColumns): CommonToolbarConfig {
        this.configList = [];
        // predefined items can be found in https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxDataGrid/Configuration/toolbar/items/
        let toolbar: CommonToolbarConfig["items"] = [
            "groupPanel",
            {
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": this.lang()?.DELETE_GRID_CONFIG,
                    "icon": "trash",
                    "onClick": (e) => {
                        this.onGridConfigDeleteClick(false, gridColumns);
                    }
                }
            },{
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": this.lang()?.SAVE_GRID_CONFIG,
                    "icon": "save",
                    "onClick": (e) => {
                        this.handleGridConfigSaveClick();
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
                        this.onInitializedGridConfigList(this.configList, e.component);
                    },
                    "onValueChanged": (e) => {
                        this.onValueChangedGridConfig(e.value);
                    }
                }
            },{
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": this.lang()?.CLEAR_FILTERS,
                    "icon": "clearformat",
                    "onClick": () => {
                        if(!(this.instance instanceof dxPivotGrid)) {
                            this.instance.clearFilter();
                            this.instance.clearSorting();
                            this.flashSelectedGridConfig();
                        }
                    }
                }
            },
            "addRowButton",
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
        this.selectedLayoutConfig = lodash.cloneDeep(newConfig);

        this.configList = this.configList.filter((x) => {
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
        hideModal('#' + this.container + 'DeletePrompt')
        if (!confirm
            && this.configList.length > 0
            && this.selectedLayoutConfig
            && this.selectedLayoutConfig.configPk) {
            this.warningMessage.set(this.lang()?.DELETE_CONFIG_WARN);
            this.selectedGridColumnsWithOriginalOrder = gridColumns;
            setTimeout(() => showModal('#' + this.container + 'DeletePrompt'));
            return;
        }
        if (this.selectedLayoutConfig && this.selectedLayoutConfig.configPk && !this.selectedLayoutConfig.canEdit && this.configList.length > 0) {
            $log.warn('You can not delete this public config.');
            this.warningMessage.set(this.lang()?.CAN_NOT_DELETE_WARN);
            setTimeout(() => showModal('#' + this.container + 'Warn'));
            return;
        }
        if (this.selectedLayoutConfig && this.selectedLayoutConfig.configPk) {
            const params = {
                "gUserSettingsPk": this.selectedLayoutConfig.configPk
            };
            this.angularDataService.deleteGridLayoutCofig(params).subscribe(result => {
                if (!result.message) {
                    this.configList = this.configList.filter((el) => {
                        return el.value !== this.selectedLayoutConfig.configPk;
                    });
                    this.selectBoxInstance.getDataSource().reload();
                    this.configListMap.delete(this.selectedLayoutConfig.configPk);
                    this.mapSecurityGroupAndSelectGridLayoutConfig();
                    this.restoreOriginalGridConfig();
                    this.selectBoxInstance.reset()
                }
            });
        }
    }

    restoreOriginalGridConfig() {
        const listInstance = this.instance;
        if(listInstance instanceof dxPivotGrid) {
            this.restoreOriginalGridConfigForPivot(listInstance);
        } else {
            this.restoreOriginalGridConfigForDataGridAndTree(listInstance);
        }
    }

    restoreOriginalGridConfigForDataGridAndTree(listInstance: dxDataGrid | dxTreeList) {
        if (!listInstance) {
            return;
        }

        let columns = [];
        if (this.selectedGridColumnsWithOriginalOrder && this.selectedGridColumnsWithOriginalOrder.length > 0) {
            columns = this.selectedGridColumnsWithOriginalOrder;
        } else {
            columns = (listInstance as any).option("columns")
        }
        listInstance.beginUpdate();
        if(!(listInstance instanceof dxTreeList)) {
            listInstance.clearGrouping();
        }
        listInstance.clearSorting();
        listInstance.clearFilter();

        let columnSize = columns.length;
        for (let columnIndex = 0; columnIndex < columnSize; columnIndex++) {
            listInstance.columnOption(columns[columnIndex].dataField, "visibleIndex", columnIndex);
            listInstance.columnOption(columns[columnIndex].dataField, "visible", true);
        }
        let visibleColumns = (listInstance as any).getVisibleColumns();
        listInstance.option().customizeColumns(visibleColumns);
        (listInstance as any).option("columns", visibleColumns);

        listInstance.endUpdate();
        listInstance.refresh();
    }

    restoreOriginalGridConfigForPivot(listInstance: dxPivotGrid) {
        if (!listInstance) {
            return;
        }
        listInstance.getDataSource().reload();
        listInstance.repaint();
    }

    onInitializedGridConfigList(configList, selectBoxInstance) {
        this.selectBoxInstance = selectBoxInstance;
        this.configList = configList;
        this.configListMap.clear();
        this.angularDataService.getGridLayoutConfigList(this.getUser(), this.genericConfigName).then(data => {
            if (data) {
                this.userData = this.angularDataService.getUser().getUserData();
                //Create a configuration list to display in dropdown list
                for (let i = 0; i < data.length; i++) {
                    let listItem = this.configList.filter(config => config.value === data[i].gUserSettingsPk);
                    if (listItem.length == 0) {
                        this.configList.push({ "value": data[i].gUserSettingsPk, "text": data[i].configName });
                    }
                }
                if(this.selectBoxInstance && this.selectBoxInstance.getDataSource()) {
                    this.selectBoxInstance.getDataSource().reload();
                }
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
        this.selectedLayoutConfig = {};
        if (this.userData) {
            for (let i = 0; i < this.userData.secGrpToGridConfig.length; i++) {
                if (this.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid) {
                    let index = this.selectedLayoutConfig.securityGroups ? this.selectedLayoutConfig.securityGroups.indexOf(this.userData.secGrpToGridConfig[i].securityGroup) : -1;
                    let isEnabled = (index < 0) ? false : true;
                    let securityGroup = this.userData.secGrpToGridConfig[i].securityGroup;
                    this.securityGroups[securityGroup] = isEnabled;

                    //Allow user to select grid config as public if permitted
                    this.selectedLayoutConfig.canEdit = true;
                }
            }
        }
        this.selectedLayoutConfig.hasSecGroups = !lodash.isEqual(this.securityGroups, {});
    }

    onValueChangedGridConfig(selectedValue) {
        if(selectedValue) {
            this.selectedLayoutConfig.configPk = this.configListMap.get(selectedValue).gUserSettingsPk;
            this.selectedLayoutConfig.configName = this.configListMap.get(selectedValue).configName;
            this.selectedLayoutConfig.isPublic = this.configListMap.get(selectedValue).isPublic;
            this.selectedLayoutConfig.securityGroups = this.configListMap.get(selectedValue).securityGroups;
            this.selectedLayoutConfig.canEdit = this.configListMap.get(selectedValue).canEdit;
            //Create a map of security group associated to login id and mark value to true if grid config applies to that securtiy group
            this.securityGroups = {};
            for (let i = 0; i < this.userData.securityGroups.length; i++) {
                if (this.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid) {
                    let index = this.selectedLayoutConfig.securityGroups ? this.selectedLayoutConfig.securityGroups.indexOf(this.userData.secGrpToGridConfig[i].securityGroup) : -1;
                    let isEnabled = (index < 0) ? false : true;
                    let securityGroup = this.userData.secGrpToGridConfig[i].securityGroup;
                    this.securityGroups[securityGroup] = isEnabled;
                }
            }
            this.selectedLayoutConfig.hasSecGroups = !lodash.isEqual(this.securityGroups, {});
            //Get the grid config from map
            if(this.instance instanceof dxPivotGrid) {
                this.instance.getDataSource().state(this.configListMap.get(selectedValue).ldata)
            } else {
                this.instance.state(this.configListMap.get(selectedValue).ldata);
            }
        }
    }

    saveGridConfigOkClick(confirm) {
        hideModal('#' + this.container + 'Config');
        hideModal('#' + this.container + 'SavePrompt');
        let overWriteConfigPk = null;
        for (let [config] of this.configListMap) {
            if (this.configListMap.get(config).configName === this.selectedLayoutConfig.configName) {
                if (!confirm) {
                    this.warningMessage.set(this.lang()?.CONFIG_OVERWRITE_WARN);
                    setTimeout(() => showModal('#' + this.container + 'SavePrompt'));
                    return;
                } else {
                    if (!this.configListMap.get(config).canEdit) {
                        this.warningMessage.set(this.lang()?.CAN_NOT_CHANGE_WARN);
                        setTimeout(() => showModal('#' + this.container + 'Warn'));
                        return;
                    } else {
                        overWriteConfigPk = config;
                    }
                }
            }
        }
        let gridSetting = {};
        if (this.instance instanceof dxPivotGrid) {
            gridSetting = this.instance.getDataSource().state();
        } else {
            gridSetting = this.instance.state();
        }
        //Create list of security group in which grid config is set as public
        let securityGroups = [];
        for (let element in this.securityGroups) {
            if (this.securityGroups[element]) {
                securityGroups.push(element);
            }
        }
        if (this.selectedLayoutConfig.isPublic && securityGroups.length == 0) {
            this.warningMessage.set(this.lang()?.SELECT_SECURITY_GROUP);
            setTimeout(() => showModal('#' + this.container + 'Warn'));
            return;
        }
        let configPk = this.selectedLayoutConfig.configPk || overWriteConfigPk;
        //Trim the configuration name before saving to avoid whitespace issues
        let trimmedConfigName = this.selectedLayoutConfig.configName.trim();
        //Save the settings in database
        this.angularDataService.updateGridLayoutCofig(this.getUser(), this.genericConfigName, configPk, trimmedConfigName, gridSetting, this.selectedLayoutConfig.isPublic, securityGroups)
            .subscribe(result => {
            if (!result.message && result.success) {
                let newConfig = {
                    "configName":      trimmedConfigName,
                    "gUserSettingsPk": result.gUserSettingsPk,
                    "isPublic":        this.selectedLayoutConfig.isPublic,
                    "ldata":           gridSetting,
                    "canEdit":         this.selectedLayoutConfig.canEdit,
                    "securityGroups":  securityGroups
                };
                //Update the map with changed configuration
                this.configListMap.delete(result.gUserSettingsPk);
                this.configListMap.set(result.gUserSettingsPk, newConfig);
                this.selectedLayoutConfig.configPk = result.gUserSettingsPk;

                //If created config is new then add it in dropdown selection list
                let found = false;
                for (let elem in this.configList) {
                    if (this.configList[elem].value === this.selectedLayoutConfig.configPk) {
                        found = true;
                    }
                }
                if (!found) {
                    this.configList.push({
                        "value": this.selectedLayoutConfig.configPk,
                        "text":  trimmedConfigName
                    });
                }
                if (!found || confirm) {
                    //Update the selectbox datasource
                    this.selectBoxInstance.getDataSource().reload();
                    //Set current config as active in select box
                    this.selectBoxInstance.option("value", this.selectedLayoutConfig.configPk);
                }
            }
        });
    }
    

    static getColumnIndex ( columns, dataIndex ) {
        for ( let i = 0; i < columns.length; i++ ) {
            if ( columns[i].index == dataIndex ) {
                return i;
            }
        }
    }
    
    /**
     * MEMORY LEAK FIX: Dispose method to clean up resources
     * Components should call this in their ngOnDestroy to prevent memory leaks
     */
    dispose() {
        // Unsubscribe from all tracked subscriptions
        if (this.subscriptions && this.subscriptions.length > 0) {
            this.subscriptions.forEach(subscription => {
                if (subscription && typeof subscription.unsubscribe === 'function') {
                    subscription.unsubscribe();
                }
            });
            this.subscriptions = [];
        }
        
        // Clear custom stores
        this.customStores = [];
        
        // Clear collections that might hold references
        if (this.configList) {
            this.configList = [];
        }
        
        if (this.configListMap) {
            this.configListMap.clear();
        }
        
        // Remove references to UI components
        if (this.selectBoxInstance) {
            this.selectBoxInstance = null;
        }
        
        // Don't clear the instance as it's managed by the component
        
        // Clear other properties to help garbage collection
        this.userData = null;
        this.securityGroups = null;
        this.selectedLayoutConfig = null;
        this.selectedGridColumnsWithOriginalOrder = null;
    }
}
