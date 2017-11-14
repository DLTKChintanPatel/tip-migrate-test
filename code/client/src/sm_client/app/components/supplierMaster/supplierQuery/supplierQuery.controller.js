'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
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
        this.vnumbers = [];

        this.OperationEnum = {
            STARTS_WITH:1,
            CONTAINS:2,
            IS_NOT_BLANK:3,
            IS_BLANK:4,
            DOES_NOT_CONTAIN:5,
            ENDS_WITH:6,
            DOES_NOT_END_WITH:7,
            EQUALS:8,
            LESS_THAN:9,
            GREATER_THAN:10,
            LESS_THAN_OR_EQUAL:11,
            GREATER_THAN_OR_EQUAL:12,
            NOT_EQUAL:13,
            DATE_BEFORE:14,
            DATE_AFTER:15,
            DATE_IS_ON:16,
            DATE_IS_BETWEEN:17,
            MRP_STATUS_BLANK:18,
            MRP_STATUS_A:19,
            MRP_STATUS_D:20,
            MRP_STATUS_U:21, 
            TEXT_EQUALS:22, 
            CONTAINED_IN_LIST:23
        };

        this.ColumnEnum = {
            G_VENDOR_V_NAME:1,
            G_VENDOR_V_NUMBER:2,
            G_VENDOR_V_TYPE:3,
            G_VENDOR_SR_CATEGORY:4,
            G_VENDOR_PARENT_V_NUMBER:5,
            G_VENDOR_PARENT_V_NUMBER:6,
            G_VENDOR_SUPPLIER_STATUS:7,
            G_VENDOR_V_STATUS:8,
            SR_P_CODES_PROCESS_CODE:9,
            SR_COMMODITY_STATUS_COMM_REF_NUM:10,
            G_VENDOR_SITES_CITY:11,
            G_VENDOR_SITES_STATE:12,
            G_VENDOR_SITES_ZIP:13,
            SR_PART_NUMBER_STATUS_PART_NUMBER:14,
            G_VENDOR_SITES_ENTID_UN_DUNS:15,
            G_VENDOR_SITES_ENTID_D_CAGE_CODE:16,
            G_VENDOR_BUSINESS_UNIT:17,
            G_VENDOR_SITES_SITE_CODE:18,
            G_VENDOR_SITES_HOST_SITE_ID:19,
            SR_P_CODES_STATUS:20
        };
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
        this.smFilterOperationsLineItem = {};
        this.smSupplierInformationLineItem = {};
        this.smRelationInformationLineItem = {};
        this.smComboLineItem = {};
        this.smDataLabels = {};
        this.counter = 1;
        this.bindCounter = 1;
        this.isSmSupplierQueryViewOnly = false; 
        this.gridCanEdit = true;
        this.activate();
        this.loadUILayout();     
        this.loadGVendor(); 
        this.initUISortingOptions();
        this.isQueryBuilderExpanded = false;
        // this.populateCodes();
        this.bindDataToScreen();
        //this.loadUILayout();     

        //if (this.domain.getQuery()){
        //    this.loadSupplierList(this.domain.getQuery());
        //} 
        this.getUserSavedQueries();
        
        let self = this;
        $scope.$on('SUPPLIER_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
                self.loadGVendor();    
           });  
    }

    getUserSavedQueries() {
        this
            .supplierQueryService
            .getUserSavedQueries({
                loginId: this.userData.loginId
            })
            .then(this.configureSavedQueryData.bind(this));
    }

    configureSavedQueryData(data) {
        let savedQueries = data.data.savedQueries;
        let self = this;

        self.savedQueries = [];
        if (savedQueries && savedQueries.length) {

            for (let i = 0; i < savedQueries.length; i++) {
                let thizQuery = savedQueries[i];
                try {
                    let queryDetails = JSON.parse(thizQuery.queryDetails);
                    queryDetails.isDefault = thizQuery.isDefault;
                    self.savedQueries.push(queryDetails);
                } catch (e) {
                    // do nothing. this catch block is added so that the app doesnt break.
                }
            }
        }

        // self.isSavedQueryLoaded = false;

        let savedQueryCounter = 1;
        self.isDefaultQueryLoaded = false;
        self.markAsDefault = false;

        self.savedQueries.forEach(function (query, index) {
            // generate a queryId for each query, which can be used for the select box
            query.queryId = savedQueryCounter++;
            
            // load the 1st query by default
            // if (index === 0) {
            if (query.isDefault) {
                self.currentQueryId = query.queryId;
                self.currentQuery = query;

                self.updateDefaultQueryVars(true);
                
                // self.isSavedQueryLoaded = true;
            }

            // if sortOrder for the query is defined, use that. Otherwise define custom sortOrder
            // this will be used to display the queries in the correct order in the dropdown
            // if (!query.sortOrder) {
            //     query.sortOrder = index + 1;
            // }
        });
        // if save query action was completed, find the newly saved query and load it.
        if (self.querySaveComplete && self.savedQueries.length) {
            self.querySaveComplete = false;
            let savedQuery = self.findSavedQueryByName(self.newQueryName);
            self.currentQueryId = savedQuery.queryId;
            self.currentQuery = savedQuery;

            if (savedQuery.isDefault) {
                self.updateDefaultQueryVars(true);
            } else {
                self.updateDefaultQueryVars(false);
            }
            // self.isSavedQueryLoaded = true;
        }

        if (self.currentQueryId) {
            self.onChangeOfSavedQueryDropdown();
        } else {
            //self.loadSupplierList(" AND  G_VENDOR.V_NUMBER  IN ('')");
            self.clearFilters();
            
        }
    }

    findSavedQueryById(id) {
        return this.savedQueries.find(function (query) {
            return query.queryId === id;
        });
    }

    findSavedQueryByName(name) {
        return this.savedQueries.find(function (query) {
            return query.queryName === name;
        });
    }

    openDeleteQueryModal() {
        if (!this.currentQueryId || this.isDefaultQueryLoaded) {
            return;
        }
        angular.element('#DeleteQueryModal').modal('show');
    }

    deleteQuery() {
        var self = this;
        this
            .supplierQueryService
            .deleteUserSavedQuery({
                loginId: this.userData.loginId,
                queryName: this.currentQuery.queryName,
                queryDetails: 'na'
            }).then(data => {
                console.log('query deleted successfully');
                self.newQueryName = "";
                self.getUserSavedQueries();
            });
    }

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
                    this.domain.currentSupplierNumber = this.smRowData.supplier;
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
                this.navigateToGeneralTab(this.smRowData);
                this.domain.currentSupplierNumber = this.smRowData.supplier;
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

    getCaTypeListGrid() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.caListService.getCaTypeListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.caTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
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

     loadSMListGrid() {
         let query = this.domain.getQuery()
         if(!(Object.keys(query).length === 0 && query.constructor === Object)){
            this.smListGridData = this.supplierQueryService.getSupplierListData(this.domain.getQuery())
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { data: data.message });                    
                    }else{
                        this.smListGridData = data.supplierListResponseDTO;
                    // this.caPwadmin = data.caPwadmin;
                    // this.domain.setCaPwadmin(this.caPwadmin);
                        // this.domain.setCAList(this.smListGridData);
                        this.domain.setDomainData(this.smListGridData);  
                        this.loadUILayout();   
                    }
                });
         }
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getSM(rowData){
        return this.supplierQueryService.getSmData(rowData); 
    }

    createCA(){
        //Clear domain data
        this.caTypeListGridConfig = this.getCaTypeListGrid();
        this.caListService.getCaTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.caTypeListGridData = data.caTypes;
                    // this.domain.setCAList(this.caListGridData);
                }
            });
        angular.element('#CaTypeSelect').modal('show');
        // this.domain.setDomainData([]);
        // this.navigateToIdentificationTab();  
    };

    navigateToGeneralTab(smRecord) {
        super.setHeaderInfo(smRecord);
        this.navigateToGeneral(smRecord);
    }

    caTypeSelectOKClick() {
        $log.info('Submit CA type');
        let newCaRecord = {
            revision: 1,
            caStatus: 'NA',
            whoModified: 'NA',
            dateModified: 'NA',
            caWhoResp: this.userData.loginId,
            caSupplier: this.userData.restrictSupplier,
            siteCode: this.userData.restrictSupplierSite,
            businessUnit: this.businessUnit,
            modLinkFrom: '',
            canumber: 'CA-NEW'
        }
        super.setHeaderInfo(newCaRecord);
        let dataGrid = getGridInstance(this.caTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        angular.element('#CaTypeSelect').modal('hide');
        if(selectedRows.length > 0){
            let caType = selectedRows[0];
            this.domain.clear();
            this.domain.setCaType(caType);

            this.navigateToIdentification();
        }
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
    }

     assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView)
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
        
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
                    if(uiLayoutObj.quantityView) {
                        this.quantityView = uiLayoutObj.quantityView;
                    }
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
            this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            //this.enableDisableField();
            if(this.smRecord){
                if(this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW'){
                    this.setScreenViewOnly();
                } 
            }
            this.drawAsterisks();
            this.applyMenuItemAccess();  
            this.domain.query = this.getDefaultQuery();
            this.domain.setQuery(this.domain.query);
            this.loadSupplierList(this.domain.query);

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
        this.loadSMListGrid();
        this.smRecord = {};
        this.smLineItem = {};
        // this.populateCodes();
    }

    applyQuery(){
        let query = " AND  G_VENDOR.V_NUMBER  IN ('')";
         if(this.validateQueryBuilderRequiredFields()){
            query = this.queryBuilder();
            query = this.defaultSavedQuery(query);
            //this.captureQuery(); 
            this.loadSupplierList(query); 
            this.domain.setQuery(query);   
         }
    }

    defaultSavedQuery(query){

            if (this.internalUser) {
                console.log("Setting suppliers for the internal user.");
                let userData = this.dataService.getUser().getUserData();
                let request = {
                        "businessUnit": userData.businessUnit,
                        "queryRequirements": query
            
                }
                this.vnumbers = this.dataService.getVNumbers(request)
                     .then(data => {
                         $log.info('Received: ', data);
                         this.userData.suppliers = data.data;
                         var result =  this.userData.suppliers.length ? ( "'" + this.userData.suppliers.join("', '") + "'" ) : '';
                         query = "AND G_VENDOR.V_NUMBER  IN (" + result + ")";
             
                     });
                
            } else {
                var result =  this.userData.suppliers.length ? ( "'" + this.userData.suppliers.join("', '") + "'" ) : '';
                query = "AND G_VENDOR.V_NUMBER  IN (" + result + ")";    
            }
        return query;
    }

     openSaveQueryModal() {
         let isValid = false;
         try {
            isValid = this.validateQueryBuilderRequiredFields();
         } catch (e) {
            console.log('some error while validating query builder');
         }
         if(!isValid) {
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
            return;
         }
         if (this.currentQuery) {
             this.newQueryName = this.currentQuery.queryName;
         }
        angular.element('#SaveQueryModal').modal('show');
     }

    saveQuery() {
        let thizQueryData = {};
        var self = this;
        
        thizQueryData.queryName = this.newQueryName;
        /*if (!this.savedQueries.length) {
            thizQueryData.isDefault = true;
        }*/
        
        // thizQueryData.sortOrder = this.savedQueries.length + 1;
        thizQueryData.queryCondition = [];
        let tempCondition = {};
        this.quantityView.forEach(function (element, index) {
            let key = "columnValue";
            let indexModulo3 = index%3;
            if (indexModulo3 === 1) {
                key = "operationValue";
            } else if (indexModulo3  === 2) {
                key = "criteriaValue";
            }

            if (element.dataSource && element.dataSource[element.bindValue]) {
                tempCondition[key] = element.dataSource[element.bindValue];
            }

            if (indexModulo3 === 2) {
                thizQueryData.queryCondition.push(tempCondition);
                tempCondition = {};
            }
        });

        let markAsDefault = this.markAsDefault ? 1 : 0;
        if (!this.savedQueries.length) {
            markAsDefault = 1;
        }

        this
            .supplierQueryService
            .saveUserSavedQuery({
                loginId: this.userData.loginId,
                queryName: thizQueryData.queryName,
                queryDetails: JSON.stringify(thizQueryData),
                isDefault: markAsDefault
                // sortOrder: query.sortOrder
            })
            .then(data => {
                $log.info('Received: ', data);
                self.querySaveComplete = true;
                self.getUserSavedQueries();
            });
    }

    onChangeOfSavedQueryDropdown() {
        this.defaultUiFields();
        this.clearFilters();
        this.currentQuery = this.findSavedQueryById(this.currentQueryId);
        this.prepareQuantityViewUiFields();
        this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.triggerDependencyChangesForQuantityViewUiFields();
        let unusefulVar = this.currentQuery.isDefault ? this.updateDefaultQueryVars(true) : this.updateDefaultQueryVars(false);
        this.applyQuery();
    }

    updateDefaultQueryVars(bool) {
        this.isDefaultQueryLoaded = bool;
        this.markAsDefault = bool;
    }

   getSRCategoryList(){
        let userData = this.dataService.getUser().getUserData();
        let listRequest = {
            "businessUnit": userData.businessUnit,
            "loginId": this.userData.loginId
        }
        return this.dataService.getSupplierList(listRequest).then(result => result.data);
    }

    loadSupplierList(query) {
       query = ( query? query:" AND  G_VENDOR.V_NUMBER  IN ('')" );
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
                    } else {
                        this.domain.setCurrentSupplier('UNKNOWN'); 
                    }
                }
                $log.info('RESULTS: ', this.smListGridData);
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
           
        this.quantityView = [         
            {
                id: this.counter++,
                elementType: "dropdownOper",
                displayLabelID: "BLANK",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smSupplierInformationLineItem",
                dropdownselection: "supplierInformationList",
                bindValue: "column" + this.bindCounter,
                ngChangeEventName: "onColumnChange"
            },
            {
                id: this.counter++,
                elementType: "dropdownOper",
                displayLabelID: "BLANK",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smFilterOperationsLineItem",
                dropdownselection: "filterOperationsList",
                bindValue: "operation" + this.bindCounter,
                ngChangeEventName: "onOperationChange",
            },
            {
                id: this.counter++,
                elementType: "QBinput",
                displayLabelID: "CRITERIA",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "criteria" + this.bindCounter,
                ngClickEventName: "deleteRow"
            }
        ];

        this.standardView = [         
    ];
        
    }

    prepareQuantityViewUiFields() {
        let column = {
            // id: this.counter++,
            elementType: "dropdownOper",
            displayLabelID: "BLANK",
            isRequired: true,
            isVisible: true,
            isReadOnly: false,
            dataSourceName: "smSupplierInformationLineItem",
            dropdownselection: "supplierInformationList",
            // bindValue: "column" + this.bindCounter,
            ngChangeEventName: "onColumnChange"
        },
        operation = {
            // id: this.counter++,
            elementType: "dropdownOper",
            displayLabelID: "BLANK",
            isRequired: true,
            isVisible: true,
            isReadOnly: false,
            dataSourceName: "smFilterOperationsLineItem",
            dropdownselection: "filterOperationsList",
            // bindValue: "operation" + this.bindCounter,
            ngChangeEventName: "onOperationChange",
        },
        criteria = {
            // id: this.counter++,
            elementType: "QBinput",
            displayLabelID: "CRITERIA",
            isVisible: true,
            isReadOnly: false,
            isRequired: false,
            drawRedBorder: false,
            dataSourceName: "smRecord",
            // bindValue: "criteria" + this.bindCounter,
            ngClickEventName: "deleteRow"
        };

        this.quantityView = [];
        this.counter = 1;
        this.bindCounter = 0;

        var self = this;

        if (this.currentQuery && this.currentQuery.queryCondition) {
            this.currentQuery.queryCondition.forEach(function (item, index) {
                self.bindCounter++;
    
                let columnField = angular.copy(column);
                columnField.id = self.counter++;
                columnField.bindValue = "column" + self.bindCounter;
                columnField.defaultValue = item.columnValue;
    
                let operationField = angular.copy(operation);
                operationField.id = self.counter++;
                operationField.bindValue = "operation" + self.bindCounter;
                operationField.defaultValue = item.operationValue;
    
                let criteriaField = angular.copy(criteria);
                criteriaField.id = self.counter++;
                criteriaField.bindValue = "criteria" + self.bindCounter;
                criteriaField.defaultValue = item.criteriaValue;
    
                self.quantityView.push.apply(self.quantityView, [ columnField, operationField, criteriaField ]);
            });
        }
        
    }

     /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        this.populateCodes();
        this.loadUILayout();
    }

