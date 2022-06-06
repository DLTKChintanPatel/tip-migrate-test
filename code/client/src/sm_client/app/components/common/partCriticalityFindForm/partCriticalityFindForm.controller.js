// LINT_TAG FB4CFF4DC2B57359CC7EF813C0652E9F4CC6BD26B7935AF9FB245C552BC2A3C5
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};

class PartCriticalityFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'partCriticalityFindForm';
        this.dataService = dataService;
        this.partCriticalityListGridContainer = 'partCriticalityListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#partCriticalityQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#partCriticalityQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#partCriticalityQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#partCriticalityQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.partCriticalityListGridConfig = this.getPartCriticalityListGridConfig();
        this.partCriticalityListGridData = [];
        this.findForm = {};
        this.partCriticalityRowData = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findPartCriticality() {
        this.partCriticalityListGridData = [];
        let params = {
            "partCriticalityCode": this.findForm.partCriticalityCode || null,
            "description":         this.findForm.description || null,
            "businessUnit":        this.userData.businessUnit,
            "rStatus":             "A"
        };

        this.dataService.findPartCriticality(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessPartCriticalityFindForm').modal('show');
            } else {
                this.partCriticalityListGridData = data.data.partCriticalityList;
                document.getElementById('findPartCriticalityQueryResultTab').click();
            }
        });
    }

    convertDate(date) {
        return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
    }

    getPartCriticalityListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getPartCriticalityListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.partCriticalityListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.partCriticalityRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.partCriticalityRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.partCriticalityGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getPartCriticalityListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    partCriticalityGridClickOK() {
        parentScope.partCriticalityFindFormGridClickOK(this.partCriticalityRowData);
        angular.element('#partCriticalityQuery').modal('hide');
    }

    partCriticalityGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.partCriticalityRowData = {};
    }
}

export function openPartCriticalityFindForm(pageScope) {
    angular.element('#partCriticalityQuery').modal('show');
    angular.element('#partCriticalityQueryTab').trigger('click');
    parentScope = pageScope;
}

export default PartCriticalityFindFormController;