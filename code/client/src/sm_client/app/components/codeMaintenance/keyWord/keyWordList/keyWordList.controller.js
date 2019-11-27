// LINT_TAG EEC42990A8ED44AB520092CA61D1C58ADFF522360BEFD925754989D4BB739122
'use strict';
import KeywordController from '../keyword.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class KeywordListController extends KeywordController {
    constructor(dataService, $state, $q, $scope, //For Component
        keywordDomain, keywordService, $timeout, messageDialogBoxService, //For Base
        keywordListService) {
        super('keywordList', dataService, $state, $q, $scope, //For component
            keywordDomain, keywordService, $timeout, messageDialogBoxService/*For Base*/);
        super.activate();

        //Default Params
        this.scope = $scope;
        this.$state = $state;
        this.keywordListService = keywordListService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;
        this.domain = keywordDomain;
        this.dataService = dataService;

        this.gridParameters = {
            "containerName":            this.enums.KEYWORD_LIST_GRID_CONTAINER,
            "stateGenericName":         this.enums.KEYWORD_LIST_GENERIC_NAME,
            "lang":                     this.vari[0],
            "securityGroups":           this.securityGroups,
            "savestate":                this.saveGridConfigOkClick,
            "deletestate":              this.onGridConfigDeleteClick,
            "selectedgridlayoutconfig":
                this.selectedGridLayoutConfig[
                    this.enums.KEYWORD_LIST_GRID_CONTAINER]
        };

        this.gridParameters.gridConfig = this.getListGridConfig(this);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        //Record Navigated
        $scope.$on('KEYWORD_RECORD_CHANGED', function (event, arg) {
            let dataGrid = getGridInstance(self.gridParameters.containerName);
            dataGrid.selectRows(self.domain.currentSelectedRecord, false);
        });

        //Record Deleted
        $scope.$on('KEYWORD_DELETED', function (event, arg) {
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
        let columns = [ {
            "alignment": 'center',
            "dataField": 'keyword',
            "caption":   lang.KEYWORD_CODE
        },

        {
            "alignment": 'center',
            "dataField": 'appliesToDmViewer',
            "caption":   lang.ALLOW_KEYWOTD_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToDm',
            "caption":   lang.APPLIES_TO_DM
        },
        {
            "alignment":    'center',
            "dataField":    'whoModified',
            "caption":      lang.REVISED_BY,
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'dateModified',
            "caption":      lang.DATE_REVISED,
            "allowEditing": false,
            "format":       'MM/dd/yyyy HH:mm:ss',
            "dataType":     'date'
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        } ];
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
                this.$state.go('app.keyword.keywordformview');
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

export default KeywordListController;