populateCodes() {
    this.smFilterOperationsLineItem.filterOperationsList = [];

    
    this.smFilterOperationsLineItem.filterOperationsList.push({id:1, name: this.vari[0].TextWhichStartsWith, group: "- TEXT -", template:"col like 'snip%'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:2, name: this.vari[0].TextWhichContains, group: "- TEXT -", template:"col like '%snip%'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:3, name: this.vari[0].TextWhichIsNotBlank, group: "- TEXT -", template:"(col is not null or col != '')"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:4, name: this.vari[0].TextWhichIsBlank, group: "- TEXT -", template:"(col is null or col = '')"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:5, name: this.vari[0].TextDoesNotContain, group: "- TEXT -", template:"col not like '%snip%'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:6, name: this.vari[0].TextEndsWith, group: "- TEXT -", template:"col like '%snip'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:7, name: this.vari[0].TextDoesNotEndWith, group: "- TEXT -", template:"col not like '%snip'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:8, name: this.vari[0].NumericEquals, group: "- NUMERIC -", template:"col = snip"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:9, name: this.vari[0].NumericIsLessThan, group: "- NUMERIC -", template:"col < snip"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:10, name: this.vari[0].NumericIsGreaterThan, group: "- NUMERIC -", template:"col > snip"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:11, name: this.vari[0].NumericIsLessThanOrEqualTo, group: "- NUMERIC -", template:"col <= snip"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:12, name: this.vari[0].NumericIsGreaterThanOrEqual, group: "- NUMERIC -", template:"col >= snip"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:13, name: this.vari[0].NumericIsNotEqualTo, group: "- NUMERIC -", template:"col != snip"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:14, name: this.vari[0].DateIsBefore, group: "- DATE -", template:"col < 'snip'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:15, name: this.vari[0].DateIsAfter, group: "- DATE -", template:"col > 'snip'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:16, name: this.vari[0].DateIsOn, group: "- DATE -", template:"col = 'snip'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:17, name: this.vari[0].DateIsBetween, group: "- DATE -", template:"col BETWEEN 'snip' AND 'snip1'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:18, name: '', group: "- MRP Status -", template:"col = ''"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:19, name: 'A', group: "- MRP Status -", template:"col = 'A'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:20, name: 'D', group: "- MRP Status -", template:"col = 'D'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:21, name: 'U', group: "- MRP Status -", template:"col = 'U'"}); 
    this.smFilterOperationsLineItem.filterOperationsList.push({id:22, name: this.vari[0].TextEquals, group: "- TEXT -", template:"col = 'snip'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:23, name: this.vari[0].TextContainedInList, group: "- TEXT -", template:"col IN (snip)"});
   this.smSupplierInformationLineItem.supplierInformationList = [];
    this.smSupplierInformationLineItem.supplierInformationList.push({id:1,name:'Supplier Name', group: "- Supplier Information -",column: 'G_VENDOR.V_NAME'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:2,name:'Supplier Number', group: "- Supplier Information -",column: 'G_VENDOR.V_NUMBER'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:3,name:'Supplier Type', group: "- Supplier Information -",column: 'G_VENDOR.V_TYPE'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:4,name:'SR Category', group: "- Supplier Information -",column: 'G_VENDOR.SR_CATEGORY'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:5,name:'Parent Supplier', group: "- Supplier Information -",column: 'G_VENDOR.PARENT_V_NUMBER'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:6,name:'Sub-tier Supplier', group: "- Supplier Information -",column: 'G_VENDOR.PARENT_V_NUMBER'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:7,name:'Supplier Status', group: "- Supplier Information -",column: 'G_VENDOR.SUPPLIER_STATUS'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:8,name:'MRP Status', group: "- Supplier Information -",column: 'G_VENDOR.V_STATUS'});
        
    this.smSupplierInformationLineItem.supplierInformationList.push({id:9,name:'Process Code', group: "- Relation Information -",column: 'SR_P_CODES.PROCESS_CODE'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:10,name:'Commodity Code', group: "- Relation Information -",column: 'SR_COMMODITY_STATUS.COMM_REF_NUM'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:11,name:'City', group: "- Relation Information -",column: 'G_VENDOR_SITES.CITY'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:12,name:'State', group: "- Relation Information -",column: 'G_VENDOR_SITES.STATE'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:13,name:'Zip', group: "- Relation Information -",column: 'G_VENDOR_SITES.ZIP'});

    this.smSupplierInformationLineItem.supplierInformationList.push({id:14,name:'Part Number', group: "- Part Information -",column: 'SR_PART_NUMBER_STATUS.PART_NUMBER'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:15,name:'DUNS Number', group: "- Supplier Information -",column: 'G_VENDOR_SITES.ENTID_UN_DUNS'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:16,name:'Cage Code', group: "- Supplier Information -",column: 'G_VENDOR_SITES.ENTID_D_CAGE_CODE'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:17,name:'Business Unit', group: "- Supplier Information -",column: 'G_VENDOR.BUSINESS_UNIT'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:18,name:'SITE Code', group: "- Supplier Information -",column: 'G_VENDOR_SITES.SITE_CODE'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:19,name:'Host Id', group: "- Supplier Information -",column: 'G_VENDOR_SITES.HOST_SITE_ID'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:20,name:'Capability Code', group: "- Relation Information -",column: 'SR_P_CODES.STATUS'});
    

    this.smDataLabels.smSupplierName = "Supplier Name";
    this.smDataLabels.smSupplierType = "Supplier Type";
    this.smDataLabels.smSRCategory = "SR Category";
    this.smDataLabels.smParentSupplier = "Parent Supplier";
    this.smDataLabels.smSubtierSupplier = "Subtier Supplier";
    this.smDataLabels.smSupplierStatus = "Supplier Status";
    this.smDataLabels.smMRPStatus = "MRP Status";
    this.smDataLabels.smParentSupplier = "Parent Supplier";
    this.smDataLabels.smProcessCode = "Process Code";
    this.smDataLabels.smCommodityCode = "Commodity Code";
    this.smDataLabels.smSRCategory = "SR Category";
    this.smDataLabels.smParentSupplier = "Parent Supplier";
    this.smDataLabels.smCity = "City";
    this.smDataLabels.smState = "State";
    this.smDataLabels.smZip = "Zip";
    this.smDataLabels.smPartNumber = "Part Number";
    this.smDataLabels.smDUNSNumber = "DUNS Number";
    this.smDataLabels.smCageCode = "Cage Code";
    this.smDataLabels.smBusinessUnit = "Business Unit";
    this.smDataLabels.smSiteCode = "Site Code";
    this.smDataLabels.smHostId = "Host Id";
    this.smDataLabels.smCapabilityCode = "Capability Code";

    this.smFilterOperationsLineItem.filterOperationsTextList = [];
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:1, name: this.vari[0].TextWhichStartsWith, group: "- TEXT -", template:"col not like 'snip%'"});
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:2, name: this.vari[0].TextWhichContains, group: "- TEXT -", template:"col like '%snip%'"});
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:3, name: this.vari[0].TextWhichIsNotBlank, group: "- TEXT -", template:"(col is not null or col != '')"});
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:4, name: this.vari[0].TextWhichIsBlank, group: "- TEXT -", template:"(col is null or col = '')"});
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:5, name: this.vari[0].TextDoesNotContain, group: "- TEXT -", template:"col not like '%snip%'"});
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:6, name: this.vari[0].TextEndsWith, group: "- TEXT -", template:"col like '%snip'"});
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:7, name: this.vari[0].TextDoesNotEndWith, group: "- TEXT -", template:"col not like '%snip'"});
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:22, name: this.vari[0].TextEquals, group: "- TEXT -", template:"col = 'snip'"});
    this.smFilterOperationsLineItem.filterOperationsTextList.push({id:23, name: this.vari[0].TextContainedInList, group: "- TEXT -", template:"col in ('snip')"});
    this.smFilterOperationsLineItem.filterOperationsNumericList = [];

    this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:8, name: this.vari[0].NumericEquals, group: "- NUMERIC -", template:"col = snip"});
    this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:9, name: this.vari[0].NumericIsLessThan, group: "- NUMERIC -", template:"col < snip"});
    this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:10, name: this.vari[0].NumericIsGreaterThan, group: "- NUMERIC -", template:"col > snip"});
    this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:11, name: this.vari[0].NumericIsLessThanOrEqualTo, group: "- NUMERIC -", template:"col <= snip"});
    this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:12, name: this.vari[0].NumericIsGreaterThanOrEqual, group: "- NUMERIC -", template:"col >= snip"});
    this.smFilterOperationsLineItem.filterOperationsNumericList.push({id:13, name: this.vari[0].NumericIsNotEqualTo, group: "- NUMERIC -", template:"col != snip"});
    this.smFilterOperationsLineItem.filterOperationsDateList = [];
    this.smFilterOperationsLineItem.filterOperationsDateList.push({id:14, name: this.vari[0].DateIsBefore, group: "- DATE -", template:"col < 'snip'"});
    this.smFilterOperationsLineItem.filterOperationsDateList.push({id:15, name: this.vari[0].DateIsAfter, group: "- DATE -", template:"col > 'snip'"});
    this.smFilterOperationsLineItem.filterOperationsDateList.push({id:16, name: this.vari[0].DateIsOn, group: "- DATE -", template:"col = 'snip'"});
    this.smFilterOperationsLineItem.filterOperationsDateList.push({id:17, name: this.vari[0].DateIsBetween, group: "- DATE -", template:"col BETWEEN 'snip' AND 'snip1'"});
     
    this.smFilterOperationsLineItem.filterOperationsMRPStatusList = [];
    this.smFilterOperationsLineItem.filterOperationsMRPStatusList.push({id:18, name: 'is blank', group: "- MRP Status -", template:"col is blank or col is null"});
    this.smFilterOperationsLineItem.filterOperationsMRPStatusList.push({id:19, name: 'equals A', group: "- MRP Status -", template:"col = 'A'"});
    this.smFilterOperationsLineItem.filterOperationsMRPStatusList.push({id:20, name: 'equals D', group: "- MRP Status -", template:"col = 'D'"});
    this.smFilterOperationsLineItem.filterOperationsMRPStatusList.push({id:21, name: 'equals U', group: "- MRP Status -", template:"col = 'U'"});    

    this.smFilterOperationsLineItem.srList = [];
    this.idMaker = 1001;
    this.getSRCategoryList().then(data => {
        this.smFilterOperationsLineItem.srList = data.srCategoryList;
        this.smFilterOperationsLineItem.src = [];
        for(var i=0; i < this.smFilterOperationsLineItem.srList.length; i++){
            this.smFilterOperationsLineItem.src.push(
                {id: this.idMaker++, name: this.smFilterOperationsLineItem.srList[i].srCategory, group: "- SR Category - ", template: "col = 'snip'"});
        }
    })

       
}

