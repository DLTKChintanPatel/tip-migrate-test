// LINT_TAG 54425CAE02BF874157EA81FF2C20482C4676566188246362324B5C8A9F453FE9
'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class AmProcessToCommonCritController extends AuditAdministrationController {
    constructor(amProcessToCommonCritService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amProcessToCommonCrit', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amProcessToCommonCritListGridContainer = 'amProcessToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer'
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.amProcessToCommonCritService = amProcessToCommonCritService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        if(this.userData.menuAccessMap.AMfrmAmProcToCrit389.accessType == "V"){
            this.isScreenReadOnly = true
        }
        // this.gridInstance = null;
        this.amProcessToCommonCritListGridConfig = this.getProcessToCommonCritGridConfig();
        this.commonCritListGridConfig = this.getCommonCritGridConfig();
        this.amProcessToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('PROCESS_CHANGED',function(event,arg){
            self.loadCommonCritList();
         });

    }

    getActiveInactiveCriterias(){
        this.loadCommonCritList();
    }

    loadCommonCritList(){
        let currentProcessCode = this.auditadministrationdomain.getCurrentProcessCodeData();
        if(currentProcessCode && $('#processCode').val()){
            let params ={
                processCode: currentProcessCode.processCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                activatedCriterias: !this.queryInactiveCriterias,
                getAllRecords: false
            }
            this.amProcessToCommonCritService.getAmProcessToCommonCriteriaList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#warningMessage').modal('show');
                }
                else{
                    this.amProcessToCommonCritListGridData = data.processCodesToCommonCritList
                    this.originalGridData = angular.copy(this.amProcessToCommonCritListGridData);
                    // if(currentProcessCode.businessUnit != this.userData.businessUnit){
                    //     this.isScreenReadOnly = true
                    // }
                    // else{
                    //     this.isScreenReadOnly = false
                    // }
                }
            })
        }
    }


    getProcessToCommonCritGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amProcessToCommonCritService.getProcessToCommonCritListGridColumns();
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500

        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            // 'editing.allowUpdating': 'vm.gridcanupdate',  
            // 'editing.allowAdding': false, 
        }

        gridConfig.editing = {
            mode: "row",
            allowUpdating: !this.isScreenReadOnly,
            allowAdding: false,
            allowDeleting: false
        }

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady', e);
            superOnContentReady(e); 
            let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
            if(!this.isScreenReadOnly){
                this.initDragging(e.element, this);
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        }
        return gridConfig;   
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
                draggingIndex = self.amCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.amCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.amCommonCritListGridData[targetIndex]);
                for (var dataIndex = 0; dataIndex < self.amCommonCritListGridData.length; dataIndex++) {
                    if ((self.amCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.amCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.amCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                    }
                }
                self.amCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.amCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveProcessToCommonCritData()
            }
        });
    }

    findCommonCrit(){
        let params = {
            commonCritCode: this.commonCritCode ? this.commonCritCode.toUpperCase() : this.commonCritCode,
            description: this.commonCritDescription,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.amProcessToCommonCritService.findCommonCritForAudit(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.commonCritListGridData = data.auditCommonCriteriaList
                angular.element('#amproc2comcritResult').trigger('click');
            }
        })
    }

    openCommonCritQueryModalForProcess(){
        if(this.auditadministrationdomain.getCurrentProcessCodeData().processCode){
            angular.element('#commonCriteriaQueryModal2').modal('show');
            this.commonCritListGridData = []
            this.clearFields();
            angular.element('#amproc2comcritQuery').trigger('click');
        }
        else{
            angular.element('#commonCriteriaQueryModal2').modal('hide');
        }
    }

    clearFields(){
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal(){
        this.clearFields();
    }

    getCommonCritGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amProcessToCommonCritService.getCommonCritListGridColumns();
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['selection'] = {
            mode: "multiple"
        }
        gridConfig['height'] = 300
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            let dataGrid = getGridInstance(this.commonCritListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        return gridConfig;   
    }

    commonCritGridClickCancel(){
        angular.element('#commonCriteriaQueryModal2').modal('hide');
    }

    commonCritGridClickOK(){
        let dataGrid = getGridInstance(this.commonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        if(selectedCriterias && selectedCriterias.length > 0){
            let currentProcessCode = this.auditadministrationdomain.getCurrentProcessCodeData();
            let allRecords = []
            let params ={
                processCode: currentProcessCode.processCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                activatedCriterias: false,
                getAllRecords: true
            }
            this.amProcessToCommonCritService.getAmProcessToCommonCriteriaList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#warningMessage').modal('show');
                }
                else{
                    if(data.processCodesToCommonCritList){
                        for(let i = 0;i<data.processCodesToCommonCritList.length;i++){
                            allRecords.push(data.processCodesToCommonCritList[i].critCode);
                        }
                        let isCritExist = false;
                        let duplicateCritCode = ""
                        for(let i=0;i<selectedCriterias.length ; i++){
                            if(allRecords.includes(selectedCriterias[i].critCode)){
                                duplicateCritCode = selectedCriterias[i].critCode
                                isCritExist = true;
                                break
                            }
                        }
                        angular.element('#commonCriteriaQueryModal2').modal('hide');
                        if(isCritExist == true){
                            this.warningMessage = "Common Criteria Code " + duplicateCritCode +" already exists in the Process to Common Criteria Relation. Please select again."
                            angular.element('#warningMessage').modal('show');
                        }
                        else{
                            for(let i=0;i<selectedCriterias.length ; i++){
                                let criteriaObj ={
                                    critCode: selectedCriterias[i].critCode,
                                    critDesc: selectedCriterias[i].critDesc,
                                    critCodeOrder: selectedCriterias[i].critCodeOrder,
                                    origBusinessUnit: selectedCriterias[i].businessUnit,
                                    businessUnit: this.userData.businessUnit,
                                    processCode: this.auditadministrationdomain.getCurrentProcessCodeData().processCode,
                                    rStatus: "A"
                                }
                                this.amProcessToCommonCritListGridData.push(criteriaObj)
                            }

                            this.saveProcessToCommonCritData();
                            this.commonCritListGridData = []
                            this.clearFields()
                        }
                    }
                }
            })
        }
    }

    saveProcessToCommonCritData(){
        if(this.amProcessToCommonCritListGridData && this.amProcessToCommonCritListGridData.length >0){
            let params = {
                auditProcessCodeToCommonCritList: this.amProcessToCommonCritListGridData,
                processCode: this.auditadministrationdomain.getCurrentProcessCodeData().processCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: true
            }
            this.amProcessToCommonCritService.saveProcessToCommonCritData(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#warningMessage').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
    }

    activateProcessToCommonCritData(){
        let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        if(selectedCriterias && selectedCriterias.length>0){
            let criteriasToBeActivated = []
            for(let i=0;i<selectedCriterias.length ; i++){
                let criteriaObj ={
                    amProcessToCritPk: selectedCriterias[i].amProcessToCritPk,
                    critCode: selectedCriterias[i].critCode,
                    critDesc: selectedCriterias[i].critDesc,
                    critCodeOrder: selectedCriterias[i].critCodeOrder,
                    origBusinessUnit: selectedCriterias[i].origBusinessUnit,
                    businessUnit: selectedCriterias[i].businessUnit,
                    processCode: this.auditadministrationdomain.getCurrentProcessCodeData().processCode,
                    rStatus: "A"
                }
                criteriasToBeActivated.push(criteriaObj)
            }
            let params = {
                auditProcessCodeToCommonCritList:criteriasToBeActivated ,
                processCode: this.auditadministrationdomain.getCurrentProcessCodeData().processCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: true
            }
            this.amProcessToCommonCritService.saveProcessToCommonCritData(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#warningMessage').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
    }

    deactivateProcessToCommonCritData(){
        let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if( selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit){
            let params = {
                auditProcessCodeToCommonCritList: selectedCriteriaRelationToBeDeactivated,
                processCode: this.auditadministrationdomain.getCurrentProcessCodeData().processCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: false
            }
            this.amProcessToCommonCritService.saveProcessToCommonCritData(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#warningMessage').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
        else{
            
        }
    }

    addProcessToCommonCrit() {
        const newProcessToCommonCrit = {
            critCode: '',
            critDesc: '',
            critCodeOrder: '',
            origBusinessUnit: '',
            businessUnit: this.userData.businessUnit,
            processCode: this.auditadministrationdomain.getCurrentProcessCodeData().processCode,
            rStatus: "A"
        }

        this.amProcessToCommonCritListGridData.push(newProcessToCommonCrit);
        const newRowIndex = this.amProcessToCommonCritListGridData.length - 1;
        const dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
        dataGrid.selectRowsByIndexes(newRowIndex);
        dataGrid.editRow(newRowIndex);
    }

    rowCancelChanges() {
        this.amProcessToCommonCritListGridData = this.originalGridData;
    }

}


export default AmProcessToCommonCritController;