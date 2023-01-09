// LINT_TAG A536F81371C0EB0D0C43638A145385D5507C873BCE296A1B5645ED08A8F88239
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";
var multiSelect = false;

//Possible module Types (NC, NC_Cause, CA, CH, SPR)

class CauseCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'causeCodeFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.causeCodeListGridContainer = 'causeCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#causeCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#causeCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#causeCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#causeCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.causeCodeListGridConfig = this.getCauseCodeListGridConfig();
        this.causeCodeListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.causeCodeMRUValues = this.dataService.getMRUList("causeCodeMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findCauseCode() {
        angular.element('#causeCodeListTab').trigger('click');

        if (this.findForm.causeCode) {
            this.dataService.addMRUEntry("causeCodeMRU", this.findForm.causeCode);
        }

        this.causeCodeListGridData = [];
        let params = {
            "causeCode":     this.findForm.causeCode,
            "causeLongDesc": this.findForm.description,
            "moduleType":    moduleType,
            "businessUnit":  this.userData.businessUnit
        };

        this.dataService.findCauseCodeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.causeCodeListGridData = data.data.causeCodeList;
            }
        });
    }

    getCauseCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCauseCodeListGridColumns(this.vari[0]);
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
                getGridInstance( this.causeCodeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.causeCodeListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.causeCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.causeCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.causeCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.causeCodeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCauseCodeListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   lang.CAUSE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'causeLongDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
                "alignment": 'center',
                "dataField": 'chargeV',
                "caption":   lang.CHARGE_SUPPLIER_WITH_FAILURE,
            },
            {
                "alignment": 'center',
                "dataField": 'resetSkipLot',
                "caption":   lang.RESET_RI_SKIP_LOT_VALUES,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSampling',
                "caption":   lang.APPLIES_TO_AUTO,
            },

        ];

        return this.columns;
    }

    causeCodeGridClickOK() {
        if (!multiSelect) {
            parentScope.causeCodeFindFormGridClickOK(this.causeCodeRowData);
        } else {
            let getSelectedRowsData = gridGetSelectedRowKeys(this.causeCodeListGridContainer);
            parentScope.causeCodeFindFormGridMutipleClickOK(getSelectedRowsData);
        }
        angular.element('#causeCodeQuery').modal('hide');
    }

    causeCodeGridClickCancel() {
        this.clearFields();
        if (parentScope.causeCodeFindFormGridClickCancel) {
            parentScope.causeCodeFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.causeCodeRowData = {};
    }
}

export function openCauseCodeFindForm(pageScope, type, selectionModeMultiple) {
    angular.element('#causeCodeQueryTab').trigger('click');
    parentScope = pageScope;
    moduleType = type;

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

export default CauseCodeFindFormController;