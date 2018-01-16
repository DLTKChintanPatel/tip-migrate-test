'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import QueryBuilderController from '../../common/queryBuilder/queryBuilder.controller'  
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class SupplierQueryController extends SupplierMasterController {
    constructor(supplierQueryService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('supplierQuery', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.supplierQueryService = supplierQueryService;
        this.internalUser = (this.userData.restrictSupplier==null? true:false);
        this.smListGridContainer = 'smListGridContainer';
        this.smListGenericName = this.enums.SUPPLIER_MASTER_QUERY_GENERIC_NAME;
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.vnumbers = this.userData.suppliers;
        this.domain.setSupplierSelected(false);
        $log.info("domain.supplierSelected: " + this.domain.supplierSelected);
        
       // this.smListGridConfig = this.getListGridConfig();
        //
        this.vari = this.dataService.returnLanguage();        
        if (this.vari) {
            this.smListGridConfig = this.getListGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smListGridConfig = self.getListGridConfig(self.vari);
            });
        }
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });       
        
        this.fromState = $stateParams.fromState;
        this.domain = suppliermasterdomain;
        this.parent = SupplierMasterController;
        this.fromState = $stateParams.fromState;
        this.location =  $location;
        //this.smFilterOperationsLineItem = {};
        //this.smSupplierInformationLineItem = {};
        //this.smRelationInformationLineItem = {};
        //this.smComboLineItem = {};
        this.smDataLabels = {};
        this.counter = 1;
        //this.bindCounter = 1;
        //this.isSmSupplierQueryViewOnly = false; 
        this.gridCanEdit = true;
        this.activate();
        // query builder component initialization
        this.queryArg = {
            queryType: 'SM', 
            accessName: 'SRfrmSupplier3', 
            useDefault: true, 
            autoLoad: true,
            loadFunction: this.loadSupplierList, 
            ctx: this
        };
        
        // if ( this.internalUser ) {
        //     this.getUserSavedQueries();
        // } else {
        //     //TODO what with supplier?()
        //     let query = this.getSupplierQuery();
        //     $log.info("query: " + query);
        //     this.loadSupplierList(query);
        //     this.domain.setQuery(query);
        // }
        this.loadUILayout();     
        this.loadGVendor(); 
        this.initUISortingOptions();
        //this.isQueryBuilderExpanded = false;
        this.populateCodes();
        this.bindDataToScreen();
        //this.loadUILayout();     
     
        let self = this;
        
        $scope.$on('SUPPLIER_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
                self.loadGVendor();    
           });

        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
    }

    // getUserSavedQueries() {
    //     this
    //         .supplierQueryService
    //         .getUserSavedQueries({
    //             loginId: this.userData.loginId
    //         })
    //         .then(this.configureSavedQueryData.bind(this));
    // }

    // configureSavedQueryData(data) {
    //     let tempQueries = data.savedQueries; //changed from data.data.savedQueries to data.savedQueries
    //     let self = this;

    //     self.savedQueries = [];
    //     if (tempQueries && tempQueries.length) {
    //         $log.info("configureSavedQueryData: " + tempQueries.length);
    //         for (let i = 0; i < tempQueries.length; i++) {
    //             let thizQuery = tempQueries[i];
    //             try {
    //                 let queryDetails = JSON.parse(thizQuery.queryDetails);
    //                 queryDetails.isDefault = thizQuery.isDefault;
    //                 self.savedQueries.push(queryDetails);
    //             } catch (e) {
    //                 // do nothing. this catch block is added so that the app doesnt break.
    //             }
    //         }
    //     } else {
    //         $log.info("configureSavedQueryData: no data!");
    //     }

    //     // self.isSavedQueryLoaded = false;

    //     let savedQueryCounter = 1;
    //     self.isDefaultQueryLoaded = false;
    //     self.markAsDefault = false;

    //     self.savedQueries.forEach(function (query, index) {
    //         // generate a queryId for each query, which can be used for the select box
    //         query.queryId = savedQueryCounter++;
            
    //        if (query.isDefault) {
    //             self.currentQueryId = query.queryId;
    //             self.currentQuery = query;

    //             self.updateDefaultQueryVars(true);
                
    //             // self.isSavedQueryLoaded = true;
    //         }

    //         // if sortOrder for the query is defined, use that. Otherwise define custom sortOrder
    //         // this will be used to display the queries in the correct order in the dropdown
    //         // if (!query.sortOrder) {
    //         //     query.sortOrder = index + 1;
    //         // }
    //     });
    //     // if save query action was completed, find the newly saved query and load it.
    //     if (self.querySaveComplete && self.savedQueries.length) {
    //         self.querySaveComplete = false;
    //         let savedQuery = self.findSavedQueryByName(self.newQueryName);
    //         self.currentQueryId = savedQuery.queryId;
    //         self.currentQuery = savedQuery;

    //         if (savedQuery.isDefault) {
    //             self.updateDefaultQueryVars(true);
    //         } else {
    //             self.updateDefaultQueryVars(false);
    //         }
    //         // self.isSavedQueryLoaded = true;
    //     }

    //     if (self.currentQueryId) {
    //         self.onChangeOfSavedQueryDropdown();
    //     } else {
    //         //self.loadSupplierList(" AND  G_VENDOR.V_NUMBER  IN ('')");
    //         self.clearFilters();
            
    //     }
    // }

    // findSavedQueryById(id) {
    //     return this.savedQueries.find(function (query) {
    //         return query.queryId === id;
    //     });
    // }

    // findSavedQueryByName(name) {
    //     return this.savedQueries.find(function (query) {
    //         return query.queryName === name;
    //     });
    // }

    // openDeleteQueryModal() {
    //     if (!this.currentQueryId || this.isDefaultQueryLoaded) {
    //         return;
    //     }
    //     angular.element('#DeleteQueryModal').modal('show');
    // }

    // deleteQuery() {
    //     var self = this;
    //     this
    //         .supplierQueryService
    //         .deleteUserSavedQuery({
    //             loginId: this.userData.loginId,
    //             queryName: this.currentQuery.queryName,
    //             queryDetails: 'na'
    //         }).then(data => {
    //             console.log('query deleted successfully');
    //             self.newQueryName = "";
    //             self.getUserSavedQueries();
    //         });
    // }

    getListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': false, 
            'editing.allowAdding': false, 
        }
        
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['scrolling'] = true;
        
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.smListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                this.smRowData = e.component.getSelectedRowsData(0)[0];
                if(this.smRowData){
                    this.domain.setSmRecord(this.smRowData);
                    super.setHeaderInfo(this.smRowData);
                    super.getSupplierSites();
                    this.domain.setCurrentSupplierNumber(this.smRowData.supplier);
                    this.domain.setSupplierBusinessUnit(this.smRowData.businessUnit);
                }
            }         
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);  
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.smRowData = e.data;
            if(this.smRowData){
                this.domain.setSmRecord(this.smRowData);
                this.domain.setSupplierSelected(true);
                $log.info("domain.supplierSelected: " + this.domain.supplierSelected);
                this.domain.setCurrentSupplierNumber(this.smRowData.supplier);
                this.domain.setSupplierBusinessUnit(this.smRowData.businessUnit);
                this.navigateToGeneralTab(this.smRowData);
            }
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);            
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smListGridContainer, this.smListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smListGridContainer, this.smListGenericName, this.gridConfigList, this.vari[0]);        
        return gridConfig;   
    }

    loadSMListGrid() {
         let query = this.domain.getQuery()
         if(!(Object.keys(query).length === 0 && query.constructor === Object)){
            this.smListGridData = this.supplierQueryService.getSupplierListData(this.domain.getQuery())
                .then(data => {
                    $log.info('loadSMListGrid Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { data: data.message });                    
                    }else{
                        this.smListGridData = data.supplierListResponseDTO;
                    // this.caPwadmin = data.caPwadmin;
                    // this.domain.setCaPwadmin(this.caPwadmin);
                        // this.domain.setCAList(this.smListGridData); 
                        this.domain.setDomainData(this.smListGridData);
                        $log.info("loadSMListGrid smListGridData: " + this.smListGridData.length); 
                        if (this.smListGridData.length > 0) {
                            this.domain.setSupplierSelected(true);
                        } else {
                            this.domain.setSupplierSelected(false);
                        }
                        this.loadUILayout();   
                    }
                });
         }
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getSM(rowData){
        return this.supplierQueryService.getSmData(rowData); 
    }

    defaultSuppliers() {
        var params = {
            "loginId" : this.userData.loginId,
            "businessUnit" : this.userData.businessUnit
        }
        this.dataService.getDefaultVNumbers(params).then(data =>{
            $log.info("defaultSuppliers: " + data.data);
            if ( data ) {
                $log.info("vnumbers: " + data.data.vnumbers.length);
                this.dataService.getUser().getUserData().suppliers = data.data.vnumbers;
                $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            }
        }); 
    }

    navigateToGeneralTab(smRecord) {
        super.setHeaderInfo(smRecord);
        this.navigateToGeneral(smRecord);
    }

    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            connectWith: '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        // this.sortableOptionsQuantityView = {
        //     connectWith: '#SMSurveyResultsParentId .tipitem',
        //     'ui-floating': true,
        //     stop: (e, ui) => {
        //         var logEntry = this.quantityView.map(function (i) {
        //             return i.id;
        //         }).join(', ');
        //     }
        // }
        this.sortableOptionsStandardView = {
            connectWith: '#SMSurveyResultsParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }

    //assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
    assingViewDataSources(criticalView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView)
        //this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
        
    }

    getSupplierQuery() {
        let userData = this.dataService.getUser().getUserData();
        var suppliers =  userData.suppliers;
        var result = "";
        for ( let supplier in suppliers ) {
            let temp = supplier.replace(/'/g, "''");
            result = result.length ? result + ", '" + temp + "'" : "'" + temp + "'" ;
        }
        let query = {
            "queryName" : "defaultSupplier",
            "queryCondition" : [{
                    "columnValue": 2,
                    "operationValue": 23,
                    "criteriaValue": result
                }
            ]
        };
        return JSON.stringify(query);
    }


    loadUILayout(){
        //let smType = this.smRecord.smType
        let params = {
            loginId : this.userData.loginId,
            screenName : 'supplierQuery',
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result =>{
            if(result && angular.isString(result.layoutObject)){
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if(uiLayoutObj.criticalView) {
                        this.criticalView = uiLayoutObj.criticalView;
                    }
                    // if(uiLayoutObj.quantityView) {
                    //     this.quantityView = uiLayoutObj.quantityView;
                    // }
                    if(uiLayoutObj.standardView) {
                        this.standardView = uiLayoutObj.standardView;
                    }
                    if(uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = uiLayoutObj.adminDrawerView;
                    }
                } else {
                    this.defaultUiFields();
                }
            }
            else{
                this.defaultUiFields();
                //$log.info("using default UI Layout for screen:"+params.screenName+" type:"+smType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            //this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            this.assingViewDataSources(this.criticalView, this.standardView, this.adminDrawerView);
            //let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            let combinedArrayOfAllSection = [this.criticalView, this.standardView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            //this.enableDisableField();
            if(this.smRecord){
                if(this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW'){
                    this.setScreenViewOnly();
                } 
            }
            //this.drawAsterisks();
            this.applyMenuItemAccess();  
            // this.domain.query = this.getDefaultQuery();
            // this.domain.setQuery(this.domain.query);
            // this.loadSupplierList(this.domain.query);

        });
      
    }  

    triggerDependencyChangesForQuantityViewUiFields() {
        this.quantityView.forEach(element => {
            if (element.ngChangeEvent) {
                element.ngChangeEvent.call(this, element.bindValue, element.id);
            }
        });
    }

    activate() {
        super.activate();
        //this.loadSMListGrid();
        this.smRecord = {};
        this.smLineItem = {};
        // this.populateCodes();
    }

    // applyQuery() {
    //     //let query = " AND  G_VENDOR.V_NUMBER  IN ('')";
    //     if( this.validateQueryBuilderRequiredFields() ) {
    //         var query = this.queryBuilder();
    //         $log.info("applyQuery: " + query);    
    //         this.loadSupplierList(query); 
    //         this.domain.setQuery(query);   
    //     }
    // }

    // openSaveQueryModal() {
    //      let isValid = false;
    //      try {
    //         isValid = this.validateQueryBuilderRequiredFields();
    //      } catch (e) {
    //         console.log('some error while validating query builder');
    //      }
    //      if(!isValid) {
    //         this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
    //         angular.element('#warningMess').modal('show');
    //         return;
    //      }
    //      if (this.currentQuery) {
    //          this.newQueryName = this.currentQuery.queryName;
    //      }
    //     angular.element('#SaveQueryModal').modal('show');
    // }

    // saveQuery() {
    //     let thizQueryData = this.captureQuery();
    //     var self = this;
        
    //     let markAsDefault = this.markAsDefault ? 1 : 0;
    //     if (!this.savedQueries.length) {
    //         markAsDefault = 1;
    //     }

    //     this
    //         .supplierQueryService
    //         .saveUserSavedQuery({
    //             loginId: this.userData.loginId,
    //             queryName: thizQueryData.queryName,
    //             queryDetails: JSON.stringify(thizQueryData),
    //             isDefault: markAsDefault
    //             // sortOrder: query.sortOrder
    //         })
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             self.querySaveComplete = true;
    //             if ( this.internalUser && markAsDefault ) {
    //                 self.defaultSuppliers();
    //             }
    //             self.getUserSavedQueries();
    //         });
    // }

    // onChangeOfSavedQueryDropdown() {
    //     $log.info("onChangeOfSavedQueryDropdown");
    //     this.defaultUiFields();
    //     this.clearFilters();
    //     this.currentQuery = this.findSavedQueryById(this.currentQueryId);
    //     this.domain.query = this.currentQuery;
    //     this.prepareQuantityViewUiFields();
    //     this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
    //     let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //     this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     this.triggerDependencyChangesForQuantityViewUiFields();
    //     let unusefulVar = this.currentQuery.isDefault ? this.updateDefaultQueryVars(true) : this.updateDefaultQueryVars(false);
    //     this.applyQuery();
    // }

    // updateDefaultQueryVars(bool) {
    //     this.isDefaultQueryLoaded = bool;
    //     this.markAsDefault = bool;
    // }

    // getSRCategoryList(){
    //     let userData = this.dataService.getUser().getUserData();
    //     let listRequest = {
    //         "businessUnit": userData.businessUnit,
    //         "loginId": this.userData.loginId
    //     }
    //     return this.dataService.getSupplierList(listRequest).then(result => result.data);
    // }

    loadSupplierList(query) {
        //query = ( query? query:" AND  G_VENDOR.V_NUMBER  IN ('')" );
        $log.info("loadSupplierList: " + query);
        if ( query ) {
            this.domain.setQuery(query);
            this.smListGridData = this.supplierQueryService.getSupplierListData(query)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { data: data.message });                    
                    }
                    this.smListGridData = data.supplierListResponseDTO;
                    if(this.smListGridData){
                        for(var i=0; i < this.smListGridData.length; i++){
                            this.smListGridData[i].lastReceipt = this.dateToFrmtDate(this.smListGridData[i].lastReceipt);
                            // this.smListGridData[i].appliesToFRACAS = (this.smListGridData[i].appliesToFRACAS == 'F'? true : false);
                            // this.smListGridData[i].supplierLimitedToToolManufacturing = (this.smListGridData[i].supplierLimitedToToolManufacturing == 'F'? true : false);
                            // this.smListGridData[i].srCategory = 'F';
                            // this.smListGridData[i].supplierType = 'F';
                        }
                        //this.loadUILayout();    
                        this.domain.setSupplierList(this.smListGridData);
                        if (this.smListGridData.length){
                            this.domain.setCurrentSupplier(this.domain.supplierList[0]); 
                            this.domain.setSupplierSelected(true);
                        } else {
                            this.domain.setCurrentSupplier('UNKNOWN'); 
                            this.domain.setSupplierSelected(false);
                        }
                    }
                    $log.info('loadSupplierList RESULTS: ', this.smListGridData);
                });
            
            //this.loadUILayout();    
            this.domain.setDomainData(this.smListGridData); 
            this.domain.setQuery(query);   
            this.sortableOptionsSMDrawer = {
                connectWith: '#SMSurveyResultsParentId .tipitem',
                'ui-floating': true,
                stop: (e, ui) => {
                    var logEntry = this.adminDrawerView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            }
            this.sortableOptionsCriticalView = {
                connectWith: '#SMSurveyResultsParentId .tipitem',
                'ui-floating': true,
                stop: (e, ui) => {
                    var logEntry = this.criticalView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            }
            this.sortableOptionsQuantityView = {
                connectWith: '#SMSurveyResultsParentId .tipitem',
                'ui-floating': true,
                stop: (e, ui) => {
                    var logEntry = this.quantityView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            }
            this.sortableOptionsStandardView = {
                connectWith: '#SMSurveyResultsParentId .tipitem',
                'ui-floating': true,
                stop: (e, ui) => {
                    var logEntry = this.standardView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            }
        } else {
            this.smListGridData = [];
            if(this.smListGridData){
                for(var i=0; i < this.smListGridData.length; i++){
                    this.smListGridData[i].lastReceipt = this.dateToFrmtDate(this.smListGridData[i].lastReceipt);
                    // this.smListGridData[i].appliesToFRACAS = (this.smListGridData[i].appliesToFRACAS == 'F'? true : false);
                    // this.smListGridData[i].supplierLimitedToToolManufacturing = (this.smListGridData[i].supplierLimitedToToolManufacturing == 'F'? true : false);
                    // this.smListGridData[i].srCategory = 'F';
                    // this.smListGridData[i].supplierType = 'F';
                }
                //this.loadUILayout();    
                this.domain.setSupplierList(this.smListGridData);
                if (this.smListGridData.length){
                    this.domain.setCurrentSupplier(this.domain.supplierList[0]); 
                    this.domain.setSupplierSelected(true);
                } else {
                    this.domain.setCurrentSupplier('UNKNOWN'); 
                    this.domain.setSupplierSelected(false);
                }
            }
            $log.info('loadSupplierList RESULTS: ', this.smListGridData);
        }
    }

getVNumbers(query) {

    let userData = this.dataService.getUser().getUserData();
    let request = {
            "businessUnit": userData.businessUnit,
            "queryRequirements": query

    }
    this.vnumbers = this.dataService.getVNumbers(request)
         .then(data => {
             $log.info('Received: ', data);
             this.vnumbers = data.data;
         });
         $log.info('vnumbers: ', this.vnumbers);
}



    defaultUiFields() {
        this.adminDrawerView = [
            {
                id: "supplierName",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "supplierName"
            },
            {
                id: "supplierType",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smSupplierType"
            },
            {
                id: "smSRCategory",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smSRCategory"
            },
            {
                id: "parentSupplierID",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "parentSupplierID"
            },
            {
                id: "smSubtierSupplier",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smSubtierSupplier"
            },
            {
                id: "smSupplierStatus",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smSupplierStatus"
            },
            {
                id: "smMRPStatus",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smMRPStatus"
            },
            {
                id: "smParentSupplier",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smParentSupplier"
            },
            {
                id: "smProcessCode",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smProcessCode"
            },
            {
                id: "smCommodityCode",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smCommodityCode"
            },
            {
                id: "smSRCategory",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smSRCategory"
            },
            {
                id: "smParentSupplier",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smParentSupplier"
            },
            {
                id: "smCity",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smCity"
            },
            {
                id: "smState",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smState"
            },
            {
                id: "smZip",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smZip"
            },
            {
                id: "smPartNumber",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smDataLabels",
                bindValue: "smPartNumber"
            }
        ];
        this.criticalView = [         
           
        ];
           
        // this.quantityView = [         
        //     {
        //         id: this.counter++,
        //         elementType: "dropdownOper",
        //         displayLabelID: "BLANK",
        //         isRequired: true,
        //         isVisible: true,
        //         isReadOnly: false,
        //         dataSourceName: "smSupplierInformationLineItem",
        //         dropdownselection: "supplierInformationList",
        //         bindValue: "column" + this.bindCounter,
        //         ngChangeEventName: "onColumnChange"
        //     },
        //     {
        //         id: this.counter++,
        //         elementType: "dropdownOper",
        //         displayLabelID: "BLANK",
        //         isRequired: true,
        //         isVisible: true,
        //         isReadOnly: false,
        //         dataSourceName: "smFilterOperationsLineItem",
        //         dropdownselection: "filterOperationsList",
        //         bindValue: "operation" + this.bindCounter,
        //         ngChangeEventName: "onOperationChange",
        //     },
        //     {
        //         id: this.counter++,
        //         elementType: "QBinput",
        //         displayLabelID: "CRITERIA",
        //         isVisible: true,
        //         isReadOnly: false,
        //         isRequired: false,
        //         drawRedBorder: false,
        //         dataSourceName: "smRecord",
        //         bindValue: "criteria" + this.bindCounter,
        //         ngClickEventName: "deleteRow"
        //     }
        // ];

        this.standardView = [         
    ];
        
    }

    // prepareQuantityViewUiFields() {
    //     let column = {
    //         // id: this.counter++,
    //         elementType: "dropdownOper",
    //         displayLabelID: "BLANK",
    //         isRequired: true,
    //         isVisible: true,
    //         isReadOnly: false,
    //         dataSourceName: "smSupplierInformationLineItem",
    //         dropdownselection: "supplierInformationList",
    //         // bindValue: "column" + this.bindCounter,
    //         ngChangeEventName: "onColumnChange"
    //     },
    //     operation = {
    //         // id: this.counter++,
    //         elementType: "dropdownOper",
    //         displayLabelID: "BLANK",
    //         isRequired: true,
    //         isVisible: true,
    //         isReadOnly: false,
    //         dataSourceName: "smFilterOperationsLineItem",
    //         dropdownselection: "filterOperationsList",
    //         // bindValue: "operation" + this.bindCounter,
    //         ngChangeEventName: "onOperationChange",
    //     },
    //     criteria = {
    //         // id: this.counter++,
    //         elementType: "QBinput",
    //         displayLabelID: "CRITERIA",
    //         isVisible: true,
    //         isReadOnly: false,
    //         isRequired: false,
    //         drawRedBorder: false,
    //         dataSourceName: "smRecord",
    //         // bindValue: "criteria" + this.bindCounter,
    //         ngClickEventName: "deleteRow"
    //     };

    //     this.quantityView = [];
    //     this.counter = 1;
    //     this.bindCounter = 0;

    //     var self = this;

    //     if (this.currentQuery && this.currentQuery.queryCondition) {
    //         this.currentQuery.queryCondition.forEach(function (item, index) {
    //             self.bindCounter++;
    
    //             let columnField = angular.copy(column);
    //             columnField.id = self.counter++;
    //             columnField.bindValue = "column" + self.bindCounter;
    //             columnField.defaultValue = item.columnValue;
    
    //             let operationField = angular.copy(operation);
    //             operationField.id = self.counter++;
    //             operationField.bindValue = "operation" + self.bindCounter;
    //             operationField.defaultValue = item.operationValue;
    
    //             let criteriaField = angular.copy(criteria);
    //             criteriaField.id = self.counter++;
    //             criteriaField.bindValue = "criteria" + self.bindCounter;
    //             criteriaField.defaultValue = item.criteriaValue;
    
    //             self.quantityView.push.apply(self.quantityView, [ columnField, operationField, criteriaField ]);
    //         });
    //     }
        
    // }

     /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        //this.populateCodes();
        this.loadUILayout();
    }

    populateCodes() {
//     this.smFilterOperationsLineItem.filterOperationsList = [];
    var lang = this.vari[0];

//     this.smFilterOperationsLineItem.filterOperationsList.push({id:1, name: lang.TEXT_WHICH_STARTS_WITH, group: lang.TEXT_OP_GROUP, template:"col like 'snip%'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:2, name: lang.TEXT_WHICH_CONTAINS, group: lang.TEXT_OP_GROUP, template:"col like '%snip%'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:3, name: lang.TEXT_WHICH_IS_NOT_BLANK, group: lang.TEXT_OP_GROUP, template:"(col is not null or col != '')"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:4, name: lang.TEXT_WHICH_IS_BLANK, group: lang.TEXT_OP_GROUP, template:"(col is null or col = '')"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:5, name: lang.TEXT_NOT_CONTAIN, group: lang.TEXT_OP_GROUP, template:"col not like '%snip%'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:6, name: lang.TEXT_ENDS_WITH, group: lang.TEXT_OP_GROUP, template:"col like '%snip'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:7, name: lang.TEXT_NOT_ENDS_WITH, group: lang.TEXT_OP_GROUP, template:"col not like '%snip'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:8, name: lang.NUMERIC_EQUALS, group: lang.NUMERIC_OP_GROUP, template:"col = snip"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:9, name: lang.NUMERIC_LESS_THAN, group: lang.NUMERIC_OP_GROUP, template:"col < snip"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:10, name: lang.NUMERIC_GREATER_THAN, group: lang.NUMERIC_OP_GROUP, template:"col > snip"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:11, name: lang.NUMERIC_LESS_OR_EQUAL, group: lang.NUMERIC_OP_GROUP, template:"col <= snip"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:12, name: lang.NUMERIC_GREATER_OR_EQUAL, group: lang.NUMERIC_OP_GROUP, template:"col >= snip"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:13, name: lang.NUMERIC_NOT_EQUAL, group: lang.NUMERIC_OP_GROUP, template:"col != snip"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:14, name: lang.DATE_IS_BEFORE, group: lang.DATE_OP_GROUP, template:"col < 'snip'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:15, name: lang.DATE_IS_AFTER, group: lang.DATE_OP_GROUP, template:"col > 'snip'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:16, name: lang.DATE_IS_ON, group: lang.DATE_OP_GROUP, template:"col = 'snip'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:17, name: lang.DATE_IS_BETWEEN, group: lang.DATE_OP_GROUP, template:"col BETWEEN 'snip' AND 'snip1'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:18, name: '', group: lang.MRP_OP_GROUP, template:"col = ''"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:19, name: 'A', group: lang.MRP_OP_GROUP, template:"col = 'A'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:20, name: 'D', group: lang.MRP_OP_GROUP, template:"col = 'D'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:21, name: 'U', group: lang.MRP_OP_GROUP, template:"col = 'U'"}); 
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:22, name: lang.TEXT_EQUALS, group: lang.TEXT_OP_GROUP, template:"col = 'snip'"});
//     this.smFilterOperationsLineItem.filterOperationsList.push({id:23, name: lang.TEXT_CONTAINED_IN_LIST, group: lang.TEXT_OP_GROUP, template:"col IN (snip)"});
//    this.smSupplierInformationLineItem.supplierInformationList = [];
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:1,name: lang.SUPPLIER_NAME, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.V_NAME'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:2,name: lang.SUPPLIER_NUMBER, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.V_NUMBER'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:3,name: lang.SUPPLIER_TYPE, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.V_TYPE'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:4,name: lang.SR_CATEGORY, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.SR_CATEGORY'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:5,name: lang.PARENT_SUPPLIER, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.PARENT_V_NUMBER'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:6,name: lang.SUBTIER_SUPPLIER, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.PARENT_V_NUMBER'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:7,name: lang.SM_SUPPLIER_STATUS, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.SUPPLIER_STATUS'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:8,name: lang.SM_MRP_STATUS, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.V_STATUS'});
        
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:9,name: lang.PROCESS_CODE, group: lang.RELATION_INFO_GROUP,column: 'SR_P_CODES.PROCESS_CODE'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:10,name: lang.COMMODITY_CODE, group: lang.RELATION_INFO_GROUP,column: 'SR_COMMODITY_STATUS.COMM_REF_NUM'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:11,name: lang.CITY, group: lang.RELATION_INFO_GROUP,column: 'G_VENDOR_SITES.CITY'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:12,name: lang.STATE, group: lang.RELATION_INFO_GROUP,column: 'G_VENDOR_SITES.STATE'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:13,name: lang.ZIP, group: lang.RELATION_INFO_GROUP,column: 'G_VENDOR_SITES.ZIP'});

