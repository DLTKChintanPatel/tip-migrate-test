// LINT_TAG 7E8E101C02EA77ACF7CE3D26265A515F5611EA8A1F978C4707F8AEA01C8E41E2
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { getDefaultHtmlEditorConfig } from '../../components.controller';
var parentScope = {};
var childScope = {};
var multiSelect = false;
//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class DmTaskCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'dmTaskCodeFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.taskCodeListGridContainer = 'taskCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        childScope = this;
        this.initialize();

        $scope.checkBoxToggled = function (e) {
            $log.info(e);
            if (e.value == undefined) {
                /**
                 * Return - in this case, else we get into a loop
                 *  and go out of stack.
                 */
                return;
            }
            if (e.previousValue) {
                /** Handles the case when the previous value is true */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };

        this.taskCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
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
        $('#dmTaskCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#dmTaskCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#dmTaskCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#dmTaskCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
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

    findDmTaskCodes() {
        angular.element('#fndDmTaskCoResult').trigger('click');
        this.taskCodeListGridData = [];
        let params = {
            "taskCode":     this.findForm.dmTaskCode,
            "taskDesc":     this.findForm.taskDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit,
            "header":       this.findForm.header == false ? 'F' : (this.findForm.header == true ? 'T' : null),
            "appliesToDM":  this.findForm.appliesToDM == false ? 'F' : (this.findForm.appliesToDM == true ? 'T' : null),
            "appliesToAPQ": this.findForm.appliesToAPQ == false ? 'F' : (this.findForm.appliesToAPQ == true ? 'T' : null),
            "appliesToCM":  this.findForm.appliesToCM == false ? 'F' : (this.findForm.appliesToCM == true ? 'T' : null),
        };
        this.dataService.getMDTaskCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#taskCodeQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.taskCodeListGridData = data.data.dmTaskCodeList;
                this.isOKDisabled = (!this.taskCodeListGridData || (this.taskCodeListGridData.length == 0));
                this.taskCodeListGridConfig = this.getTaskCodeListGridConfig();
            }
        });
    }

    getTaskCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        let columns = this.getTaskCodeListGridColumns(this.vari[0]);
        columns = this.filterGridColumns(columns);
        gridConfig['columns'] = columns;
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
                this.getTaskCodeNotesData(this.taskCodeRowData);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getTaskCodeNotesData(e.data);
                this.taskCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickDmTaskCodeOkFunction();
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
                "dataField": 'appliesToDM',
                "caption":   lang.APPLIES_TO_DM
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAPQ',
                "caption":   lang.APPLIES_TO_APQ
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCM',
                "caption":   lang.APPLIES_TO_CM
            },
            {
                "alignment":          'center',
                "dataField":          'header',
                "caption":            lang.HEADER,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.header == 'T') ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'taskPlanCompletion',
                "caption":   lang.TASK_COMPLETION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    filterGridColumns(columns) {
        let activeModuleColumn = '';
        let columnsToDelete = [
            'appliesToDM',
            'appliesToAPQ',
            'appliesToCM',
        ];

        if (this.fromDmModule) {
            activeModuleColumn = 'appliesToDM';
        } else if (this.fromAPQModule) {
            activeModuleColumn = 'appliesToAPQ';
        } else if (this.fromCmModule) {
            activeModuleColumn = 'appliesToCM';
            columnsToDelete.push('header');
        }

        columnsToDelete.forEach(column => {
            if (column == activeModuleColumn) {
                return;
            }
            let index = columns.findIndex(item => item.dataField == column);
            if (index > -1) {
                columns.splice(index, 1);
            }
        });

        return columns;
    }

    clickDmTaskCodeOkFunction() {
        let dataGrid = getGridInstance(this.taskCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.dmTaskCodeFindFormGridClickOK(selectedRows);
    }

    getTaskCodeNotesData(data) {
        if (data) {
            this.taskCodeAttachSettings.attachmentGrp = data.attachGrpTaskPlan;
            this.taskCodeAttachSettings.businessUnit = data.businessUnit;
            this.dmTaskCodeNotes = data.stringTaskPlanMtsn;
        }
    }

    updateText() {
        if (this.taskCodeDataEdited == false) {
            this.selectedTaskCodeCopy = angular.copy(this.taskCodeRowData);
        }
        this.taskCodeRowData.stringTaskPlanMtsn = this.dmTaskCodeNotes;
        this.taskCodeRowData.textEdited = true;
        this.taskCodeDataEdited = true;
    }

    saveAttachments(grp) {
        if (this.taskCodeDataEdited == false) {
            this.selectedTaskCodeCopy = angular.copy(this.taskCodeRowData);
        }
        this.taskCodeRowData.attachGrpTaskPlan = grp;
        this.taskCodeDataEdited = true;
    }

    taskCodeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.taskCodeRowData = {};
        if (this.fromDmModule) {
            this.findForm.appliesToDM = true;
        } else if (this.fromAPQModule) {
            this.findForm.appliesToAPQ = true;
        } else if (this.fromCmModule) {
            this.findForm.appliesToCM = true;
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateText();
                }
            });
        };
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.dmTaskCodeNotes',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export function openDmTaskCodeFindForm(pageScope, selectionModeMultiple, fromModule) {
    angular.element('#taskCodeQuery').trigger('click');

    parentScope = pageScope;

    if (selectionModeMultiple) {
        multiSelect = true;
        childScope.modalHeader = childScope.vari[0].PLEASE_SELECT_TASK_CODES;
    } else {
        multiSelect = false;
        childScope.modalHeader = childScope.vari[0].FIND_TASK_CODE;
    }
    if (fromModule == 'DM') {
        childScope.fromDmModule = true;
        childScope.findForm.appliesToDM = true;
    } else if (fromModule == 'APQ') {
        childScope.fromAPQModule = true;
        childScope.findForm.appliesToAPQ = true;
    }  else if (fromModule == 'CM') {
        childScope.fromCmModule = true;
        childScope.findForm.appliesToCM = true;
    }
    angular.element('#fndDmTaskCodeQuery').trigger('click');
}

export default DmTaskCodeFindFormController;
