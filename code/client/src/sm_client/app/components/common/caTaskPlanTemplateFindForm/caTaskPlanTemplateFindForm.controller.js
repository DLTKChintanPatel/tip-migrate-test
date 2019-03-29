// LINT_TAG E9747449F5515E4F986D0311D196A6A197D939C94372C9E9148485B5E3FFDC67
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class CaTaskPlanTemplateFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.$state = $state
        this.name = 'caTaskPlanTemplateFindForm';
        this.dataService = dataService
        this.caTaskPlanTemplateUpperListGridContainer = 'caTaskPlanTemplateUpperListGridContainer'
        this.caTaskPlanTemplateLowerListGridContainer = 'caTaskPlanTemplateLowerListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.initialize();
    }
    
    initialize(){
        this.caTaskPlanTemplateUpperListGridConfig = this.getCaTaskPlanTemplateUpperListGridConfig();
        this.caTaskPlanTemplateUpperListGridData = [];
        this.caTaskPlanTemplateLowerListGridConfig = this.getCaTaskPlanTemplateLowerListGridConfig();
        this.caTaskPlanTemplateLowerListGridData = [];
        this.findForm = {};
        this.caTaskPlanTemplateMRUValues = this.dataService.getMRUList("caTaskPlanTemplateMRU");
    }

    findCaTaskPlanTemplate(){
        document.getElementById('findCaTaskPlanTemplateQueryResultTab').click();
        if(this.findForm.caTaskPlanTemplate) {
            this.dataService.addMRUEntry("caTaskPlanTemplateMRU", this.findForm.caTaskPlanTemplate);
        }

        this.caTaskPlanTemplateListGridData = [];
        let params = {
            templateName: this.findForm.templateName || null,
            templateDesc: this.findForm.templateDesc || null,
            businessUnit: this.userData.businessUnit,
            RStatus: 'A'
        };

        this.dataService.getCaTaskPlanTemplateList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#warningMessCaFindForm').modal('show');
            }
            else{
                this.caTaskPlanTemplateListGridData = [];
                for(let template of data.data.taskPlanTemplates) {
                    let entry = template.taskPlanTemplateUpper;
                    entry.templateLower = template.taskPlanTemplateLower;
                    this.caTaskPlanTemplateListGridData.push(entry);
                }
            }
        });
    }

    getCaTaskPlanTemplateUpperListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCaTaskPlanTemplateUpperListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        };
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e);
            // if ( multiSelect ) {
            //     getGridInstance( this.caTaskPlanTemplateUpperListGridContainer ).option( 'selection.mode', 'multiple' );
            // } else {
            //     getGridInstance( this.caTaskPlanTemplateUpperListGridContainer ).option( 'selection.mode', 'single' );
            // }
            // var dataGrid = getGridInstance(this.caTaskPlanTemplateUpperListGridContainer);
            // var keys = dataGrid.getSelectedRowKeys();
            // if (keys.length == 0) {
            //     e.component.selectRowsByIndexes(0);
            // }     
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info( 'onSelectionChanged', e );
            if(e.selectedRowsData.length === 1) {
                this.caTaskPlanTemplateLowerListGridData = e.selectedRowsData[0].templateLower;
            } else {
                this.caTaskPlanTemplateLowerListGridData = [];
            }
            getGridInstance('caTaskPlanTemplateLowerListGridContainer').refresh();
        };
        return gridConfig; 
    }

    getCaTaskPlanTemplateLowerListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCaTaskPlanTemplateLowerListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        };
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e);
            // if ( multiSelect ) {
            //     getGridInstance( this.caTaskPlanTemplateLowerListGridContainer ).option( 'selection.mode', 'multiple' );
            // } else {
            //     getGridInstance( this.caTaskPlanTemplateLowerListGridContainer ).option( 'selection.mode', 'single' );
            // }
            // var dataGrid = getGridInstance(this.caTaskPlanTemplateLowerListGridContainer);
            // var keys = dataGrid.getSelectedRowKeys();
            // if (keys.length == 0) {
            //     e.component.selectRowsByIndexes(0);
            // }     
        };
        return gridConfig; 
    }

    getCaTaskPlanTemplateUpperListGridColumns(lang){
        this.columns = [
            {
                alignment: 'center',
                dataField: 'templateName',
                caption: lang.TASK_PLAN_TEMPLATE
            },
            {
                alignment: 'center',
                dataField: 'templateDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    getCaTaskPlanTemplateLowerListGridColumns(lang){
        this.columns = [
            {
                alignment: 'center',
                dataField: 'correctCode',
                caption: lang.CORRECTIVE_ACTION_CODE
            },
            {
                alignment: 'center',
                dataField: 'correctDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'taskSequence',
                caption: lang.TASK_SEQUENCE
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: 'date',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'assignedTo',
                caption: lang.ASSIGNED_TO
            }
        ];

        return this.columns;
    }

    caTaskPlanTemplateGridClickOK(){
        let rows = getGridInstance(this.caTaskPlanTemplateUpperListGridContainer).getSelectedRowsData();
        if(multiSelect) {
            parentScope.caTaskPlanTemplateFindFormGridMutipleClickOK(rows);
        } else {
            parentScope.caTaskPlanTemplateFindFormGridClickOK(rows[0]);
        }
    }

    caTaskPlanTemplateGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm = {};
        this.caTaskPlanTemplateListGridData = [];
    }
}

export function openCaTaskPlanTemplateFindForm(pageScope, selectMultiple){
    multiSelect = selectMultiple;
    angular.element('#caTaskPlanTemplateQuery').modal('show');
    angular.element('#caTaskPlanTemplateQueryTab').trigger('click');
    parentScope = pageScope;
}

export default CaTaskPlanTemplateFindFormController;
