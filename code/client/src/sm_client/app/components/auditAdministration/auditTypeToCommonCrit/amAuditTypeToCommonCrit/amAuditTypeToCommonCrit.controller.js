// LINT_TAG 459903A782CFC4249A992E418626D4601E768BE82770AB0E3CFDCF03D20279E5
'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class AmAuditTypeToCommonCritController extends AuditAdministrationController {
    constructor(amAuditTypeToCommonCritService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope, $timeout) {
        super('amAuditTypeToCommonCrit', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.amAuditTypeToCommonCritListGridContainer = 'amAuditTypeToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer'
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.amAuditTypeToCommonCritService = amAuditTypeToCommonCritService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        if(this.userData.menuAccessMap.AMfrmAmAuditToCrit389.accessType == "V"){
            this.isScreenReadOnly = true
        }
        // this.gridInstance = null;
        this.amAuditTypeToCommonCritListGridConfig = this.getAuditTypeToCommonCritGridConfig();
        this.commonCritListGridConfig = this.getCommonCritGridConfig();
        this.originalGridData = [];
        this.amAuditTypeToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('AUDIT_TYPE_CHANGED',function(event,arg){
            self.loadCommonCritList();
         });

    }

    getActiveInactiveCriterias(){
        this.loadCommonCritList();
    }

    loadCommonCritList(){
        let currentAuditTypeCode = this.auditadministrationdomain.getCurrentAuditTypeCodeData();
        if(currentAuditTypeCode && $('#auditType').val()){
            let params ={
                auditTypeCode: currentAuditTypeCode.auditTypeCode,
                rStatus: "A",
                activatedCriterias: !this.queryInactiveCriterias,
                getAllRecords: false
            }
            this.amAuditTypeToCommonCritService.getAuditTypeToCommonCriteriaList(params).then(data =>{
                if(data.message){
                    this.auditTypeToCommonCritListWarningModal = data.message
                    const modalElem = angular.element('#auditTypeToCommonCritListWarningModal');
                    modalElem.modal('show');
                }
                else{
                    this.amAuditTypeToCommonCritListGridData = data.auditTypeToCommonCritList
                    this.originalGridData = angular.copy(data.auditTypeToCommonCritList)
                }
            })
        }
    }


    getAuditTypeToCommonCritGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amAuditTypeToCommonCritService.getAuditTypeToCommonCritListGridColumns();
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
            superOnContentReady(e);   
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
            if(!this.isScreenReadOnly ){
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
                draggingIndex = self.amAuditTypeToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.amAuditTypeToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.amAuditTypeToCommonCritListGridData[targetIndex]);
                for (var dataIndex = 0; dataIndex < self.amAuditTypeToCommonCritListGridData.length; dataIndex++) {
                    if ((self.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                    }
                }
                self.amAuditTypeToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.amAuditTypeToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveAuditTypeToCommonCritData()
            }
        });
    }

    findCommonCrit(){
        let params = {
            commonCritCode: this.commonCritCode.toUpperCase(),
            description: this.commonCritDescription,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.amAuditTypeToCommonCritService.findCommonCritForAudit(params).then(data =>{
            if(data.message){
                this.auditTypeToCommonCritListWarningModal = data.message
                angular.element('#auditTypeToCommonCritListWarningModal').modal('show');
            }
            else{
                this.commonCritListGridData = data.auditCommonCriteriaList
                angular.element('#amatcomcritresult').trigger('click');
            }
        })
    }

    openCommonCritQueryModal(){
        if(this.auditadministrationdomain.getCurrentAuditTypeCodeData().auditTypeCode){
            angular.element('#commonCriteriaQueryModal3').modal('show');
            this.commonCritListGridData = []
            this.clearFields();
            angular.element('#amatcomcritquery').trigger('click');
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
        gridConfig['columns'] = this.amAuditTypeToCommonCritService.getCommonCritListGridColumns();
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
            superOnContentReady(e);  
            $log.info('onContentReady', e);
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
        angular.element('#commonCriteriaQueryModal3').modal('hide');
    }

    commonCritGridClickOK(){
        let dataGrid = getGridInstance(this.commonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        if(selectedCriterias && selectedCriterias.length > 0){
            let currentAuditTypeCode = this.auditadministrationdomain.getCurrentAuditTypeCodeData();
            let allRecords = []
            let params ={
                auditTypeCode: currentAuditTypeCode.auditTypeCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                activatedCriterias: false,
                getAllRecords: true
            }
            this.amAuditTypeToCommonCritService.getAuditTypeToCommonCriteriaList(params).then(data =>{
                if(data.message){
                    this.auditTypeToCommonCritListWarningModal = data.message
                    angular.element('#auditTypeToCommonCritListWarningModal').modal('show');
                }
                else{
                    if(data.auditTypeToCommonCritList){
                        for(let i = 0;i<data.auditTypeToCommonCritList.length;i++){
                            allRecords.push(data.auditTypeToCommonCritList[i].critCode);
                        }

                        dataGrid = getGridInstance(this.commonCritListGridContainer);
                        selectedCriterias = dataGrid.getSelectedRowsData();
                        let isCritExist = false;
                        let duplicateCritCode = ""
                        for(let i=0;i<selectedCriterias.length ; i++){
                            if(allRecords.includes(selectedCriterias[i].critCode)){
                                duplicateCritCode = selectedCriterias[i].critCode
                                isCritExist = true;
                                break
                            }
                        }
                        angular.element('#commonCriteriaQueryModal3').modal('hide');
                        if(isCritExist == true){
                            this.auditTypeToCommonCritListWarningModal = "Common Criteria Code " + duplicateCritCode +" already exists in the Audit Type to Common Criteria Relation. Please select again."
                            angular.element('#auditTypeToCommonCritListWarningModal').modal('show');
                        }
                        else{
                            for(let i=0;i<selectedCriterias.length ; i++){
                                let criteriaObj ={
                                    critCode: selectedCriterias[i].critCode,
                                    critDesc: selectedCriterias[i].critDesc,
                                    critCodeOrder: selectedCriterias[i].critCodeOrder,
                                    origBusinessUnit: selectedCriterias[i].businessUnit,
                                    businessUnit: this.userData.businessUnit,
                                    auditTypeCode: this.auditadministrationdomain.getCurrentAuditTypeCodeData().auditTypeCode,
                                    rStatus: "A"
                                }
                                this.amAuditTypeToCommonCritListGridData.push(criteriaObj)
                            }

                            this.saveAuditTypeToCommonCritData();
                            this.commonCritListGridData = []
                            this.clearFields()
                        }
                    }
                }
            })
        }
    }

    saveAuditTypeToCommonCritData(){
        if(this.amAuditTypeToCommonCritListGridData && this.amAuditTypeToCommonCritListGridData.length > 0){
            let params = {
                auditAuditTypeToCommonCritList: this.amAuditTypeToCommonCritListGridData,
                auditTypeCode: this.auditadministrationdomain.getCurrentAuditTypeCodeData().auditTypeCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: true
            }
            this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).then(data =>{
                if(data.message){
                    this.auditTypeToCommonCritListWarningModal = data.message
                    angular.element('#auditTypeToCommonCritListWarningModal').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
    }

    activateAuditTypeToCommonCritData(){
        let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        let criteriasToBeActivated = []
        if(selectedCriterias && selectedCriterias.length>0){
            for(let i=0;i<selectedCriterias.length ; i++){
                let criteriaObj ={
                    amAuditToCritPk: selectedCriterias[i].amCommToCritPk,
                    critCode: selectedCriterias[i].critCode,
                    critDesc: selectedCriterias[i].critDesc,
                    critCodeOrder: selectedCriterias[i].critCodeOrder,
                    origBusinessUnit: selectedCriterias[i].origBusinessUnit,
                    businessUnit: selectedCriterias[i].businessUnit,
                    auditTypeCode: this.auditadministrationdomain.getCurrentAuditTypeCodeData().auditTypeCode,
                    rStatus: "A"
                }
                criteriasToBeActivated.push(criteriaObj)
            }
            let params = {
                auditAuditTypeToCommonCritList:criteriasToBeActivated ,
                auditTypeCode: this.auditadministrationdomain.getCurrentAuditTypeCodeData().auditTypeCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: true
            }
            this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).then(data =>{
                if(data.message){
                    this.auditTypeToCommonCritListWarningModal = data.message
                    angular.element('#auditTypeToCommonCritListWarningModal').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
    }

    deactivateAuditTypeToCommonCritData(){
        let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if(selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit){
            let params = {
                auditAuditTypeToCommonCritList: selectedCriteriaRelationToBeDeactivated,
                auditTypeCode: this.auditadministrationdomain.getCurrentAuditTypeCodeData().auditTypeCode,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: false
            }
            this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).then(data =>{
                if(data.message){
                    this.auditTypeToCommonCritListWarningModal = data.message
                    angular.element('#auditTypeToCommonCritListWarningModal').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
        else{
            
        }
    }

    addAuditTypeCommonCrit() {
        const newAuditTypeToCommonCrit = {
            critCode: '',
            critDesc: '',
            passFailedRequired: false,
            businessUnit: this.userData.businessUnit,
            origBusinessUnit: '',
            auditTypeCode: this.auditadministrationdomain.getCurrentAuditTypeCodeData().auditTypeCode,
        };
        this.amAuditTypeToCommonCritListGridData.push(newAuditTypeToCommonCrit);
        const newRowIndex = this.amAuditTypeToCommonCritListGridData.length - 1;
        const dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
        dataGrid.selectRowsByIndexes(newRowIndex);
    }

    rowCancelChanges() {
        this.amAuditTypeToCommonCritListGridData = this.originalGridData;
    }
}


export default AmAuditTypeToCommonCritController;