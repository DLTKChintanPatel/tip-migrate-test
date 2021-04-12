// LINT_TAG 177447711F6EA64CCADEE81BE09BCE3CA7B5C5BBB6BEAEB7A814DCAED0CAEBBA
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    gridGetRowIndexByKey
} from '../../grid/grid.controller';
var parentScope = {};
var currentScope = {};
var multiSelect = false;
import Enums from '../enums';

class ComplaintCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.timeout = $timeout;
        this.name = 'complaintCodeFindForm';
        this.dataService = dataService;
        this.complaintListGridContainer = 'FindFormComplaintCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.enums = new Enums();
        currentScope = this;
        this.initialize();
    }

    initialize() {
        $('#complaintQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#complaintQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#complaintQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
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
            "complaintCode": this.findForm.complaintCode,
            "complaintDesc": this.findForm.complaintDesc,
            "businessUnit":  this.userData.businessUnit
        };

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
            "dataSource": 'vm.results'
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
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.complaintRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.complaintGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getComplaintListGridColumns(lang) {
        this.columns = [ {
            "alignment": 'center',
            "dataField": 'complaintCode',
            "caption":   lang.COMPLAINT_CODE,
        },
        {
            "alignment": 'center',
            "dataField": 'complaintDesc',
            "caption":   lang.DESCRIPTION,
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT,
        },
        ];
        return this.columns;
    }

    complaintGridClickOK() {
        if (!multiSelect) {
            parentScope.complaintFindFormGridClickOK(this.complaintRowData);
        } else {
            let getSelectedRowsData = gridGetSelectedRowKeys(this.complaintListGridContainer);
            parentScope.complaintFindFormGridMultipleClickOK(getSelectedRowsData);
        }
        angular.element('#complaintQuery').modal('hide');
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
