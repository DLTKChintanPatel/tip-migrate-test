// LINT_TAG 95B1A2C33B4F05846CADE00290C98EBA181BF421F8866936F5B7491D44F1EAE9
-'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class PersonnelClassFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'personnelClassFindForm';
        this.dataService = dataService;
        this.personnelClassFindFormGridContainer = 'personnelClassFindFormGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.personnelClassFindFormGridConfig = this.getPersonnelClassFindFormGridConfig();
        this.personnelClassFindFormGridData = [];
        this.findForm = {};
    }

    findPersonnelClassList() {
        angular.element('#personnelClassResult').trigger('click');
        this.personnelClassFindFormGridData = [];
        let params = {
            "personnelClass":     this.findForm.personnelClass,
            "personnelClassDesc": this.findForm.personnelClassDesc,
            "rStatus":            "A",
            "businessUnit":       this.userData.businessUnit
        };

        this.dataService.getTmPersonnelClassList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.personnelClassFindFormGridData = data.data.personnelClassList;
            }
        });
    }

    getPersonnelClassFindFormGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getPersonnelClassGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.personnelClassFindFormGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getPersonnelClassGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'personnelClass',
                "caption":   lang.PERSONNEL_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'personnelClassDesc',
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

    personnelClassGridClickOK() {
        let dataGrid = getGridInstance(this.personnelClassFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.personnelClassFindFormGridClickOK(selectedRows);
    }

    personnelClassGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openPersonnelClassFindForm(pageScope) {
    angular.element('#personnelClassQuery').trigger('click');
    parentScope = pageScope;
}

export default PersonnelClassFindFormController;