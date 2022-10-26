// LINT_TAG A81D9CD843917DD75EACF295FFF63B970EF73F486A400B65936CED0443884ADC
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";

class InspectionSkillLevelFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'inspectionSkillLevelFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.skillLevelListGridContainer = 'skillLevelListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#inspSkillLevelQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#inspSkillLevelQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#inspSkillLevelQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#inspSkillLevelQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.skillLevelListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findInspSkillLevel() {
        angular.element('#inspSkillResult').trigger('click');
        this.skillLevelListGridData = [];
        this.skillLevelListGridConfig = this.getSkillLevelListGridConfig();
        let params = {
            "skillLevel":       this.findForm.skillLevel ? this.findForm.skillLevel.toUpperCase() : "",
            "skillDesc":        this.findForm.skillDesc,
            "trainingType":     this.findForm.trainingType,
            "trainingTypeCode": this.findForm.trainingTypeCode,
            "skillClass":       this.findForm.skillClass,
            "businessUnit":     this.userData.businessUnit,
        };
        this.dataService.getInspectionSkillLevelList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#inspSkillLevelQuery').modal('hide');
                angular.element('#warningMessage').modal('show');
            } else {
                if (data.data.gInspSkillLevel) {
                    this.skillLevelListGridData = data.data.gInspSkillLevel;
                } else {
                    this.skillLevelListGridData = [];
                }
                if (!this.skillLevelListGridData || !(this.skillLevelListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getSkillLevelListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillLevelListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['selection'] = { "mode": "multiple" };
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.skillLevelListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.skillLevelRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.skillLevelRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickSkillLevelOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getSkillLevelListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAm',
                "caption":            lang.APPLIES_TO_AM,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToAm == 'T' || data.appliesToAm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRi',
                "caption":            lang.APPLIES_TO_RI,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            lang.APPLIES_TO_CA,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToGt',
                "caption":            lang.APPLIES_TO_GT,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToGt == 'T' || data.appliesToGt == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            lang.APPLIES_TO_SN,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'trainingType',
                "caption":   lang.TRAINING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'trainingTypeCode',
                "caption":   lang.TRAINING_TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'skillClass',
                "caption":   lang.SKILL_CLASSIFICATION
            },

        ];
        return columns;
    }

    clickSkillLevelOkFunction() {
        let dataGrid = getGridInstance(this.skillLevelListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.inspSkillLevelFindFormGridClickOK(selectedRows);
    }

    skillLevelGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.skillLevelRowData = {};
    }
}

export function openInspectionSkillLevelFindForm(pageScope, type) {
    angular.element('#inspSkillLevelQuery').modal("show");
    parentScope = pageScope;
    moduleType = type;
    angular.element('#inspSkillQuery').trigger('click');
}

export default InspectionSkillLevelFindFormController;