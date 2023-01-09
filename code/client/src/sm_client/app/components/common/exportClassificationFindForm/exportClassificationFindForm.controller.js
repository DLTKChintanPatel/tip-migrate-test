// LINT_TAG 87CC30D43230B18A68A8EABA91C2A8E1611A3E0A0FC74C2570A52AF2501A008D

'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class ExportClassificationFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'exportClassificationFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.exportClassificationListGridContainer = 'exportClassificationListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#exportClassificationQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#exportClassificationQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#exportClassificationQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#exportClassificationQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.exportClassificationListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findExportClassification() {
        angular.element('#fexportClassificationResult').trigger('click');
        this.exportClassificationListGridData = [];
        let params = {
            "exportClassification":     this.findForm.exportClassification ? this.findForm.exportClassification.toUpperCase() : "",
            "exportClassificationDesc": this.findForm.description,
            "rStatus":                  "A",
            "businessUnit":             this.userData.businessUnit
        };
        this.dataService.getExportClassificationForCodeMaintenance(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.exportClassificationListGridConfig = this.getExportClassificationListGridConfig();
                this.exportClassificationListGridData = data.data.exportClassificationList;
            }
        });
    }

    getExportClassificationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig[ 'columns' ] = this.getExportClassificationListGridColumns(this.vari[0]);
        gridConfig[ 'height' ] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.exportClassificationListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.exportClassificationRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.exportClassificationRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.exportClassificationGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getExportClassificationListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'exportClassification',
                "caption":   lang.EXPORT_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationDesc',
                "caption":   lang.DESCRIPTION
            }
        ];

        return columns;
    }

    exportClassificationGridClickOK() {
        let dataGrid = getGridInstance(this.exportClassificationListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();

        parentScope.exportClassificationFindFormGridClickOK(selectedRows);
    }

    exportClassificationGridClickCancel() {
        this.clearFields();
        if ( parentScope.exportClassificationFindFormClickCancel ) {
            parentScope.exportClassificationFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.exportClassificationRowData = {};
    }
}

export function openExportClassificationFindForm(pageScope) {
    angular.element('#fexportClassificationQuery').trigger('click');
    parentScope = pageScope;
}

export default ExportClassificationFindFormController;