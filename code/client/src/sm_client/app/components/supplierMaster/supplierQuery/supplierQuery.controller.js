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
        this.dataService.getDefaultVNumbers().then(data =>{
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
        this.criticalView = [];
           

        this.standardView = [];
        
    }

 
     /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        //this.populateCodes();
        this.loadUILayout();
    }

    populateCodes() {
        var lang = this.vari[0];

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


}
export default SupplierQueryController;
