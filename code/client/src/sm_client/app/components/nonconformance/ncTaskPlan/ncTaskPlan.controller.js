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
        this.recordIsViewOnly = $stateParams.recordIsViewOnly != null ? $stateParams.recordIsViewOnly: true;//fromState Params
        this.isRowUpdated = false
        this.currentRowIsReadOnly = false;
        this.selectTask = false;
        this.addDeleteDisable = false;
        this.reSeqDisable = false;
        // this.canAddFollowupComments = true;
        this.currentLetter = $stateParams.currentLetter;
        this.lineNumber = $stateParams.lineNumber;
        this.activate();
    }
    
    activate() {
        super.activate();
        this.ncDomainData = this.domain.getNcData();
        this.ncPwadmin = this.ncDomainData.ncPwadminObject;
        this.ncType = this.ncDomainData.ncTypeObject
        this.ncType.consolidateTaskPlan = 'T';
        this.ncPwadmin.allowMarkTaskComplete = 'F';
        this.ncPwadmin.allowMarkInspectComplete = 'F';
        this.ncRecord = this.ncDomainData.ncRecord;
        if(!this.gridCanEdit || this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' || this.ncPwadmin.allowTaskPlanSequence == "T"){
            this.addDeleteDisable = true;
        }
        if(this.ncPwadmin.allowTaskPlanSequence == "F"){
            this.reSeqDisable = true;
        }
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
            gridConfig['selection'] = {
                mode: "multiple"
            }
            gridConfig['columnAutoWidth'] = true;
            gridConfig['wordWrapEnabled'] = true;
            gridConfig['bindingOptions'] =  {
                dataSource: 'vm.results',
                'editing.allowUpdating': 'vm.gridcanedit',  
                'editing.allowAdding': false, 
            }
            // if(this.caPwadmin.allowTaskPlanSequence === "T"){
            //     gridConfig.bindingOptions['editing.allowDeleting'] = 'vm.gridcanedit';
            // }
            // gridConfig['scrolling'] = {
            //     mode: 'virtual',
            //     showScrollbar: 'always'
            // }
            // gridConfig['height'] = 500;
            gridConfig['paging'] = {
                pageSize: 5
            }
            gridConfig['onCellClick'] = (clickedCell) =>{
                $log.info('onCellClick ', clickedCell);
                // var self = this;
                // this.onCellClick(clickedCell, self);
                this.selectTask = true;
            }
            gridConfig['customizeColumns'] = (columns) => {
            var self1 = this; 
			$.each(columns, function(index, col) {
                    if(self1.ncType.consolidateTaskPlan == 'T'){
                        if (col.dataField === 'ncLetter') {
                            col.lookup = {
                                dataSource: self1.letterList,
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
                if(this.ncPwadmin.allowTaskPlanSequence == "T"){
                    this.initDragging(e.element, this); 
                }        
            }
            // gridConfig['onEditingStart'] = (e) => {
            //     $log.info('onEditingStart', e);  
            //     let currentRow = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, e.key);
            //     if(this.selectedRowIndex !== currentRow){
            //         gridSelectRows(this.ncTaskPlanGridContainer, e.key, false);
            //     }
            //     // if(this.caPwadmin.allowTaskPlanSequence === "F"){
            //     //     e.component.columnOption("taskSequence", "allowEditing", false);
            //     // }
            // }
            gridConfig['onRowClick'] = (e) => {
                $log.info('onRowClick', e);
                e.component.selectRows(e.key, true);
                
                /*e.component.editRow(e.rowIndex);
                if(e.isSelected && !this.isRecordViewOnly && this.lookUpUIElementById){
                    this.lookUpUIElementById[2].isReadOnly = false;
                    this.resultAttachSettings.isViewOnly = false;
                }*/
            }
            gridConfig['onSelectionChanged'] = (e) => {    
                $log.info('onSelectionChanged', e);
                // //On grid data update this event is getting fired with null selected data 
                // if (!this.isScreenReadOnly && (e.currentDeselectedRowKeys.length > 0)) { 
                //     let prevKey = e.currentDeselectedRowKeys[0];
                //     if (this.ncType.mustEnterTaskResults != "N") {
                //         if (!this.resultsMemo && (prevKey.taskCompleteBool || prevKey.inspectCompleteBool)) {
                //             this.warningMessage = (this.vari[0].TASK_PLAN_RESULT_REQ).concat(prevKey.taskCode);
                //             angular.element('#warningMess').modal('show');
                //         }
                //     }
                // }

                // this.currentRowIsReadOnly = false;
                // $log.info('NcTaskPlanController::onSelectionChanged e', e);        
                // this.selectedTaskPlan = e.selectedRowsData[0];

                // //mob 4/5/16 # 32249/32250: skillLevels is the list of valid Skill Levels (obtained, non-expired).
                // //if selectedTaskPlan.skillLevel is null, it means user doesn't need be check for any expired skills.
                // //if selectedTaskPlan.skillLevel is NOT null, then it should be one of the skill in skillLevels to be considered as valid.
                // let hasSkillz = this.selectedTaskPlan && !this.selectedTaskPlan.skillLevel;
                // if (this.selectedTaskPlan && this.selectedTaskPlan.skillLevel) {
                //     if (this.skillLevels.indexOf(this.selectedTaskPlan.skillLevel) >= 0){
                //         hasSkillz = true;
                //     }

                // }

                // //mwi 5/3/2016 #32488 - allowTaskPlanWoSkill of 2 indicates the user does not need the task plan skill to be able to edit task plan
                // if (hasSkillz  || this.ncPwadmin.allowTaskPlanWoSkill == '2') {
                //     $log.info('user has appropriate skill level');
                // } else {
                //     this.currentRowIsReadOnly = true;   
                //     this.resultAttachSettings.isViewOnly = true;                                      
                //     if (this.selectTask) {  //mob 4/5/16 # 32249: Only show the message on row select in the grid and not during initial page load (constructor).
                //         $log.info('user does not have appropriate skill level', [this.selectedTaskPlan.skillLevel, this.vm.skillLevels]);
                //         this.vm.warningMessage = `This ${this.selectedTaskPlan.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`;
                //         angular.element('#warningMess').modal('show');
                //     }
                // }

                // // $("#taskPlanGrid").dxDataGrid('instance').saveEditData();
                // gridSaveEditData(this.ncTaskPlanGridContainer);
                // $log.info('onSelectionChanged: selected data', this.selectedTaskPlan);
                // // $log.info('NcTaskPlanController::onSelectionChanged this.gridDataSourceConfiguration', this.gridDataSourceConfiguration);
                // if (e.currentDeselectedRowKeys.length > 0 && this.isRowUpdated == true && !this.skipRowSaving) {
                //     const deselectedRow = e.currentDeselectedRowKeys[0];
                //     let dataGrid = getGridInstance(this.ncTaskPlanGridContainer)
                //     const deselectedRowIndex = dataGrid.gridGetRowIndexByKey(deselectedRow);
                //     $log.info('onSelectionChanged away from: ', e.currentDeselectedRowKeys);
                //     this.saveTaskPlans(true).then(data => {
                //         this.isRowUpdated = false;
                //     });
                // }else{
                //     this.skipRowSaving = false;
                // }


                if(e.selectedRowsData.length > 0){
                    let currentRow = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, e.selectedRowsData[0]);
                    if((this.selectedRowIndex !== currentRow) && (currentRow != -1)){
                        // gridSaveEditData(this.ncTaskPlanGridContainer);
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
            gridConfig['onRowUpdated'] = (e) =>{
                $log.info('onRowUpdated', e);
                this.saveTaskPlans(true);
                // this.isRowUpdated = true;  
            }
            gridConfig['onEditingStart'] = (e) =>{
                $log.info('onEditingStart', e);
                // let currentRow = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, e.key);
                // if(this.selectedRowIndex !== currentRow){
                //     gridSelectRows(this.ncTaskPlanGridContainer, e.key, false);
                // }
                e.cancel = true;
                let clickedRow = e.data;
                let hasSkillz = clickedRow && !clickedRow.skillLevel;
                if (clickedRow && clickedRow.skillLevel) {
                    if (this.skillLevels.indexOf(clickedRow.skillLevel) >= 0){
                        hasSkillz = true;
                    }
                }
                this.ncPwadmin.allowTaskPlanWoSkill = '1'
                if(hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '2'){
                    $log.info('user has appropriate skill level');
                }
                else if((!hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL') || (!hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '0')){
                    this.resultsAttachSettings.isViewOnly = true;

                    if (this.selectTask) {  //mob 4/5/16 # 32249: Only show the message on row select in the grid and not during initial page load (constructor).
                        $log.info('user does not have appropriate skill level', [clickedRow.skillLevel, this.skillLevels]);
                        this.warningMessage = `This ${clickedRow.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`;
                        angular.element('#warningMess').modal('show');
                    }
                    return;
                }

                if(this.isNulllOrEmpty(e.data.resultMtsn) && this.ncType.mustEnterTaskResults != "N"){
                    if((e.data.inspectComplete == true || e.data.inspectComplete == 'T') || (e.data.taskComplete == true || e.data.taskComplete == 'T')){
                        this.warningMessage = "Please enter in a Results Comment for Task Code ".concat(e.data.taskCode);
                        angular.element('#warningMess').modal('show');
                        return;
                    }
                }
                       
                //mwi 5/3/2016 #32488 - changed the handling for allowEditKeyTaskdata. It is used to allow editting when the status is not WCL.  
                if ((this.ncRecord.ncStatus == 'WPD' || this.ncRecord.ncStatus == 'WD' || (this.ncPwadmin.allowEditKeyTaskData == 'T' && this.ncRecord.ncStatus == 'WCL')) && !this.recordIsViewOnly) {
                    if (e.column.dataField === 'inspectComplete' && e.data.inspectCompleteIsEditable && e.data.assignTo == this.userData.loginId) {
                        $log.info(' Before inspectComplete', e.data.inspectComplete);
                        if(( this.ncPwadmin.allowMarkInspectComplete == 'T' && (e.data.inspectComplete == true || e.data.inspectComplete == 'T')) ||( this.ncPwadmin.allowRemoveTaskComplete == 'T' && (e.data.inspectComplete == false || e.data.inspectComplete == 'F'))){
                            e.cancel = false;
                        }
                        
                        $log.info('inspectComplete', e.data.inspectComplete);
                    }
                    else if (e.column.dataField === 'taskComplete' && e.data.taskCompleteIsEditable) {
                        $log.info(' Before taskComplete', e.data.taskComplete);
                        if(( this.ncPwadmin.allowMarkTaskComplete == 'T' && (e.data.taskComplete == true || e.data.taskComplete == 'T')) ||  ( this.ncPwadmin.allowRemoveTaskComplete == 'T' && (e.data.taskComplete == false || e.data.taskComplete == 'F'))){
                            e.cancel = false;
                        }
                        $log.info('taskComplete', e.data.taskComplete);

                    }
                    else if (e.column.dataField === 'ncLetter' && this.ncType.consolidateTaskPlan == 'T') {
                        e.cancel = false;
                    }
                    else if(e.column.dataField === 'taskSequence' && this.ncPwadmin.allowTaskPlanSequence == 'T'){
                        e.cancel = false;
                    }
                    else if(e.column.dataField === 'dateActionDue' || e.column.dataField === 'dateExtended'){
                        e.cancel = false;
                    }
                    else if(e.column.dataField === 'assignTo' ){
                        e.cancel = false;
                    }

                }
            
            }
            // gridConfig['onRowValidating'] = (e) =>{
            //     var dataGrid = e.component;
            //     var rowIndex = dataGrid.getRowIndexByKey(e.key);
            //     let dateActionDue = e.newData.dateActionDue ? e.newData.dateActionDue : e.oldData.dateActionDue;
     
            //     if (e.newData.assignTo != e.oldData.assignTo && e.newData.assignTo && this.ncType.reqTaskActionDueDate == 'T') {
            //         e.isValid = false;
            //         // e.component.getCellElement(rowIndex, "dateActionDue").css("background", "rgba(255, 0, 0, 0.5)");
            //         e.errorText = "Please enter Date Action Due"
            //     }
            // }
            gridConfig['onCellPrepared'] = (e) =>{
                if (e.rowType == "data") {
                    if (e.column.dataField === 'inspectComplete') {
                        if (e.data.taskPlanType.toLowerCase() == "i" || e.data.taskPlanType.toLowerCase() == "b") { 
                            if(e.data.inspectCompleteIsEditable){
                                e.cellElement.addClass('ge-blue-background'); 
                            }
                        } else {
                            e.cellElement.empty();                    
                        }
                    }
                    if (e.column.dataField === 'taskComplete') {
                        if (e.data.taskPlanType.toLowerCase() == "t" || e.data.taskPlanType.toLowerCase() == "b") { 
                            if(e.data.taskCompleteIsEditable){
                                e.cellElement.addClass('ge-blue-background'); 
                            }
                        } else {
                            e.cellElement.empty();                    
                        }
                    }
                }       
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

    onCellClick(clickedCell, self){
        self.selectTask = true;
        gridSaveEditData(this.ncTaskPlanGridContainer);
        self.saveTaskPlans(true);
        $log.info('NcTaskPlanController::onCellClick', clickedCell);
        var currentRow = clickedCell.component.getSelectedRowKeys()[0];

        if (currentRow && (clickedCell.data.ncTaskPlanPk !== currentRow.ncTaskPlanPk)) {
            clickedCell.component.selectRows(clickedCell.key);
        }

        $log.info('onEditingStart', clickedCell);
        // let currentRow = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, e.key);
        // if(this.selectedRowIndex !== currentRow){
        //     gridSelectRows(this.ncTaskPlanGridContainer, e.key, false);
        // }

        const column = clickedCell.column;
        const dataField = column.dataField;
        const data = clickedCell.data;
        if (dataField !== 'inspectCompleteBool' && dataField !== 'taskCompleteBool') {
            $log.info('return from fields')
            return;
        }

        //NOTE: cellClick fires before rowClick.
        //http://js.devexpress.com/Documentation/ApiReference/UI_Widgets/dxDataGrid/Events/?version=15_2&approach=AngularJS#cellClick
        $log.info('onCellClick clickedCell', clickedCell);

        //mwi 5/3/2016 #32488 - changed the handling for allowEditKeyTaskdata. It is used to allow editting when the status is not WCL. 
        if ( (self.ncPwadmin.allowEditKeyTaskData !== 'T' && self.ncRecord.ncStatus == 'WCL') || self.isScreenReadOnly || self.currentRowIsReadOnly) {
            $log.info('checkboxes are NOT editable');
            return;
        } else {
            $log.info('checkboxes are editable');
        }

        $log.info('clickedCell: dataField, data ', [dataField, data]);

        //mob 4/5/16 # 32249/32250: skillLevels is the list of valid Skill Levels (obtained, non-expired).
        //if selectedTaskPlan.skillLevel is null, it means user doesn't need be check for any expired skills.
        //if selectedTaskPlan.skillLevel is NOT null, then it should be one of the skill in skillLevels to be considered as valid.
        const hasSkillz = (data.skillLevel == null) || (self.skillLevels.indexOf(data.skillLevel) >= 0);
        
        if (angular.equals(dataField, 'inspectCompleteBool')) {
            if (data.inspectCompleteIsEditable) {
                //mwi 5/3/2016 #32488 - allowTaskPlanWoSkill of 2 indicates the user does not need the task plan skill to be able to edit task plan
                if (hasSkillz || self.ncPwadmin.allowTaskPlanWoSkill == '2') {
                    if (clickedCell.data.inspectCompleteBool) {
                        clickedCell.data.inspectedBy = self.userData.loginId;
                        clickedCell.data.inspectComplete = 'T';
                        clickedCell.data.updateDateInspected = true;
                    } else {
                        clickedCell.data.dateInspected = null;
                        clickedCell.data.inspectedBy = '';
                        clickedCell.data.inspectComplete = 'F';
                    }
                } else {
                    clickedCell.data.inspectCompleteBool = false;
                    self.isRowUpdated = false;
                }
            } else {
                $log.warn('InspectionComplete is not editable due to taskPlanType', data.taskPlanType);
            }
        } else if (angular.equals(dataField, 'taskCompleteBool')) {
            if (data.taskCompleteIsEditable) {
                //mwi 5/3/2016 #32488 - allowTaskPlanWoSkill of 2 indicates the user does not need the task plan skill to be able to edit task plan
                if (hasSkillz || self.ncPwadmin.allowTaskPlanWoSkill == '2') {
                    if (clickedCell.data.taskCompleteBool) {
                        clickedCell.data.completedBy = self.userData.loginId;
                        clickedCell.data.taskComplete = 'T';
                    } else {
                        clickedCell.data.dateCompleted = null;
                        clickedCell.data.completedBy = '';
                        clickedCell.data.taskComplete = 'F';
                    }
                } else {
                    clickedCell.data.taskCompleteBool = false;
                    self.isRowUpdated = false;
                }
            } else {
                $log.warn('TaskComplete is not editable due to taskPlanType', data.taskPlanType);
            }
        } else {
            $log.info('Not processing cellclick for dataField: ', dataField);
        }

    }

    loadTaskPlanGrid() {
        let ncLettersList;
        let lineNumbers;
        if(this.ncType.consolidateTaskPlan == 'T'){
            ncLettersList = null;
            lineNumbers = null;
        }
        else if(this.ncType.applyTaskPlanToEntireNc == 'T'){
            if(this.ncRecord.ncStatus == 'NEW' || this.ncRecord.ncStatus == 'WPD' || this.ncRecord.ncStatus == 'SPR' || (this.ncType.activateDis == 'F' && (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS'))){
                ncLettersList = [this.currentLetter, this.ncDomainData.nclines[0].ncLetter],
                lineNumbers = [this.lineNumber,1]
            }
            else if(this.ncRecord.ncStatus == 'WD' || (this.ncType.activateDis == 'T' && (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS'))){
                ncLettersList = [this.currentLetter, this.ncDomainData.nclinesD[0].ncLetter]
                lineNumbers = [this.lineNumber,this.ncDomainData.nclinesD[0].lineNumber]
            }
        }
        else{
            ncLettersList = [this.currentLetter];
            lineNumbers = [this.lineNumber]

        }
        let params = {
            businessUnit : this.userData.businessUnit,
            masterBusinessUnit: this.userData.masterBusinessUnit,
            loginId: this.userData.loginId,
            ncsn: this.ncRecord.ncsn,
            lineNumber: lineNumbers,
            fromSQM : "SQM",
            ncStatus: this.ncRecord.ncStatus,
            ncPwadmin: this.ncPwadmin,
            ncLetterList: ncLettersList //Don't send anything if tasks are consolidated into one letter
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
                    this.skillLevels = data.skillLevels;
                    this.store = new DevExpress.data.ArrayStore({
                        key: 'taskSequence',
                        data: this.ncTaskPlanGridData
                    });
                    this.resetRevisionFlag();
                    // if(message && messageType === 'INFO'){
                    //     this.warningMessage = this.vari[0][message];
                    //     angular.element('#warningMess').modal('show');
                    // }
                    this.updateViews();
                    this.drawRedAstrisk();
                }
            });
    }

    drawRedAstrisk(){

    }

    updateViews() {
        let row = this.getSelectedRow();
        if(row){
            this.updateMemoText(row);
            this.dispoTaskInsAttachSettings.attachmentGrp =   row.attachGrpTaskPlan;
            this.resultsAttachSettings.attachmentGrp =   row.attachGrpResult;
            this.selectedRowIndex = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, row); 
        }
        if(this.isNulllOrEmpty(this.ncTaskPlanGridData)){
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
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
        for(let i=0;i<this.ncTaskPlanGridData.length;i++){
            if(this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T' ){
                this.ncTaskPlanGridData[i].taskComplete = 'T'
            }else{
                this.ncTaskPlanGridData[i].taskComplete = 'F'
                this.ncTaskPlanGridData[i].dateCompleted = null;
            }
            if(this.ncTaskPlanGridData[i].inspectComplete == true || this.ncTaskPlanGridData[i].inspectComplete == 'T' ){
                this.ncTaskPlanGridData[i].inspectComplete = 'T'
            }else{
                this.ncTaskPlanGridData[i].inspectComplete = 'F'
                this.ncTaskPlanGridData[i].dateInspected = null;
            }
        }

        $log.info('saveTaskPlans');
        this.dateToString();
        let request = {
            businessUnit: this.userData.businessUnit,
            ncsn: this.ncRecord.ncsn,
            loginId: this.userData.loginId,
            ncTaskPlans: this.ncTaskPlanGridData,
            ncStatus: this.ncRecord.ncStatus,
            ncPwadmin: this.ncPwadmin,
            letters: this.ncType.consolidateTaskPlan === 'T'? null : (this.currentLetter?[this.currentLetter]:null)
        }
        if(cleanup){
            $log.info('cleanup');
            // super.saveAndCleanup(request, cleanup);
        }else{
            return this.ncTaskPlanService.saveNcTaskPlans(request, hideLoadPanel)
                .then(data => {
                    $log.info('Received saveNcTaskPlans: ', data);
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
                        // this.updateViews();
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

    isNulllOrEmpty(obj){
        if(obj == null || obj == 0 || !obj || obj.length == 0 ){
            return true;
        }
        else{
            return false;
        }
    }

    resequence(){
        this.saveTaskPlans().then(data =>{
            for(var i=0; i< this.ncTaskPlanGridData.length; i++){
                this.ncTaskPlanGridData[i].taskSequence = i+1
            }
            this.saveTaskPlans();
        })
    }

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
            this.isRowUpdated = true;
            this.saveTaskPlans(true);   
            this.isRowUpdated = false;
        }
    }

    saveResultAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if(row != null){ 
            row.attachGrpResult = attachmentGrp;
            this.isRowUpdated = true;
            this.saveTaskPlans(true);   
            this.isRowUpdated = false;
        }
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.ncTaskPlanGridContainer);
        return rows[0];
    }

        initDragging($gridElement, self) {
            $gridElement.find('.myRow').draggable({
                cursor: "move",
                helper: 'clone',
                start: function(event, ui) {
                var $originalRow = $(this),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for (var i = 0; i < $originalRowCells.length; i++)
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                $clonedRow
                .width($originalRow.width())
                .addClass('drag-helper');
                }
            });
            $gridElement.find('.myRow').droppable({
                drop: function(event, ui) {
                    let draggingRowKey = ui.draggable.data("keyValue");
                    let targetRowKey = $(event.target).data("keyValue");
                    let draggingIndex = null;
                    let targetIndex = null;
                    draggingIndex = self.ncTaskPlanGridData.indexOf(draggingRowKey);
                    targetIndex = self.ncTaskPlanGridData.indexOf(targetRowKey);
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.taskSequence;
                    targetSequence = targetRowKey.taskSequence;
                    var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                    var moveTo = angular.copy(self.ncTaskPlanGridData[targetIndex]);
                    for (var dataIndex = 0; dataIndex < self.ncTaskPlanGridData.length; dataIndex++) {
                        if ((self.ncTaskPlanGridData[dataIndex].taskSequence > Math.min(targetSequence, draggingSequence)) && (self.ncTaskPlanGridData[dataIndex].taskSequence < Math.max(targetSequence, draggingSequence))) {
                            self.ncTaskPlanGridData[dataIndex].taskSequence += draggingDirection;
                        }
                    }
                    self.ncTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
                    self.ncTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
                    $gridElement.dxDataGrid("instance").refresh();
                }
            });
        }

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
        for (let dataIndex = 0; dataIndex < selectedRows.length; dataIndex++) {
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
                "dateCompleted":null,
                "dateExtended": null,
                "dateInspected": null,
                "dateModified": null,
                "escsn":null,
                "extendedBy": null,
                "inspectedBy": null,
                "inspectComplete":"F",
                "inspectCompleteBool": false,
                "isResultTextRevised":"F",
                "isTaskPlanTextRevised": "F",
                "lastEscLoginid": null,
                "lineNumber":this.lineNumber? this.lineNumber:1,
                "ncsn":this.ncRecord.ncsn,
                "ncLetter": this.currentLetter? this.currentLetter : 'A',
                "ncLetterOrd":0,
                "nextEscDate": null,
                "parentTpsn":0,
                "predecessorId": 0,
                "resultMtsn": 0,
                "revision": 1,
                "skillLevel":selectedRows[i].skillLevel,
                "taskCode": selectedRows[i].taskCode,
                "taskComplete":"F",
                "taskCompleteBool":false,
                "taskDesc":selectedRows[i].taskDesc,
                "taskId": 1,
                "taskPlanMtsn": selectedRows[i].taskPlanMtsn,
                "taskSequence": ++lastSequence,
                "tpsn": 0,
                "whoModified": this.userData.loginId,
                "resultText": '',
                "taskPlanText": selectedRows[i].ncTaskCodeText,
                "taskPlanType":selectedRows[i].taskPlanType
            }
            this.ncTaskPlanGridData.push(taskObject);
        }     
        // this.saveTaskPlans(true);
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
