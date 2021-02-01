// LINT_TAG 82E79BC62EFB54F8BC881E51F68BBEB650EA2EA5C2811DA174CE8844EA40557C
'use strict';
import $log from 'hlog';
import programToProjectRelationController from '../programToProjectRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class programToProjectRelationListController extends programToProjectRelationController {
    constructor(programToProjectRelationListService, dataService, $state, programtoprojectrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('programToProjectRelationList', dataService, programtoprojectrelationdomain, programToProjectRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = programtoprojectrelationdomain;
        this.programToProjectRelationListService = programToProjectRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.programtListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("programToProjectRelationList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.activate();
    }

    activate() {
        if (this.domain.programList) {
            this.programtListGridData = this.domain.programList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedProgram, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedProgram == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedProgramIndex = 0;
                self.domain.selectedProgram = (self.domain.programList && self.domain.programList.length > 0) ? self.domain.programList[0] : {};
                self.getProgramData(self.domain.selectedProgram, false);
            } else {
                // if (self.domain.programList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.programList.indexOf(self.domain.selectedProgram));
                self.domain.selectedProgramIndex = self.domain.programList.indexOf(self.domain.selectedProgram);
                self.domain.selectedProgram = self.domain.programList[self.domain.programList.indexOf(self.domain.selectedProgram)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedProgramIndex = self.domain.programList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedProgram = self.domain.programList[self.domain.programList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getProgramData(self.domain.selectedProgram, true);
                } else {
                    self.domain.selectedProgramIndex = self.domain.programList.indexOf(e.data);
                    self.domain.selectedProgram = e.data;
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROJECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default programToProjectRelationListController;