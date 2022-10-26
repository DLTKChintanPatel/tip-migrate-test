// LINT_TAG 49D60DD35BD14D389A9DFA513FEC081B29393D0E4C0A76CD70499EAE69B8CDA0
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";
//possible module types (RI, IP, GT, AM, SN, TM, NC, CA)
var multipleSelect = false;

class SkillLevelFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'skillLevelFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.skillLevelListGridContainer = 'skillLevelListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#skillLevelQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#skillLevelQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#skillLevelQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#skillLevelQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.skillLevelListGridConfig = this.getSkillLevelListGridConfig();
        this.skillLevelListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findSkillLevel() {
        angular.element('#skillLevelListTab').trigger('click');

        this.skillLevelListGridData = [];
        let params = {
            "skillLevel":       this.findForm.skillLevel,
            "skillDesc":        this.findForm.skillDesc,
            "trainingTypeCode": this.findForm.trainingTypeCode,
            "trainingType":     this.findForm.trainingType,
            "skillClass":       this.findForm.skillClass,
            "moduleType":       moduleType,
            "businessUnit":     this.userData.businessUnit
        };

        this.dataService.findSkillLevelList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.skillLevelListGridData = data.data.skillLevelList;
            }
        });
    }

    getSkillLevelListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillLevelListGridColumns(this.vari[0]);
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
                getGridInstance(this.skillLevelListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.skillLevelListGridContainer).option('selection.mode', 'single');
            }

            var dataGrid = getGridInstance(this.skillLevelListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                if (!multipleSelect) {
                    this.skillLevelRowData = e.component.getSelectedRowsData(0)[0];
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!multipleSelect) {
                    this.skillLevelRowData = e.data;
                }
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.skillLevelGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getSkillLevelListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL,
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   lang.APPLIES_TO_AM,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   lang.APPLIES_TO_CA,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToGt',
                "caption":   lang.APPLIES_TO_GT,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   lang.APPLIES_TO_IP,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToNc',
                "caption":   lang.APPLIES_TO_NC,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   lang.APPLIES_TO_RI,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSn',
                "caption":   lang.APPLIES_TO_SN,
            },
            {
                "alignment": 'center',
                "dataField": 'trainingTypeCode',
                "caption":   lang.TRAINING_TYPE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'trainingType',
                "caption":   lang.TRAINING_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'skillClass',
                "caption":   lang.SKILL_CLASSIFICATION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    skillLevelGridClickOK() {
        if (!multipleSelect) {
            parentScope.skillLevelFindFormGridClickOK(this.skillLevelRowData);
        } else {
            let dataGrid = getGridInstance( this.skillLevelListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            parentScope.skillLevelFindFormGridMutipleClickOK(selectedRows);
        }

        angular.element("#skillLevelQuery").modal("hide");
    }

    skillLevelGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.skillLevelRowData = {};
    }
}

export function openSkillLevelFindForm(pageScope, type, selectionModeMultiple) {
    angular.element('#skillLevelQueryTab').trigger('click');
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

export default SkillLevelFindFormController;