//     this.smSupplierInformationLineItem.supplierInformationList.push({id:14,name: lang.PART_NUMBER, group: lang.PART_INFO_GROUP,column: 'SR_PART_NUMBER_STATUS.PART_NUMBER'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:15,name: lang.DUNS_NUMBER, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR_SITES.ENTID_UN_DUNS'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:16,name: lang.CAGE_CODE, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR_SITES.ENTID_D_CAGE_CODE'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:17,name: lang.BUSINESS_UNIT, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR.BUSINESS_UNIT'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:18,name: lang.SITE_CODE, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR_SITES.SITE_CODE'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:19,name: lang.HOST_ID, group: lang.SUPPLIER_INFO_GROUP,column: 'G_VENDOR_SITES.HOST_SITE_ID'});
//     this.smSupplierInformationLineItem.supplierInformationList.push({id:20,name: lang.CAPABILITY_CODE, group: lang.RELATION_INFO_GROUP,column: 'SR_P_CODES.STATUS'});
    

    this.smDataLabels.smSupplierName = lang.SUPPLIER_NAME;
    this.smDataLabels.smSupplierType = lang.SUPPLIER_TYPE;
    this.smDataLabels.smSRCategory = lang.SR_CATEGORY;
    this.smDataLabels.smParentSupplier = lang.PARENT_SUPPLIER;
    this.smDataLabels.smSubtierSupplier = lang.SUBTIER_SUPPLIER;
    this.smDataLabels.smSupplierStatus = lang.SM_SUPPLIER_STATUS;
    this.smDataLabels.smMRPStatus = lang.SM_MRP_STATUS;
    this.smDataLabels.smProcessCode = lang.PROCESS_CODE;
    this.smDataLabels.smCommodityCode = lang.COMMODITY_CODE;
    this.smDataLabels.smCity = lang.CITY;
    this.smDataLabels.smState = lang.STATE;
    this.smDataLabels.smZip = lang.ZIP;
    this.smDataLabels.smPartNumber = lang.PART_NUMBER;
    this.smDataLabels.smDUNSNumber = lang.DUNS_NUMBER;
    this.smDataLabels.smCageCode = lang.CAGE_CODE;
    this.smDataLabels.smBusinessUnit = lang.BUSINESS_UNIT;
    this.smDataLabels.smSiteCode = lang.SITE_CODE;
    this.smDataLabels.smHostId = lang.HOST_ID;
    this.smDataLabels.smCapabilityCode = lang.CAPABILITY_CODE;

