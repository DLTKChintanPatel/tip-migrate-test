// LINT_TAG 6868FF0D6CF5528AA483F4B558EC3F74883358A49EE69C26844A33DCD3858540
-'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class PersonnelTypeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'personnelTypeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.personnelTypeFindFormGridContainer = 'personnelTypeFindFormGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#personnelTypeQueryModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#personnelTypeQueryModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#personnelTypeQueryModal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        this.personnelTypeFindFormGridConfig = this.getPersonnelTypeFindFormGridConfig();
        this.personnelTypeFindFormGridData = [];
        this.findForm = {};
    }

    findPersonnelTypeList() {
        angular.element('#personnelTypeResult').trigger('click');
        this.personnelTypeFindFormGridData = [];
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "personnelType":     this.findForm.personnelType,
            "personnelTypeDesc": this.findForm.personnelTypeDesc
        };

        this.dataService.getTmPersonnelTypeList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.personnelTypeFindFormGridData = data.data.personnelTypeList;
            }
        });
    }

    getPersonnelTypeFindFormGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getPersonnelTypeGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.personnelTypeFindFormGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.personnelTypeGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getPersonnelTypeGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'personnelType',
                "caption":   lang.PERSONNEL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'personnelTypeDesc',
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

    personnelTypeGridClickOK() {
        let dataGrid = getGridInstance(this.personnelTypeFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.personnelTypeFindFormGridClickOK(selectedRows);
    }

    personnelTypeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openPersonnelTypeFindForm(pageScope) {
    angular.element('#personnelTypeQuery').trigger('click');
    parentScope = pageScope;
}

export default PersonnelTypeFindFormController;