// LINT_TAG 12F9CAA853E6A617E21C96B02993AC2DCA97600799FE7778A6C6D6E723072F8D
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import Enums from '../../common/enums';
var parentScope = {};
var multiSelect = false;
var childScope = {};

class ProcessCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.name = 'processCodeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.processCodeListGridContainer = 'processCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.messageDialogBoxService = messageDialogBoxService;
        childScope = this;
        this.initialize();
    }

    initialize() {
        $('#processCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#processCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#processCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#processCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.processCodeListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findProcessCode() {
        angular.element('#fproccdResult').trigger('click');
        let screen = "";
        if (parentScope.name == "auditIdentification") {
            screen = "AM";
        } else if (parentScope.name == "ipInspect") {
            screen = "IP";
        } else if (parentScope.name == "ncIdentification") {
            screen = "NC_IDENTIFICATION";
        } else if (parentScope.name == "caTypeRelProcessCode") {
            screen = "CA";
        }
        this.processCodeListGridData = [];
        let params = {
            "processCode":                   this.findForm.processCode ? this.findForm.processCode.toUpperCase() : "",
            "description":                   this.findForm.description,
            "businessUnit":                  this.userData.businessUnit,
            "screen":                        screen,
            "specification":                 this.findForm.specification,
            "specificationRevision":         this.findForm.specificationRevision,
            "categoryCode":                  this.findForm.categoryCode,
            "internalSpecification":         this.findForm.internalSpecification,
            "internalSpecificationRevision": this.findForm.internalSpecificationRevision
        };
        this.dataService.findProcessCodeList(params).then(data =>{
            if (data.data.message) {
                this.messageDialogBoxService.show(this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.processCodeListGridConfig = this.getProcessCodeListGridConfig();
                this.processCodeListGridData = data.data.processCodeList;
            }
        });
    }

    getProcessCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getProcessCodeListGridColumns(this.vari[0]);
        gridConfig['selection'] = { "mode": "multiple" };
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
            if (multiSelect) {
                e.component.option( 'selection.mode', 'multiple' );
            } else {
                e.component.option( 'selection.mode', 'single' );
            }
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.processCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.processCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.processCodeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getProcessCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'processSpec',
                "caption":   lang.SPECIFICATION,
            },
            {
                "alignment": 'center',
                "dataField": 'processSRev',
                "caption":   lang.REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'processCategory',
                "caption":   lang.CATEGORY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'processIntS',
                "caption":   lang.INTERNAL_SPECIFICATION,
            },
            {
                "alignment": 'center',
                "dataField": 'processIntSRev',
                "caption":   lang.REVISION,
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAm',
                "caption":            lang.APPLIES_TO_AM,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToAm == 'T' || data.appliesToAm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            lang.APPLIES_TO_CA,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNcIdent',
                "caption":            lang.APPLIES_TO_NC_IDENTIFICATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNcIdent == 'T' || data.appliesToNcIdent == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNcCreate',
                "caption":            lang.APPLIES_TO_NC_CREATE_PRESDISP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNcCreate == 'T' || data.appliesToNcCreate == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSr',
                "caption":            lang.APPLIES_TO_SR,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSr == 'T' || data.appliesToSr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESSS_UNIT,
            },
        ];

        return columns;
    }

    processCodeGridClickOK() {
        let dataGrid = getGridInstance(this.processCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.processCodeFindFormGridClickOK(selectedRows);
    }

    processCodeGridClickCancel() {
        this.clearFields();
        if (parentScope.processCodeFindFormClickCancel) {
            parentScope.processCodeFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.processCodeRowData = {};
    }
}

export function openProcessCodeFindForm(pageScope, selectionModeMultiple) {
    parentScope = pageScope;
    if (parentScope.userData.consolidatedSecurityGroup.itarAllowFindProcessForm == 'T') {
        angular.element('#fproccdQuery').trigger('click');
        if (selectionModeMultiple) {
            if ( selectionModeMultiple == true ) {
                multiSelect = true;
            } else {
                multiSelect = false;
            }
        } else {
            multiSelect = false;
        }
    } else {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        childScope.messageDialogBoxService.show('SECURITY_GROUP_PREVILEGES_ITAR_RESTRICTED', childScope.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default ProcessCodeFindFormController;
