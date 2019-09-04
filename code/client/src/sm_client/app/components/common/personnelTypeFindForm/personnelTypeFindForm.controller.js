// LINT_TAG 95B1A2C33B4F05846CADE00290C98EBA181BF421F8866936F5B7491D44F1EAE9
-'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class PersonnelTypeFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'personnelTypeFindForm';
        this.dataService = dataService;
        this.personnelTypeFindFormGridContainer = 'personnelTypeFindFormGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.personnelTypeFindFormGridConfig = this.getPersonnelTypeFindFormGridConfig();
        this.personnelTypeFindFormGridData = [];
        this.findForm = {};
    }

    findPersonnelTypeList() {
        angular.element('#personnelTypeResult').trigger('click');
        this.personnelTypeFindFormGridData = [];
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "personnelType":     this.findForm.personnelType,
            "personnelTypeDesc": this.findForm.personnelTypeDesc
        };

        this.dataService.getTmPersonnelTypeList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.personnelTypeFindFormGridData = data.data.personnelTypeList;
            }
        });
    }

    getPersonnelTypeFindFormGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getPersonnelTypeGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.personnelTypeFindFormGridContainer);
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

    getPersonnelTypeGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'personnelType',
                "caption":   lang.PERSONNEL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'personnelTypeDesc',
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

    personnelTypeGridClickOK() {
        let dataGrid = getGridInstance(this.personnelTypeFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.personnelTypeFindFormGridClickOK(selectedRows);
    }

    personnelTypeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openPersonnelTypeFindForm(pageScope) {
    angular.element('#personnelTypeQuery').trigger('click');
    parentScope = pageScope;
}

export default PersonnelTypeFindFormController;