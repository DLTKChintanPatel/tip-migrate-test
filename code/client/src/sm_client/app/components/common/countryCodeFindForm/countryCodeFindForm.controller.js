// LINT_TAG 9272F7B853144B81A3E89A83F833F367267AA09449448B588CFB4CF108DAE913
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;

class CountryCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.timeout = $timeout;
        this.name = 'countryCodeFindForm';
        this.dataService = dataService;
        this.countryCodeListGridContainer = 'countryCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#countryCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#countryCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#countryCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#countryCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.countryCodeListGridConfig = this.getCountryCodeListGridConfig();
        this.countryCodeListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findCountryCodeList() {
        angular.element('#countryResult').trigger('click');
        this.countryCodeListGridData = [];
        let params = {
            "countryCode": this.findForm.countryCode,
            "countryName": this.findForm.countryName,
        };
        this.dataService.findCountryCodeList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.countryCodeListGridData = data.data.gCountryCodeList;
            }
        });
    }

    getCountryCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCountryCodeListGridColumns(this.vari[0]);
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
                getGridInstance( this.countryCodeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.countryCodeListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.countryCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.countryCodeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCountryCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'countryCode',
                "caption":   lang.COUNTRY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'countryName',
                "caption":   lang.COUNTRY_NAME,
            },
        ];

        return columns;
    }

    countryCodeGridClickOK() {
        let dataGrid = getGridInstance(this.countryCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.countryCodeFindFormGridClickOK(selectedRows);
    }

    countryCodeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openCountryCodeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#countryQuery').trigger('click');
    parentScope = pageScope;

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
}

export default CountryCodeFindFormController;