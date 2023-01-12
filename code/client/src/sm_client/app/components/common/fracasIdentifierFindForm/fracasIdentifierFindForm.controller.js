// LINT_TAG 5F16D121C7735C38DAB23B75D4170F3CAB2424CAFE17666AFD92A1DAA82C788C
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;

class FracasIdentifierFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'fracasIdentifierFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.fracasIdentifierListGridContainer = 'fracasIdentifierListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#fracasIdentifierQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#fracasIdentifierQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#fracasIdentifierQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#fracasIdentifierQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.fracasIdentifierListGridConfig = this.getFracasIdentifierListGridConfig();
        this.fracasIdentifierListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findFracasIdentifierList() {
        angular.element('#fracasResult').trigger('click');
        this.fracasIdentifierListGridData = [];
        let params = {
            "fracasIdentifier": this.findForm.fracasIdentifier,
            "description":      this.findForm.description,
            "businessUnit":     this.userData.businessUnit
        };
        this.dataService.getFracasIdentifierList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.fracasIdentifierListGridData = data.data.gFracasIdentifierList || [];
            }
        });
    }

    getFracasIdentifierListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getFracasIdentifierListGridColumns(this.vari[0]);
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
                getGridInstance( this.fracasIdentifierListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.fracasIdentifierListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.fracasIdentifierListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.fracasIdentifierGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getFracasIdentifierListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER,
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION,
            },
        ];

        return columns;
    }

    fracasIdentifierGridClickOK() {
        let dataGrid = getGridInstance(this.fracasIdentifierListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.fracasIdentifierFindFormGridClickOK(selectedRows);
    }

    fracasIdentifierGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openFracasIdentifierFindForm(pageScope, selectionModeMultiple) {
    angular.element('#fracasQuery').trigger('click');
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

export default FracasIdentifierFindFormController;