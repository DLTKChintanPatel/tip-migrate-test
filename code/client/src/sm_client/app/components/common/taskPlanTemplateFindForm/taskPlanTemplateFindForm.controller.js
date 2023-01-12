// LINT_TAG 1AA4A317C64528E6879C28EC7385711DAF6FFC044108E0ABF0404E22FF57D0DB
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';

var parentScope = {};
var multiSelect = false;
var self = null;

class TaskPlanTemplateFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'taskPlanTemplateFindForm';
        this.dataService = dataService;
        this.taskPlanTemplateUpperListGridContainer = 'taskPlanTemplateUpperListGridContainer';
        this.taskPlanTemplateLowerListGridContainer = 'taskPlanTemplateLowerListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        self = this;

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

        this.initialize();
    }

    initialize() {
        $('#taskPlanTemplateQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#taskPlanTemplateQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#taskPlanTemplateQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#taskPlanTemplateQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.taskPlanTemplateMRUValues = this.dataService.getMRUList("taskPlanTemplateMRU");
    }

    findTaskPlanTemplate() {
        document.getElementById('findTaskPlanTemplateQueryResultTab').click();
        if (this.findForm.taskPlanTemplate) {
            this.dataService.addMRUEntry("taskPlanTemplateMRU", this.findForm.taskPlanTemplate);
        }

        this.taskPlanTemplateListGridData = [];
        let params = {
            "templateName": this.findForm.templateName || null,
            "templateDesc": this.findForm.templateDesc || null,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      'A',
            "appliesToDM":  this.findForm.appliesToDm != null ? (this.findForm.appliesToDm ? "T" : "F") : this.findForm.appliesToDm,
            "appliesToAPQ": this.findForm.appliesToApq != null ? (this.findForm.appliesToApq ? "T" : "F") : this.findForm.appliesToApq,
            "appliesToCM":  this.findForm.appliesToCm != null ? (this.findForm.appliesToCm ? "T" : "F") : this.findForm.appliesToCm
        };

        this.dataService.getGTaskPlanTemplates(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessTaskPlanTempFindForm').modal('show');
            } else {
                this.taskPlanTemplateListGridData = [];
                for (let template of data.data.taskPlanTemplates) {
                    let entry = template.gtaskPlanTemplateUpper;
                    entry.templateLower = template.gtaskPlanTemplateLower;
                    this.taskPlanTemplateListGridData.push(entry);
                }
            }
        });
    }

    getTaskPlanTemplateUpperListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getTaskPlanTemplateUpperListGridColumns(this.vari[0]);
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
                getGridInstance( this.taskPlanTemplateUpperListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.taskPlanTemplateUpperListGridContainer ).option( 'selection.mode', 'single' );
            }
            // var dataGrid = getGridInstance(this.taskPlanTemplateUpperListGridContainer);
            // var keys = dataGrid.getSelectedRowKeys();
            // if (keys.length == 0) {
            //     e.component.selectRowsByIndexes(0);
            // }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length === 1) {
                this.taskPlanTemplateLowerListGridData = e.selectedRowsData[0].templateLower;
            } else {
                this.taskPlanTemplateLowerListGridData = [];
            }
            getGridInstance('taskPlanTemplateLowerListGridContainer').refresh();
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.taskPlanTemplateGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getTaskPlanTemplateLowerListGridColumns(this.vari[0]);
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
        };
        return gridConfig;
    }

    getTaskPlanTemplateUpperListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   lang.TASK_PLAN_TEMPLATE
            },
            {
                "alignment": 'center',
                "dataField": 'templateDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    getTaskPlanTemplateLowerListGridColumns(lang) {
        this.columns = [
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
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'assignTo',
                "caption":   lang.ASSIGNED_TO
            }
        ];

        return this.columns;
    }

    taskPlanTemplateGridClickOK() {
        let rows = getGridInstance(this.taskPlanTemplateUpperListGridContainer).getSelectedRowsData();
        parentScope.taskPlanTemplateFindFormGridClickOK(rows);
        angular.element('#taskPlanTemplateQuery').modal('hide');
    }

    taskPlanTemplateGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        self.findForm.appliesToDm = undefined;
        self.findForm.appliesToApq = undefined;
        self.findForm.appliesToCm = undefined;
        switch (self.appliesTo) {
            case "DM":
                self.findForm.appliesToDm = true;
                self.disableAppliesToDm = true;
                break;
            case "APQ":
                self.findForm.appliesToApq = true;
                self.disableAppliesToApq = true;
                break;
            case "CM":
                self.findForm.appliesToCm = true;
                self.disableAppliesToCm = true;
                break;
        }
        this.taskPlanTemplateListGridData = [];
    }

    setup() {
        this.taskPlanTemplateUpperListGridData = [];
        this.taskPlanTemplateLowerListGridData = [];
        this.taskPlanTemplateUpperListGridConfig = this.getTaskPlanTemplateUpperListGridConfig();
        this.taskPlanTemplateLowerListGridConfig = this.getTaskPlanTemplateLowerListGridConfig();
        this.clearFields();
    }
}

export function openTaskPlanTemplateFindForm(pageScope, selectMultiple, appliesTo) {
    multiSelect = selectMultiple;
    angular.element('#taskPlanTemplateQuery').modal('show');
    angular.element('#taskPlanTemplateQueryTab').trigger('click');
    parentScope = pageScope;
    self.appliesTo = appliesTo;
    self.setup();
}

export default TaskPlanTemplateFindFormController;