//     this.smFilterOperationsLineItem.filterOperationsTextList = [];
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:1, name: lang.TEXT_WHICH_STARTS_WITH, group: lang.TEXT_OP_GROUP, template:"col not like 'snip%'"});
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:2, name: lang.TEXT_WHICH_CONTAINS, group: lang.TEXT_OP_GROUP, template:"col like '%snip%'"});
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:3, name: lang.TEXT_WHICH_IS_NOT_BLANK, group: lang.TEXT_OP_GROUP, template:"(col is not null or col != '')"});
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:4, name: lang.TEXT_WHICH_IS_BLANK, group: lang.TEXT_OP_GROUP, template:"(col is null or col = '')"});
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:5, name: lang.TEXT_NOT_CONTAIN, group: lang.TEXT_OP_GROUP, template:"col not like '%snip%'"});
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:6, name: lang.TEXT_ENDS_WITH, group: lang.TEXT_OP_GROUP, template:"col like '%snip'"});
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:7, name: lang.TEXT_NOT_ENDS_WITH, group: lang.TEXT_OP_GROUP, template:"col not like '%snip'"});
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:22, name: lang.TEXT_EQUALS, group: lang.TEXT_OP_GROUP, template:"col = 'snip'"});
//     this.smFilterOperationsLineItem.filterOperationsTextList.push({id:23, name: lang.TEXT_CONTAINED_IN_LIST, group: lang.TEXT_OP_GROUP, template:"col in ('snip')"});
//     this.smFilterOperationsLineItem.filterOperationsNumericList = [];

