// LINT_TAG E3A931E07B2DE411DDFC710555F39756C97DAFA4C87F0905E82BF7B8AC9B1E09
'use strict';
import $log from 'hlog';
import programToNcrApprovalRelationController from '../programToNcrApprovalRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class programToNcrApprovalRelationListController extends programToNcrApprovalRelationController {
    constructor(programToNcrApprovalRelationListService, dataService, $state, programtoncrapprovalrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('programToNcrApprovalRelationList', dataService, programtoncrapprovalrelationdomain, programToNcrApprovalRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = programtoncrapprovalrelationdomain;
        this.programToNcrApprovalRelationListService = programToNcrApprovalRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.programCodeListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("programToNcrApprovalRelationList tip:logout");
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
        gridConfig.onContentReady = (e) => {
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
                    self.navigateToResultRelTab();
                    // self.getProgramData(self.domain.selectedProgram, true);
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
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataType":           "boolean",
                "dataField":          'useProgramMrbAppr',
                "caption":            lang.NCR_REL_APPROVING_PROGRAM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useProgramMrbAppr == 'T' || data.useProgramMrbAppr == true) ? true : false;
                    return cellvalue;
                },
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

export default programToNcrApprovalRelationListController;