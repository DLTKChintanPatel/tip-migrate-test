'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';

class SmCommodityController extends SupplierMasterController {
    constructor(smCommodityService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smCommodity', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.smCommodityService = smCommodityService;
        this.smCommodityGridContainer = 'smCommodityGridContainer';
        this.smCommodityGenericName = this.enums.SUPPLIER_MASTER_COMMODITY_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = {};
        this.smLineItem = {};
        this.currentIndex = 0;
        this.smDomainData =  {};
        this.smDomainData.smLine =  {};
        this.gridCanEdit = true;
        this.isSmCommodityViewOnly = false;
        this.qyeryButton =(this.userData.restrictSupplier == null? true:false);
    
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });   

        let self = this;                
        $scope.$on('SITE_CODE_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
                self.loadSMCommodityGrid();    
                //self.domain.currentSupplierNumber = self.smCommodityGridData[0].supplierNumber;           
           });  

        this.checkPrerequisites();
        if (this.vari) {
            this.smCommodityGridConfig = this.getListGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smCommodityGridConfig = self.getListGridConfig(self.vari);
            });
        }

        this.loadSupplierStatusList();
        this.loadCommCodeList();
        this.activate(); 
            
        this.smDomainData.smLine =  this.smCommodityGridData;
}

activate() {
    super.activate();   
    this.loadSMCommodityGrid();
    this.applyMenuItemAccess();
}
    
  getListGridConfig(vari){
    let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smCommodityService.getListGridColumns(vari[0]);
        gridConfig['selection'] =  { mode: 'multiple'};
        //gridConfig['editing'] =  { mode: 'cell'};
        gridConfig['editing'] =  { mode: 'row', editEnabled: true};
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit'
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.smCommodityGridContainer);
            this.gridInstance = e.component;
            e.component.selectRowsByIndexes(0);
            var keys = this.gridInstance.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                this.smRowData = e.component.getSelectedRowsData(0)[0];
                if(this.smRowData){
                    let rowData = this.smRowData;
                    super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
                } 
            }        
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);           
            if(e.selectedRowsData.length){
                this.currentIndex = this.smCommodityGridData.indexOf(e.selectedRowsData[0]);
            }       
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            self.domain.setDomainData(e.data);
        }
        gridConfig['customizeColumns'] = (columns) =>  {
            $.each(columns, function (index, col) {
                if (col.dataField === 'supplierStatus') {
                    col.lookup = {
                        dataSource: self.supplierStatusList.supplierStatusCodes,
                        valueExpr: 'supplierStatus',
                        displayExpr: 'supplierStatus'
                    }
                }
                if (col.dataField === 'commRefNum') {
                    col.lookup = {
                        dataSource: self.commCodeList,
                        valueExpr: 'commRefNum',
                        displayExpr: 'commRefNum'
                    }
                }
            });
        } 
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
            this.rowToDelete = e.data;
            let commodityDeleteRequestDTO = {
                businessUnit: this.userData.businessUnit,
                commRefNum: this.rowToDelete.commRefNum,
                siteCode: this.rowToDelete.siteCode,
                supplierNumber: this.rowToDelete.supplierNumber
            }
            this.dataService.deleteCommodityStatus(commodityDeleteRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                $log.info('row deleted');
            });    
    
        }
        gridConfig['onInitNewRow'] = (e) => {

            let newRow = {};
            $log.info('onInitNewRow', e);     
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("businessUnit", "allowEditing", false);
            e.data.whoModified = this.userData.loginId;
            e.component.columnOption("whoModified", "allowEditing", false);
            e.data.dateModified = new Date();
            e.component.columnOption("dateModified", "allowEditing", false);
        
            this.newRow = e.data;
            this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            this.newRow.siteCode = this.domain.currentSiteCode;
            this.newRow.isSmCreating = 'T';
            this.newRow.isSmUpdating = 'F';
            this.newRow.srCommodityStatusPk = null;

            this.newRow.dateModified = this.newRow.dateModified? this.dateToFrmtDate(this.newRow.dateModified) : null;
            
        }

        gridConfig['rowUpdating'] = (e) => {
                $.each(e, function (index, col) {
                    if (col.dataField === 'hostOrganization') {
                        col.lookup = {
                            dataSource: this.hostOrganizationList,
                            valueExpr: 'pfCode',
                            displayExpr: 'pfCode'
                        }
                    }
                }
            )
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smCommodityGridContainer, this.smCommodityGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smCommodityGridContainer, this.smCommodityGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);        
        return gridConfig;   
    }

    loadCommCodeList() {
        this.supplierStatusList = [];
        let codeRequestDTO = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getCommCodeList(codeRequestDTO)
        .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }else{
                this.commCodeList = data.data.commCodeList;
            }
        });
    }


    loadSupplierStatusList() {
        this.supplierStatusList = [];
        let baseSupplierRequestDTO = {
            loginId: this.userData.loginId,
            statusCodeType: 'SUPPLIER',
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSupplierStatusList(baseSupplierRequestDTO)
        .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }else{
                this.supplierStatusList = data.data;
            }
        });
    }

     loadSMCommodityGrid() {
        let commodityRequestDTO = {
            businessUnit: this.userData.businessUnit,
            supplierNumber: this.domain.currentSupplierNumber,
            siteCode: this.domain.currentSiteCode
        };
            this.smCommodityGridData = this.dataService.getCommodityStatusList(commodityRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.smCommodityGridData = data.data.commodityStatusResponseDTO;
            }
            });    

}

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getSM(rowData){
       // return this.smCommodityService.getSmData(rowData);
       return rowData; 
    }

    createSM(){
        //Clear domain data
        //this.smTypeListGridConfig = this.getSmTypeListGrid();
        /* this.smCommodityService.getSmTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.smTypeListGridData = data.smTypes;
                    // this.domain.setCAList(this.caListGridData);
                }
            });
        angular.element('#SmTypeSelect').modal('show'); */
        // this.domain.setDomainData([]);
        // this.navigateToIdentificationTab();  
    };

    navigateToIdentificationTab(rowData) {
        var params = {auditDTO: rowData, fromState: this.fromState};
        $log.info('navigateToCaIdentification', params);
        super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
        this.navigateToIdentification(params);
    }
    
    clickAdd() {
        $log.info('clickAdd');
        this.shadowGrid = this.smCommodityGridData;
        this.gridInstance.addRow(this.smCommodityGridContainer);
    }
    
    clickPrevious() {
        $log.info('clickPrevious');
        if (this.currentIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(--this.currentIndex);
    }
    
    clickNext() {
        $log.info('clickNext');
        if (this.currentIndex < 0 || this.currentIndex >= (this.smCommodityGridData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(++this.currentIndex);
        
    }
    
    clickFirst() {
        $log.info('clickFirst');
        if (this.currentIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(0);     
    }

    clickLast() {
        $log.info('clickLast');
        if (this.currentIndex < 0 || this.currentIndex == (this.smCommodityGridData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(this.smCommodityGridData.length-1);     
    }

    setDomainData(result){
        this.smRecords = result;
    }

    getDomainData(){
        return this.smRecords;
    }

    updateViews(){
        $log.info('updateViews');
        this.smLineItemOrig = jQuery.extend(true, {}, this.smLineItem);
    }

    rowValidation(){
        
        if (!this.newRow.commRefNum){
            this.warningMessage = this.vari[0].ENTER_COMM_CODE;
            angular.element('#warningMess').modal('show');
        }
        
        if (!this.newRow.supplierStatus){
            this.warningMessage = this.vari[0].ENTER_SUUPLIER_STATUS;
            angular.element('#warningMess').modal('show');
        }        
        return true;
    }

    saveData(){
        this.gridInstance.saveEditData();

        let obj = this.shadowGrid.find(o => o.commRefNum === this.newRow.commRefNum && o.commDesc );
     
        if (!this.newRow.commRefNum){
            this.warningMessage = this.vari[0].ENTER_COMM_CODE;
            angular.element('#warningMess').modal('show');
        } else if (obj) {
            this.warningMessage = this.vari[0].DUPLICATE;
            angular.element('#warningMess').modal('show');
        } else if (!this.newRow.supplierStatus){
            this.warningMessage = this.vari[0].ENTER_SUPPLIER_STATUS;
            angular.element('#warningMess').modal('show');
        } else {
            this.smCommodityGridData = this.dataService.saveCommodityStatus(this.newRow)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                    angular.element('#warnMess').modal('show');
                }   
            this.loadSMCommodityGrid();
            }); 
            
        }   
                
    }

    checkPrerequisites() {
        if (angular.isObject(this.domain.currentSiteCode)) {
            this.$state.go('error', { data: "SITE_CODE not set" });                    
            angular.element('#warnMess').modal('show');
        }
        if (angular.isObject(this.domain.currentSupplierNumber)) {
            this.$state.go('error', { data: "SUPPLIER not set" });                    
            angular.element('#warnMess').modal('show');
        }
    }

    dateToFrmtDate(dateObj) {
        if(dateObj){
            let date = new Date(dateObj);
            let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
            return frmtDate;
        }else{
            return null;
        }
    }
    
    processMassUpdate(){
        this.massUpdateRecords = [];
            var dataGrid = getGridInstance(this.gridContainer);
            var keys = this.gridInstance.getSelectedRowKeys();
            if (keys.length > 0){
                for (var dataIndex = 0; dataIndex < keys.length; dataIndex++){
                    var massUpdateRecord = 
                    {
                        "supplierNumber": keys[dataIndex].supplierNumber, 
                        "siteCode": keys[dataIndex].siteCode,
                        "supplierStatus":keys[dataIndex].supplierStatus,
                        "businessUnit":keys[dataIndex].businessUnit,
                        "whoModified":keys[dataIndex].whoModified,
                        "commRefNum":keys[dataIndex].commRefNum,
                        "dateModified":keys[dataIndex].dateModified? this.dateToFrmtDate(keys[dataIndex].dateModified) : null,
                        "isSmUpdating":'T',
                        "isSmCreating":'F'
                    }
                    this.massUpdateRecords.push(massUpdateRecord);
                }
        
                var params = 
                {
                    "commodityRecords": this.massUpdateRecords,
                    "businessUnit": this.userData.businessUnit,
                    "masterBusinessUnit": this.userData.masterBusinessUnit,
                    "activateOutboundRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
                    "loginId": this.userData.loginId
                }
                this.dataService.processCommodityStatusMassUpdate(params).then(data => {
                this.loadSMCommodityGrid();
                })
                }
        angular.element('#massUpdate').modal('hide');
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmCommodityViewOnly = true;
        this.gridCanEdit = false;
    }
    
    clickHideWarning() {
        angular.element('#warningMess').modal('hide');
    }

}

export default SmCommodityController;
