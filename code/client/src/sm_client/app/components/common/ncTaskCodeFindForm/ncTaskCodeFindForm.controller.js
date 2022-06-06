// LINT_TAG 98D873A27586D3A4FC89D5E9A9DA1D240083AD804B6DF507CEA2EA9FFA061F11
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;
//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class NcTaskCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'ncTaskCodeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.taskCodeListGridContainer = 'taskCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();

        this.taskCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.taskCodeAttachSettings);
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars ( settings ) {
        let userData = this.userData;
        settings.canInsertAttachment = ( userData.businessUnitObj.attachmentInsert == "T" );
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = ( userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T" );
        settings.canShowProprietary = ( userData.businessUnitObj.proprietaryAttachments == "T" );
        settings.businessUnit = userData.businessUnit;
    }

    initialize() {
        $('#taskCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#taskCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#taskCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#taskCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.taskCodeListGridConfig = this.getTaskCodeListGridConfig();
        this.taskCodeListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findTaskCodes() {
        angular.element('#fndTaskCoResult').trigger('click');
        this.taskCodeListGridData = [];
        let params = {
            "taskCode":     this.findForm.taskCode,
            "taskDesc":     this.findForm.taskDesc,
            "businessUnit": this.userData.businessUnit,
            "skillLevel":   this.findForm.skillLevel
        };
        this.dataService.findTaskCodeList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#taskCodeQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.taskCodeListGridData = data.data.taskCodeList;
                this.isOKDisabled = (!this.taskCodeListGridData || (this.taskCodeListGridData.length == 0));
            }
        });
    }

    getTaskCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getTaskCodeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.taskCodeListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.taskCodeListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.taskCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.taskCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getTaskCodeNotesData(e.data);
                this.taskCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickNcTaskCodeOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getTaskCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clickNcTaskCodeOkFunction() {
        let dataGrid = getGridInstance(this.taskCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.ncTaskCodeFindFormGridClickOK(selectedRows);
    }

    getTaskCodeNotesData(data) {
        this.taskCodeAttachSettings.attachmentGrp = data.attachGrpTaskPlan;
        this.taskCodeAttachSettings.businessUnit = data.businessUnit;
        this.ncTaskCodeNotes = data.memoText;
    }

    updateText() {
        if (this.taskCodeDataEdited == false) {
            this.selectedTaskCodeCopy = angular.copy(this.selectedTaskCode);
        }
        this.selectedTaskCode.memoText = this.ncTaskCodeNotes;
        this.selectedTaskCode.textEdited = true;
        this.taskCodeDataEdited = true;
    }

    saveAttachments(grp) {
        if (this.taskCodeDataEdited == false) {
            this.selectedTaskCodeCopy = angular.copy(this.selectedTaskCode);
        }
        this.selectedTaskCode.attachGrpTaskPlan = grp;
        this.taskCodeDataEdited = true;
    }

    taskCodeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.taskCodeRowData = {};
    }
}

export function openNcTaskCodeFindForm(pageScope, selectionModeMultiple) {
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

    angular.element('#fndtaskCodeQuery').trigger('click');
}

export default NcTaskCodeFindFormController;