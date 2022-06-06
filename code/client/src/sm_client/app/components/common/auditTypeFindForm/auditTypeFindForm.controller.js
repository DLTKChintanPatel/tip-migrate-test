// LINT_TAG 2B2A290A8325F416C7E598D7B2E43CD5BEA5CB421F3BA2AF6E4842BF56517903
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;

class AuditTypeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'auditTypeFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.auditTypeListGridContainer = 'auditTypeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#auditTypeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#auditTypeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#auditTypeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#auditTypeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.auditTypeListGridConfig = this.getAuditTypeListGridConfig();
        this.auditTypeListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findAuditType() {
        angular.element('#auditTypeListTab').trigger('click');

        this.auditTypeListGridData = [];
        let params = {
            "auditTypeCode": this.findForm.auditType,
            "typeDesc":      this.findForm.description,
            "businessUnit":  this.userData.businessUnit
        };

        this.dataService.findAuditTypeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.auditTypeListGridData = data.data.auditTypeList;
            }
        });
    }

    getAuditTypeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getAuditTypeListGridColumns(this.vari[0]);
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
                getGridInstance( this.auditTypeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.auditTypeListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.auditTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.auditTypeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.auditTypeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.auditTypeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getAuditTypeListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'auditTypeCode',
                "caption":   lang.AUDIT_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'revDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
            },
            {
                "alignment": 'center',
                "dataField": 'typeAdmin',
                "caption":   lang.ADMINISTRATOR,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    auditTypeGridClickOK() {
        if (!multiSelect) {
            parentScope.auditTypeFindFormGridClickOK(this.auditTypeRowData);
        } else {
            let getSelectedRowsData = gridGetSelectedRowKeys(this.auditTypeListGridContainer);
            parentScope.auditTypeFindFormGridMutipleClickOK(getSelectedRowsData);
        }
        angular.element('#auditTypeQuery').modal('hide');
    }

    auditTypeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.auditTypeRowData = {};
    }
}

export function openAuditTypeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#auditTypeQueryTab').trigger('click');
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

export default AuditTypeFindFormController;