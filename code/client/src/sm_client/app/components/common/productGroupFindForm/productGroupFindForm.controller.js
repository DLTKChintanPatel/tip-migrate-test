// LINT_TAG DCAC27901A87589001EA6FD72869BB75E2426869D487A1177A2E070EC0F6C57C
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};

class ProductGroupFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'productGroupFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.productGroupListGridContainer = 'productGroupListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.productGroupListGridConfig = this.getProductGroupListGridConfig();
        this.productGroupListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findProductGroup() {
        angular.element('#fprodgrpResult').trigger('click');
        this.productGroupListGridData = [];
        let params = {
            "description":  this.findForm.description,
            "productGroup": this.findForm.productGroup,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.findProductGroupList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#productGroupQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.productGroupListGridData = data.data.productGroup;
                if (!this.productGroupListGridData || !(this.productGroupListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getProductGroupListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getProductGroupListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['selection'] = {
            "mode": "multiple"
        };
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.productGroupListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.productGroupRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.productGroupRowData = e.data;
        };
        return gridConfig;
    }

    getProductGroupListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   'Product Group'
            },
            {
                "alignment": 'center',
                "dataField": 'productGroupDesc',
                "caption":   'Description'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            }

        ];
        return columns;
    }

    clickProductGroupOkFunction() {
        let dataGrid = getGridInstance(this.productGroupListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.productGroupFindFormGridClickOK(selectedRows);
    }

    productGroupGridClickCancel() {
        this.clearFields();
        if (parentScope.productGroupFindFormClickCancel) {
            parentScope.productGroupFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.productGroupRowData = {};
    }
}

export function openProductGroupFindForm(pageScope) {
    angular.element('#fprodgrpQuery').trigger('click');
    parentScope = pageScope;
    // console.log(parentScope.getMultiPartObjectFromThis(fieldName));
}

export default ProductGroupFindFormController;