//     this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:8, name: lang.NUMERIC_EQUALS, group: lang.NUMERIC_OP_GROUP, template:"col = snip"});
//     this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:9, name: lang.NUMERIC_LESS_THAN, group: lang.NUMERIC_OP_GROUP, template:"col < snip"});
//     this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:10, name: lang.NUMERIC_GREATER_THAN, group: lang.NUMERIC_OP_GROUP, template:"col > snip"});
//     this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:11, name: lang.NUMERIC_LESS_OR_EQUAL, group: lang.NUMERIC_OP_GROUP, template:"col <= snip"});
//     this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:12, name: lang.NUMERIC_GREATER_OR_EQUAL, group: lang.NUMERIC_OP_GROUP, template:"col >= snip"});
//     this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:13, name: lang.NUMERIC_NOT_EQUAL, group: lang.NUMERIC_OP_GROUP, template:"col != snip"});
//     this.smFilterOperationsLineItem.filterOperationsDateList = [];
//     this.smFilterOperationsLineItem.filterOperationsDateList.push({id:14, name: lang.DATE_IS_BEFORE, group: lang.DATE_OP_GROUP, template:"col < 'snip'"});
//     this.smFilterOperationsLineItem.filterOperationsDateList.push({id:15, name: lang.DATE_IS_AFTER, group: lang.DATE_OP_GROUP, template:"col > 'snip'"});
//     this.smFilterOperationsLineItem.filterOperationsDateList.push({id:16, name: lang.DATE_IS_ON, group: lang.DATE_OP_GROUP, template:"col = 'snip'"});
//     this.smFilterOperationsLineItem.filterOperationsDateList.push({id:17, name: lang.DATE_IS_BETWEEN, group: lang.DATE_OP_GROUP, template:"col BETWEEN 'snip' AND 'snip1'"});
     
