// LINT_TAG B18B374196D7D2BD8745D0A3E866B4847F1FD7B6ED09FFC4AA83782A0E47D7FA
-'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class PersonnelTitleFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'personnelTitleFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.personnelTitleFindFormGridContainer = 'personnelTitleFindFormGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#personnelTitleQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#personnelTitleQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#personnelTitleQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#personnelTitleQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.personnelTitleFindFormGridConfig = this.getPersonnelTitleFindFormGridConfig();
        this.personnelTitleFindFormGridData = [];
        this.findForm = {};
    }

    findPersonnelTitleList() {
        angular.element('#personnelResult').trigger('click');
        this.personnelTitleFindFormGridData = [];
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "personnelTitle":     this.findForm.personnelTitle,
            "personnelTitleDesc": this.findForm.personnelTitleDesc
        };

        this.dataService.findPersonnelTitleList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.personnelTitleFindFormGridData = data.data.personnelTitleList;
            }
        });
    }

    getPersonnelTitleFindFormGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getPersonnelTitleGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.personnelTitleFindFormGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.personnelTitleGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getPersonnelTitleGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'personnelTitle',
                "caption":   lang.TITLE_OCCUPATION,
            },
            {
                "alignment": 'center',
                "dataField": 'personnelTitleDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];

        return columns;
    }

    personnelTitleGridClickOK() {
        let dataGrid = getGridInstance(this.personnelTitleFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.personnelTitleFindFormGridClickOK(selectedRows);
    }

    personnelTitleGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openPersonnelTitleFindForm(pageScope) {
    angular.element('#personnelQuery').trigger('click');
    parentScope = pageScope;
}

export default PersonnelTitleFindFormController;