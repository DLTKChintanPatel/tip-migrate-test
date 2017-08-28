'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll} from '../../grid/grid.controller';

class CaTaskPlanController extends CorrectiveActionController {
    constructor(caTaskPlanService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caTaskPlan', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.fromState = $stateParams.fromState;
        this.caTaskPlanService = caTaskPlanService;
        this.caTaskPlanGridContainer = 'caTaskPlanGridContainer';
        this.gridCanEdit = true;
        this.canCompleteReopen = true;
        this.canAddFollowupComments = true;
        this.currentLetter = $stateParams.currentLetter;
        this.activate();
    }
    
    activate() {
        super.activate();
        this.caDomainData = this.domain.getDomainData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caDomainData.caResults;
        this.caTaskPlanGridConfig = this.getTaskPlanGridConfig();
        this.initAttachmentBars();
        this.loadTaskPlanGrid();
        this.applyEditCapabilities();
    }

    initAttachmentBars() {
        this.capaAttachSettings = {
            isViewOnly: this.caRecord.caStatus !== 'WCA'? true : false,
            moduleType: "CA",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.followUpAttachSettings = {
            isViewOnly: this.caRecord.caStatus !== 'WFL'? true : false,
            moduleType: "CA",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.setupAttachBars(this.capaAttachSettings);
        this.setupAttachBars(this.followUpAttachSettings);
    }

    getTaskPlanGridConfig(){
            let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
            gridConfig['columns'] = this.caTaskPlanService.getTaskPlanGridColumns(this.vari[0], this.caPwadmin);
            gridConfig['editing'] =  {
                mode: 'cell'
            }
            gridConfig['bindingOptions'] =  {
                dataSource: 'vm.results',
                'editing.allowUpdating': 'vm.gridcanedit',  
                'editing.allowAdding': false, 
            }
            if(this.caPwadmin.allowTaskPlanSequence === "T"){
                gridConfig.bindingOptions['editing.allowDeleting'] = 'vm.gridcanedit';
            }
            gridConfig['customizeColumns'] = (columns) => {
			$.each(columns, function(index, col) {
                    if (col.dataField === 'correctOrPrevent') {
                        col.lookup = {
                            dataSource: [
                            {key: 'C', value: 'C'},  
                            {key: 'P', value: 'P'},
                            {key: '', value: ''}],
                            valueExpr: 'key',
                            displayExpr: 'value'
                        }
                    }	  
                }); 
		    }
            gridConfig['onContentReady'] = (e) => {    
                $log.info('onContentReady', e);
                var dataGrid = getGridInstance(this.caTaskPlanGridContainer);
                var keys = dataGrid.getSelectedRowKeys();
                if(keys.length == 0){
                    e.component.selectRowsByIndexes(0);
                    this.caRowData = e.component.getSelectedRowsData(0)[0];
                    // if(this.caRowData){
                    //     let defer = this.getCA(this.caRowData);
                    //     defer.then(data => {
                    //         if (!data.message) {
                    //             this.domain.setDomainData(data);
                    //             let rowData = data.caResults;
                    //             super.setHeaderInfo(rowData.revision, rowData.caStatus, rowData.whoModified, rowData.dateModified, rowData.caWhoResp, rowData.businessUnit, rowData.canumber);

                    //         }
                    //     });
                    // }
                }
                if(this.caPwadmin.allowTaskPlanSequence === "T"){
                    this.initDragging(e.element, this); 
                }        
            }
            gridConfig['onEditingStart'] = (e) => {
                $log.info('onSelectionChanged', e);  
                let currentRow = gridGetRowIndexByKey(this.caTaskPlanGridContainer, e.key);
                if(this.selectedRowIndex !== currentRow){
                    gridSelectRows(this.caTaskPlanGridContainer, e.key, false);
                }
                // if(this.caPwadmin.allowTaskPlanSequence === "F"){
                //     e.component.columnOption("taskSequence", "allowEditing", false);
                // }
            }
            gridConfig['onSelectionChanged'] = (e) => {    
                $log.info('onSelectionChanged', e);
                //On grid data update this event is getting fired with null selected data 
                if(e.selectedRowsData.length > 0){
                    let currentRow = gridGetRowIndexByKey(this.caTaskPlanGridContainer, e.selectedRowsData[0]);
                    if(this.selectedRowIndex !== currentRow){
                        gridSaveEditData(this.caTaskPlanGridContainer);
                        this.saveTaskPlans(true);
                    }
                }
                if(e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0){
                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                }
            }
            gridConfig['onRowClick'] = (e) => {
                $log.info('onRowClick', e);
                // let defer = this.getCA(e.data);
                // defer.then(data => {
                //     $log.info('Received Selected Row Data: ', data);
                //     if (data.message) {                    
                //         this.$state.go('error', { data: data.message }); 
                //     }else{
                //         if(data){
                //             this.domain.setDomainData(data);
                //             this.navigateToIdentificationTab(data.caResults);
                //         }
                //     }
                // });
            }
            gridConfig['onRowRemoved'] = (e) => {
                $log.info('onRowRemoved', e);    
                gridSaveEditData(this.caTaskPlanGridContainer);
                this.saveTaskPlans(true);        
            }
            gridConfig['onInitNewRow'] = (e) => {
                $log.info('onInitNewRow', e);            
            }
            gridConfig['onRowUpdating'] =(e) => {
                $log.info('onRowUpdating');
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
                casn: this.caRecord.casn,
                letter: this.caDomainData.caTypes.consolidateTaskPlan === 'T'? null : (this.currentLetter?[this.currentLetter]:null)  //Don't send anything if tasks are consolidated into one letter
            }
            this.caTaskPlanGridData = this.caTaskPlanService.caTaskPlanGridData(params)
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
                        this.caTaskPlanGridData = data.caTaskPlans;
                        this.store = new DevExpress.data.ArrayStore({
                            key: 'taskSequence',
                            data: this.caTaskPlanGridData
                        });
                        this.resetRevisionFlag();
                        if(message && messageType === 'INFO'){
                            this.warningMessage = this.vari[0][message];
                            angular.element('#warningMess').modal('show');
                        }
                    }
                });
        }

        updateViews() {
            let row = this.getSelectedRow();
            this.updateMemoText(row);
            this.capaAttachSettings.attachmentGrp =   row.attachGrpTaskPlan;
            this.followUpAttachSettings.attachmentGrp =   row.attachGrpFollowup;
            this.selectedRowIndex = gridGetRowIndexByKey(this.caTaskPlanGridContainer, row); 
        }

        saveAndNavBack() {
            this.saveTaskPlans().then(data => {
                this.$state.go('app.correctiveaction.cacausecorrectiveaction', {});
            })
        }
        
        cancelAndNavBack() {
            this.$state.go('app.correctiveaction.cacausecorrectiveaction', {});
        }

        updateMemoText(rowData) {
            let taskPlanTextReqDto = {
                moduleType: "CA",
                rStatus: "A",
                mtsn: rowData.taskPlanMtsn,
                businessUnit: this.userData.businessUnit
            };
            if (taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0) {
                this.caTaskPlanService.getMemoText(taskPlanTextReqDto)
                    .then(data => {
                        this.taskPlanText = data.text;
                    });
            } else {
                this.taskPlanText = '';
            }

            let followupTextReqDto = {
                moduleType: "CA",
                rStatus: "A",
                mtsn: rowData.followupMtsn,
                businessUnit: this.userData.businessUnit
            };
            if (followupTextReqDto.mtsn != null && followupTextReqDto.mtsn != 0) {
                this.caTaskPlanService.getMemoText(followupTextReqDto)
                    .then(data => {
                        this.followupText = data.text;
                    });
            } else {
                this.followupText = '';
            }
            
            let row = this.getSelectedRow();
            if(row != null){
                row.isTaskPlanTextRevised = 'F';
                row.isTaskPlanTextRevised = 'F';
                // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
                // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
            }
        }

        saveTaskPlans(hideLoadPanel) {
            $log.info('saveTaskPlans');
            this.dateToString();
            this.fillMemoText();
            let request = {
                businessUnit: this.userData.businessUnit,
                casn: this.caRecord.casn,
                loginId: this.userData.loginId,
                escNotifyWfl: this.caDomainData.caTypes.escNotifyWfl,
                caTaskPlans: this.caTaskPlanGridData,
                letters: this.caDomainData.caTypes.consolidateTaskPlan === 'T'? null : (this.currentLetter?[this.currentLetter]:null)
            }
            return this.caTaskPlanService.saveTaskPlans(request, hideLoadPanel)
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
                        this.caTaskPlanGridData = data.caTaskPlans;
                        this.resetRevisionFlag();
                        this.updateViews();
                    }
            });
        }

        clickComplete() {
            let row = this.getSelectedRow();
            row.isTaskCompleting = !row.dateVerified? true : false;
            row.isTaskReopening = row.dateVerified? true : false;
            this.saveTaskPlans();
        }

        dateToString(){
            /**Convert date object to string before saving */
            for(var i=0; i< this.caTaskPlanGridData.length; i++){
                 /**Check if object is date type 
                  * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                  * So we need to convert date yyyy/mm/dd strig into date object then convert that date object into mm/dd/yyyy string.
                 */
                this.caTaskPlanGridData[i].dateExtended = this.caTaskPlanGridData[i].dateExtended instanceof Date? this.dateToFrmtDate(this.caTaskPlanGridData[i].dateExtended) : this.caTaskPlanGridData[i].dateExtended? this.dateToFrmtDate(new Date(this.caTaskPlanGridData[i].dateExtended)) : null;
                this.caTaskPlanGridData[i].dateActionDue = this.caTaskPlanGridData[i].dateActionDue instanceof Date? this.dateToFrmtDate(this.caTaskPlanGridData[i].dateActionDue) : this.caTaskPlanGridData[i].dateActionDue? this.dateToFrmtDate(new Date(this.caTaskPlanGridData[i].dateActionDue)) : null;         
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
        
        updateFollowupText() {
            $log.info('updateFollowupText ');
            let row = this.getSelectedRow();
            if(row != null){
                row.isFollowupTextRevised = 'T';
                row.followupText = this.followupText;
            }
        }

        fillMemoText() {
            let row = this.getSelectedRow();
            if(row != null){ 
                row.taskPlanText = this.taskPlanText;
                row.followupText = this.followupText;
            }
        }

        resetRevisionFlag() {
            for(var i= 0; i<this.caTaskPlanGridData.length; i++){
                this.caTaskPlanGridData[i].isTaskPlanTextRevised = 'F';
                this.caTaskPlanGridData[i].isFollowupTextRevised = 'F';
            }
        }

        saveCapaAttachments(attachmentGrp) {
            let row = this.getSelectedRow();
            if(row != null){ 
                row.attachGrpTaskPlan = attachmentGrp;
            }
        }

        saveFollowUpAttachments(attachmentGrp) {
            let row = this.getSelectedRow();
            if(row != null){ 
                row.attachGrpFollowup = attachmentGrp;
            }
        }

        getSelectedRow() {
            let rows = gridGetSelectedRowsDataAll(this.caTaskPlanGridContainer);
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
                    draggingIndex = self.caTaskPlanGridData.indexOf(draggingRowKey);
                    targetIndex = self.caTaskPlanGridData.indexOf(targetRowKey);
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.taskSequence;
                    targetSequence = targetRowKey.taskSequence;
                    var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                    var moveTo = angular.copy(self.caTaskPlanGridData[targetIndex]);
                    for (var dataIndex = 0; dataIndex < self.caTaskPlanGridData.length; dataIndex++) {
                        if ((self.caTaskPlanGridData[dataIndex].taskSequence > Math.min(targetSequence, draggingSequence)) && (self.caTaskPlanGridData[dataIndex].taskSequence < Math.max(targetSequence, draggingSequence))) {
                            self.caTaskPlanGridData[dataIndex].taskSequence += draggingDirection;
                        }
                    }
                    self.caTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
                    self.caTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
                    $gridElement.dxDataGrid("instance").refresh();
                }
            });
        }

        applyEditCapabilities() {
            if(this.caPwadmin.allowTaskPlanWca === 'F' && this.caRecord.caStatus === 'WCA'){
                this.canCompleteReopen = false;
                this.canAddFollowupComments = false;
                this.followUpAttachSettings.isViewOnly = true;
            }
            if(this.caPwadmin.alwEditTaskPlanFlw === "F" && this.caRecord.caStatus === "WFL"){
                this.gridCanEdit = false;
            }
            
        }
}

export default CaTaskPlanController;
