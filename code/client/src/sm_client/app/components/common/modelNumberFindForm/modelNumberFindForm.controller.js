// LINT_TAG FBB1DEA308E3134A54F6F8F942B395424E403603C5C84939D06DBD4B88F66778
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class ModelNumberFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'modelNumberFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.modelNumberListGridContainer = 'modelNumberListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#modelNumberQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#modelNumberQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#modelNumberQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#modelNumberQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.modelNumberListGridConfig = this.getModelNumberListGridConfig();
        this.modelNumberListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.modelNumberMRUValues = this.dataService.getMRUList("modelNumberMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findModelNumber() {
        angular.element('#modelNumberListTab').trigger('click');

        if (this.findForm.modelNumber) {
            this.dataService.addMRUEntry("modelNumberMRU", this.findForm.modelNumber);
        }

        this.modelNumberListGridData = [];
        let params = {
            "modelNumber":         this.findForm.modelNumber,
            "modelDesc":           this.findForm.modelDesc,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        this.dataService.findModelNumberList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.modelNumberListGridData = data.data.modelNumberList;
            }
        });
    }

    getModelNumberListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getModelNumberListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.modelNumberListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.modelNumberRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.modelNumberRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.modelNumberGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getModelNumberListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   lang.MODEL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'modelDesc',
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

    modelNumberGridClickOK() {
        parentScope.modelNumberFindFormGridClickOK(this.modelNumberRowData);
        angular.element('#modelNumberQuery').modal('hide');
    }

    modelNumberGridClickCancel() {
        this.clearFields();
        parentScope.modelNumberFindFormGrindClickCancel();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.modelNumberRowData = {};
    }
}

export function openModelNumberFindForm(pageScope) {
    angular.element('#modelNumberQueryTab').trigger('click');
    parentScope = pageScope;
}

export default ModelNumberFindFormController;
