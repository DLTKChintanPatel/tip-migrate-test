// LINT_TAG AF589981E308C5B71364B5622A6D4387EDD567A0055E451D24143F622B1E83BD
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../riPartGroupToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class RiPartGroupToCommonCritController extends PartGroupToCommonRelationController {
    constructor(riPartGroupToCommonCritService, dataService, $state, ripartgrouptocommonrelationdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('riPartGroupToCommonCrit', dataService, ripartgrouptocommonrelationdomain, riPartGroupToCommonCritService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.$compile = $compile;
        this.scope = $scope;
        this.riPartGroupToCommonCritListGridContainer = 'riPartGroupToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer'
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.riPartGroupToCommonCritService = riPartGroupToCommonCritService;
        this.domain = ripartgrouptocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if($stateParams && $stateParams.accessType && $stateParams.accessType == "V"){
            this.isScreenReadOnly = true
        }
        this.originalGridData = [];
        this.riPartGroupToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.refreshMapSource();
        this.riPartGroupToCommonCritListGridConfig = this.getPartGroupToCommonCritGridConfig();
        this.relationDataEdited = false;
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('PART_GROUP_RECORD_CHANGED',function(event,arg){
            self.loadCommonCritList();
        });

    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.riPartGroupToCommonCritListGridData.slice(),
            paginate: false
        }); 
    }

    getActiveInactiveCriterias(){
        this.loadCommonCritList();
    }

    loadCommonCritList(){
        let currentPartGroupCode = this.domain.getCurrentPartGroupData();
        if(currentPartGroupCode){
            let params ={
                partGroup: currentPartGroupCode.partGroup,
                rStatus: "A",
                activatedCriterias: !this.queryInactiveCriterias,
                getAllRecords: false
            }
            this.riPartGroupToCommonCritService.getRIPartGroupToCommonCriteriaList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    const modalElem = angular.element('#partGroupToCommonCritListWarningModal');
                    modalElem.modal('show');
                }
                else{
                    this.riPartGroupToCommonCritListGridData = data.partGroupToCommonCritList
                    this.originalGridData = angular.copy(data.partGroupToCommonCritList)
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.riPartGroupToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.riPartGroupToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            })
        }
    }


    getPartGroupToCommonCritGridConfig(){
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riPartGroupToCommonCritService.getPartGroupToCommonCritListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500

        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);   
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
            let lastSelectedRow = self.currentSelectedRecord;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
            if(!this.isScreenReadOnly ){
                this.initDragging(e.element, this);
            }
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.domain.partGroupCritList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.domain.partGroupCritList= items;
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
        let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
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
                draggingIndex = self.riPartGroupToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.riPartGroupToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.riPartGroupToCommonCritListGridData[targetIndex]);
                const changedCriterias = [];
                for (var dataIndex = 0; dataIndex < self.riPartGroupToCommonCritListGridData.length; dataIndex++) {
                    if ((self.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                        changedCriterias.push(self.riPartGroupToCommonCritListGridData[dataIndex]);
                    }
                }
                self.riPartGroupToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.riPartGroupToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                changedCriterias.push(self.riPartGroupToCommonCritListGridData[targetIndex]);
                changedCriterias.push(self.riPartGroupToCommonCritListGridData[draggingIndex]);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveRIPartGroupToCommonCritList(changedCriterias)
            }
        });
    }

    openCommonCritQueryModal(){
        this.gridDataCopyBeforeInserting = angular.copy(this.riPartGroupToCommonCritListGridData);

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

    openCommonCritGridFindForm(index) {
        let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.riPartGroupToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'RI', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {
        angular.element('#commonCriteriaQuery').modal('hide');

        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.riPartGroupToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element('#partGroupCritWarningModal').modal('show');
            } else if(!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.partGroup = this.domain.getCurrentPartGroupData().partGroup;
            } else {
                const newCriterias = [];
                for(let i=0;i<selectedCriterias.length ; i++){
                    let criteriaObj ={
                        critCode: selectedCriterias[i].critCode,
                        critDesc: selectedCriterias[i].critDesc,
                        critCodeOrder: selectedCriterias[i].critCodeOrder,
                        origBusinessUnit: selectedCriterias[i].businessUnit,
                        businessUnit: this.userData.businessUnit,
                        partGroup: this.domain.getCurrentPartGroupData().partGroup,
                        rStatus: "A"
                    }
                    newCriterias.push(criteriaObj)
                }

                this.saveRIPartGroupToCommonCritList(newCriterias);
            }
        }
    }

    saveRIPartGroupToCommonCritData(){
        this.saveRIPartGroupToCommonCritList([this.currentSelectedRecord]);
    }

    saveRIPartGroupToCommonCritList(criteriaList){
        if(this.riPartGroupToCommonCritListGridData && this.riPartGroupToCommonCritListGridData.length > 0){
            let params = {
                auditPgrpToCommonCritList: criteriaList,
                partGroup: this.domain.getCurrentPartGroupData().partGroup,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: true
            }
            this.riPartGroupToCommonCritService.saveRIPartGroupToCommonCritData(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#partGroupToCommonCritListWarningModal').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
    }

    activatePartGroupToCommonCritData(){
        let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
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
                    partGroup: this.domain.getCurrentPartGroupData().partGroup,
                    rStatus: "A"
                }
                criteriasToBeActivated.push(criteriaObj)
            }
            let params = {
                auditPgrpToCommonCritList:criteriasToBeActivated ,
                partGroup: this.domain.getCurrentPartGroupData().partGroup,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: true
            }
            this.riPartGroupToCommonCritService.saveRIPartGroupToCommonCritData(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#partGroupToCommonCritListWarningModal').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivatePartGroupToCommonCritData();
                }
            });
    }

    deactivatePartGroupToCommonCritData(){
        let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if(selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit){
            let params = {
                auditPgrpToCommonCritList: selectedCriteriaRelationToBeDeactivated,
                partGroup: this.domain.getCurrentPartGroupData().partGroup,
                businessUnit: this.userData.businessUnit,
                parentBusinessUnit: this.userData.masterBusinessUnit,
                allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                loginId: this.userData.loginId,
                activateCriterias: false
            }
            this.riPartGroupToCommonCritService.saveRIPartGroupToCommonCritData(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element('#partGroupToCommonCritListWarningModal').modal('show');
                }
                else{
                    this.loadCommonCritList()
                }
            })
        }
        else{
            
        }
    }

    addPartGroupCommonCrit() {
        const newPartGroupToCommonCrit = {
            critCode: '',
            critDesc: '',
            passFailedRequired: false,
            businessUnit: this.userData.businessUnit,
            origBusinessUnit: '',
            partGroup: this.domain.getCurrentPartGroupData().partGroup,
        };
        this.riPartGroupToCommonCritListGridData.push(newPartGroupToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newPartGroupToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    rowCancelChanges() {
        this.riPartGroupToCommonCritListGridData = angular.copy(this.originalGridData);
        this.relationDataEdited = false;
        this.refreshMapSource();

        if (this.riPartGroupToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.riPartGroupToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }
}


export default RiPartGroupToCommonCritController;