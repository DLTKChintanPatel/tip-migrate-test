// LINT_TAG 41CC74E1DB54F173B46C9CA6BA6A93339DD3059407FAB5AD1D446C404A521D4D
-'use strict';
import $log from 'hlog';
import GridController, { gridEditCell } from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class PersonnelClassFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'personnelClassFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.personnelClassFindFormGridContainer = 'personnelClassFindFormGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#personnelClassQueryModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#personnelClassQueryModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#personnelClassQueryModal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#personnelClassQueryModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.personnelClassFindFormGridConfig = this.getPersonnelClassFindFormGridConfig();
        this.personnelClassFindFormGridData = [];
        this.findForm = {};
    }

    findPersonnelClassList() {
        angular.element('#personnelClassResult').trigger('click');
        this.personnelClassFindFormGridData = [];
        let params = {
            "personnelClass":     this.findForm.personnelClass,
            "personnelClassDesc": this.findForm.personnelClassDesc,
            "rStatus":            "A",
            "businessUnit":       this.userData.businessUnit
        };

        this.dataService.getTmPersonnelClassList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.personnelClassFindFormGridData = data.data.personnelClassList;
            }
        });
    }

    getPersonnelClassFindFormGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getPersonnelClassGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.personnelClassFindFormGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.personnelClassGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getPersonnelClassGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'personnelClass',
                "caption":   lang.PERSONNEL_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'personnelClassDesc',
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

    personnelClassGridClickOK() {
        let dataGrid = getGridInstance(this.personnelClassFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.personnelClassFindFormGridClickOK(selectedRows);
    }

    personnelClassGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openPersonnelClassFindForm(pageScope) {
    angular.element('#personnelClassQuery').trigger('click');
    parentScope = pageScope;
}

export default PersonnelClassFindFormController;