// LINT_TAG C040AC26FC1AE9F1D0AD6199BA35B9EB65625D3BE4B5DC960E9AB9EE9C96028A
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;

class keywordFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'keywordFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.keywordListGridContainer = 'keywordListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#keywordQueryDm').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#keywordQueryDm').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#keywordQueryDm').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#keywordQueryDm').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.keywordListGridConfig = this.getkeywordListGridConfig();
        this.keywordListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findKeywords() {
        angular.element('#keywordListTab').trigger('click');
        this.keywordListGridData = [];
        let params = {
            "keyword":      this.findForm.keyword ? this.findForm.keyword : null,
            "rstatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getKeywordList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.data.message;
                angular.element('#fndDeptQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.keywordListGridData = data.data.gKeywordList;
                this.isOKDisabled = (!this.keywordListGridData || (this.keywordListGridData.length == 0));
            }
        });
    }

    getkeywordListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getKeywordListGridColumns(this.vari[0]);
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
                getGridInstance( this.keywordListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.keywordListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.keywordListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.keywordRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.keywordRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickKeywordOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getKeywordListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'keyword',
            "caption":   lang.KEYWORD_CODE
        },
        {
            "alignment":    'center',
            "dataField":    'appliesToDmViewer',
            "caption":      lang.ALLOW_KEYWOTD_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS,
            "gKeywordList": 258
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToDm',
            "caption":   lang.APPLIES_TO_DM
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }

    clickKeywordOkFunction() {
        let dataGrid = getGridInstance(this.keywordListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (!multiSelect) {
            parentScope.keywordFindFormGridClickOK(selectedRows);
        } else {
            parentScope.keywordFindFormGridMutipleClickOK(selectedRows);
        }
    }

    keywordGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.keywordRowData = {};
    }
}

export function openkeywordFindForm(pageScope, selectionModeMultiple) {
    angular.element('#keywordQuery').trigger('click');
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

export default keywordFindFormController;