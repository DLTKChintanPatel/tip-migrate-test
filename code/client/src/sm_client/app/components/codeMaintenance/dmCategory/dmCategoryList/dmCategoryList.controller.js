// LINT_TAG E1FB924C2DA6E2C39FE61408513C850A8E7C6858449594FA9C5BE84033CBA829
'use strict';
import DMCategoryController from './../dmCategory.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class DMCategoryListController extends DMCategoryController {
    constructor(dataService, $state, $q, $scope, //For Component
        dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService, //For Base
        dmCategoryListService /*For DM category List*/) {
        super('dmCategoryList', dataService, $state, $q, $scope, //For component
            dmcategorydomain, dmcategoryservice, $timeout, messageDialogBoxService/*For Base*/);
        super.activate();

        //Default Params
        this.scope = $scope;
        this.$state = $state;
        this.dmCategoryListService = dmCategoryListService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;
        this.domain = dmcategorydomain;
        this.dataService = dataService;

        this.gridParameters = {
            "containerName":            this.enums.DM_CATEGORY_GRID_CONTAINER,
            "stateGenericName":         this.enums.DM_CATEGORY_GRID_GENERIC_NAME,
            "lang":                     this.vari[0],
            "securityGroups":           this.securityGroups,
            "savestate":                this.saveGridConfigOkClick,
            "deletestate":              this.onGridConfigDeleteClick,
            "selectedgridlayoutconfig":
                this.selectedGridLayoutConfig[
                    this.enums.DM_CATEGORY_GRID_CONTAINER]
        };

        this.gridParameters.gridConfig = this.getListGridConfig(this);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        //Record Navigated
        $scope.$on('DM_CATEGORY_RECORD_CHANGED', function (event, arg) {
            let dataGrid = getGridInstance(self.gridParameters.containerName);
            dataGrid.selectRows(self.domain.currentSelectedRecord, false);
        });

        //Record Deleted
        $scope.$on('DM_CATEGORY_DELETED', function (event, arg) {
            self.updateFocusedRow(self.domain.currentSelectedRecord);
        });
    }

    updateFocusedRow(row) {
        this.domain.currentSelectedRecord = row;
        this.domain.currentRecordIndex = this.domain.visibleItems.indexOf(row);
        let dataGrid = getGridInstance(this.gridParameters.containerName);
        dataGrid.selectRows(row, false);
        this.domain.setBrowseModeBtnState();
        this.domain.formMode = this.enums.FROM_MODE_BROWSE;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmCategory',
                "caption":   lang.DM_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dmCategoryDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "format":       'MM/dd/yyyy hh:mm',
                "dataType":     'date'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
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

        return columns;
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 450;

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.stateStoring = initGridStateStoring(self,
            self.gridParameters.containerName,
            self.gridParameters.stateGenericName);

        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self,
                self.gridParameters.containerName,
                self.gridParameters.stateGenericName,
                self.gridConfigList,
                self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            self.updateFocusedRow(e.data);

            if (gridDoubleClick(e)) {
                this.$state.go('app.dmcategory.dmcategoryformview');
            }
        };

        //Focus row in the grid, when visiting the tab
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

            let grid = getGridInstance(self.gridParameters.containerName);
            let visibleItems = grid.getDataSource().items();
            self.domain.visibleItems = visibleItems;

            if (visibleItems.length > 0) {
                if (self.domain.currentRecordIndex == -1) {
                    self.updateFocusedRow(grid.getKeyByRowIndex(0));
                } else {
                    //There is already some data
                    let row = self.domain.currentSelectedRecord;

                    if (visibleItems.indexOf(row) == -1) {
                        //Selected row not in visible list
                        self.updateFocusedRow(grid.getKeyByRowIndex(0));
                    } else {
                        //Found the selected row
                        self.updateFocusedRow(row);
                    }
                }
            } else {
                self.domain.currentSelectedRecord = {};
                self.domain.currentRecordIndex = -1;
            }

            self.domain.setBrowseModeBtnState();
        };

        return gridConfig;
    }
}

export default DMCategoryListController;