loadGVendor(){
    let gVendorRequestDto = {
        vnumber: this.domain.currentSupplierNumber,
        businessUnit: this.userData.businessUnit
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


onOperationChange(bindValue,id) {
        let menu = this.lookUpUIElementById[id];

        if (( menu.dataSource[menu.bindValue] == this.OperationEnum.IS_NOT_BLANK )    ||
            ( menu.dataSource[menu.bindValue] == this.OperationEnum.IS_BLANK )        ||
            ( menu.dataSource[menu.bindValue] == this.OperationEnum.MRP_STATUS_BLANK) ||
            ( menu.dataSource[menu.bindValue] == this.OperationEnum.MRP_STATUS_A)     ||
            ( menu.dataSource[menu.bindValue] == this.OperationEnum.MRP_STATUS_D)     ||
            ( menu.dataSource[menu.bindValue] == this.OperationEnum.MRP_STATUS_U)     ||           
            ( menu.dataSource[menu.bindValue] > 1000 )) {
            this.lookUpUIElementById[id+1].isReadOnly = true;
            this.lookUpUIElementById[id+1].bindValue = "";
        } else {
            this.lookUpUIElementById[id+1].isReadOnly = false;
           }

    }


onColumnChange(bindValue,id) {
        var text = [
            this.ColumnEnum.G_VENDOR_V_NAME,
            this.ColumnEnum.G_VENDOR_V_NUMBER,
            this.ColumnEnum.G_VENDOR_V_TYPE,
            this.ColumnEnum.G_VENDOR_PARENT_V_NUMBER,
            this.ColumnEnum.G_VENDOR_PARENT_V_NUMBER,
            this.ColumnEnum.G_VENDOR_SUPPLIER_STATUS,
            this.ColumnEnum.SR_P_CODES_PROCESS_CODE,
            this.ColumnEnum.SR_COMMODITY_STATUS_COMM_REF_NUM,
            this.ColumnEnum.G_VENDOR_SITES_CITY,
            this.ColumnEnum.G_VENDOR_SITES_STATE,
            this.ColumnEnum.G_VENDOR_SITES_ZIP,
            this.ColumnEnum.SR_PART_NUMBER_STATUS_PART_NUMBER,
            this.ColumnEnum.G_VENDOR_SITES_ENTID_UN_DUNS,
            this.ColumnEnum.G_VENDOR_SITES_ENTID_D_CAGE_CODE,
            this.ColumnEnum.G_VENDOR_BUSINESS_UNIT,
            this.ColumnEnum.G_VENDOR_SITES_SITE_CODE,
            this.ColumnEnum.G_VENDOR_SITES_HOST_SITE_ID,
            this.ColumnEnum.SR_P_CODES_STATUS
        ];
        var dates = [];
        var numeric = [];
        var mrpStatus = [this.ColumnEnum.G_VENDOR_V_STATUS];
        let columnname = this.lookUpUIElementById[id];
        $log.info("columnname: " + columnname);

        if ( columnname.dataSource[columnname.bindValue] == this.ColumnEnum.G_VENDOR_SR_CATEGORY){
           this.lookUpUIElementById[id+2].elementType = "QBinput";
           this.lookUpUIElementById[id+2].isReadOnly = true;
           this.lookUpUIElementById[id+1].dropdownselection = "src";
           this.lookUpUIElementById[id+2].bindValue = "";
           return;
        }       
        let a = text.indexOf(columnname.dataSource[columnname.bindValue]) 
        if ( a != -1){
           this.lookUpUIElementById[id+2].elementType = "QBinput";
           this.lookUpUIElementById[id+1].dropdownselection = "filterOperationsTextList";
       
           this.lookUpUIElementById[id+2].isReadOnly = false;
           return;

        }
        a = numeric.indexOf(columnname.dataSource[columnname.bindValue]) 
        if ( a != -1){
           this.lookUpUIElementById[id+2].elementType = "number";
           this.lookUpUIElementById[id+1].dropdownselection = "filterOperationsNumericList";
           this.lookUpUIElementById[id+2].isReadOnly = false;
           return;
        }   
        a = dates.indexOf(columnname.dataSource[columnname.bindValue]) 
        if ( a != -1){
           this.lookUpUIElementById[id+2].elementType = "date";
           this.lookUpUIElementById[id+1].dropdownselection = "filterOperationsDateList";
           this.lookUpUIElementById[id+2].isReadOnly = false;
           return;
        }
        a = mrpStatus.indexOf(columnname.dataSource[columnname.bindValue]) 
        if ( a != -1){
           this.lookUpUIElementById[id+2].elementType = "QBinput";
           this.lookUpUIElementById[id+1].dropdownselection = "filterOperationsMRPStatusList";
           this.lookUpUIElementById[id+2].isReadOnly = true;
           this.lookUpUIElementById[id+2].bindValue = "";
           return;
        }
        
        
    }

deleteRow(id) {
        var index = -1;
        var i;
        for (i in this.quantityView) {
            if (this.quantityView[i].id == id) {
                index = i;
                break;
            }
        }
        
        if (index !== -1) {
            for (var j = index-2; j <= index; j++) {
                if (this.quantityView[j].dataSource && this.quantityView[j].bindValue) {
                    delete this.quantityView[j].dataSource[this.quantityView[j].bindValue];
                }
            }
            this.quantityView.splice(index-2, 3);
        }
    }


newQuery() {
        this.bindCounter++;
         this.quantityView.push({
                id: this.counter++,
                elementType: "dropdownOper",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smSupplierInformationLineItem",
                dropdownselection: "supplierInformationList",
                bindValue: "column" + this.bindCounter,
                ngChangeEventName: "onColumnChange"    
            });
        
        this.quantityView.push({
                id: this.counter++,
                elementType: "dropdownOper",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smFilterOperationsLineItem",
                dropdownselection: "filterOperationsList",
                bindValue: "operation" + this.bindCounter,
                ngChangeEventName: "onOperationChange"
            });
        
        this.quantityView.push({
                id: this.counter++,
                elementType: "QBinput",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "criteria" + this.bindCounter,
                displayLabelID: "BLANK",
                ngClickEventName: "deleteRow"                
            });
       
       this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
       let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
       this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
       $log.info('newQuery:counter: ', this.counter);
    }

    queryBuilder() {
           return this.builderQuery();       
    }

getDefaultQuery(){
    let userData = this.dataService.getUser().getUserData();
    var  defQyery= '';
    var suppliers =  userData.suppliers;
    var result =  suppliers.length ? ( "'" + suppliers.join("', '") + "'" ) : '';
    if(result == ""){
        defQyery = this.builderQuery();
        defQyery = this.defaultSavedQuery(defQyery);
    }else{
        defQyery = "AND G_VENDOR.V_NUMBER  IN (" + result + ")";   

    }
    return defQyery;
    
}

clearFilters() {
    $log.info("clear");
    try {
        while(this.quantityView.length)
            this.deleteRow(this.quantityView[2].id);
    } catch (e) {
        // do nothing. this catch block is added so that the app doesnt break.
    }
}

getSRCategory(id) {
        var i;
        for (i in this.smFilterOperationsLineItem.src) {
            if (this.smFilterOperationsLineItem.src[i].id == id) {
                return this.smFilterOperationsLineItem.src[i].name;
            }
        }
    }


getColumn(id) {
        var i;
        for (i in this.smSupplierInformationLineItem.supplierInformationList) {
            if (this.smSupplierInformationLineItem.supplierInformationList[i].id == id) {
                return this.smSupplierInformationLineItem.supplierInformationList[i].column;
            }
        }
    }

getTemplate(id) {
        var i;
        if ( id > 1000 )
            return "col = 'snip'";

        for (i in this.smFilterOperationsLineItem.filterOperationsList) {
            if (this.smFilterOperationsLineItem.filterOperationsList[i].id == id) {
                return this.smFilterOperationsLineItem.filterOperationsList[i].template;
            }
        }
    }
drawRedBorders() {        
     this.quantityView.forEach(function (element, index) {
            if (element.isRequired && !element.dataSource[element.bindValue]) {
                 element.drawRedBorder = true;
            }
        }); 
    }

    /**Draw red borders around required fields. */    
eraseRedBorders() {
    this.quantityView.forEach(function (element, index) {
             element.drawRedBorder = false;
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
    let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    super.setScreenViewOnly(combinedArrayOfAllSection);   
}    

parametizeString(str0,str1,str2){
    console.log("str0,str1,str2" + str0 +", "+str1+", "+str2);
    //$log.info(string_parameterize("tableName.columnName","(col is null or col = '')"));
    return str2.split(str0).join(str1);
}

commaSeparatedStringToSQLStrings(input){
   //return input.split(',').map(word => `'${word.trim()}'`).join(',');
   var array = input.split(',');

   array = array.map(function (el) {
    return el.trim();
   });
   //array.map(s => s.trim());
   var result =  array.length ? ( "'" + array.join("', '") + "'" ) : '';
   $log.info("comma separated SQL strings " + result);
   return result;
}

/**Draw red asterisk after field label */
drawAsterisks() {
            ;
}

captureQuery() {
        let thizQueryData = {};
        var self = this;
        
        thizQueryData.queryCondition = [];
        let tempCondition = {};
        this.quantityView.forEach(function (element, index) {
            let key = "columnValue";
            let indexModulo3 = index%3;
            if (indexModulo3 === 1) {
                key = "operationValue";
            } else if (indexModulo3  === 2) {
                key = "criteriaValue";
            }

            if (element.dataSource && element.dataSource[element.bindValue]) {
                tempCondition[key] = element.dataSource[element.bindValue];
            }

            if (indexModulo3 === 2) {
                thizQueryData.queryCondition.push(tempCondition);
                tempCondition = {};
            }
        });

       $log.info("we captured the query " + thizQueryData.queryCondition[0].tempCondition );
       return  thizQueryData;
}

builderQuery() {
    //if ( start == 0 ) return " AND  G_VENDOR.V_NUMBER  IN ('')";

    var column;
    var template;
    var clause = '';
    var whereClause = '';
    var full;

    let queryData = this.captureQuery();
    var self = this;
    queryData.queryCondition.forEach(function (element, index) {
    
        let columnValue = element.columnValue;
        let operationValue = element.operationValue;
        let criteriaValue = element.criteriaValue;
        column = self.getColumn(columnValue);
        template = self.getTemplate(operationValue);
        clause = self.parametizeString('col',column,template);
//              $log.info( "clause " + clause);
    if (( operationValue == self.OperationEnum.IS_NOT_BLANK )    ||
        ( operationValue == self.OperationEnum.IS_BLANK )        ||
        ( operationValue == self.OperationEnum.MRP_STATUS_BLANK) ||
        ( operationValue == self.OperationEnum.MRP_STATUS_A)     ||
        ( operationValue == self.OperationEnum.MRP_STATUS_D)     ||
        ( operationValue == self.OperationEnum.MRP_STATUS_U)) {

        if (( columnValue == self.ColumnEnum.SR_PART_NUMBER_STATUS_PART_NUMBER) || 
            ( columnValue == self.ColumnEnum.SR_COMMODITY_STATUS_COMM_REF_NUM)) {
            self.warningMessage = self.vari[0]['PART_NUMBER_OPERATION_NOT_SUPPORTED']
            angular.element('#warningMess').modal('show');
            whereClause = " AND G_VENDOR.V_NUMBER IN ('')";
        } else if (( columnValue == self.ColumnEnum.SR_P_CODES_PROCESS_CODE) || 
                ( columnValue == self.ColumnEnum.SR_COMMODITY_STATUS_COMM_REF_NUM)) {
                self.warningMessage = self.vari[0]['PROCESS_CODE_OPERATION_NOT_SUPPORTED']
                angular.element('#warningMess').modal('show');
                whereClause = " AND G_VENDOR.V_NUMBER IN ('')";
        }
                    whereClause = whereClause + " AND " + clause;
///                        $log.info( "whereClause " + whereClause);                
          } else if ( operationValue > 1000) {
            full = self.parametizeString('snip',self.getSRCategory(operationValue),clause);
            whereClause = whereClause + " AND " + full;
          } else {
                full = self.parametizeString('snip',criteriaValue,clause);
                if ( columnValue == self.ColumnEnum.SR_PART_NUMBER_STATUS_PART_NUMBER){
                    full = self.parametizeString('pnsnip',full,self.vari[0]['PART_NUMBER_CLAUSE']);
                } else if ( columnValue == self.ColumnEnum.SR_COMMODITY_STATUS_COMM_REF_NUM){
                    full = self.parametizeString('ccsnip',full,self.vari[0]['COMMODITY_CLAUSE']);
                } else if (( columnValue == self.ColumnEnum.SR_P_CODES_PROCESS_CODE) ||
                           ( columnValue == self.ColumnEnum.SR_P_CODES_STATUS)){
                    full = self.parametizeString('pcsnip',full,self.vari[0]['PROCESS_CODE_CLAUSE']);
                } else if (operationValue == self.OperationEnum.DATE_IS_BETWEEN) {
                    full = self.parametizeString('snip1',criteriaValue,full);
                } else if ( operationValue == self.OperationEnum.CONTAINED_IN_LIST ){
                    full = self.parametizeString('snip',self.commaSeparatedStringToSQLStrings(criteriaValue),clause);
                    
                }
                whereClause = whereClause + " AND " + full;
//              $log.info( "whereClause " + whereClause);   
          }     
    });
return whereClause;
}

validateQueryBuilderRequiredFields() {
    let isValid = true;
    try {   
        
    var columnname;
    let queryData = this.captureQuery();
    let columnValue;
    let operationValue;
    let criteriaValue;
    let indexModulo3;
    for (let i = 0; i < queryData.queryCondition.length; i++) {

            columnValue = queryData.queryCondition[i].columnValue;
            operationValue = queryData.queryCondition[i].operationValue;
            criteriaValue = queryData.queryCondition[i].criteriaValue;
            let objectLength = Object.keys(queryData.queryCondition[i]).length;
            indexModulo3 = objectLength%4;
            if (indexModulo3 === 0 || indexModulo3 === 1) {
                isValid = false;
                break;
            } else if (indexModulo3 === 2) {
                if (( operationValue == this.OperationEnum.IS_NOT_BLANK )    ||
                ( operationValue == this.OperationEnum.IS_BLANK )        ||
                ( operationValue == this.OperationEnum.MRP_STATUS_BLANK) ||
                ( operationValue == this.OperationEnum.MRP_STATUS_A)     ||
                ( operationValue == this.OperationEnum.MRP_STATUS_D)     ||
                ( operationValue == this.OperationEnum.MRP_STATUS_U)     &&
                (columnValue)) {
                    continue;
                } else {
                    isValid = false;
                    break;
                }
            } else if (indexModulo3  === 3) {
                if (( columnValue )    &&
                    ( operationValue ) &&
                    ( criteriaValue ))  {
                    continue;
                } else {
                    isValid = false;
                    break;
                }
            } else {
                isValid = false;
                break;
            }
    }
    }   catch (e) {
        isValid = false;
    }
    
    if(!isValid){
        try {
            this.drawRedBorders();    
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
        // this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
        // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
        angular.element('#warningMess').modal('show');
    }
    return isValid;    
}
}
export default SupplierQueryController;