//     this.smFilterOperationsLineItem.filterOperationsMRPStatusList = [];
//     this.smFilterOperationsLineItem.filterOperationsMRPStatusList.push({id:18, name: lang.MRP_IS_BLANK, group: lang.MRP_OP_GROUP, template:"col is blank or col is null"});
//     this.smFilterOperationsLineItem.filterOperationsMRPStatusList.push({id:19, name: lang.MRP_A, group: lang.MRP_OP_GROUP, template:"col = 'A'"});
//     this.smFilterOperationsLineItem.filterOperationsMRPStatusList.push({id:20, name: lang.MRP_D, group: lang.MRP_OP_GROUP, template:"col = 'D'"});
//     this.smFilterOperationsLineItem.filterOperationsMRPStatusList.push({id:21, name: lang.MRP_U, group: lang.MRP_OP_GROUP, template:"col = 'U'"});    

//     this.smFilterOperationsLineItem.srList = [];
//     this.idMaker = 1001;
//     this.getSRCategoryList().then(data => {
//         this.smFilterOperationsLineItem.srList = data.srCategoryList;
//         this.smFilterOperationsLineItem.src = [];
//         for(var i=0; i < this.smFilterOperationsLineItem.srList.length; i++){
//             this.smFilterOperationsLineItem.src.push(
//                 {id: this.idMaker++, name: this.smFilterOperationsLineItem.srList[i].srCategory, group: lang.SR_CAT_OP_GROUP, template: "col = 'snip'"});
//         }
//     })

       
    }

