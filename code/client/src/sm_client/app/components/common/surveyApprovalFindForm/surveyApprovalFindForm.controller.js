// LINT_TAG F2A8E4C929BB3B02B1543C4C9E85531FF1BCFD5DC31082C98BD8435C81F590AB
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;

class SurveyApprovalFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'surveyApprovalFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.surveyApprovalListGridContainer = 'surveyApprovalListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#surveyApprovalQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#surveyApprovalQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#surveyApprovalQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#surveyApprovalQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.surveyApprovalListGridConfig = this.getSurveyApprovalListGridConfig();
        this.surveyApprovalListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findSurveyApproval() {
        angular.element('#surveyApprovalListTab').trigger('click');

        this.surveyApprovalListGridData = [];
        let params = {
            "appClass":       this.findForm.surveyApproval,
            "appDescription": this.findForm.description,
            "businessUnit":   this.userData.businessUnit
        };

        this.dataService.findSurveyApprovalList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.surveyApprovalListGridData = data.data.surveyApprovalList;
            }
        });
    }

    getSurveyApprovalListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSurveyApprovalListGridColumns(this.vari[0]);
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
                getGridInstance( this.surveyApprovalListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.surveyApprovalListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.surveyApprovalListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.surveyApprovalRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.surveyApprovalRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.surveyApprovalGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getSurveyApprovalListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'appClass',
                "caption":   lang.SURVEY_APPROVAL_CLASS,
            },
            {
                "alignment": 'center',
                "dataField": 'appDescription',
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

    surveyApprovalGridClickOK() {
        if (!multiSelect) {
            parentScope.surveyApprovalFindFormGridClickOK(this.surveyApprovalRowData);
        } else {
            let getSelectedRowsData = gridGetSelectedRowKeys(this.surveyApprovalListGridContainer);
            parentScope.surveyApprovalFindFormGridMutipleClickOK(getSelectedRowsData);
        }
        angular.element('#surveyApprovalQuery').modal('hide');
    }

    surveyApprovalGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.surveyApprovalRowData = {};
    }
}

export function openSurveyApprovalFindForm(pageScope, selectionModeMultiple) {
    angular.element('#surveyApprovalQueryTab').trigger('click');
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

export default SurveyApprovalFindFormController;