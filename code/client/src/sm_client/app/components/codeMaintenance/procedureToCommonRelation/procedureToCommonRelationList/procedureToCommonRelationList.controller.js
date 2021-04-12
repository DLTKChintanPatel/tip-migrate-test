// LINT_TAG 284E5D3B435D9C8298A2CF4BD268716EB2AAF743DF7830054848674444104D8A
'use strict';
import $log from 'hlog';
import procedureToCommonRelationController from '../procedureToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class procedureToCommonRelationListController extends procedureToCommonRelationController {
    constructor(procedureToCommonRelationListService, dataService, $state, proceduretocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('procedureToCommonRelationList', dataService, proceduretocommonrelationdomain, procedureToCommonRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = proceduretocommonrelationdomain;
        this.procedureToCommonRelationListService = procedureToCommonRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.programCodeListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("procedureToCommonRelationList tip:logout");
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
        if (this.domain.programCodeList) {
            this.programCodeListGridData = this.domain.programCodeList;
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
            e.component.beginUpdate();
            superOnContentReady(e, true);
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedProgram == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedProgramIndex = 0;
                self.domain.selectedProgram = (self.domain.programCodeList && self.domain.programCodeList.length > 0) ? self.domain.programCodeList[0] : {};
                self.getProgramData(self.domain.selectedProgram, false);
            } else {
                // if (self.domain.programCodeList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.programCodeList.indexOf(self.domain.selectedProgram));
                self.domain.selectedProgramIndex = self.domain.programCodeList.indexOf(self.domain.selectedProgram);
                self.domain.selectedProgram = self.domain.programCodeList[self.domain.programCodeList.indexOf(self.domain.selectedProgram)];
                //}
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedProgramIndex = self.domain.programCodeList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedProgram = self.domain.programCodeList[self.domain.programCodeList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getProgramData(self.domain.selectedProgram, true);
                } else {
                    self.domain.selectedProgramIndex = self.domain.programCodeList.indexOf(e.data);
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
                "dataField": 'commRefNum',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'commDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCalibration',
                "caption":   lang.APPLIES_TO_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToPm',
                "caption":   lang.APPLIES_TO_PREVENTIVE_MAINTENANCE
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
export default procedureToCommonRelationListController;