// LINT_TAG FEE2E7C1D5F480B81D8F469D1F705E781D02770F884BD7E1A0E0BA85FB4CF9E7
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class DesignAuthorityFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'designAuthorityFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.designAuthorityListGridContainer = 'designAuthorityListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#designAuthorityQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#designAuthorityQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#designAuthorityQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#designAuthorityQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.designAuthorityListGridConfig = this.getDesignAuthorityListGridConfig();
        this.designAuthorityListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDesignAuthorityList() {
        angular.element('#designAuthResult').trigger('click');
        this.designAuthorityListGridData = [];
        let params = {
            "designAuthority": this.findForm.designAuthority,
            "countryName":     this.findForm.countryName,
            "businessUnit":    this.userData.businessUnit
        };
        this.dataService.getDesignAuthorityList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.designAuthorityListGridData = data.data.designAuthorityList;
            }
        });
    }

    getDesignAuthorityListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDesignAuthorityListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.designAuthorityListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.designAuthorityGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getDesignAuthorityListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'designAuthority',
                "caption":   lang.DESIGN_AUTHORITY,
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    designAuthorityGridClickOK() {
        let dataGrid = getGridInstance(this.designAuthorityListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.designAuthorityFindFormGridClickOK(selectedRows);
    }

    designAuthorityGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openDesignAuthorityFindForm(pageScope) {
    angular.element('#designAuthQuery').trigger('click');
    parentScope = pageScope;
}

export default DesignAuthorityFindFormController;