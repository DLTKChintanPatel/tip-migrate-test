// LINT_TAG C422E66CDC4593A957D2308CCDFFE8A118D6F376B6C52F34082D535B5C38C186
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;

class SourceCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'sourceCodeFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.sourceCodeListGridContainer = 'sourceCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#sourceCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#sourceCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#sourceCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#sourceCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.sourceCodeListGridConfig = this.getSourceCodeListGridConfig();
        this.sourceCodeListGridData = [];
        this.findForm = {};
    }

    findSourceCodeList() {
        angular.element('#sourceResult').trigger('click');
        this.sourceCodeListGridData = [];
        let params = {
            "sourceCode":   this.findForm.sourceCode,
            "sourceDesc":   this.findForm.sourceDesc,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.findSourceCodeList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.sourceCodeListGridData = data.data.sourceList;
            }
        });
    }

    getSourceCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSourceCodeListGridColumns(this.vari[0]);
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
                getGridInstance(this.sourceCodeListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.sourceCodeListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.sourceCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.sourceCodeGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getSourceCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'sourceCode',
                "caption":   lang.SOURCE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'sourceDesc',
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

    sourceCodeGridClickOK() {
        let dataGrid = getGridInstance(this.sourceCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.sourceCodeFindFormGridClickOK(selectedRows);
    }

    sourceCodeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openSourceCodeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#sourceQuery').trigger('click');
    parentScope = pageScope;

    if (selectionModeMultiple) {
        if (selectionModeMultiple == true) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
}

export default SourceCodeFindFormController;
