// LINT_TAG 19F90658D2A4B946998C1C3B61616A81F0F76F8C23E49E34BE17614C8863F897
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class FedSupllyClassificationFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'fedSupllyClassificationFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.fedSupllyClassificationListGridContainer = 'fedSupllyClassificationListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#fedSupllyClassificationFindFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#fedSupllyClassificationFindFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#fedSupllyClassificationFindFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#fedSupllyClassificationFindFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.fedSupllyClassificationListGridConfig = this.getFedSupllyClassificationListGridConfig();
        this.fedSupllyClassificationListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findfedSupllyClassificationCodes() {
        angular.element('#findfedSupllyClassificationList').trigger('click');
        this.fedSupllyClassificationListGridData = [];
        let params = {
            "fedSupplyClass":     this.findForm.fedSupplyClass,
            "fedSupplyClassDesc": this.findForm.fedSupplyClassDesc,
            "businessUnit":       this.userData.businessUnit,
        };
        this.dataService.listFederalSupplyClassification(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#fedSupllyClassificationFindFormQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.fedSupllyClassificationListGridData = data.data.gtFedSupplyClassList;
                if (!this.fedSupllyClassificationListGridData || !(this.fedSupllyClassificationListGridData.length > 0)) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getFedSupllyClassificationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getFedSupllyClassificationListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.fedSupllyClassificationRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.fedSupllyClassificationRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickfedSupllyClassificationOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getFedSupllyClassificationListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'fedSupplyClass',
                "caption":   lang.FEDERAL_SUPPLY_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'fedSupplyClassDesc',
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

    clickfedSupllyClassificationOkFunction() {
        let dataGrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.fedSupllyClassificationFindFormGridClickOK(selectedRows);
    }

    fedSupllyClassificationGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.fedSupllyClassificationRowData = {};
    }

    drilldownFedSupllyClassification(index) {
        let datagrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.fedSupllyClassification, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        let datagrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.fedSupllyClassificationListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.findForm.supervisor, this.vari[0].SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(value, caption, type) {
        //caption is the title for said drilldown
        if (!this.isNullOrEmpty(value) && type != null) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }
}

export function openFedSupllyClassificationFindForm(pageScope, selectionModeMultiple) {
    angular.element('#findfedSupllyClassificationQueryList').trigger('click');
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
}

export default FedSupllyClassificationFindFormController;