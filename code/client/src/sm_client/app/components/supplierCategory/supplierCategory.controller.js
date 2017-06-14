'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../grid/grid.controller';

class SupplierCategoryController extends ComponentController {
    constructor(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope) {
        super('supplierCategory', dataService, $state, $q, $scope);

        $("#general").css("display","block");
        $("#generalTab").addClass(" active").css("height","40px");
        $log.info('Suppier category Constructor for[', name, ']');
        super.activate();

        this.vari = this.dataService.returnLanguage();        
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });
        this.activeOrCalenderMonths = ["A","C"];
        this.certValue = ["S","P","B"];
        this.ratingOptions = {
            "O3":"Overall 3 Month",
            "O6":"Overall 6 Month",
            "O12":"Overall 12 Month",
            "Q3":"Quality 3 Month",
            "Q6":"Quality 6 Month",
            "Q12":"Quality 12 Month",
            "D3":"Delivery 3 Month",
            "D6":"Delivery 6 Month",
            "D12":"Delivery 12 Month"
        }
        this.SkipLotRatingOptions = {
            "O3":"Overall 3 Month",
            "O6":"Overall 6 Month",
            "O12":"Overall 12 Month",
            "Q3":"Quality 3 Month",
            "Q6":"Quality 6 Month",
            "Q12":"Quality 12 Month",
            "D3":"Delivery 3 Month",
            "D6":"Delivery 6 Month",
            "D12":"Delivery 12 Month"
        } 
        this.ncGridContainer = 'ncGridContainer';
        this.listGridContainer = 'listGridContainer';
        this.supplierCategoryService = supplierCategoryService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridInstance = null;
        this.ncGridConfig = this.ncGetGridConfig();
        this.listGridConfig = this.listGetGridConfig();
        this.gridCanEdit = true;
        this.srCategorySpecificData = {};
        this.loadNCDispositionScaleFactorsGrid();
        this.loadListGrid();
        
        this.commentAttachSettings = {
            isViewOnly: false,
            moduleType: "AM",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.receivingGridContainer = 'receivingGridContainer';
        this.receivingGridConfig = this.getReceivingScaleFactorsGridConfig();
        this.receivingGridCanEdit = true;
        this.loadReceivingScaleFactorsGrid();
        this.poGridContainer = 'poGridContainer';
        this.poGridConfig = this.getPoScaleFactorsGridConfig();
        this.poGridCanEdit = true;
        this.loadPoScaleFactorsGrid();
        this.historyGridContainer = 'historyGridContainer';
        this.historyGridConfig = this.getHistoryGridConfig();
        this.historyGridCanEdit = true;
        this.loadHistoryGrid();

        this.historyAttachSettings = {
            isViewOnly: true,
            moduleType: "AM",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.qualitativeGridContainer = 'poGridContainer';
        this.qualitativeGridConfig = this.getPoScaleFactorsGridConfig();
        this.qualitativeGridCanEdit = true;
        this.loadQualitativeScaleFactorsGrid();
	}

    ncGetGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierCategoryService.getDispositionScaleFactorsGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
            //     e.editorOptions.maxLength = 50;
            // }
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
            //     e.editorOptions.maxLength = 25;
            //     e.editorElement.addClass("uppercase"); 
            // }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            // e.component.columnOption("vendorType", "allowEditing", false);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     this.warningMessage = 'You are not authorized to edit this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            //     e.cancel = true; 
            // }
        }
        gridConfig['onRowUpdated'] = (e) => {
            // this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     e.cancel = true; 
            //     this.warningMessage = 'You are not authorized to delete this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            // }else{
            //     let defer = $.Deferred();
            //     this.deleteRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            // e.data.businessUnit = this.userData.businessUnit;
            // e.component.columnOption("vendorType", "allowEditing", true);
            // e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            // if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
            //     e.data.vendorType = angular.uppercase(e.data.vendorType);
            // }
            // if(e.data.vendorType){
            //     let defer = $.Deferred();
            //     this.insertRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }else{
            //     this.warningMessage = 'Supplier Type code can not be left blank.';
            //     angular.element('#warningMess').modal('show'); 
            //     e.cancel = true;
            // }
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            // var dataGrid = getGridInstance(this.gridContainer);
            // var selectedRows = dataGrid.getSelectedRowsData();
            // let selectedRow = selectedRows[0];
            // let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            // if(selectedRowIndex != -1){
            //     this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
            //     this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            // }
        }

        return gridConfig;   
    }

    listGetGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierCategoryService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);

        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
            //     e.editorOptions.maxLength = 50;
            // }
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
            //     e.editorOptions.maxLength = 25;
            //     e.editorElement.addClass("uppercase"); 
            // }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            // e.component.columnOption("vendorType", "allowEditing", false);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     this.warningMessage = 'You are not authorized to edit this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            //     e.cancel = true; 
            // }
        }
        gridConfig['onRowUpdated'] = (e) => {
            // this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     e.cancel = true; 
            //     this.warningMessage = 'You are not authorized to delete this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            // }else{
            //     let defer = $.Deferred();
            //     this.deleteRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            // e.data.businessUnit = this.userData.businessUnit;
            // e.component.columnOption("vendorType", "allowEditing", true);
            // e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            // if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
            //     e.data.vendorType = angular.uppercase(e.data.vendorType);
            // }
            // if(e.data.vendorType){
            //     let defer = $.Deferred();
            //     this.insertRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }else{
            //     this.warningMessage = 'Supplier Type code can not be left blank.';
            //     angular.element('#warningMess').modal('show'); 
            //     e.cancel = true;
            // }
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            // var dataGrid = getGridInstance(this.gridContainer);
            // var selectedRows = dataGrid.getSelectedRowsData();
            // let selectedRow = selectedRows[0];
            // let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            // if(selectedRowIndex != -1){
            //     this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
            //     this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            // }
        }

        return gridConfig;   
    }

    loadNCDispositionScaleFactorsGrid(){
        this.ncDispositionScaleFactorsData = []
    }

    loadListGrid(){
        let userData = this.dataService.getUser().getUserData();
        let params = {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit
        } 
          this.listData = this.supplierCategoryService.getSupplierListData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.listData = data.srCategoryList;             
                $log.info('RESULTS: ', this.listData);
                if(this.listData){
                    this.getSrCategoryData(this.listData[0]);
                }
            });
    }

    getSrCategoryData(categoryInfo){
            let params ={
                loginId :this.userData.loginId,
                businessUnit:this.userData.businessUnit,
                supplierCategory: categoryInfo.srCategory
            }

            this.supplierCategoryService.getSrCategoryData(params).then(data =>{
                $log.info('getSrCategoryData: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                else{
                    this.srCategorySpecificData = data;             
                    $log.info('SrCategory Specific Data : ', this.srCategorySpecificData);
                    this.updateCategoryInfo();
                }

            });
    }

    updateCategoryInfo(){
        this.srCategory =  this.srCategorySpecificData.supplierCategory.srCategory;
        this.srCategoryDescription = this.srCategorySpecificData.supplierCategory.srCategoryDesc;
        this.calcActiveOrCal = this.srCategorySpecificData.supplierCategory.calcActiveOrCal;
        this.dormantInactiveMonths = this.srCategorySpecificData.supplierCategory.dormantInactiveMonths;
        this.srCertFromSmPn = this.srCategorySpecificData.supplierCategory.srCertFromSmPn;
        this.srCategoryRevision = this.srCategorySpecificData.supplierCategory.srCategoryRev;
        this.srCategoryRevisionBy = this.srCategorySpecificData.supplierCategory.revisedBy;
        this.srCategoryDateRevised = this.srCategorySpecificData.supplierCategory.revisionDate;
        this.certCreditAmount = this.srCategorySpecificData.supplierCategory.certCreditAmount;
        this.certCreditPercnt = this.srCategorySpecificData.supplierCategory.certCreditPercnt;
        this.bidcalcUseRate = this.srCategorySpecificData.supplierCategory.bidcalcUseRate;
        this.useInSkipLot = this.srCategorySpecificData.supplierCategory.useInSkipLot;
        this.setResetCategoryForSkipLot = this.srCategorySpecificData.supplierCategory.setResetCategoryForSkipLot;
        this.setOrResetFlag = this.srCategorySpecificData.supplierCategory.setOrResetFlag;
        this.skipLotUseRating = this.srCategorySpecificData.supplierCategory.skipLotUseRating;
        this.skipFrequency = this.srCategorySpecificData.supplierCategory.skipFrequency;
        this.qualLotsReq = this.srCategorySpecificData.supplierCategory.qualLotsReq;
        this.overrideDays = this.srCategorySpecificData.supplierCategory.overrideDays;
        this.lowRatingDisableSkipLot = this.srCategorySpecificData.supplierCategory.lowRatingDisableSkipLot;
        this.lowRatingResetQualLots = this.srCategorySpecificData.supplierCategory.lowRatingResetQualLots;

    }

    getReceivingScaleFactorsGridConfig(){
        let receivingGridConfig = new GridController().getGridDefaultConfig();
        receivingGridConfig['columns'] = this.supplierCategoryService.getReceivingScaleFactorsGridColumns(this.vari[0]);
        receivingGridConfig['editing'] =  {
            mode: 'row'
        }
        receivingGridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        receivingGridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }
        receivingGridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        receivingGridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        receivingGridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
            //     e.editorOptions.maxLength = 50;
            // }
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
            //     e.editorOptions.maxLength = 25;
            //     e.editorElement.addClass("uppercase"); 
            // }
        }
        receivingGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            // e.component.columnOption("vendorType", "allowEditing", false);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     this.warningMessage = 'You are not authorized to edit this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            //     e.cancel = true; 
            // }
        }
        receivingGridConfig['onRowUpdated'] = (e) => {
            // this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        receivingGridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     e.cancel = true; 
            //     this.warningMessage = 'You are not authorized to delete this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            // }else{
            //     let defer = $.Deferred();
            //     this.deleteRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }
        }
        receivingGridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        receivingGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            // e.data.businessUnit = this.userData.businessUnit;
            // e.component.columnOption("vendorType", "allowEditing", true);
            // e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        receivingGridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            // if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
            //     e.data.vendorType = angular.uppercase(e.data.vendorType);
            // }
            // if(e.data.vendorType){
            //     let defer = $.Deferred();
            //     this.insertRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }else{
            //     this.warningMessage = 'Supplier Type code can not be left blank.';
            //     angular.element('#warningMess').modal('show'); 
            //     e.cancel = true;
            // }
        }
        receivingGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            // var dataGrid = getGridInstance(this.receivingGridContainer);
            // var selectedRows = dataGrid.getSelectedRowsData();
            // let selectedRow = selectedRows[0];
            // let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            // if(selectedRowIndex != -1){
            //     this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
            //     this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            // }
        }

        return receivingGridConfig;   
    }

    loadReceivingScaleFactorsGrid(){
        this.receivingScaleFactorsData = []
    }

    getPoScaleFactorsGridConfig(){
        let poGridConfig = new GridController().getGridDefaultConfig();
        poGridConfig['columns'] = this.supplierCategoryService.getPOScaleFactorsGridColumns(this.vari[0]);
        poGridConfig['editing'] =  {
            mode: 'row'
        }
        poGridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        poGridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }
        poGridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        poGridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        poGridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
            //     e.editorOptions.maxLength = 50;
            // }
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
            //     e.editorOptions.maxLength = 25;
            //     e.editorElement.addClass("uppercase"); 
            // }
        }
        poGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            // e.component.columnOption("vendorType", "allowEditing", false);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     this.warningMessage = 'You are not authorized to edit this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            //     e.cancel = true; 
            // }
        }
        poGridConfig['onRowUpdated'] = (e) => {
            // this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        poGridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     e.cancel = true; 
            //     this.warningMessage = 'You are not authorized to delete this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            // }else{
            //     let defer = $.Deferred();
            //     this.deleteRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }
        }
        poGridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        poGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            // e.data.businessUnit = this.userData.businessUnit;
            // e.component.columnOption("vendorType", "allowEditing", true);
            // e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        poGridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            // if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
            //     e.data.vendorType = angular.uppercase(e.data.vendorType);
            // }
            // if(e.data.vendorType){
            //     let defer = $.Deferred();
            //     this.insertRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }else{
            //     this.warningMessage = 'Supplier Type code can not be left blank.';
            //     angular.element('#warningMess').modal('show'); 
            //     e.cancel = true;
            // }
        }
        poGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            // var dataGrid = getGridInstance(this.poGridContainer);
            // var selectedRows = dataGrid.getSelectedRowsData();
            // let selectedRow = selectedRows[0];
            // let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            // if(selectedRowIndex != -1){
            //     this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
            //     this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            // }
        }

        return poGridConfig;   
    }

    loadPoScaleFactorsGrid(){
        this.poScaleFactorsData = []
    }

    getHistoryGridConfig(){
        let historyGridConfig = new GridController().getGridDefaultConfig();
        historyGridConfig['columns'] = this.supplierCategoryService.getHistoryGridColumns(this.vari[0]);
        historyGridConfig['editing'] =  {
            mode: 'row'
        }
        historyGridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        historyGridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }
        historyGridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        historyGridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
             let params = {
                "moduleType" : "SR",
                "rStatus" : "A",
                "mtsn" : e.data.commentsMtsn,
                "businessUnit" : e.data.businessUnit
            }
            if(e.data.commentsMtsn != 0){
            this.historyCommentsData = this.supplierCategoryService.getSupplierHistoryCommentsData(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { data: data.message });                    
                    }
                    this.historyCommentsData = data;             
                    $log.info('RESULTS: ', this.historyCommentsData);
                });
            }
        }
        historyGridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
            //     e.editorOptions.maxLength = 50;
            // }
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
            //     e.editorOptions.maxLength = 25;
            //     e.editorElement.addClass("uppercase"); 
            // }
        }
        historyGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            // e.component.columnOption("vendorType", "allowEditing", false);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     this.warningMessage = 'You are not authorized to edit this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            //     e.cancel = true; 
            // }
        }
        historyGridConfig['onRowUpdated'] = (e) => {
            // this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        historyGridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     e.cancel = true; 
            //     this.warningMessage = 'You are not authorized to delete this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            // }else{
            //     let defer = $.Deferred();
            //     this.deleteRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }
        }
        historyGridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        historyGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            // e.data.businessUnit = this.userData.businessUnit;
            // e.component.columnOption("vendorType", "allowEditing", true);
            // e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        historyGridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            // if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
            //     e.data.vendorType = angular.uppercase(e.data.vendorType);
            // }
            // if(e.data.vendorType){
            //     let defer = $.Deferred();
            //     this.insertRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }else{
            //     this.warningMessage = 'Supplier Type code can not be left blank.';
            //     angular.element('#warningMess').modal('show'); 
            //     e.cancel = true;
            // }
        }
        historyGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            // var dataGrid = getGridInstance(this.historyGridContainer);
            // var selectedRows = dataGrid.getSelectedRowsData();
            // let selectedRow = selectedRows[0];
            // let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            // if(selectedRowIndex != -1){
            //     this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
            //     this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            // }
        }

        return historyGridConfig;   
    }

    loadHistoryGrid(){
        let userData = this.dataService.getUser().getUserData();
        let params = {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "supplierCategory" : "DEFAULT"
        } 
          this.historyGridData = this.supplierCategoryService.getSupplierHistoryData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.historyGridData = data.supplierCategoryHist;             
                $log.info('RESULTS: ', this.historyGridData);
            });
    }
    

    getQualitativeScaleFactorsGridConfig(){
        let qualitativeGridConfig = new GridController().getGridDefaultConfig();
        qualitativeGridConfig['columns'] = this.supplierCategoryService.getQualitativeScaleFactorsGridColumns(this.vari[0]);
        qualitativeGridConfig['editing'] =  {
            mode: 'row'
        }
        qualitativeGridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        qualitativeGridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }
        qualitativeGridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        qualitativeGridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        qualitativeGridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorTypeDesc') {
            //     e.editorOptions.maxLength = 50;
            // }
            // if (e.parentType == 'dataRow' && e.dataField == 'vendorType') {
            //     e.editorOptions.maxLength = 25;
            //     e.editorElement.addClass("uppercase"); 
            // }
        }
        qualitativeGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            // e.component.columnOption("vendorType", "allowEditing", false);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     this.warningMessage = 'You are not authorized to edit this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            //     e.cancel = true; 
            // }
        }
        qualitativeGridConfig['onRowUpdated'] = (e) => {
            // this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        qualitativeGridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            // if(e.data.businessUnit != this.userData.businessUnit){
            //     e.cancel = true; 
            //     this.warningMessage = 'You are not authorized to delete this Supplier type code.';
            //     angular.element('#warningMess').modal('show');
            // }else{
            //     let defer = $.Deferred();
            //     this.deleteRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }
        }
        qualitativeGridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        qualitativeGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            // e.data.businessUnit = this.userData.businessUnit;
            // e.component.columnOption("vendorType", "allowEditing", true);
            // e.component.columnOption("vendorTypeDesc", "allowEditing", true);
        }
        qualitativeGridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            // if (e.data.vendorType || e.data.vendorType === "" && e.data.vendorType !== ""){
            //     e.data.vendorType = angular.uppercase(e.data.vendorType);
            // }
            // if(e.data.vendorType){
            //     let defer = $.Deferred();
            //     this.insertRow(e.data, defer);
            //     e.cancel = defer.promise();
            // }else{
            //     this.warningMessage = 'Supplier Type code can not be left blank.';
            //     angular.element('#warningMess').modal('show'); 
            //     e.cancel = true;
            // }
        }
        qualitativeGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            // var dataGrid = getGridInstance(this.qualitativeGridContainer);
            // var selectedRows = dataGrid.getSelectedRowsData();
            // let selectedRow = selectedRows[0];
            // let selectedRowIndex = this.supplierTypeListGridData.indexOf(selectedRow);
            // if(selectedRowIndex != -1){
            //     this.supplierTypeListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
            //     this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            // }
        }

        return qualitativeGridConfig;   
    }

    loadQualitativeScaleFactorsGrid(){
        this.qualitativeScaleFactorsData = []
    }

}

export default SupplierCategoryController;