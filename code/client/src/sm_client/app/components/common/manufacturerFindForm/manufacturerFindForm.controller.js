// LINT_TAG E467DD04E35F585E40FB4CE7C88F0973042B3C947B98E11EE4A4484B46007900

'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class ManufacturerFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'manufacturerFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.manufacturerListGridContainer = 'manufacturerListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#manufacturerQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#manufacturerQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#manufacturerQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#manufacturerQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.manufacturerListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findManufacturer() {
        angular.element('#fmanufacResult').trigger('click');
        this.manufacturerListGridData = [];
        let params = {
            "manufacturer":     this.findForm.manufacturer ? this.findForm.manufacturer.toUpperCase() : "",
            "manufacturerDesc": this.findForm.description,
            "businessUnit":     this.userData.businessUnit,
            "city":             this.findForm.city,
            "state":            this.findForm.state,
            "country":          this.findForm.country,
            "doDaac":           this.findForm.doDaac,
            "cageCode":         this.findForm.cageCode,
            "duns":             this.findForm.duns,
            "caoAdp":           this.findForm.caoAdp
        };
        this.dataService.findManufacturerList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.manufacturerListGridConfig = this.getManufacturerListGridConfig();
                this.manufacturerListGridData = data.data.gManufacturerList;
            }
        });
    }

    getManufacturerListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getManufacturerListGridColumns(this.vari[0]);
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.manufacturerListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.manufacturerRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.manufacturerRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.manufacturerGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getManufacturerListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER,
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturerDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'add1',
                "caption":   lang.ADDRESS_1,
            },
            {
                "alignment": 'center',
                "dataField": 'add2',
                "caption":   lang.ADDRESS_2,
            },
            {
                "alignment": 'center',
                "dataField": 'add3',
                "caption":   lang.ADDRESS_3,
            },
            {
                "alignment": 'center',
                "dataField": 'add4',
                "caption":   lang.ADDRESS_4,
            },
            {
                "alignment": 'center',
                "dataField": 'add5',
                "caption":   lang.ADDRESS_5,
            },
            {
                "alignment": 'center',
                "dataField": 'add6',
                "caption":   lang.ADDRESS_6,
            },
            {
                "alignment": 'center',
                "dataField": 'city',
                "caption":   lang.CITY,
            },
            {
                "alignment": 'center',
                "dataField": 'state',
                "caption":   lang.STATE,
            },
            {
                "alignment": 'center',
                "dataField": 'province',
                "caption":   lang.PROVINCE,
            },
            {
                "alignment": 'center',
                "dataField": 'country',
                "caption":   lang.COUNTRY,
            },
            {
                "alignment": 'center',
                "dataField": 'zip',
                "caption":   lang.ZIP_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   lang.PHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'fax',
                "caption":   lang.FAX_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'www',
                "caption":   lang.WWW_ADDRESS,
            },
            {
                "alignment": 'center',
                "dataField": 'cageCode',
                "caption":   lang.CAGE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'doDaac',
                "caption":   lang.DO_DAAC,
            },
            {
                "alignment": 'center',
                "dataField": 'duns',
                "caption":   lang.DUNS,
            },
            {
                "alignment": 'center',
                "dataField": 'caoAdp',
                "caption":   lang.CAO_ADP,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESSS_UNIT,
            },
        ];

        return columns;
    }

    manufacturerGridClickOK() {
        let dataGrid = getGridInstance(this.manufacturerListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        angular.element('#manufacturerQuery').modal('hide');
        parentScope.manufacturerFindFormGridClickOK(selectedRows);
    }

    manufacturerGridClickCancel() {
        this.clearFields();
        if ( parentScope.manufacturerFindFormClickCancel ) {
            parentScope.manufacturerFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.manufacturerRowData = {};
    }
}

export function openManufacturerFindForm(pageScope) {
    angular.element('#manufacturerQuery').modal('show');
    angular.element('#fmanufacQuery').trigger('click');
    parentScope = pageScope;
}

export default ManufacturerFindFormController;