loadGVendor(){
    let gVendorRequestDto = {
        vnumber: this.domain.getCurrentSupplierNumber(),
        businessUnit: this.domain.getSupplierBusinessUnit()
    };
    this.dataService.getGVendor(gVendorRequestDto)
        .then(data => {
            this.smRecord.supplier = data.data.vnumber;
            this.smRecord.supplierName = data.data.vname;
            this.smRecord.mrp_Status = data.data.mrp_Status;
            this.smRecord.parentSupplierID = data.data.parentVNumber;
            this.smRecord.poYearToDate = data.data.poYrToDateAmt;
            this.smRecord.previousYearPOTotal = data.data.prevsYrPoTotalAmt;
            this.smRecord.paymentYearToDate = data.data.pymntYrToDateAmt;
            this.smRecord.supplierLimitedToToolManufacturing = data.data.toolMfgOnly;
            this.smRecord.attachmentGrp = data.data.attachmentGrp;
            this.smLineItem.vtype = data.data.vtype;
            this.smRecord.supplierMtsn = data.data.supplierMtsn;
            this.smRecord.appliesToFracas = data.data.appliesToFracas;
            this.smRecord.fromHost = data.data.fromHost;
            this.smRecord.vstatus = data.data.vstatus;
            this.smRecord.rstatus = data.data.rstatus;
            this.smRecord.supplierStatus = data.data.supplierStatus;
            this.smRecord.businessUnit = data.data.businessUnit;
            this.smRecord.dateLastLogin = data.data.dateLastLogin;
            this.smRecord.lastReceipt = data.data.VLastRec;

            super.setHeaderInfo(this.smRecord);
        });
}


