import angular from "angular";
import { hideModal, showModal } from "../../../../../sm_client/app/utils/htmlComponentUtils";
import $log from 'hlog'
import dxDataGrid from 'devextreme/ui/data_grid';
import CustomStore from "devextreme/data/custom_store"
import dxSelectBox from "devextreme/ui/select_box";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import dxTreeList from "devextreme/ui/tree_list";
import { DxoStateStoringComponent, DxoToolbarComponent } from "devextreme-angular/ui/nested";
import lodash from 'lodash'
import dxPivotGrid from "devextreme/ui/pivot_grid";
import { TipPivotGridComponent } from "../tip-pivot-grid/tip-pivot-grid.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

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
    lang: any;
    configList: any[];
    configListMap: Map<number, any>;
    userData: any;
    selectBoxInstance: dxSelectBox;
    securityGroups: any;
    selectedLayoutConfig: any;
    instance: dxDataGrid | dxTreeList | dxPivotGrid;
    warningMessage: string;
    selectedGridColumnsWithOriginalOrder: any;

    constructor(private angularDataService: AngularDataService, container: string, genericConfigName: string, instance: dxDataGrid | dxTreeList| dxPivotGrid) {
        this.container = container;
        this.genericConfigName = genericConfigName;
        this.instance = instance;
        const vari = angularDataService.returnLanguage();
        if(vari) {
            this.lang = vari[0];
        }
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
        return new CustomStore({
            load: () => Promise.resolve({data: this.configList})
        });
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
                if (!setSelectedRowKeysEmpty) {
                    return !objectIsEmpty(predefinedState) 
                        ? Promise.resolve(predefinedState) 
                        : this.getGridLayout().then((state) => {
                            //state.pageIndex = state.pageIndex !== undefined ? state.pageIndex : 0;
                            state.pageSize = state.pageSize !== undefined ? state.pageSize : 20;  // Default pageSize
                            return state;
                        });
                } else {
                    return !objectIsEmpty(predefinedState) 
                        ? Promise.resolve(predefinedState) 
                        : this.getGridLayout().then((state)=> {
                            state.selectedRowKeys = [];
                            // state.pageIndex = state.pageIndex !== undefined ? state.pageIndex : 0;
                            state.pageSize = state.pageSize !== undefined ? state.pageSize : 20;  // Default pageSize
                            return state;
                        });
                }
                
            },
            "customSave": (e) => {
              //  e.pageIndex = e.pageIndex !== undefined ? e.pageIndex : 0;
                e.pageSize = e.pageSize !== undefined ? e.pageSize : 20;  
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
                    "hint": this.lang.CLEAR_FILTERS,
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
        this.selectedLayoutConfig = angular.copy(newConfig);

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
            this.warningMessage = this.lang.DELETE_CONFIG_WARN;
            showModal('#' + this.container + 'DeletePrompt');
            this.selectedGridColumnsWithOriginalOrder = gridColumns;
            return;
        }
        if (this.selectedLayoutConfig && this.selectedLayoutConfig.configPk && !this.selectedLayoutConfig.canEdit && this.configList.length > 0) {
            $log.warn('You can not delete this public config.');
            this.warningMessage = this.lang.CAN_NOT_DELETE_WARN;
            showModal('#' + this.container + 'Warn');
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
        this.selectedLayoutConfig.hasSecGroups = !angular.equals(this.securityGroups, {});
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
            this.selectedLayoutConfig.hasSecGroups = !angular.equals(this.securityGroups, {});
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
                    this.warningMessage = this.lang.CONFIG_OVERWRITE_WARN;
                    showModal('#' + this.container + 'SavePrompt');
                    return;
                } else {
                    if (!this.configListMap.get(config).canEdit) {
                        this.warningMessage = this.lang.CAN_NOT_CHANGE_WARN;
                        showModal('#' + this.container + 'Warn');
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
            this.warningMessage = this.lang.SELECT_SECURITY_GROUP;
            showModal('#' + this.container + 'Warn');
            return;
        }
        let configPk = this.selectedLayoutConfig.configPk || overWriteConfigPk;
        //Save the settings in database
        this.angularDataService.updateGridLayoutCofig(this.getUser(), this.genericConfigName, configPk, this.selectedLayoutConfig.configName, gridSetting, this.selectedLayoutConfig.isPublic, securityGroups)
            .subscribe(result => {
            if (!result.message && result.success) {
                let newConfig = {
                    "configName":      this.selectedLayoutConfig.configName,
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
                        "text":  this.selectedLayoutConfig.configName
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

    static initDragging ( gridInstance, popupContent ) {
        let scrollElement = $(popupContent).find(".dx-scrollable");
        if(scrollElement.length > 0) {
            scrollElement.addClass('dx-scrollable-native dx-scrollable-native-generic');
        }

        $(popupContent).find(".dx-scrollable-scrollbar").remove();
        
        ($(popupContent).find( ".dx-treeview-node-container" ).find( '.dx-treeview-node' ) as any).draggable( {
            "cursor": "move",
            "helper": 'clone',
            "scroll": true,
            "start":  function ( event, ui ) {
                var $originalRow = $( this ),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for ( var i = 0; i < $originalRowCells.length; i++ ) {
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                }
                $clonedRow
                    .width( $originalRow.width() )
                    .addClass( 'drag-helper' );
            }
        } );
    
        ($(popupContent).find( ".dx-treeview-node-container" ).find( '.dx-treeview-node' ) as any).droppable( {
            "hoverClass": 'column-chooser-drop-hover',
            "drop":       function ( event, ui ) {
                gridInstance.beginUpdate();
                let columnChooserView = gridInstance.getView( "columnChooserView" );
                let visibleColumns = columnChooserView._columnsController._columns;
                let draggingRowKey = TipDxListHelper.getColumnIndex( visibleColumns, ui.draggable.data( "itemId" ) );
                let targetRowKey = TipDxListHelper.getColumnIndex( visibleColumns, $( event.target ).data( "itemId" ) );
    
                let draggingIndex = null;
                let targetIndex = null;
                let draggingColumn = gridInstance.columnOption( ui.draggable.data( "itemId" ) );
                let targetColumn = gridInstance.columnOption( $( event.target ).data( "itemId" ) );
    
                draggingIndex = draggingRowKey;
                targetIndex = targetRowKey;
                var draggingDirection = ( targetColumn.visibleIndex < draggingColumn.visibleIndex ) ? 1 : -1;
                var moveTo = lodash.cloneDeep( visibleColumns[targetColumn.visibleIndex] );
                for ( var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++ ) {
                    if ( ( visibleColumns[dataIndex].visibleIndex > Math.min( targetColumn.visibleIndex, draggingColumn.visibleIndex ) ) && ( visibleColumns[dataIndex].visibleIndex < Math.max( targetColumn.visibleIndex, draggingColumn.visibleIndex ) ) ) {
                        let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                        visibleColumns[dataIndex].visibleIndex = updatedIndex;
                    }
                }
                visibleColumns[targetIndex].visibleIndex = visibleColumns[targetIndex].visibleIndex + draggingDirection;
                visibleColumns[draggingIndex].visibleIndex = moveTo.visibleIndex;
                let allOptions = gridInstance.option();
                allOptions.customizeColumns( visibleColumns, true );
                gridInstance.option("columns", visibleColumns);
                gridInstance.endUpdate();
                gridInstance.refresh();
    
                // gridInstance.repaint();
            }
        } );
    }
    

    static getColumnIndex ( columns, dataIndex ) {
        for ( let i = 0; i < columns.length; i++ ) {
            if ( columns[i].index == dataIndex ) {
                return i;
            }
        }
    }
}
