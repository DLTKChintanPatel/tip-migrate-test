// LINT_TAG BBAFAE2787DBE3209D97C2B96BA5C59A0B810A47D44F2BD337AEC268B817E974
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridGetRowIndexByKey
} from '../../grid/grid.controller';
var parentScope = {};
var currentScope = {};
var multiSelect = false;
import Enums from '../enums';

class ComplaintCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        this.name = 'complaintCodeFindForm';
        this.dataService = dataService
        this.complaintListGridContainer = 'FindFormComplaintCodeListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.enums = new Enums();
        currentScope = this;
        this.initialize();
    }

    initialize() {
        this.complaintListGridConfig = this.getComplaintListGridConfig();
        this.complaintListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findComplaint() {
        angular.element('#complaintListTab').trigger('click');
        this.complaintListGridData = [];
        let params = {
            complaintCode: this.findForm.complaintCode,
            complaintDesc: this.findForm.complaintDesc,
            businessUnit: this.userData.businessUnit
        }

        this.dataService.findComplaintCodeList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.complaintListGridData = data.data.complaintRecordList;
            }
        });
    }

    getComplaintListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getComplaintListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.complaintListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.complaintListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.complaintListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.complaintRowData = e.component.getSelectedRowsData(0)[0];
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.complaintRowData = e.data;
        }
        return gridConfig;
    }

    getComplaintListGridColumns(lang) {
        this.columns = [{
                alignment: 'center',
                dataField: 'complaintCode',
                caption: lang.COMPLAINT_CODE,
            },
            {
                alignment: 'center',
                dataField: 'complaintDesc',
                caption: lang.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ];
        return this.columns;
    }

    complaintGridClickOK() {
        if (!multiSelect) {
            parentScope.complaintFindFormGridClickOK(this.complaintRowData);
        } else {
            let getSelectedRowsData = gridGetSelectedRowKeys(this.complaintListGridContainer)
            parentScope.complaintFindFormGridMultipleClickOK(getSelectedRowsData);
        }
    }

    complaintGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.complaintRowData = {};
    }
}

export function openComplaintCodeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#complaintQuery').modal('show');
    angular.element('#complaintQueryTab').trigger('click');
    parentScope = pageScope;
    multiSelect = selectionModeMultiple ? true : false;
    currentScope.initialize();
}

export default ComplaintCodeFindFormController;
