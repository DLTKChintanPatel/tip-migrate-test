// LINT_TAG 3FDDC5E865A7B2F4E2A326F4950E3998773738A19BDE2F5069B02D9F85B76228
'use strict';
import $log from 'hlog';
import dmDepartmentToApprovalRelationController from '../dmDepartmentToApprovalRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class dmDepartmentToApprovalRelationListController extends dmDepartmentToApprovalRelationController {
    constructor(dmDepartmentToApprovalRelationListService, dataService, $state, dmdepartmenttoapprovalrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('dmDepartmentToApprovalRelationList', dataService, dmdepartmenttoapprovalrelationdomain, dmDepartmentToApprovalRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmdepartmenttoapprovalrelationdomain;
        this.dmDepartmentToApprovalRelationListService = dmDepartmentToApprovalRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.programCodeListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmDepartmentToApprovalRelationList tip:logout");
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
            if (gridDoubleClick(e)) {
                self.getProgramData(self.domain.selectedProgram, true);
            } else {
                self.domain.selectedProgramIndex = self.domain.programCodeList.indexOf(e.data);
                self.domain.selectedProgram = e.data;
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang.DEPARTMENT_NUMBER
            },
			{
                alignment: 'center',
                dataField: 'programDesc',
                caption: lang.DEPARTMENT_CODE
            },
			{
                alignment: 'center',
				dataType: "boolean",
                dataField: 'useProgramMrbAppr',
                caption: lang.DEPARTMENT_NAME,
                calculateCellValue: function (data) {
                    let cellvalue = (data.useProgramMrbAppr == 'T' || data.useProgramMrbAppr == true)? true: false;
                    return cellvalue;
                },
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default dmDepartmentToApprovalRelationListController;