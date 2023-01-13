// LINT_TAG A5029B64D26107994339B923B6A89661C3AEF60B3C015F4DEECE36A3442314AB
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var pgff;

class ProductGroupFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'productGroupFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.productGroupListGridContainer = 'productGroupListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
        pgff = this;
    }

    initialize() {
        $('#productGroupQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#productGroupQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#productGroupQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#productGroupQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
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
        let self = this;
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
            if ( pgff.multi ) {
                e.component.option( 'selection.mode', 'multiple' );
            } else {
                e.component.option( 'selection.mode', 'single' );
            }
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                self.productGroupRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.productGroupRowData = e.data;
                if (gridDoubleClick(e)) {
                    self.timeout(() => {
                        self.clickProductGroupOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getProductGroupListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productGroupDesc',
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

export function openProductGroupFindForm(pageScope, multi) {
    angular.element('#fprodgrpQuery').trigger('click');
    parentScope = pageScope;
    pgff.multi = multi;
    // console.log(parentScope.getMultiPartObjectFromThis(fieldName));
}

export default ProductGroupFindFormController;