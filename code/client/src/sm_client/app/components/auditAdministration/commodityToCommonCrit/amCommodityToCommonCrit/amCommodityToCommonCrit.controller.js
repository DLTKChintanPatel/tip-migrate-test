// LINT_TAG 217D6B5C189567F5C7FB0E6C53CC98EB18D355390C335EE7B0C3AA2B6A9ADBE9
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../amCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class AmCommodityToCommonCritController extends CommodityToCommonRelation {
    constructor(amCommodityToCommonCritService, dataService, $state, amcommoditytocommonrelationdomain, $stateParams, $q, $scope) {
        super('amCommodityToCommonCrit', dataService, amcommoditytocommonrelationdomain, amCommodityToCommonCritService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amCommodityToCommonCritListGridContainer = 'amCommodityToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer'
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.amCommodityToCommonCritService = amCommodityToCommonCritService;
        this.amcommoditytocommonrelationdomain = amcommoditytocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        if(this.userData.menuAccessMap.AMfrmAmCommodityToCriteria389.accessType == "V"){
            this.isScreenReadOnly = true
        }
        // this.gridInstance = null;
        this.amCommodityToCommonCritListGridConfig = this.getCommodityToCommonCritGridConfig();
        this.commonCritListGridConfig = this.getCommonCritGridConfig();
        this.amCommodityToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('COMMODITY_CHANGED',function(event,arg){
            self.loadCommonCritList();
         });

    }

    getActiveInactiveCriterias(){
        this.loadCommonCritList();
    }

    loadCommonCritList(){
        let currentCommodityCode = this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData();
        if(currentCommodityCode && $('#commodityCode').val()){
            let params ={
                commRef: currentCommodityCode.commRefNum,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                activatedCriterias: !this.queryInactiveCriterias,
                getAllRecords: false
            }
            this.amCommodityToCommonCritService.getCommodityToCommonCriteriaList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#warningMessage').modal('show');
                }
                else{
                    this.amCommodityToCommonCritListGridData = data.commodityToCommonCritList
                    this.originalGridData = angular.copy(this.amCommodityToCommonCritListGridData);
                }
            })
        }
    }


    getCommodityToCommonCritGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amCommodityToCommonCritService.getCommodityToCommonCritListGridColumns();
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
            let dataGrid = getGridInstance(this.amCommodityToCommonCritListGridContainer);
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
                draggingIndex = self.amCommodityToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.amCommodityToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.amCommodityToCommonCritListGridData[targetIndex]);
                for (var dataIndex = 0; dataIndex < self.amCommodityToCommonCritListGridData.length; dataIndex++) {
                    if ((self.amCommodityToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.amCommodityToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.amCommodityToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                    }
                }
                self.amCommodityToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.amCommodityToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveCommodityToCommonCritData()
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
        this.amCommodityToCommonCritService.findCommonCritForAudit(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.commonCritListGridData = data.auditCommonCriteriaList
                angular.element('#amcmd2comcritResult').trigger('click');
            }
        })
    }

    openCommonCritQueryModal(){
        if( this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData().commRefNum){
            angular.element('#commonCriteriaQueryModal1').modal('show');
            this.commonCritListGridData = []
            this.clearFields();
            angular.element('#amcmd2comcritQuery').trigger('click');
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
        gridConfig['columns'] = this.amCommodityToCommonCritService.getCommonCritListGridColumns();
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
        angular.element('#commonCriteriaQueryModal1').modal('hide');
    }

    commonCritGridClickOK(){
        let dataGrid = getGridInstance(this.commonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        if(selectedCriterias && selectedCriterias.length > 0){
            let currentCommodityCode = this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData();
            let allRecords = []
            let params ={
                commRef: currentCommodityCode.commRefNum,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                activatedCriterias: false,
                getAllRecords: true
            }
            this.amCommodityToCommonCritService.getCommodityToCommonCriteriaList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#warningMessage').modal('show');
                }
                else{
                    if(data.commodityToCommonCritList){
                        for(let i = 0;i<data.commodityToCommonCritList.length;i++){
                            allRecords.push(data.commodityToCommonCritList[i].critCode);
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
                        angular.element('#commonCriteriaQueryModal1').modal('hide');
                        if(isCritExist == true){
                            this.warningMessage = "Common Criteria Code " + duplicateCritCode +" already exists in the Commodiity to Common Criteria Relation. Please select again."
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
                                    commRefNum: this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData().commRefNum,
                                    rStatus: "A"
                                }
                                this.amCommodityToCommonCritListGridData.push(criteriaObj)
                            }
    
                            this.saveCommodityToCommonCritData();
                            this.commonCritListGridData = []
                            this.clearFields()
                        }
                    }
                }
            })
        }
        
    }

    saveCommodityToCommonCritData(){
        let params = {
            auditCommodityCodeToCommonCritList: this.amCommodityToCommonCritListGridData,
            commRefNum: this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData().commRefNum,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            loginId: this.userData.loginId,
            activateCriterias: true
        }
        this.amCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.loadCommonCritList()
            }
        })
    }

    activateCommodityToCommonCritData(){
        let dataGrid = getGridInstance(this.amCommodityToCommonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        let criteriasToBeActivated = []
        for(let i=0;i<selectedCriterias.length ; i++){
            let criteriaObj ={
                amCommToCritPk: selectedCriterias[i].amCommToCritPk,
                critCode: selectedCriterias[i].critCode,
                critDesc: selectedCriterias[i].critDesc,
                critCodeOrder: selectedCriterias[i].critCodeOrder,
                origBusinessUnit: selectedCriterias[i].origBusinessUnit,
                businessUnit: selectedCriterias[i].businessUnit,
                commRefNum: this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData().commRefNum,
                rStatus: "A"
            }
            criteriasToBeActivated.push(criteriaObj)
        }
        let params = {
            auditCommodityCodeToCommonCritList:criteriasToBeActivated ,
            commRefNum: this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData().commRefNum,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            loginId: this.userData.loginId,
            activateCriterias: true
        }
        this.amCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.loadCommonCritList()
            }
        })
    }

    deactivateCommodityToCommonCritData(){
        let dataGrid = getGridInstance(this.amCommodityToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if(selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit){
            let params = {
                auditCommodityCodeToCommonCritList: selectedCriteriaRelationToBeDeactivated,
                commRefNum: this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData().commRefNum,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: false
            }
            this.amCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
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

    addCommodityCommonCrit() {
        const newCommodityToCommonCrit = {
            critCode: '',
            critDesc: '',
            critCodeOrder: '',
            origBusinessUnit: '',
            businessUnit: this.userData.businessUnit,
            commRefNum: this.amcommoditytocommonrelationdomain.getCurrentCommodityCodeData().commRefNum,
            rStatus: "A"
        }

        this.amCommodityToCommonCritListGridData.push(newCommodityToCommonCrit);
        const newRowIndex = this.amCommodityToCommonCritListGridData.length - 1;
        const dataGrid = getGridInstance(this.amCommodityToCommonCritListGridContainer);
        dataGrid.selectRowsByIndexes(newRowIndex);
        dataGrid.editRow(newRowIndex);
    }

    rowCancelChanges() {
        this.amCommodityToCommonCritListGridData = this.originalGridData;
    }


}


export default AmCommodityToCommonCritController;