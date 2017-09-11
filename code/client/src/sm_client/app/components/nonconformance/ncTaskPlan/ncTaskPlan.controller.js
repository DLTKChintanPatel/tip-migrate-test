'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll} from '../../grid/grid.controller';

class NcTaskPlanController extends NonconformanceController {
    constructor(ncTaskPlanService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location) {
        super('ncTaskPlan', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $location);
        
        this.fromState = $stateParams.fromState;
        this.ncTaskPlanService = ncTaskPlanService;
        this.ncTaskPlanGridContainer = 'ncTaskPlanGridContainer';
        this.ncTaskCodesGridContainer = 'ncTaskCodesGridContainer';
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';
        this.gridCanEdit = true;
        this.canCompleteReopen = true;
        this.userData = this.dataService.getUser().getUserData();
        // this.canAddFollowupComments = true;
        this.currentLetter = $stateParams.currentLetter;
        this.activate();
    }
    
    activate() {
        super.activate();
        this.ncDomainData = this.domain.getNcData();
        this.ncPwadmin = this.ncDomainData.ncPwadminObject;
        this.ncType = this.ncDomainData.ncTypeObject
        this.ncRecord = this.ncDomainData.ncRecord;
        this.letterList = [];
        for(var i = 0; i<this.ncDomainData.nclines.length; i++){
            this.letterList.push({
                letter: this.ncDomainData.nclines[i].ncLetter
            })
        }
        this.ncTaskPlanGridConfig = this.getTaskPlanGridConfig(this);
        this.initAttachmentBars();
        this.loadTaskPlanGrid();
        this.applyEditCapabilities();
    }

    initAttachmentBars() {
        this.dispoTaskInsAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.resultsAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.ncTaskPlanCodeAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.ncTaskTemplateCodeAttachSettings ={
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        }
        this.setupAttachBars(this.dispoTaskInsAttachSettings);
        this.setupAttachBars(this.resultsAttachSettings);
        this.setupAttachBars(this.ncTaskPlanCodeAttachSettings);
        this.setupAttachBars(this.ncTaskTemplateCodeAttachSettings);
    }

