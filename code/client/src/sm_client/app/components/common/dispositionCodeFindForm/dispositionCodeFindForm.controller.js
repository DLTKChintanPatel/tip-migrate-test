// LINT_TAG E29CE0290841FCF4C5E8CD9DDA095B5555D4CCDCA1B6FD1D964A3317226480BF
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;

class DispositionCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'dispositionCodeFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.dispositionCodeListGridContainer = 'dispositionCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#dispositionCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#dispositionCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#dispositionCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#dispositionCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.dispositionCodeListGridConfig = this.getDispositionCodeListGridConfig();
        this.dispositionCodeListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDispositionCode() {
        angular.element('#dispositionCodeListTab').trigger('click');

        this.dispositionCodeListGridData = [];
        let params = {
            "disCode":      this.findForm.disCode,
            "disLongDesc":  this.findForm.disLongDesc,
            "mrpDisCode":   this.findForm.mrpDisCode,
            // forceFailChain: this.findForm.forceFailChain,
            // forcePopupComplete: this.findForm.forcePopupComplete,
            // promptForConfigUpdate: this.findForm.promptForConfigUpdate,
            // deviceHistoryCheck: this.findForm.deviceHistoryCheck,
            // useForRework: this.findForm.useForRework,
            // markNoNaAppr: this.findForm.markNoNaAppr,
            "businessUnit": this.userData.businessUnit
        };

        if (this.findForm.forceFailChain != undefined) {
            if (this.findForm.forceFailChain == true) {
                params.forceFailChain = "T";
            } else {
                params.forceFailChain = "F";
            }
        }
        if (this.findForm.forcePopupComplete != undefined) {
            if (this.findForm.forcePopupComplete == true) {
                params.forcePopupComplete = "T";
            } else {
                params.forcePopupComplete = "F";
            }
        }
        if (this.findForm.promptForConfigUpdate != undefined) {
            if (this.findForm.promptForConfigUpdate == true) {
                params.promptForConfigUpdate = "T";
            } else {
                params.promptForConfigUpdate = "F";
            }
        }
        if (this.findForm.deviceHistoryCheck != undefined) {
            if (this.findForm.deviceHistoryCheck == true) {
                params.deviceHistoryCheck = "T";
            } else {
                params.deviceHistoryCheck = "F";
            }
        }
        if (this.findForm.useForRework != undefined) {
            if (this.findForm.useForRework == true) {
                params.useForRework = "T";
            } else {
                params.useForRework = "F";
            }
        }
        if (this.findForm.markNoNaAppr != undefined) {
            if (this.findForm.markNoNaAppr == true) {
                params.markNoNaAppr = "T";
            } else {
                params.markNoNaAppr = "F";
            }
        }

        this.dataService.findDispositionCodeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessForDispositionCode').modal('show');
            } else {
                this.dispositionCodeListGridData = data.data.dispositionCodeList;
            }
        });
    }

    getDispositionCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDispositionCodeListGridColumns(this.vari[0]);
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
                getGridInstance( this.dispositionCodeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.dispositionCodeListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.dispositionCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.dispositionCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.dispositionCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.dispositionCodeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getDispositionCodeListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'disCode',
                "caption":   lang.DISPOSITION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'disLongDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'mrpDisCode',
                "caption":   lang.MRP_DISPOSITION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'forceFailChain',
                "caption":   lang.FORCE_FAILURE_CHAIN,
            },
            {
                "alignment": 'center',
                "dataField": 'forcePopupComplete',
                "caption":   lang.FORCE_POPUP_COMPLETE,
            },
            {
                "alignment": 'center',
                "dataField": 'promptForConfigUpdate',
                "caption":   lang.PROMPT_USER_FOR_TRACEABLE_CONFIGURATION_UPDATE,
            },
            {
                "alignment": 'center',
                "dataField": 'deviceHistoryCheck',
                "caption":   lang.DEVICE_HISTORY_EXCEPTION_CHECKING,
            },
            {
                "alignment": 'center',
                "dataField": 'useForRework',
                "caption":   lang.USED_FOR_QUALIFYING_EXCESSIVE_REWORK,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    dispositionCodeGridClickOK() {
        if (multiSelect) {
            let dataGrid = getGridInstance(this.dispositionCodeListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.dispositionCodeFindFormMultipleGridClickOK(selectedRows);
        } else {
            parentScope.dispositionCodeFindFormGridClickOK(this.dispositionCodeRowData);
        }
        angular.element('#dispositionCodeQuery').modal('hide');
    }

    dispositionCodeGridClickCancel() {
        this.clearFields();
        if (parentScope.dispositionCodeFindFormGridClickCancel) {
            parentScope.dispositionCodeFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.dispositionCodeRowData = {};
    }
}

export function openDispositionCodeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#dispositionCodeQueryTab').trigger('click');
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

export function showModalOfDispositionCodeFindForm() {
    angular.element('#dispositionCodeQuery').modal('show');
}

export default DispositionCodeFindFormController;