// LINT_TAG A884E78905F169B20CD8F782D7FABE2AB7ADA22CAA0531370A04F8BEAF0F96AD
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridGetRowIndexByKey
} from '../../grid/grid.controller';

var parentScope = {};

class PartFamilyFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'partFamilyFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.partFamilyGridContainer = 'partFamilyFindFormGridContainer';
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.initialize();
    }

    initialize() {
        this.partFamilyGridConfig = this.getPartFamilyListGridConfig();
        this.partFamilyGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
        this.findPartFamily();
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findPartFamily() {
        this.partFamilyGridData = [];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getPartFamilies(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element('#warningMessPartFamilyFindForm').modal('show');
            } else {
                this.partFamilyGridData = data.data.list.map(row => {
                    return {
                        "partFamily": row
                    };
                });
                this.isOKDisabled = !this.partFamilyGridData || this.partFamilyGridData.length == 0;
            }
        });
    }

    getPartFamilyListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getPartFamilyGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        return gridConfig;
    }

    getPartFamilyGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'partFamily',
            "caption":   this.vari[0].PART_FAMILY
        }, ];
        return columns;
    }

    clickPartFamilyOkFunction() {
        let dataGrid = getGridInstance(this.partFamilyGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.partFamilyFindFormGridClickOK(selectedRows);
    }

    partFamilyClickCancel() {
        this.clearFields();
        if (parentScope.partFamilyFindFormClickCancel) {
            parentScope.partFamilyFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openPartFamilyFindForm(pageScope) {
    // angular.element('#part_family_list').trigger('click');
    parentScope = pageScope;
}

export default PartFamilyFindFormController;
