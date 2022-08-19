// LINT_TAG 7DDC50E2CCDE4906E3056845112F411BF5602C39B972F00ED7AAA6E86ACB058A
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";
//possible module types (RI, IP, GT, AM, SN, TM, NC, CA)
var multipleSelect = false;

class SkillClassificationFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'skillClassificationFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.skillClassificationListGridContainer = 'skillClassificationListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#skillClassificationQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#skillClassificationQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#skillClassificationQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#skillClassificationQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.skillClassificationListGridConfig = this.getSkillClassificationListGridConfig();
        this.skillClassificationListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findSkillClassification() {
        angular.element('#skillClassificationListTab').trigger('click');

        this.skillClassificationListGridData = [];
        let params = {
            "skillClass":     this.findForm.skillClass,
            "skillClassDesc": this.findForm.skillClassDesc,
            "businessUnit":   this.userData.businessUnit
        };

        this.dataService.getTmSkillClassificationList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.skillClassificationListGridData = data.data.skillClassificationList;
            }
        });
    }

    getSkillClassificationListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillClassificationListGridColumns(this.vari[0]);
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
            if (multipleSelect) {
                getGridInstance(this.skillClassificationListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.skillClassificationListGridContainer).option('selection.mode', 'single');
            }

            var dataGrid = getGridInstance(this.skillClassificationListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                if (!multipleSelect) {
                    this.skillClassificationRowData = e.component.getSelectedRowsData(0)[0];
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!multipleSelect) {
                    this.skillClassificationRowData = e.data;
                }
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.skillClassificationGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getSkillClassificationListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'skillClass',
                "caption":   lang.SKILL_CLASSIFICATION,
            },
            {
                "alignment": 'center',
                "dataField": 'skillClassDesc',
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

    skillClassificationGridClickOK() {
        if (!multipleSelect) {
            parentScope.skillClassificationFindFormGridClickOK(this.skillClassificationRowData);
        } else {
            let dataGrid = getGridInstance( this.skillClassificationListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.skillClassificationFindFormGridMutipleClickOK(selectedRows);
        }

        angular.element("#skillClassificationQuery").modal("hide");
    }

    skillClassificationGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.skillClassificationRowData = {};
    }
}

export function openSkillClassificationFindForm(pageScope, type, selectionModeMultiple) {
    angular.element('#skillClassificationQueryTab').trigger('click');
    parentScope = pageScope;
    moduleType = type;
    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multipleSelect = true;
        } else {
            multipleSelect = false;
        }
    } else {
        multipleSelect = false;
    }
}

export default SkillClassificationFindFormController;