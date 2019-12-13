// LINT_TAG 235637F2196B5257357D5AFBCAC9E1BDFE146A51EA7A7654F21A14F807193886
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;
//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class ContractFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.timeout = $timeout;
        this.name = 'contractFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.contractListGridContainer = 'contractListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.contractListGridConfig = this.getContractListGridConfig();
        this.contractListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findContractCodes() {
        angular.element('#fndContResult').trigger('click');
        this.contractListGridData = [];
        let params = {
            "project":         this.findForm.project,
            "description":     this.findForm.description,
            "businessUnit":    this.userData.businessUnit,
            "appliesToFracas": this.findForm.fracas == true ? 'T' : (this.findForm.fracas == false ? 'F' : this.findForm.fracas),
            "contract":        this.findForm.contract,
            "priorityRating":  this.findForm.priorityRating,
            "contractType":    this.findForm.contractType,
        };
        this.dataService.getProjectList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#contractQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.contractListGridData = data.data.projectList;
                this.isOKDisabled = (!this.contractListGridData || (this.contractListGridData.length == 0));
            }
        });
    }

    getContractListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getContractListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if ( multiSelect ) {
                getGridInstance( this.contractListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.contractListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.contractListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.contractRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.contractRowData = e.data;
            if (gridDoubleClick(e)) {
                this.timeout(() => {
                    this.clickContractOkFunction();
                }, 0);
            }
        };
        return gridConfig;
    }

    getContractListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   'Contract'
            },
            {
                "alignment": 'center',
                "dataField": 'contractType',
                "caption":   'Contract Type'
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   'Project'
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   'Project Description'
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   'Priority Rating'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   'Applies To FRACAS'
            },
        ];
        return columns;
    }

    clickContractOkFunction() {
        let dataGrid = getGridInstance(this.contractListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.contractFindFormGridClickOK(selectedRows);
    }

    contractGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.contractRowData = {};
    }
}

export function openContractFindForm(pageScope, selectionModeMultiple) {
    angular.element('#fndContQuery').trigger('click');

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }

    parentScope = pageScope;
    // openTab(event, 'findContractQuery');
}

export default ContractFindFormController;