// LINT_TAG 6EBB9119FB8E4B012CA99FBD47FB442C5F9530EB63270D058836A46E8489FAEF
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';

var parentScope = {};
var multiSelect = false;
var self = null;

class TaskPlanTemplateFindFormController {
    constructor($state, $timeout, dataService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'taskPlanTemplateFindForm';
        this.dataService = dataService;
        this.taskPlanTemplateUpperListGridContainer = 'taskPlanTemplateUpperListGridContainer';
        this.taskPlanTemplateLowerListGridContainer = 'taskPlanTemplateLowerListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        self = this;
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
        this.taskPlanTemplateUpperListGridConfig = this.getTaskPlanTemplateUpperListGridConfig();
        this.taskPlanTemplateUpperListGridData = [];
        this.taskPlanTemplateLowerListGridConfig = this.getTaskPlanTemplateLowerListGridConfig();
        this.taskPlanTemplateLowerListGridData = [];
        this.findForm = {};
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
            "appliesToApq": this.findForm.appliesToApq != null ? (this.findForm.appliesToApq ? "T" : "F") : this.findForm.appliesToApq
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
            if (gridDoubleClick(e)) {
                this.timeout(() => {
                    this.taskPlanTemplateGridClickOK();
                }, 0);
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
        this.taskPlanTemplateListGridData = [];
    }

    setupAppliesToCheckBoxes() {
        self.findForm.appliesToDm = null;
        self.findForm.appliesToApq = null;
        switch (self.appliesTo) {
            case "DM":
                self.findForm.appliesToDm = true;
                self.disableAppliesToDM = true;
                break;
            case "APQ":
                self.findForm.appliesToApq = true;
                self.disableAppliesToApq = true;
                break;
        }
    }
}

export function openTaskPlanTemplateFindForm(pageScope, selectMultiple) {
    multiSelect = selectMultiple;
    angular.element('#taskPlanTemplateQuery').modal('show');
    angular.element('#taskPlanTemplateQueryTab').trigger('click');
    parentScope = pageScope;
    self.setupAppliesToCheckBoxes();
}

export default TaskPlanTemplateFindFormController;
