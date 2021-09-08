// LINT_TAG AFCEF589EFD893A0BE854558DECB079E62E1CC5C8D357313BF96EFED19AC80AA
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import Enums from '../enums';

var parentScope = {};

class ChangeManagementFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'changeManagementFindForm';
        this.dataService = dataService;
        this.enums = new Enums();
        this.changeManagementListGridContainer = 'changeManagementListGridContainer';
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#changeManagementQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#changeManagementQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#changeManagementQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        this.changeManagementListGridConfig = this.getChangeManagementListGridConfig();
        this.changeManagementListGridData = [];
        this.findForm = {};
        this.changeManagementRowData = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findChangeManagement() {
        this.changeManagementListGridData = [];
        let params = {
            "cmnumber":      this.findForm.cmnumber,
            "cmSummary":     this.findForm.cmSummary,
            "cmType":        this.findForm.cmType,
            "cmStyle":       this.findForm.cmStyle,
            "mfgPartNumber": this.findForm.mfgPartNumber,
            "cmSupplier":    this.findForm.cmSupplier,
            "businessUnit":  this.userData.businessUnit
        };

        this.dataService.findChangeManagement(params).then(data =>{
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.changeManagementListGridData = data.data.changeManagementList;
                document.getElementById('findChangeManagementQueryResultTab').click();
            }
        });
    }

    convertDate(date) {
        return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
    }

    getChangeManagementListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getChangeManagementListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.changeManagementListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.changeManagementRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.changeManagementRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.changeManagementGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getChangeManagementListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'cmnumber',
                "caption":   lang.CM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'cmSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'cmType',
                "caption":   lang.CM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'cmStyle',     // Could not found cmStyle
                "caption":   lang.CM_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',   // Not sure
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'cmSupplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    changeManagementGridClickOK() {
        parentScope.changeManagementFindFormGridClickOK(this.changeManagementRowData);
        angular.element('#changeManagementQuery').modal('hide');
    }

    changeManagementGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.changeManagementRowData = {};
    }
}

export function openChangeManagementFindForm(pageScope) {
    angular.element('#changeManagementQuery').modal('show');
    angular.element('#changeManagementQueryTab').trigger('click');
    parentScope = pageScope;
}

export default ChangeManagementFindFormController;