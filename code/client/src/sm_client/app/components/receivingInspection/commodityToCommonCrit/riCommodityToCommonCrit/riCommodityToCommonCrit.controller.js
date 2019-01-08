// LINT_TAG ED712DBFE0B988C9D7DEE06037F731F3956E6E93CD257F07F38EAF55EE9A19B9
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../riCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class RiCommodityToCommonCritController extends CommodityToCommonRelation {
    constructor(riCommodityToCommonCritService, dataService, $state, ricommoditytocommonrelationdomain, $stateParams, $q, $scope, $compile, messageDialogBoxService) {
        super('riCommodityToCommonCrit', dataService, ricommoditytocommonrelationdomain, riCommodityToCommonCritService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.riCommodityToCommonCritListGridContainer = 'riCommodityToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer'
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.$compile = $compile;
        this.scope = $scope;
        this.riCommodityToCommonCritService = riCommodityToCommonCritService;
        this.domain = ricommoditytocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if($stateParams && $stateParams.accessType && $stateParams.accessType == "V"){
            this.isScreenReadOnly = true
        }
        this.originalGridData = [];
        this.riCommodityToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.refreshMapSource();
        this.riCommodityToCommonCritListGridConfig = this.getCommodityToCommonCritGridConfig();
        this.gridcanupdate = !this.isScreenReadOnly;
        this.relationDataEdited = false;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('COMMODITY_CHANGED',function(event,arg){
            self.loadCommonCritList();
         });

    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.riCommodityToCommonCritListGridData.slice(),
            paginate: false
        }); 
    }

    getActiveInactiveCriterias(){
        this.loadCommonCritList();
    }

    loadCommonCritList(){
        let currentCommodityCode = this.domain.getCurrentCommodityCodeData();
        if(currentCommodityCode && $('#commodityCode').val()){
            let params ={
                commRef: currentCommodityCode.commRefNum,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                activatedCriterias: !this.queryInactiveCriterias,
                getAllRecords: false
            }
            this.riCommodityToCommonCritService.getCommodityToCommonCriteriaList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#commodityCritWarningModal').modal('show');
                }
                else{
                    this.riCommodityToCommonCritListGridData = data.commodityToCommonCritList
                    this.originalGridData = angular.copy(this.riCommodityToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.riCommodityToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.riCommodityToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            })
        }
    }


    getCommodityToCommonCritGridConfig(){
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riCommodityToCommonCritService.getCommodityToCommonCritListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500

        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);  
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
            let lastSelectedRow = self.currentSelectedRecord;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
            if(!this.isScreenReadOnly){
                this.initDragging(e.element, this);
            }
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.domain.commodityCritList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.domain.commodityCritList= items;
                });
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            if (!this.currentSelectedRecord) {
                this.currentSelectedRecord = e.selectedRowsData[0];
            } else if (this.relationDataEdited) {
                this.changeSelectedRow();
            }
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

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if(refreshColumnOnly){
                return;
            } 
            $.each(columns, function (index, col) {
                if (col.dataField === 'critCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.critCode) {
                            container.append(`${options.data.critCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openCommonCritGridFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
            });
        };
        return gridConfig;   
    }
    
    changeSelectedRow(){
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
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
                draggingIndex = self.riCommodityToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.riCommodityToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.riCommodityToCommonCritListGridData[targetIndex]);

                const changedCriterias = [];
                for (var dataIndex = 0; dataIndex < self.riCommodityToCommonCritListGridData.length; dataIndex++) {
                    if ((self.riCommodityToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.riCommodityToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.riCommodityToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                        changedCriterias.push(self.riCommodityToCommonCritListGridData[dataIndex]);
                    }
                }
                self.riCommodityToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.riCommodityToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                changedCriterias.push(self.riCommodityToCommonCritListGridData[targetIndex]);
                changedCriterias.push(self.riCommodityToCommonCritListGridData[draggingIndex]);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveCommodityToCommonCritList(changedCriterias)
            }
        });
    }

    openCommonCritGridFindForm(index) {
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.riCommodityToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'RI', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {
        angular.element('#commonCriteriaQuery').modal('hide');

        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.riCommodityToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element('#commodityCritWarningModal').modal('show');
            } else if(!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.commRefNum = this.domain.getCurrentCommodityCodeData().commRefNum;
                this.relationNewRecord = true;
            } else {
                const newCriterias = [];
                for(let i=0;i<selectedCriterias.length ; i++){
                    let criteriaObj ={
                        critCode: selectedCriterias[i].critCode,
                        critDesc: selectedCriterias[i].critDesc,
                        critCodeOrder: selectedCriterias[i].critCodeOrder,
                        origBusinessUnit: selectedCriterias[i].businessUnit,
                        businessUnit: this.userData.businessUnit,
                        commRefNum: this.domain.getCurrentCommodityCodeData().commRefNum,
                        rStatus: "A"
                    }
                    newCriterias.push(criteriaObj)
                }

                this.saveCommodityToCommonCritList(newCriterias);
            }
        }
    }

    openCommonCritQueryModal(){
        this.gridDataCopyBeforeInserting = angular.copy(this.riCommodityToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'RI', true);
    }

    clearFields(){
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal(){
        this.clearFields();
    }

    commonCritGridClickCancel(){
        angular.element('#commonCriteriaQueryModal1').modal('hide');
    }

    saveCommodityToCommonCritData(){
        this.saveCommodityToCommonCritList([this.currentSelectedRecord]);
    }

    saveCommodityToCommonCritList(criteriaList){
        let params = {
            auditCommodityCodeToCommonCritList: criteriaList,
            commRefNum: this.domain.getCurrentCommodityCodeData().commRefNum,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            loginId: this.userData.loginId,
            activateCriterias: true
        }
        this.riCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#commodityCritWarningModal').modal('show');
            }
            else{
                this.relationDataEdited = false;
                this.loadCommonCritList()
            }
        })
    }

    activateCommodityToCommonCritData(){
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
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
                commRefNum: this.domain.getCurrentCommodityCodeData().commRefNum,
                rStatus: "A"
            }
            criteriasToBeActivated.push(criteriaObj)
        }
        let params = {
            auditCommodityCodeToCommonCritList:criteriasToBeActivated ,
            commRefNum: this.domain.getCurrentCommodityCodeData().commRefNum,
            businessUnit: this.userData.businessUnit,
            parentBusinessUnit: this.userData.masterBusinessUnit,
            allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            loginId: this.userData.loginId,
            activateCriterias: true
        }
        this.riCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#commodityCritWarningModal').modal('show');
            }
            else{
                this.relationDataEdited = false;
                this.loadCommonCritList()
            }
        })
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateCommodityToCommonCritData();
                }
            });
    }

    deactivateCommodityToCommonCritData(){
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if(selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit){
            let params = {
                auditCommodityCodeToCommonCritList: selectedCriteriaRelationToBeDeactivated,
                commRefNum: this.domain.getCurrentCommodityCodeData().commRefNum,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: false
            }
            this.riCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#commodityCritWarningModal').modal('show');
                }
                else{
                    this.relationDataEdited = false;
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
            commRefNum: this.domain.getCurrentCommodityCodeData().commRefNum,
            rStatus: "A"
        }

        this.riCommodityToCommonCritListGridData.push(newCommodityToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newCommodityToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
        this.riCommodityToCommonCritListGridData = this.originalGridData;
        this.refreshMapSource();

        if (this.riCommodityToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.riCommodityToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }


}


export default RiCommodityToCommonCritController;