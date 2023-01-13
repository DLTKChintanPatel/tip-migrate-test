// LINT_TAG D6B842CBA46B6C4CEAE4367C5B768F5ADA1C4E4FF056AC27B37C2D2F46238E80
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

//this is not working currently, an exact copy was made for work center so use the other one currenly

var parentScope = {};
var wcffc;

class WorkCenterFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'workCenterFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.workCenterListGridContainer = 'workCenterListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        wcffc = this;
        this.multi = false;
    }

    initialize() {
        $('#workCenterFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#workCenterFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#workCenterFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#workCenterFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.workCenterListGridConfig = this.getWorkCenterListGridConfig();
        this.workCenterListGridData = [];
        this.findForm = {};
        this.findForm.certified = 'F';
        this.findForm.mfgOnly = 'F';
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findWorkCenter() {
        angular.element('#workCenterFormListTab').trigger('click');
        if (this.findForm.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.findForm.workCenter);
        }

        this.workCenterListGridData = [];
        let params = {
            "workCenter":   this.findForm.workCenter,
            "description":  this.findForm.description,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findWorkCenterList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.workCenterListGridData = data.data.workCenterList;
            }
        });
    }

    getWorkCenterListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getWorkCenterListGridColumns(this.vari[0]);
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
            if ( wcffc.multi ) {
                e.component.option("selection.mode", 'multiple');
                e.component.option("selection.allowSelectAll", true);
                e.component.option("selection.selectAllMode", 'allPages');
            } else {
                e.component.option("selection.mode", 'single');
            }
            let dataGrid = getGridInstance(this.workCenterListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        return gridConfig;
    }

    getWorkCenterListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER,
            },
            {
                "alignment": 'center',
                "dataField": 'wcDesc',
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

    workCenterGridClickOK() {
        let dataGrid = getGridInstance(this.workCenterListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        if (rows && rows.length > 0) {
            angular.element('#workCenterFormQuery').modal('hide');
            parentScope.workCenterFindFormGridClickOK(rows);
        }
    }

    workCenterGridClickCancel() {
        this.clearFields();
        if (parentScope.workCenterFindFormClickCancel) {
            parentScope.workCenterFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.workCenterRowData = {};
    }
}

export function openWorkCenterFindForm(pageScope, multiple) {
    wcffc.multi = multiple ? true : false;
    wcffc.initialize();
    angular.element('#workCenterFormQuery').modal('show');
    angular.element('#workCenterFormQueryTab').trigger('click');
    parentScope = pageScope;
}

export default WorkCenterFindFormController;