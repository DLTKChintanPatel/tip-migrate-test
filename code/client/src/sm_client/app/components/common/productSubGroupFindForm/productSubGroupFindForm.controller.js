// LINT_TAG D6424A1A8AF330B82B1E32BB555F0DD43FA9CBA6D0A19D121CDBA1C8C59125C5
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;

//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class ProductSubGroupFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'productSubGroupFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.productSubGroupListGridContainer = 'productSubGroupListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#productSubGroupQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#productSubGroupQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#productSubGroupQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#productSubGroupQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.productSubGroupListGridConfig = this.getProductSubGroupListGridConfig();
        this.productSubGroupListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findProductSubGroup() {
        angular.element('#fprodsubgrpResult').trigger('click');
        this.productSubGroupListGridData = [];
        let params = {
            "productGroup": this.findForm.productSubGroup,
            "description":  this.findForm.description,
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        this.dataService.getProductSubGroupList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#productSubGroupQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.productSubGroupListGridData = data.data.productSubGroup;
                this.isOKDisabled = false;
                if (!this.productSubGroupListGridData || !(this.productSubGroupListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getProductSubGroupListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getProductSubGroupListGridColumns(this.vari[0]);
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
            if (multiSelect) {
                getGridInstance(this.productSubGroupListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.productSubGroupListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.productSubGroupListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.productSubGroupRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.productSubGroupRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickProductSubGroupOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getProductSubGroupListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   'Product Sub Group'
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroupDesc',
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

    clickProductSubGroupOkFunction() {
        let dataGrid = getGridInstance(this.productSubGroupListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.productSubGroupFindFormGridClickOK(selectedRows);
    }

    productSubGroupGridClickCancel() {
        this.clearFields();
        if (parentScope.productSubGroupFindFormClickCancel) {
            parentScope.productSubGroupFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.productSubGroupRowData = {};
    }
}

export function openProductSubGroupFindForm(pageScope, selectionModeMultiple) {
    angular.element('#fprodsubgrpQuery').trigger('click');
    parentScope = pageScope;

    if (selectionModeMultiple) {
        if (selectionModeMultiple == true) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    // console.log(parentScope.getMultiPartObjectFromThis(fieldName));
}

export default ProductSubGroupFindFormController;
