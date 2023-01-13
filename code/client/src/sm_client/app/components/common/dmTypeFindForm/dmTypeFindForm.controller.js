// LINT_TAG C0D312BC5A4514CAE6034F804AACBC2694234F20908BEA829A0B95D2D9D579FA
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class DmTypeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'dmTypeFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.departmentListGridContainer = 'dmTypeFindFormListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#dmTypeFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#dmTypeFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#dmTypeFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#dmTypeFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.departmentListGridConfig = this.getDepartmentListGridConfig();
        this.departmentListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDmTypeCodes () {
        angular.element('#fndDmTypeListTab').trigger('click');
        this.departmentListGridData = [];
        let params = {
            "dmTypeCode":   this.findForm.dmTypeCode ? this.findForm.dmTypeCode : null,
            "businessUnit": this.userData.businessUnit,
            "typeDesc":     this.findForm.typeDesc ? this.findForm.typeDesc : null
        };

        this.dataService.findDmTypeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#departmentQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.departmentListGridData = data.data.dmTypeList;
                this.isOKDisabled = (!this.departmentListGridData || (this.departmentListGridData.length == 0));
            }
        });
    }

    getDepartmentListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDepartmentListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.departmentListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.departmentRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.departmentRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickDmTypeOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getDepartmentListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.FIND_FORM_DM_TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    clickDmTypeOkFunction() {
        let dataGrid = getGridInstance(this.departmentListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.dmTypeFindFormGridClickOK(selectedRows);
    }

    departmentGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.departmentRowData = {};
    }
}

export function openDmTypeFindForm(pageScope) {
    angular.element('#fndDmTypeQuery').trigger('click');
    parentScope = pageScope;
}

export default DmTypeFindFormController;