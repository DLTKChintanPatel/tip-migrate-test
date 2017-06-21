'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../grid/grid.controller';

class SupplierCategoryController extends ComponentController {
    constructor(dataService, supplierCategoryService, suppliercategorydomain, $state, $stateParams, $q, $scope) {
        super('supplierCategory', dataService, $state, $q, $scope);

        $("#list").css("display","block");
        $("#listTab").addClass(" active").css("height","40px");
        $log.info('Suppier category Constructor for[', name, ']');
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        var self = this;
        /*Based on menu item access set following flag*/
        if(!this.userData.menuAccessMap.frmSrSetup){
            this.gridCanEdit = false;
            this.isSrSetupReadOnly =  true;
            this.warningMessage = "You are not authorized to access SR Setup";
            this.$state.go('error', { data: this.warningMessage });
        } else if(this.userData.menuAccessMap.frmSrSetup.accessType == "E"){
            this.gridCanEdit = true;
            this.isSrSetupReadOnly =  false;
        } else if(this.userData.menuAccessMap.frmSrSetup.accessType == "V"){
            this.gridCanEdit = false;
            this.isSrSetupReadOnly =  true;
        }

        this.vari = this.dataService.returnLanguage();        
        this.supplierCategoryService = supplierCategoryService;
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });
        this.activeOrCalenderMonths = {
            "A":"Active",
            "C":"Calender",
        };
        this.certValue = {
            "S":"Supplier Master",
            "P":"Part Number",
            "B":"Both"
        };
        this.RateMethod = ["Window", "Scale"];
        this.partNumberValidations = ["L", "V"];
        this.capabilityValidations = ["O","L","V"];
        this.supplierTypeValidations = ["O","L","V","N"];
        this.commodityCodeValidations = ["O","L","V","N"];
        this.ratingOptions = {
            "O3":"Overall 3 Month",
            "O6":"Overall 6 Month",
            "O03":"Overall 3 Month",
            "O06":"Overall 6 Month",
            "O12":"Overall 12 Month",
            "Q03":"Quality 3 Month",
            "Q6":"Quality 6 Month",
            "Q12":"Quality 12 Month",
            "D03":"Delivery 3 Month",
            "D06":"Delivery 6 Month",
            "D12":"Delivery 12 Month"
        }
        this.SkipLotRatingOptions = {
            "O03":"Overall 3 Month",
            "O06":"Overall 6 Month",
            "O12":"Overall 12 Month",
            "Q03":"Quality 3 Month",
            "Q06":"Quality 6 Month",
            "Q12":"Quality 12 Month",
            "D03":"Delivery 3 Month",
            "D06":"Delivery 6 Month",
            "D12":"Delivery 12 Month"
        } 

        this.alertUseRateOptions = {
            "O01":"Overall 1 Month",
            "O03":"Overall 3 Month",
            "O06":"Overall 6 Month",
            "O12":"Overall 12 Month",
            "Q01":"Quality 1 Month",
            "Q03":"Quality 3 Month",
            "Q06":"Quality 6 Month",
            "Q12":"Quality 12 Month",
            "D01":"Delivery 1 Month",
            "D03":"Delivery 3 Month",
            "D06":"Delivery 6 Month",
            "D12":"Delivery 12 Month"
        }
        this.ncScaleGridContainer = 'ncScaleGridContainer';
        this.categoryListGridContainer = 'categoryListGridContainer';
        this.recDeliveryGridContainer = 'recDeliveryGridContainer';
        this.poDeliveryGridContainer = 'poDeliveryGridContainer';
        this.historyGridContainer = 'historyGridContainer';
        this.qicWeightsGridContainer = 'poGridContainer';

        
        this.recDeliveryGridCanEdit = this.gridCanEdit;
        this.poScaleGridCanEdit = this.gridCanEdit;
        this.historyGridCanEdit = false;
        this.categoryListgridCanEdit = this.gridCanEdit;
        this.qicWeightsGridCanEdit = this.gridCanEdit;
        this.ncScaleGridCanEdit = this.gridCanEdit;
        
        //Check for duplicate fields in column when inserting or editing grid.
        this.checkForDupInNcScale = (options) => {
            if (self.ncScaleData && self.ncScaleData.length > 0) {
                let dupCount = self.ncScaleData.filter((el) => {
                    return el.ncDisposition == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.vari[0].DUPLICATE_RECORD_IN_GRID;
                    return false;
                } else {
                    return true;
                }
            }
            else { return true; }
        }
        this.checkForDupInRecScale = (options) => {
            if (self.recDeliveryScaleData && self.recDeliveryScaleData.length > 0) {
                let dupCount = self.recDeliveryScaleData.filter((el) => {
                    return el.daysEarlyLate == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.vari[0].DUPLICATE_RECORD_IN_GRID;
                    return false;
                } else {
                    return true;
                }
            }
            else { return true; }
        }
        this.checkForDupInQicWeights = (options) => {
            if (self.qicWeightsData && self.qicWeightsData.length > 0) {
                let dupCount = self.qicWeightsData.filter((el) => {
                    return el.qicCode == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.vari[0].DUPLICATE_RECORD_IN_GRID;
                    return false;
                } else {
                    return true;
                }
            }
            else { return true; }
        }
        this.checkForDupInPoScale = (options) => {
            if (self.poDeliveryScaleData && self.poDeliveryScaleData.length > 0) {
                let dupCount = self.poDeliveryScaleData.filter((el) => {
                    return el.daysEarlyLate == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.vari[0].DUPLICATE_RECORD_IN_GRID;
                    return false;
                } else {
                    return true;
                }
            }
            else { return true; }
        }

        //Need to pass this variable to access scope in customizeColumns property
        this.ncScaleGridConfig = this.ncGetGridConfig(this);
        this.categoryListGridConfig = this.listGetGridConfig();
        this.recDeliveryScaleGridConfig = this.getReceivingScaleFactorsGridConfig(this);
        this.poDeliveryGridConfig = this.getPoScaleFactorsGridConfig(this);
        this.historyGridConfig = this.getHistoryGridConfig();
        this.qicWeightsGridConfig = this.getQualitativeScaleFactorsGridConfig(this); //Need to pass this variable to access scope in customizeColumns property

        this.srCategorySpecificData = {};
        this.isCategoryCreating = false;
        this.isCategoryUpdating = false;
        this.isCategoryDeleting = false;
        this.isRecScaleUpdating = false;
        this.isNcScaleUpdating =  false;
        this.isPoScaleUpdating =  false;
        this.isQicWeightsUpdating = false;
        this.isCommentsUpdating = false;
        this.loadListGrid();

        this.commentAttachSettings = {
            isViewOnly: this.isSrSetupReadOnly,
            moduleType: "SR",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: true,
            canShowProprietary: true,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        
        this.historyAttachSettings = {
            isViewOnly: true,
            moduleType: "SR",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.setAttachmentBars();
        this.bindTabEventsToFields();
	}

    setAttachmentBars() {
        this.setupAttachBars(this.historyAttachSettings);
        this.setupAttachBars(this.commentAttachSettings);
    }

    ncGetGridConfig(scope){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierCategoryService.getDispositionScaleFactorsGridColumns(this.vari[0], scope.checkForDupInNcScale);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['customizeColumns'] = (columns) =>  {
            $.each(columns, function (index, col) {
                if (col.dataField === 'ncDisposition') {
                    col.lookup = {
                        dataSource: scope.ncDispositionCodes,
                        valueExpr: 'disCode',
                        displayExpr: 'disCode'
                    }
                }
            });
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
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            e.component.columnOption("ncDisposition", "allowEditing", false);
        }
        gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.isNcScaleUpdating = true;
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        }

        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("ncDisposition", "allowEditing", true);
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.isNcScaleUpdating = true;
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
            var dataGrid = getGridInstance(this.historyGridContainer);
            this.historyGridData = [];
            dataGrid.refresh();
            if(this.categoryListGridData && e.selectedRowsData[0]){
                this.getSrCategoryData(e.selectedRowsData[0]);
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            openTab(event, 'general'); 
            // var dataGrid = getGridInstance(this.historyGridContainer);
            // this.historyGridData = [];
            // dataGrid.refresh();
            // if(this.categoryListGridData){
            //     this.getSrCategoryData(e.data);
            // }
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
            $log.info('onRowRemoving', e);
            let defer = $.Deferred();
            this.deleteSrCategory(e.data, defer);
            e.cancel = defer.promise();
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            this.emptyCategoryInfo();
            openTab(event, 'general')
            // $("#general").css("display","block");
            // $("#generalTab").addClass(" active").css("height","40px");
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

    loadListGrid(){
        let userData = this.dataService.getUser().getUserData();
        let params = {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit
        } 
        this.supplierCategoryService.getSupplierCategoryListData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.categoryListGridData = data.srCategoryList;             
                $log.info('RESULTS: ', this.categoryListGridData);
                if(this.categoryListGridData){
                    this.getSrCategoryData(this.categoryListGridData[0]);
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
        // generalTab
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

        //History 
        this.historyGridData = this.srCategorySpecificData.supplierCategoryHist;  

        // caTab
        this.caPoints = this.srCategorySpecificData.supplierCategory.caPoints;
        this.caLatePoints = this.srCategorySpecificData.supplierCategory.caLatePoints;
        this.caLateFlwPnts = this.srCategorySpecificData.supplierCategory.caLateFlwPnts;
        this.includeLateTasks = this.srCategorySpecificData.supplierCategory.includeLateTasks;

        //Receiving
        this.recDeliveryScaleData = this.srCategorySpecificData.deliveryScale;
        this.winOrScaleDel = this.srCategorySpecificData.supplierCategory.winOrScaleDel;
        this.recPurchaseTypes = this.srCategorySpecificData.supplierCategory.recPurchaseTypes;
        this.riWeightPieces = this.srCategorySpecificData.supplierCategory.riWeightPieces;
        this.riWeightLots = this.srCategorySpecificData.supplierCategory.riWeightLots;
        this.riDelivPieces = this.srCategorySpecificData.supplierCategory.riDelivPieces;
        this.riDelivLots = this.srCategorySpecificData.supplierCategory.riDelivLots
        this.earlyShipDays = this.srCategorySpecificData.supplierCategory.earlyShipDays;
        this.lateShipDays = this.srCategorySpecificData.supplierCategory.lateShipDays;
        this.useRecDateScheduled = this.srCategorySpecificData.supplierCategory.useRecDateScheduled;
        this.useRecDatePromised = this.srCategorySpecificData.supplierCategory.useRecDatePromised;
        this.useRecDateMRP = this.srCategorySpecificData.supplierCategory.useRecDateMRP;
        this.nullDateOntime = this.srCategorySpecificData.supplierCategory.nullDateOntime;

        //Nonconformance
        this.ncScaleData = this.srCategorySpecificData.ncScale;  
        this.ncWeightPieces = this.srCategorySpecificData.supplierCategory.ncWeightPieces;
        this.ncWeightLots = this.srCategorySpecificData.supplierCategory.ncWeightLots;
        this.useNcScales = this.srCategorySpecificData.supplierCategory.useNcScales;
        this.ncDispositionCodes = this.srCategorySpecificData.dispositionCodes;

        //Comments
        this.comment = this.srCategorySpecificData.srCategoryComment;
        this.commentOriginal = this.srCategorySpecificData.srCategoryComment;
        this.commentAttachSettings.attachmentGrp = this.srCategorySpecificData.supplierCategory.attachmentGrp;
        this.commentsMtsn = this.srCategorySpecificData.supplierCategory.commentsMtsn;

        // blendedRating
        this.receivingDeliveryWeight = this.srCategorySpecificData.supplierCategory.receivingDeliveryWeight;
        this.poLineDeliveryWeight = this.srCategorySpecificData.supplierCategory.poLineDeliveryWeight;
        this.qualitativeAnalysisWeight = this.srCategorySpecificData.supplierCategory.qualitativeAnalysisWeight;
        this.qriQual = this.srCategorySpecificData.supplierCategory.qriQual;
        this.finalNcRatingWeight =  this.srCategorySpecificData.supplierCategory.finalNcRatingWeight;
        this.qca = this.srCategorySpecificData.supplierCategory.qca;
        this.dpmoWeight = this.srCategorySpecificData.supplierCategory.dpmoWeight;
        this.rriDel = this.srCategorySpecificData.supplierCategory.rriDel;
        this.poLineDeliveryWeightOverall =  this.srCategorySpecificData.supplierCategory.poLineDeliveryWeightOverall;
        this.qualitativeAnalysisWeightOverall = this.srCategorySpecificData.supplierCategory.qualitativeAnalysisWeightOverall;
        this.rriQual = this.srCategorySpecificData.supplierCategory.rriQual;
        this.finalNcRatingWeightOverall = this.srCategorySpecificData.supplierCategory.finalNcRatingWeightOverall;
        this.rca = this.srCategorySpecificData.supplierCategory.rca;
        this.dpmoWeightOverall = this.srCategorySpecificData.supplierCategory.dpmoWeightOverall;

        // validation
        this.pnValidate = this.srCategorySpecificData.supplierCategory.pnValidate
        this.capabilityValidate = this.srCategorySpecificData.supplierCategory.capabilityValidate
        this.vendorTypeValidate = this.srCategorySpecificData.supplierCategory.vendorTypeValidate
        this.commodityValidate = this.srCategorySpecificData.supplierCategory.commodityValidate
        this.partStatusEffectiveFrom = this.srCategorySpecificData.supplierCategory.partStatusEffectiveFrom
        this.partStatusEffectiveTo = this.srCategorySpecificData.supplierCategory.partStatusEffectiveTo

        // reporting
        this.ratingAlertUser = this.srCategorySpecificData.supplierCategory.ratingAlertUser;
        this.alertRatingPercnt = this.srCategorySpecificData.supplierCategory.alertRatingPercnt;
        this.alertUseRate = this.srCategorySpecificData.supplierCategory.alertUseRate;
        this.gblDlvrPrfmTrgt = this.srCategorySpecificData.supplierCategory.gblDlvrPrfmTrgt;
        this.gblQltyPrfmTrgt = this.srCategorySpecificData.supplierCategory.gblQltyPrfmTrgt;

	    //PO
        this.poDeliveryScaleData = this.srCategorySpecificData.srPoScale;
        this.poRateMethod = this.srCategorySpecificData.supplierCategory.poRateMethod;
        this.poPurchaseTypes = this.srCategorySpecificData.supplierCategory.poPurchaseTypes;
        this.poDelivPieces = this.srCategorySpecificData.supplierCategory.poDelivPieces;
        this.poDelivLots = this.srCategorySpecificData.supplierCategory.poDelivLots;
        this.poEarlyShipDays = this.srCategorySpecificData.supplierCategory.poEarlyShipDays;
        this.poLateShipDays = this.srCategorySpecificData.supplierCategory.poLateShipDays;
        this.usePoDateScheduled = this.srCategorySpecificData.supplierCategory.usePoDateScheduled;
        this.usePoDatePromised = this.srCategorySpecificData.supplierCategory.usePoDatePromised;
        this.usePoDateMRP = this.srCategorySpecificData.supplierCategory.usePoDateMRP;
        this.poNullDateOntime = this.srCategorySpecificData.supplierCategory.poNullDateOntime;
        //Qualitative
        this.qualitativeQicCode = this.srCategorySpecificData.srQicCodes;
        this.qicWeightsData = this.srCategorySpecificData.srQicWeights;
    }

    emptyCategoryInfo(){

        // grids
        
        this.historyGridData =[];
        this.qicWeightsData=[];
        this.poDeliveryScaleData = [];
        this.ncScaleData = [];
        this.recDeliveryScaleData = [];
        // generalTab
        this.srCategory =  "";
        this.srCategoryDescription = "";
        this.calcActiveOrCal = "";
        this.dormantInactiveMonths = "";
        this.srCertFromSmPn = "";
        this.srCategoryRevision = "";
        this.srCategoryRevisionBy = "";
        this.srCategoryDateRevised = "";
        this.certCreditAmount = "";
        this.certCreditPercnt = "";
        this.bidcalcUseRate = "";
        this.useInSkipLot = "";
        this.setResetCategoryForSkipLot = "";
        this.setOrResetFlag = "";
        this.skipLotUseRating = "";
        this.skipFrequency = "";
        this.qualLotsReq = "";
        this.overrideDays = "";
        this.lowRatingDisableSkipLot = "";
        this.lowRatingResetQualLots = "";

        //History 
        

        // caTab
        this.caPoints = "";
        this.caLatePoints = "";
        this.caLateFlwPnts = "";
        this.includeLateTasks = "";

        //Receiving
        
        this.winOrScaleDel = "";
        this.recPurchaseTypes = "";
        this.riWeightPieces = "";
        this.riWeightLots = "";
        this.riDelivPieces = "";
        this.riDelivLots = "";
        this.earlyShipDays = "";
        this.lateShipDays = "";
        this.useRecDateScheduled = "";
        this.useRecDatePromised = "";
        this.useRecDateMRP = "";
        this.nullDateOntime = "";

        //Nonconformance
        
        this.ncWeightPieces = "";
        this.ncWeightLots = "";
        this.useNcScales = "";
        this.ncDispositionCodes = "";

        //Comments
        this.comment = "";
        this.commentAttachSettings.attachmentGrp = "";
        this.commentsMtsn = "";

        // blendedRating
        this.receivingDeliveryWeight = "";
        this.poLineDeliveryWeight = "";
        this.qualitativeAnalysisWeight = "";
        this.qriQual = "";
        this.finalNcRatingWeight =  "";
        this.qca = "";
        this.dpmoWeight = "";
        this.rriDel = "";
        this.poLineDeliveryWeightOverall =  "";
        this.qualitativeAnalysisWeightOverall = "";
        this.rriQual = "";
        this.finalNcRatingWeightOverall ="";
        this.rca = "";
        this.dpmoWeightOverall = "";

        // validation
        this.pnValidate = "";
        this.capabilityValidate = "";
        this.vendorTypeValidate = "";
        this.commodityValidate = "";
        this.partStatusEffectiveFrom = "";
        this.partStatusEffectiveTo = "";

        // reporting
        this.ratingAlertUser = "";
        this.alertRatingPercnt = "";
        this.alertUseRate = "";
        this.gblDlvrPrfmTrgt ="";
        this.gblQltyPrfmTrgt = "";

	    //PO
        
        this.poRateMethod = "";
        this.poPurchaseTypes = "";
        this.poDelivPieces = "";
        this.poDelivLots = "";
        this.poEarlyShipDays = "";
        this.poLateShipDays = "";
        this.usePoDateScheduled = "";
        this.usePoDatePromised = "";
        this.usePoDateMRP = "";
        this.poNullDateOntime = "";
        //Qualitative
        this.qualitativeQicCode = "";
        
    }

    getReceivingScaleFactorsGridConfig(scope){
        let receivingGridConfig = new GridController().getGridDefaultConfig();
        receivingGridConfig['columns'] = this.supplierCategoryService.getReceivingScaleFactorsGridColumns(this.vari[0], scope.checkForDupInRecScale);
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
            e.component.columnOption("daysEarlyLate", "allowEditing", false);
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
            this.isRecScaleUpdating = true;
        }
        receivingGridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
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
            e.component.columnOption("daysEarlyLate", "allowEditing", true);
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
            this.isRecScaleUpdating = true;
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

    getPoScaleFactorsGridConfig(scope){
        let poGridConfig = new GridController().getGridDefaultConfig();
        poGridConfig['columns'] = this.supplierCategoryService.getPOScaleFactorsGridColumns(this.vari[0], scope.checkForDupInPoScale);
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
            e.component.columnOption("daysEarlyLate", "allowEditing", false);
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
            this.isPoScaleUpdating = true;
        }
        poGridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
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
            e.component.columnOption("daysEarlyLate", "allowEditing", true);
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
            this.isPoScaleUpdating = true;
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
            $log.info('onContentReady');
            var dataGrid = getGridInstance(this.historyGridContainer);
            if(dataGrid){
                var keys = dataGrid.getSelectedRowKeys();
                if(keys.length == 0){
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if(rowData){
                        this.historyAttachSettings.attachmentGrp = rowData.attachmentGrp;
                        this.getHistoryComments(rowData);
                    }
                }
            }
        }
        historyGridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        historyGridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.historyAttachSettings.attachmentGrp = e.data.attachmentGrp;
            this.getHistoryComments(e.data);
        }

        return historyGridConfig;   
    }    

    saveCommentAttachments(attachmentGrp) {
        this.commentAttachSettings.attachmentGrp = attachmentGrp;
    }
    
    getHistoryComments(histInfo) {
        let params = {
            "moduleType": "SR",
            "rStatus": "A",
            "mtsn": histInfo.commentsMtsn,
            "businessUnit": histInfo.businessUnit
        }
        if (histInfo.commentsMtsn != 0) {
            this.supplierCategoryService.getSupplierHistoryCommentsData(params)
                .then(data => {
                    if (data.message) {
                        this.$state.go('error', { data: data.message });
                    }
                    this.historyCommentsData = data.text;
                    $log.info('historyCommentsDataResult: ', this.historyCommentsData);
                });
        }
        else{
            this.historyCommentsData= "";
        }
    }

    getQualitativeScaleFactorsGridConfig(scope){
        var self = this;
        let qualitativeGridConfig = new GridController().getGridDefaultConfig();
        qualitativeGridConfig['columns'] = this.supplierCategoryService.getQualitativeScaleFactorsGridColumns(this.vari[0], scope.checkForDupInQicWeights);
        qualitativeGridConfig['editing'] =  {
            mode: 'row'
        }
        qualitativeGridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        qualitativeGridConfig['customizeColumns'] = (columns) =>  {
            $.each(columns, function (index, col) {
                if (col.dataField === 'qicCode') {
                    col.lookup = {
                        dataSource: scope.qualitativeQicCode,
                        valueExpr: 'qicCode',
                        displayExpr: 'qicCode'
                    }
                }
            });
            self.qualitativeTotal(self.qicWeightsData);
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
            e.component.columnOption("qicCode", "allowEditing", false);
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
            self.qualitativeTotal(self.qicWeightsData);
            this.isQicWeightsUpdating = true;
        }
        qualitativeGridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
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
         qualitativeGridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            self.qualitativeTotal(self.qicWeightsData);
          
        }
         
        qualitativeGridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        qualitativeGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("qicCode", "allowEditing", true);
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
            self.qualitativeTotal(self.qicWeightsData);
            this.isQicWeightsUpdating = true;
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

  

    parseFloat(val){
        return isNaN(parseFloat(val)) ? 0: parseFloat(val);
    }
    //this method is use for making total of Qualitative Grid data.
    qualitativeTotal(data){
         var total = 0;
             if(data.length > 0){
                for(var i=0; i < data.length; i++){
                    total += data[i].qicWeight;
                    this.qiTotal = total;
				}    
             }else{
                this.qiTotal = ""; 
             }
	}

    deleteSrCategory(row, defer){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit,
            srCategory : row.srCategory,
            isCategoryDeleting : true
        }
        this.supplierCategoryService.deleteSrCategory(params).then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    // angular.element('#warningMess').modal('show');
                    defer.reject(this.warningMessage);
                } else {
                    defer.resolve();
                }
        });;
    }

    saveSrCategory(){
        // this.isCategoryUpdating = this.isRecScaleUpdating || this.isNcScaleUpdating || this.isPoScaleUpdating || this.isQicWeightsUpdating? true : this.isCategoryUpdating;
        this.isCategoryUpdating = this.isCategoryCreating? false : true;
        let params = {
            businessUnit:       this.userData.businessUnit,
            loginId:            this.userData.loginId,
            srCategoryRev:      this.srCategoryRevision,
            isCategoryCreating: this.isCategoryDeleting,
            isCategoryUpdating: this.isCategoryUpdating,
            isCategoryDeleting: this.isCategoryDeleting,
            isRecScaleUpdating: this.isRecScaleUpdating,
            isNcScaleUpdating:  this.isNcScaleUpdating,
            isPoScaleUpdating:  this.isPoScaleUpdating,
            isQicWeightsUpdating: this.isQicWeightsUpdating,
            isCommentsUpdating: this.commentOriginal != this.comment? true : false,
            srCategory:         this.srCategory,
            srCategoryDesc:     this.srCategoryDescription,
            calcActiveOrCal:    this.calcActiveOrCal,
            dormantInactiveMonths: this.dormantInactiveMonths,
            srCertFromSmPn:     this.srCertFromSmPn,
            certCreditAmount:   this.certCreditAmount,
            certCreditPercnt:   this.certCreditPercnt,
            bidcalcUseRate:     this.bidcalcUseRate,
            useInSkipLot:       this.useInSkipLot,
            setResetCategoryForSkipLot: this.setResetCategoryForSkipLot,
            setOrResetFlag:     this.setOrResetFlag,
            skipLotRequiredRating: this.skipLotRequiredRating,
            skipLotUseRating:   this.skipLotUseRating,
            skipFrequency:      this.skipFrequency,
            qualLotsReq:        this.qualLotsReq,
            overrideDays:       this.overrideDays,
            lowRatingDisableSkipLot: this.lowRatingDisableSkipLot,
            lowRatingResetQualLots: this.lowRatingResetQualLots,
            caPoints:           this.caPoints,
            caLatePoints:       this.caLatePoints,
            caLateFlwPnts:      this.caLateFlwPnts,
            includeLateTasks:   this.includeLateTasks,
            winOrScaleDel:      this.winOrScaleDel,
            recPurchaseTypes:   this.recPurchaseTypes,
            earlyShipDays:      this.earlyShipDays,
            lateShipDays:       this.lateShipDays,
            useRecDateScheduled: this.useRecDateScheduled,
            useRecDatePromised: this.useRecDatePromised,
            useRecDateMRP:      this.useRecDateMRP,
            nullDateOntime:     this.nullDateOntime,    
            recDeliveryScale:   this.recDeliveryScaleData,
            poDelScale:         this.poDeliveryScaleData,
            qicWeights:         this.qicWeightsData,
            riWeightLots:       this.riWeightLots,
            riWeightPieces:     this.riWeightPieces,
            riDelivPieces:      this.riDelivPieces,
            riDelivLots:        this.riDelivLots,
            useNcScales:        this.useNcScales,
            ncWeightPieces:     this.ncWeightPieces,
            ncWeightLots:       this.ncWeightLots,
            receivingDeliveryWeight: this.receivingDeliveryWeight,
            poLineDeliveryWeight: this.poLineDeliveryWeight,
            qualitativeAnalysisWeight: this.qualitativeAnalysisWeight,
            finalNcRatingWeight: this.finalNcRatingWeight,
            dpmoWeight:         this.dpmoWeight,
            poLineDeliveryWeightOverall: this.poLineDeliveryWeightOverall,
            qualitativeAnalysisWeightOverall: this.qualitativeAnalysisWeightOverall,
            finalNcRatingWeightOverall: this.finalNcRatingWeightOverall,
            dpmoWeightOverall:  this.dpmoWeightOverall,
            pnValidate:         this.pnValidate,
            capabilityValidate: this.capabilityValidate,
            vendorTypeValidate: this.vendorTypeValidate,
            commodityValidate:  this.commodityValidate,
            partStatusEffectiveFrom: this.partStatusEffectiveFrom,
            partStatusEffectiveTo: this.partStatusEffectiveTo,
            ratingAlertUser:    this.ratingAlertUser,
            alertUseRate:       this.alertUseRate,
            alertRatingPercnt:  this.alertRatingPercnt,
            gblDlvrPrfmTrgt:    this.gblDlvrPrfmTrgt,
            gblQltyPrfmTrgt:    this.gblQltyPrfmTrgt,
            poRateMethod:       this.poRateMethod,
            poPurchaseTypes:    this.poPurchaseTypes,
            poEarlyShipDays:    this.poEarlyShipDays,
            poLateShipDays:     this.poLateShipDays,
            usePoDateScheduled: this.usePoDateScheduled,
            usePoDatePromised:  this.usePoDatePromised,
            usePoDateMRP:       this.usePoDateMRP,
            poNullDateOntime:   this.poNullDateOntime,
            poDelivPieces:      this.poDelivPieces,
            poDelivLots:        this.poDelivLots,
            commentsMtsn:       this.commentsMtsn,
            commentsText:       this.comment,
            attachmentGrp:      this.commentAttachSettings.attachmentGrp,
            rriDel:             this.rriDel,
            qca:                this.qca,
            qriQual:            this.qriQual,
            rca:                this.rca,
            rriQual:            this.rriQual
        }
        
        let isValidSrCategory = this.validateSrcategorySetup();
        if (!isValidSrCategory) {
                angular.element('#warningMess').modal('show');
           } else {
                this.supplierCategoryService.saveSrCategory(params).then(data =>{
                    $log.info('saveSrCategory: ', data);
                    if (data.message) {
                        if(data.messageType == "INFO"){
                            // Redirect to List screen and refresh the controller
                            this.warningMessage = this.vari[0][data.message];
                            angular.element('#warningMess').modal('show');  
                        }else{
                            this.warningMessage = this.vari[0][data.message];
                            angular.element('#warningMess').modal('show');                  
                        }
                    }
                });
            }
    }

    validateSrcategorySetup() {
        this.warningMessage = "";
        let riTotal =  parseInt(this.piecesLotsTotal(this.riDelivPieces, this.riDelivLots));
        let riQualityTotal =  parseInt(this.piecesLotsTotal(this.riWeightPieces, this.riWeightLots));
        let ncTotal =  parseInt(this.piecesLotsTotal(this.ncWeightPieces, this.ncWeightLots));
        let poTotal =  parseInt(this.piecesLotsTotal(this.poDelivPieces, this.poDelivLots));

        if (this.setResetCategoryForSkipLot == 'true') {
            if (this.setOrResetFlag !== "set") {
                this.warningMessage = this.vari[0].GENERAL_SET_RADIO_WARNING_MESSAGE;
            }
            else if ((this.skipLotRequiredRating > 100 || this.skipLotRequiredRating < 0) || (!this.skipLotRequiredRating)) {
                this.warningMessage = this.vari[0].GENERAL_RATING_REQUIRED_WARNING_MESSAGE;
            }
            else if (!this.skipLotUseRating){
                this.warningMessage = this.vari[0].GENERAL_SKIP_LOT_RATING_WARNING_MESSAGE;
            }
            else if (this.skipFrequency <= 0 || !this.skipFrequency) {
                this.warningMessage = this.vari[0].GENERAL_SKIP_LOTS_FREQUENCY_WARNING_MESSAGE;
            }
        }
        else if (this.srCategory == ""){
            this.warningMessage = this.vari[0].GENERAL_SR_CATEGORY_WARNING_MESSAGE;
        }
        else if (riTotal !== 100) {
            this.warningMessage = this.vari[0].RECEIVING_DELIVERY_WEIGHTS_WARNING_MESSAGE;
        }
        else if (riQualityTotal !== 100) {
            this.warningMessage = this.vari[0].RECEIVING_QUALITY_WEIGHTS_WARNING_MESSAGE;
        }
        else if (ncTotal !== 100) {
            this.warningMessage = this.vari[0].NONCONFORMANCE_WEIGHTS_WARNING_MESSAGE;
        }
        else if (this.deliveryTotal !== 100) {
            this.warningMessage = this.vari[0].BLENDING_RATING_DELIVERY_WARNING_MESSAGE;
        }
        else if (this.qualityTotal !== 100) {
            this.warningMessage = this.vari[0].BLENDING_RATING_QUALITY_WARNING_MESSAGE;
        }
        else if (this.overallTotal !== 100) {
            this.warningMessage = this.vari[0].BLENDING_RATING_OVERALL_WARNING_MESSAGE;
        }
        else if (poTotal !== 100) {
            this.warningMessage = this.vari[0].PO_DELIVERY_WEIGHTS_WARNING_MESSAGE;
        }
        else if (this.qiTotal !== 100) {
            this.warningMessage = this.vari[0].QUALITATIVE_WEIGHTS_WARNING_MESSAGE;
        }

        if(this.warningMessage == ""){
            return true;
        }else{
            return false;
        }
    }

    piecesLotsTotal(pieces, lots) {
            let total =  pieces + lots;
        return total;
    }
        
    bindTabEventsToFields(){
        $('#generalSrCategory').on('keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault();
                let params = {
                    loginId : this.userData.loginId,
                    businessUnit : this.userData.businessUnit,
                    supplierCategory : this.srCategory
                }
                this.supplierCategoryService.checkForDupplicateCategory(params).then(data =>{
                    $log.info('checkForDupplicateCategory: ', data);
                    this.dupplicateCategoryResponse = {};
                    this.dupplicateCategoryResponse =  data;
                    if(this.dupplicateCategoryResponse.isActiveCategoryExist){
                        this.warningMessage = this.vari[0][data.message]
                        angular.element('#warningMess').modal('show');  
                    }
                    else if(this.dupplicateCategoryResponse.isInActiveCategoryExist){
                        this.dupplicateCategotWarningMessage = this.vari[0][data.message]
                        angular.element('#dupplicateCategotyModal').modal('show'); 
                    }
                    else{
                        this.setDefaultValues();
                    }       
                })
            }
        });
    }

    loadCategoryInfo(){
        this.srCategorySpecificData.supplierCategory = this.dupplicateCategoryResponse.supplierCategory;
        this.srCategorySpecificData.srCategoryComment = this.dupplicateCategoryResponse.srCategoryComment;
        this.srCategorySpecificData.deliveryScale = this.dupplicateCategoryResponse.deliveryScale;
        this.srCategorySpecificData.ncScale = this.dupplicateCategoryResponse.ncScale;
        this.srCategorySpecificData.srPoScale = this.dupplicateCategoryResponse.srPoScale;
        this.srCategorySpecificData.srQicWeights = this.dupplicateCategoryResponse.srQicWeights;
        this.srCategorySpecificData.dispositionCodes = this.dupplicateCategoryResponse.dispositionCodes;
        this.srCategorySpecificData.supplierCategoryHist = [];
        this.updateCategoryInfo();
    }

    setDefaultValues(){
        this.srCertFromSmPn = "B";
        this.calcActiveOrCal = "A";
        this.dormantInactiveMonths = "24";
        this.caPoints = "5";
        this.winOrScaleDel ="Window";
        this.earlyShipDays = "999";
        this.lateShipDays = "3";
        this.useRecDatePromised = "T";
        this.nullDateOntime ="T";
        this.riWeightPieces = "100";
        this.riDelivPieces = "100";
        this.ncWeightPieces = "100";
        this.receivingDeliveryWeight = "70";
        this.poLineDeliveryWeight = "30";
        this.qualitativeAnalysisWeight ="10";
        this.finalNcRatingWeight =  "70";
        this.qca = "20";
        this.rriDel = "30";
        this.poLineDeliveryWeightOverall = "10";
        this.qualitativeAnalysisWeightOverall = "5";
        this.finalNcRatingWeightOverall = "45";
        this.rca = "10";
        this.pnValidate = "L";
        this.capabilityValidate = "O";
        this.vendorTypeValidate = "O";
        this.commodityValidate = "O";
        this.partStatusEffectiveFrom = "T";
        this.partStatusEffectiveTo = "T";
        this.alertUseRate = "Q01";
        this.gblDlvrPrfmTrgt = "95";
        this.gblQltyPrfmTrgt = "98";
        this.poRateMethod = "Window";
        this.poEarlyShipDays = "999";
        this.poLateShipDays = "3";
        this.usePoDatePromised = "T";
        this.poNullDateOntime = "T";
        this.poDelivPieces = "100";
    }
    updateField(){
        this.isSrCategroyUpdated = true;
    }
    openListTab(){
        this.UpdateWarningMessage = "";
        this.isSrCategroyUpdated = (this.isRecScaleUpdating || this.isNcScaleUpdating || this.isPoScaleUpdating || this.isQicWeightsUpdating) ? true : this.isSrCategroyUpdated;
        if(this.isSrCategroyUpdated){
            this.UpdateWarningMessage = this.vari[0].SUPPLIER_CATEGORY_MODIFIED_WARNING_MESSAGE;
            angular.element('#SrCatUpdateWarningMess').modal('show');
        }else{
            openTab(event, 'list');
        }
    }
    donotUpdateSrCat(){
         openTab(event, 'list');
         this.isSrCategroyUpdated = false;
         this.isRecScaleUpdating = false;
         this.isNcScaleUpdating = false;
         this.isPoScaleUpdating = false;
         this.isQicWeightsUpdating = false;
    }
        
}

export default SupplierCategoryController;