// onOperationChange(bindValue,id) {
//     let menu = this.lookUpUIElementById[id];

//     if (( menu.dataSource[menu.bindValue] == this.enums.OperationEnum.IS_NOT_BLANK )    ||
//         ( menu.dataSource[menu.bindValue] == this.enums.OperationEnum.IS_BLANK )        ||
//         ( menu.dataSource[menu.bindValue] == this.enums.OperationEnum.MRP_STATUS_BLANK) ||
//         ( menu.dataSource[menu.bindValue] == this.enums.OperationEnum.MRP_STATUS_A)     ||
//         ( menu.dataSource[menu.bindValue] == this.enums.OperationEnum.MRP_STATUS_D)     ||
//         ( menu.dataSource[menu.bindValue] == this.enums.OperationEnum.MRP_STATUS_U)     ||           
//         ( menu.dataSource[menu.bindValue] > 1000 )) {
//         this.lookUpUIElementById[id+1].isReadOnly = true;
//         this.lookUpUIElementById[id+1].bindValue = "";
//     } else {
//         this.lookUpUIElementById[id+1].isReadOnly = false;
//         }

// }


    // onColumnChange(bindValue,id) {
    //     var text = [
    //         this.enums.ColumnEnum.G_VENDOR_V_NAME,
    //         this.enums.ColumnEnum.G_VENDOR_V_NUMBER,
    //         this.enums.ColumnEnum.G_VENDOR_V_TYPE,
    //         this.enums.ColumnEnum.G_VENDOR_PARENT_V_NUMBER,
    //         this.enums.ColumnEnum.G_VENDOR_PARENT_V_NUMBER,
    //         this.enums.ColumnEnum.G_VENDOR_SUPPLIER_STATUS,
    //         this.enums.ColumnEnum.SR_P_CODES_PROCESS_CODE,
    //         this.enums.ColumnEnum.SR_COMMODITY_STATUS_COMM_REF_NUM,
    //         this.enums.ColumnEnum.G_VENDOR_SITES_CITY,
    //         this.enums.ColumnEnum.G_VENDOR_SITES_STATE,
    //         this.enums.ColumnEnum.G_VENDOR_SITES_ZIP,
    //         this.enums.ColumnEnum.SR_PART_NUMBER_STATUS_PART_NUMBER,
    //         this.enums.ColumnEnum.G_VENDOR_SITES_ENTID_UN_DUNS,
    //         this.enums.ColumnEnum.G_VENDOR_SITES_ENTID_D_CAGE_CODE,
    //         this.enums.ColumnEnum.G_VENDOR_BUSINESS_UNIT,
    //         this.enums.ColumnEnum.G_VENDOR_SITES_SITE_CODE,
    //         this.enums.ColumnEnum.G_VENDOR_SITES_HOST_SITE_ID,
    //         this.enums.ColumnEnum.SR_P_CODES_STATUS
    //     ];
    //     var dates = [];
    //     var numeric = [];
    //     var mrpStatus = [this.enums.ColumnEnum.G_VENDOR_V_STATUS];
    //     let columnname = this.lookUpUIElementById[id];
    //     $log.info("columnname: " + columnname);

    //     if ( columnname.dataSource[columnname.bindValue] == this.enums.ColumnEnum.G_VENDOR_SR_CATEGORY){
    //         this.lookUpUIElementById[id+2].elementType = "QBinput";
    //         this.lookUpUIElementById[id+2].isReadOnly = true;
    //         this.lookUpUIElementById[id+1].dropdownselection = "src";
    //         this.lookUpUIElementById[id+2].bindValue = "";
    //         return;
    //     }       
    //     let a = text.indexOf(columnname.dataSource[columnname.bindValue]) 
    //     if ( a != -1){
    //         this.lookUpUIElementById[id+2].elementType = "QBinput";
    //         this.lookUpUIElementById[id+1].dropdownselection = "filterOperationsTextList";
        
    //         this.lookUpUIElementById[id+2].isReadOnly = false;
    //         return;

    //     }
    //     a = numeric.indexOf(columnname.dataSource[columnname.bindValue]) 
    //     if ( a != -1){
    //         this.lookUpUIElementById[id+2].elementType = "number";
    //         this.lookUpUIElementById[id+1].dropdownselection = "filterOperationsNumericList";
    //         this.lookUpUIElementById[id+2].isReadOnly = false;
    //         return;
    //     }   
    //     a = dates.indexOf(columnname.dataSource[columnname.bindValue]) 
    //     if ( a != -1){
    //         this.lookUpUIElementById[id+2].elementType = "date";
    //         this.lookUpUIElementById[id+1].dropdownselection = "filterOperationsDateList";
    //         this.lookUpUIElementById[id+2].isReadOnly = false;
    //         return;
    //     }
    //     a = mrpStatus.indexOf(columnname.dataSource[columnname.bindValue]) 
    //     if ( a != -1){
    //         this.lookUpUIElementById[id+2].elementType = "QBinput";
    //         this.lookUpUIElementById[id+1].dropdownselection = "filterOperationsMRPStatusList";
    //         this.lookUpUIElementById[id+2].isReadOnly = true;
    //         this.lookUpUIElementById[id+2].bindValue = "";
    //         return;
    //     }
        
        
    // }

    // deleteRow(id) {
    //     var index = -1;
    //     var i;
    //     for (i in this.quantityView) {
    //         if (this.quantityView[i].id == id) {
    //             index = i;
    //             break;
    //         }
    //     }
        
    //     if (index !== -1) {
    //         for (var j = index-2; j <= index; j++) {
    //             if (this.quantityView[j].dataSource && this.quantityView[j].bindValue) {
    //                 delete this.quantityView[j].dataSource[this.quantityView[j].bindValue];
    //             }
    //         }
    //         this.quantityView.splice(index-2, 3);
    //     }
    // }


    // newQuery() {
    //     this.bindCounter++;
    //      this.quantityView.push({
    //             id: this.counter++,
    //             elementType: "dropdownOper",
    //             isRequired: true,
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "smSupplierInformationLineItem",
    //             dropdownselection: "supplierInformationList",
    //             bindValue: "column" + this.bindCounter,
    //             ngChangeEventName: "onColumnChange"    
    //         });
        
    //     this.quantityView.push({
    //             id: this.counter++,
    //             elementType: "dropdownOper",
    //             isRequired: true,
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "smFilterOperationsLineItem",
    //             dropdownselection: "filterOperationsList",
    //             bindValue: "operation" + this.bindCounter,
    //             ngChangeEventName: "onOperationChange"
    //         });
        
    //     this.quantityView.push({
    //             id: this.counter++,
    //             elementType: "QBinput",
    //             isVisible: true,
    //             isReadOnly: false,
    //             isRequired: false,
    //             drawRedBorder: false,
    //             dataSourceName: "smRecord",
    //             bindValue: "criteria" + this.bindCounter,
    //             displayLabelID: "BLANK",
    //             ngClickEventName: "deleteRow"                
    //         });
       
    //    this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
    //    let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //    this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //    $log.info('newQuery:counter: ', this.counter);
    // }

    // queryBuilder() {
    //        return this.builderQuery();       
    // }

    // clearFilters() {
    //     $log.info("clear");
    //     try {
    //         while(this.quantityView.length)
    //             this.deleteRow(this.quantityView[2].id);
    //     } catch (e) {
    //         // do nothing. this catch block is added so that the app doesnt break.
    //     }
    // }

    // getSRCategory(id) {
    //     var i;
    //     for (i in this.smFilterOperationsLineItem.src) {
    //         if (this.smFilterOperationsLineItem.src[i].id == id) {
    //             return this.smFilterOperationsLineItem.src[i].name;
    //         }
    //     }
    // }


    // getColumn(id) {
    //     var i;
    //     for (i in this.smSupplierInformationLineItem.supplierInformationList) {
    //         if (this.smSupplierInformationLineItem.supplierInformationList[i].id == id) {
    //             return this.smSupplierInformationLineItem.supplierInformationList[i].column;
    //         }
    //     }
    // }
    
    // drawRedBorders() {        
    //  this.quantityView.forEach(function (element, index) {
    //         if (element.isRequired && !element.dataSource[element.bindValue]) {
    //              element.drawRedBorder = true;
    //         }
    //     }); 
    // }

    /**Draw red borders around required fields. */    
    // eraseRedBorders() {
    //     this.quantityView.forEach(function (element, index) {
    //             element.drawRedBorder = false;
    //     });
    // }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly() {
        this.isSmSupplierQueryViewOnly = true;
        this.gridCanEdit = false;
        let combinedArrayOfAllSection = [this.criticalView, this.standardView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);   
    }    