    getTaskPlanGridConfig(self){
            let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
            gridConfig['columns'] = this.ncTaskPlanService.getTaskPlanGridColumns(this.vari[0], self);
            gridConfig['editing'] =  {
                mode: 'cell'
            }
            gridConfig['bindingOptions'] =  {
                dataSource: 'vm.results',
                'editing.allowUpdating': 'vm.gridcanedit',  
                'editing.allowAdding': false, 
            }
            // if(this.caPwadmin.allowTaskPlanSequence === "T"){
            //     gridConfig.bindingOptions['editing.allowDeleting'] = 'vm.gridcanedit';
            // }
            gridConfig['selection'] = {
                mode: "multiple"
            }
            // gridConfig['scrolling'] = {
            //     mode: 'virtual',
            //     showScrollbar: 'always'
            // }
            // gridConfig['height'] = 500;
            gridConfig['paging'] = {
                pageSize: 5
            }
            gridConfig['customizeColumns'] = (columns) => {
			$.each(columns, function(index, col) {
                    if(self.ncDomainData.ncTypeObject.consolidateTaskPlan === 'T' && self.ncRecord.ncStatus === 'WCA'){
                        if (col.dataField === 'ncLetter') {
                            col.lookup = {
                                dataSource: self.letterList,
                                valueExpr: 'letter',
                                displayExpr: 'letter'
                            }
                        }	
                    }  
                }); 
		    }
            gridConfig['onContentReady'] = (e) => {    
                $log.info('onContentReady', e);
                var dataGrid = getGridInstance(this.ncTaskPlanGridContainer);
                var keys = dataGrid.getSelectedRowKeys();
                if(keys.length == 0){
                    e.component.selectRowsByIndexes(0);
                    this.ncRowData = e.component.getSelectedRowsData(0)[0];
                }
                if(this.ncPwadmin.allowTaskPlanSequence === "T"){
                    this.initDragging(e.element, this); 
                }        
            }
            gridConfig['onEditingStart'] = (e) => {
                $log.info('onEditingStart', e);  
                let currentRow = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, e.key);
                if(this.selectedRowIndex !== currentRow){
                    gridSelectRows(this.ncTaskPlanGridContainer, e.key, false);
                }
                // if(this.caPwadmin.allowTaskPlanSequence === "F"){
                //     e.component.columnOption("taskSequence", "allowEditing", false);
                // }
            }
            gridConfig['onSelectionChanged'] = (e) => {    
                $log.info('onSelectionChanged', e);
                //On grid data update this event is getting fired with null selected data 
                if(e.selectedRowsData.length > 0){
                    let currentRow = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, e.selectedRowsData[0]);
                    if((this.selectedRowIndex !== currentRow) && (currentRow != -1)){
                        gridSaveEditData(this.ncTaskPlanGridContainer);
                        this.saveTaskPlans(true);
                    }
                }
                if(e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0){
                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                }
            }
            gridConfig['onRowRemoved'] = (e) => {
                $log.info('onRowRemoved', e);    
                gridSaveEditData(this.ncTaskPlanGridContainer);
                this.saveTaskPlans(true);        
            }
            gridConfig['forceIsoDateParsing'] = false;
            gridConfig['onRowPrepared'] = (e) => {
                $log.info('rowPrepared', e);
                if (e.rowType != 'data')
                    return;
                e.rowElement.addClass('myRow').data('keyValue', e.key);
            }
            gridConfig['hoverStateEnabled'] = true;
            return gridConfig;   
        }

    loadTaskPlanGrid() {
        let params = {
            businessUnit : this.userData.businessUnit,
            masterBusinessUnit: this.userData.masterBusinessUnit,
            loginId: this.userData.loginId,
            ncsn: this.ncRecord.ncsn,
            fromSQM : "SQM",
            ncLetterList: this.ncType.consolidateTaskPlan === 'T'? null : (this.currentLetter?[this.currentLetter]:null)  //Don't send anything if tasks are consolidated into one letter
        }
        this.ncTaskPlanGridData = this.ncTaskPlanService.ncTaskPlanGridData(params)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message && messageType === 'ERROR') {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    // convert to Boolean from String
                    this.ncTaskPlanGridData = data.taskPlanData;
                    this.store = new DevExpress.data.ArrayStore({
                        key: 'taskSequence',
                        data: this.ncTaskPlanGridData
                    });
                    this.resetRevisionFlag();
                    // if(message && messageType === 'INFO'){
                    //     this.warningMessage = this.vari[0][message];
                    //     angular.element('#warningMess').modal('show');
                    // }
                }
            });
    }

    updateViews() {
        let row = this.getSelectedRow();
        if(row){
            this.updateMemoText(row);
            this.dispoTaskInsAttachSettings.attachmentGrp =   row.attachGrpTaskPlan;
            this.resultsAttachSettings.attachmentGrp =   row.attachGrpResult;
            this.selectedRowIndex = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, row); 
        }
    }

    saveAndNavBack() {
        this.saveTaskPlans().then(data => {
            // this.$state.go('app.correctiveaction.cacausecorrectiveaction', {});
        })
    }
        
    //     cancelAndNavBack() {
    //         this.$state.go('app.correctiveaction.cacausecorrectiveaction', {});
    //     }

    updateMemoText(rowData) {
        let taskPlanTextReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: rowData.taskPlanMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0) {
            this.ncTaskPlanService.getMemoText(taskPlanTextReqDto)
                .then(data => {
                    this.taskPlanText = data.text;
                });
        } else {
            this.taskPlanText = '';
        }

        let resultTextReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: rowData.resultMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0) {
            this.ncTaskPlanService.getMemoText(resultTextReqDto)
                .then(data => {
                    this.resultText = data.text;
                });
        } else {
            this.resultText = '';
        }
        
        let row = this.getSelectedRow();
        if(row != null){
            row.isTaskPlanTextRevised = 'F';
            row.isTaskPlanTextRevised = 'F';
            // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
            // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
        }
    }

    saveTaskPlans(hideLoadPanel, cleanup) {
        $log.info('saveTaskPlans');
        this.dateToString();
        let request = {
            businessUnit: this.userData.businessUnit,
            ncsn: this.ncRecord.ncsn,
            loginId: this.userData.loginId,
            ncTaskPlans: this.ncTaskPlanGridData,
            letters: this.ncType.consolidateTaskPlan === 'T'? null : (this.currentLetter?[this.currentLetter]:null)
        }
        if(cleanup){
            $log.info('cleanup');
            // super.saveAndCleanup(request, cleanup);
        }else{
            return this.ncTaskPlanService.saveNcTaskPlans(request, hideLoadPanel)
                .then(data => {
                    $log.info('Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.ncTaskPlanGridData = data.ncTaskPlans;
                        this.resetRevisionFlag();
                        this.updateViews();
                        this.fillMemoText();
                    }
            });
        }
    }

    // clickComplete() {
    //     let row = this.getSelectedRow();
    //     row.isTaskCompleting = !row.dateVerified? true : false;
    //     row.isTaskReopening = row.dateVerified? true : false;
    //     this.saveTaskPlans();
    // }

    dateToString(){
        /**Convert date object to string before saving */
        for(var i=0; i< this.ncTaskPlanGridData.length; i++){
                /**Check if object is date type 
                 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                * So we need to convert date yyyy/mm/dd strig into date object then convert that date object into mm/dd/yyyy string.
                */
            this.ncTaskPlanGridData[i].dateExtended = this.ncTaskPlanGridData[i].dateExtended instanceof Date? this.dateToFrmtDate(this.ncTaskPlanGridData[i].dateExtended) : this.ncTaskPlanGridData[i].dateExtended? this.dateToFrmtDate(new Date(this.ncTaskPlanGridData[i].dateExtended)) : null;
            this.ncTaskPlanGridData[i].dateActionDue = this.ncTaskPlanGridData[i].dateActionDue instanceof Date? this.dateToFrmtDate(this.ncTaskPlanGridData[i].dateActionDue) : this.ncTaskPlanGridData[i].dateActionDue? this.dateToFrmtDate(new Date(this.ncTaskPlanGridData[i].dateActionDue)) : null;         
        }
    }

    updateTaskPlanText() {
        $log.info('updateTaskPlanText ');
        let row = this.getSelectedRow();
        if(row != null){
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = this.taskPlanText;
        }
    }
    
    updateResultText() {
        $log.info('updateResultText ');
        let row = this.getSelectedRow();
        if(row != null){
            row.isResultTextRevised = 'T';
            row.resultText = this.resultText;
        }
    }

    fillMemoText() {
        let row = this.getSelectedRow();
        if(row != null){ 
            row.taskPlanText = this.taskPlanText;
            row.resultText = this.resultText;
        }
    }

    resetRevisionFlag() {
        for(var i= 0; this.ncTaskPlanGridData && i<this.ncTaskPlanGridData.length; i++){
            this.ncTaskPlanGridData[i].isTaskPlanTextRevised = 'F';
            this.ncTaskPlanGridData[i].isResultTextRevised = 'F';
        }
    }

    saveTaskPlanAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if(row != null){ 
            row.attachGrpTaskPlan = attachmentGrp;
        }
    }

    saveResultAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if(row != null){ 
            row.attachGrpResult = attachmentGrp;
        }
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.ncTaskPlanGridContainer);
        return rows[0];
    }

    //     initDragging($gridElement, self) {
    //         $gridElement.find('.myRow').draggable({
    //             cursor: "move",
    //             helper: 'clone',
    //             start: function(event, ui) {
    //             var $originalRow = $(this),
    //                 $clonedRow = ui.helper;
    //             var $originalRowCells = $originalRow.children(),
    //                 $clonedRowCells = $clonedRow.children();
    //             for (var i = 0; i < $originalRowCells.length; i++)
    //                 $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
    //             $clonedRow
    //             .width($originalRow.width())
    //             .addClass('drag-helper');
    //             }
    //         });
    //         $gridElement.find('.myRow').droppable({
    //             drop: function(event, ui) {
    //                 let draggingRowKey = ui.draggable.data("keyValue");
    //                 let targetRowKey = $(event.target).data("keyValue");
    //                 let draggingIndex = null;
    //                 let targetIndex = null;
    //                 draggingIndex = self.caTaskPlanGridData.indexOf(draggingRowKey);
    //                 targetIndex = self.caTaskPlanGridData.indexOf(targetRowKey);
    //                 let draggingSequence = null;
    //                 let targetSequence = null;
    //                 draggingSequence = draggingRowKey.taskSequence;
    //                 targetSequence = targetRowKey.taskSequence;
    //                 var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
    //                 var moveTo = angular.copy(self.caTaskPlanGridData[targetIndex]);
    //                 for (var dataIndex = 0; dataIndex < self.caTaskPlanGridData.length; dataIndex++) {
    //                     if ((self.caTaskPlanGridData[dataIndex].taskSequence > Math.min(targetSequence, draggingSequence)) && (self.caTaskPlanGridData[dataIndex].taskSequence < Math.max(targetSequence, draggingSequence))) {
    //                         self.caTaskPlanGridData[dataIndex].taskSequence += draggingDirection;
    //                     }
    //                 }
    //                 self.caTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
    //                 self.caTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
    //                 $gridElement.dxDataGrid("instance").refresh();
    //             }
    //         });
    //     }

    applyEditCapabilities() {
        if(this.ncRecord.ncStatus === 'WCA'){
            this.canCompleteReopen = false;
            this.canAddResultsComments = false;
            this.resultsAttachSettings.isViewOnly = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
        }
    }

    deleteTasks() {
        let dataGrid = getGridInstance(this.ncTaskPlanGridContainer);            
        let selectedRows = dataGrid.getSelectedRowsData(0);
        for (var dataIndex = 0; dataIndex < selectedRows.length; dataIndex++) {
            let selectedRowIndex = this.ncTaskPlanGridData.indexOf(selectedRows[dataIndex]);
            this.ncTaskPlanGridData.splice(selectedRowIndex, 1);
        }
        this.saveTaskPlans(true);
    }

    insertTaskByNcTaskCodes() {
        $log.info('insertTask');
        let dataGrid = getGridInstance(this.ncTaskCodesGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        angular.element('#CategoryCodeSelect').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if(row) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for (let dataIndex = 0; dataIndex < this.ncTaskPlanGridData.length; dataIndex++) {
                if ((this.ncTaskPlanGridData[dataIndex].taskSequence > lastSequence)) {
                    this.ncTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        this.insertTask(selectedRows, lastSequence);
    }

    insertTasksUsingTemplate() {
        $log.info('insertTask Template');
        angular.element('#taskPlanTemplateSelect').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        this.insertTask(this.taskPlanTemplateLower, lastSequence);
    }

    insertTask(selectedRows, lastSequence) {
        if(!selectedRows){
            return;
        }

        for(var i=0; i<selectedRows.length; i++) {
            let taskObject = {
                "index": 0,
                "assignTo": null,
                "attachGrpTaskPlan": selectedRows[i].attachGrpTaskPlan,
                "attachGrpResult": 0,
                "businessUnit": this.userData.businessUnit,
                "completedBy": null,
                "dateActionDue": null,
                "dateComplete":null,
                "dateExtended": null,
                "dateInspected": null,
                "dateModified": null,
                "escsn":null,
                "extendedBy": null,
                "inspectedBy": null,
                "inspectComplete":"F",
                "isResultTextRevised":"F",
                "isTaskPlanTextRevised": "F",
                "lastEscLoginid": null,
                "lineNumber":0,
                "ncsn":this.ncRecord.ncsn,
                "ncLetter": this.currentLetter? this.currentLetter : 'A',
                "ncLetterOrd":0,
                "nextEscDate": null,
                "parentTpsn":0,
                "predecessorId": 0,
                "resultMtsn": 0,
                "revision": 1,
                "skillLevel":null,
                "taskCode": selectedRows[i].taskCode,
                "taskComplete":"F",
                "taskDesc":selectedRows[i].taskDesc,
                "taskId": 1,
                "taskPlanMtsn": selectedRows[i].taskPlanMtsn,
                "taskSequence": ++lastSequence,
                "tpsn": 0,
                "whoModified": this.userData.loginId,
                "resultText": '',
                "taskPlanText": selectedRows[i].ncTaskCodeText
            }
            this.ncTaskPlanGridData.push(taskObject);
        }     
        this.saveTaskPlans(true);
    }

    openNcTaskCodeGrid() {
        this.ncTaskCodesGridConfig = this.getNcTaskCodesGridConfig();
        this.ncTaskCodesGridData = this.ncDomainData.ncTaskCodeList;
        angular.element('#NcTaskCodeSelect').modal('show');
    }

    getNcTaskCodesGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncTaskPlanService.getNcTaskCodesGridColumns(this.vari[0]);
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady getNcTaskCodesGridConfig', e);    
            let dataGrid = getGridInstance(this.ncTaskCodesGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                let ncTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
                $log.info('onContentRead getNcTaskCodesGridConfig', ncTaskCodeRowData);
                this.ncTaskPlanCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan
            }
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let ncTaskCodeRowData = e.data;
            this.ncTaskPlanCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan
        }
        gridConfig['selection'] = {
            mode: "multiple"
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.loadNcTaskCodeMemoText(e);
        }
        return gridConfig;
    }

    loadNcTaskCodeMemoText(e){
        var self = this;
        e.currentSelectedRowKeys.forEach(function(rowData, i){
            let ncTaskCodeTextReqDto = {
                moduleType: "NC",
                rStatus: "A",
                mtsn: rowData.taskPlanMtsn,
                businessUnit: rowData.businessUnit
            };
            if (ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0) {
                self.ncTaskPlanService.getMemoText(ncTaskCodeTextReqDto)
                    .then(data => {
                        rowData.ncTaskCodeText = data.text;
                        self.ncTaskCodeText = data.text;
                    });
            } else {
                self.ncTaskCodeText = '';
                rowData.ncTaskCodeText = '';
            }
        })
       
    }

    findLastSequenceNumber() {
        let sequences = [];
        for(var i=0; i<this.ncTaskPlanGridData.length; i++){
            sequences.push(parseInt(this.ncTaskPlanGridData[i].taskSequence));
        }
        if(sequences.length > 0){
            return Math.max.apply(null, sequences);
        }else{
            return 0;
        }
    }

    openTaskPlanTemplatesGrid() {
        this.taskPlanTemplates = [];
        this.taskPlanTemplateLower = [];
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            ncType: this.ncRecord.ncType,
            businessUnit: this.userData.businessUnit
        }
        this.taskPlanTemplates = this.ncTaskPlanService.getTaskPlanTemplate(request)
        .then(data => {
            $log.info('Received: taskPlanTemplates', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }else{
                this.taskPlanTemplates = data.taskPlanTemplates;
            }
        });
        angular.element('#taskPlanTemplateSelect').modal('show');
    }

    getTaskPlanTemplateUpperGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let rows = gridGetSelectedRowsDataAll(this.taskPlanTemplateUpperGridContainer);
            this.taskPlanTemplateLower = rows[0].ncTaskPlanTemplateLower;
        }
        gridConfig['paging'] = {
            pageSize: 5
        }
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
        gridConfig['paging'] = {
            pageSize: 5
        }

        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady Template', e);    
            let dataGrid = getGridInstance(this.taskPlanTemplateLowerGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                let ncTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
                $log.info('onContentRead Template', ncTaskCodeRowData);
                if(ncTaskCodeRowData){
                    this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan
                }
            }
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let ncTaskCodeRowData = e.data;
            this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged Template', e);
            this.loadNcTaskTemplateCodeMemoText(e);
        }


        return gridConfig;
    }

    loadNcTaskTemplateCodeMemoText(e){
        var self = this;
        e.currentSelectedRowKeys.forEach(function(rowData, i){
            let ncTaskTemplateCodeTextReqDto = {
                moduleType: "NC",
                rStatus: "A",
                mtsn: rowData.taskPlanMtsn,
                businessUnit: self.userData.businessUnit
            };
            if (ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0) {
                self.ncTaskPlanService.getMemoText(ncTaskTemplateCodeTextReqDto)
                    .then(data => {
                        rowData.ncTaskCodeText = data.text;
                        self.ncTaskTemplateCodeText = data.text;
                    });
            } else {
                self.ncTaskTemplateCodeText = '';
                rowData.ncTaskCodeText = '';
            }
        })
       
    }

    //     cleanup(eventType) {  
    //         $log.info("cleanup eventType =" + eventType);
    //         var doLogout = true;
    //         if (eventType === "stateChange") {
    //             super.cleanup();
    //             $log.info("goingtostate=", super.getGoingToState());
    //             // this.saveData();            
    //             if (!super.getGoingToState().includes("app.correctiveaction") || super.getGoingToState().includes("app.correctiveaction.calist")) {
    //                 super.unlockCa(this.caRecord.casn);
    //             }
    //             doLogout = false;
    //         }
    //         if (eventType === "unloadHandler") {
    //             if (this.dispoTaskInsAttachSettings.viewingDoc || this.resultsAttachSettings.viewingDoc) {
    //                 this.dispoTaskInsAttachSettings.viewingDoc = false;
    //                 this.resultsAttachSettings.viewingDoc = false;
    //                 doLogout = false;
    //             }
    //             else {
    //                 super.cleanup();
    //                 this.saveTaskPlans(true, true);
    //             }
                
    //         }
    //         return doLogout;
    //     }  
}

export default NcTaskPlanController;