/**Draw red asterisk after field label */
    // drawAsterisks() {
    //             ;
    // }

    // captureQuery() {
    //     let thizQueryData = {};
    //     thizQueryData.queryName = this.newQueryName;
    //     if ( !thizQueryData.queryName ) {
    //         thizQueryData.queryName = "ad hoc";
    //     }
        
    //     thizQueryData.queryCondition = [];
    //     let tempCondition = {};
    //     this.quantityView.forEach(function (element, index) {
    //         let key = "columnValue";
    //         let indexModulo3 = index%3;
    //         if (indexModulo3 === 1) {
    //             key = "operationValue";
    //         } else if (indexModulo3  === 2) {
    //             key = "criteriaValue";
    //         }

    //         if (element.dataSource && element.dataSource[element.bindValue]) {
    //             tempCondition[key] = element.dataSource[element.bindValue];
    //         }

    //         if (indexModulo3 === 2) {
    //             thizQueryData.queryCondition.push(tempCondition);
    //             tempCondition = {};
    //         }
    //     });

    //    $log.info("captureQuery " + JSON.stringify(thizQueryData) );
    //    return  thizQueryData;
    // }

    // builderQuery() {
    //     let queryData = this.captureQuery();
    //     return JSON.stringify(queryData);
    // }

    // validateQueryBuilderRequiredFields() {
    //     let isValid = true;
    //     try {   
            
    //         var columnname;
    //         let queryData = this.captureQuery();
    //         let columnValue;
    //         let operationValue;
    //         let criteriaValue;
    //         let indexModulo3;
    //         for (let i = 0; i < queryData.queryCondition.length; i++) {

    //             columnValue = queryData.queryCondition[i].columnValue;
    //             operationValue = queryData.queryCondition[i].operationValue;
    //             criteriaValue = queryData.queryCondition[i].criteriaValue;

    //             let objectLength = Object.keys(queryData.queryCondition[i]).length;
    //             indexModulo3 = objectLength%4;
    //             if (indexModulo3 === 0 || indexModulo3 === 1) {
    //                 isValid = false;
    //                 break;
    //             } else if (indexModulo3 === 2) {
    //                 if (( operationValue == this.enums.OperationEnum.IS_NOT_BLANK )    ||
    //                 ( operationValue == this.enums.OperationEnum.IS_BLANK )        ||
    //                 ( operationValue == this.enums.OperationEnum.MRP_STATUS_BLANK) ||
    //                 ( operationValue == this.enums.OperationEnum.MRP_STATUS_A)     ||
    //                 ( operationValue == this.enums.OperationEnum.MRP_STATUS_D)     ||
    //                 ( operationValue == this.enums.OperationEnum.MRP_STATUS_U)     &&
    //                 (columnValue)) {
    //                     continue;
    //                 } else if ( columnValue == this.enums.ColumnEnum.G_VENDOR_SR_CATEGORY && operationValue ) {
    //                     continue;
    //                 } else {
    //                     isValid = false;
    //                     break;
    //                 }
    //             } else if (indexModulo3  === 3) {
    //                 if (( columnValue )    &&
    //                     ( operationValue ) &&
    //                     ( criteriaValue ))  {
    //                     continue;
    //                 } else {
    //                     isValid = false;
    //                     break;
    //                 }
    //             } else {
    //                 isValid = false;
    //                 break;
    //             }
    //         } //for

    //     }   catch (e) {
    //         isValid = false;
    //     }
        
    //     if(!isValid){
    //         try {
    //             this.drawRedBorders();    
    //         } catch (e) {
    //             // do nothing. this catch block is added so that the app doesnt break.
    //         }
    //         // this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
    //         // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //         // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //         this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
    //         angular.element('#warningMess').modal('show');
    //     }
    //     return isValid;    
    // }
}
export default SupplierQueryController;
