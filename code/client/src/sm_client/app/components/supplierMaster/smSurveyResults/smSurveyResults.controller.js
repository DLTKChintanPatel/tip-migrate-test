'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SmSurveyResultsController extends SupplierMasterController {
    constructor(smSurveyResultsService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smSurveyResults', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        
        this.stateParams = $stateParams;
        this.location =  $location;
        this.smSurveyResultsService = smSurveyResultsService;
        this.smFilterOperationsLineItem = {};
        this.smSupplierInformationLineItem = {};
        this.smRelationInformationLineItem = {};
        this.smComboLineItem = {};
        this.activate();
        this.initUISortingOptions();
        this.loadSMSurveyResultsData();
        this.counter = 1;
        this.bindCounter = 1;
        this.isSmViewOnly = false; 
        
    }
    
     activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.smRecord = {};
        this.smSurveyResultsData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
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
    // loadUILayout() {

    //     this.defaultUiFields();
    //     let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //     this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);      
    // }

    assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView)
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
        
    }

    defaultUiFields() {
        this.adminDrawerView = [
                            
        ];
        this.criticalView = [         
            {
                id: "smPo",
                elementType: "input",
                displayLabelID: "SITE_CODE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smPo",
                ngBlurEventName: "lookUpPart",
                ngValue: "X"
 
            },
            {
                id: "smPn",
                elementType: "input",
                displayLabelID: "HOST_SITE_ID",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smPn",
            },
            {
                id: "smLn",
                elementType: "number",
                displayLabelID: "ADDRESS",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smLn",
                ngBlurEventName: "lookUpPart",
            },
            {
                id: "mfgPartNumber",
                elementType: "input",
                displayLabelID: "CITY",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "mfgPartNumber",
            },
            {
                id: "smPnRev",
                elementType: "input",
                displayLabelID: "PROVINCE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smPnRev",
            },   
            {
                id: "smSupPn",
                elementType: "input",
                displayLabelID: "COUNTY",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smSupPn",
            },
            {
                id: "smCommodity",
                elementType: "input",
                displayLabelID: "STATE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smCommodity",
            },
            {
                id: "smLotQty",
                elementType: "number",
                displayLabelID: "ZIP",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smLotQty",
            },
            {
                id: "smQtyInsp",
                elementType: "number",
                displayLabelID: "PHONE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smQtyInsp",
            },
            {
                id: "smQtyNc",
                elementType: "number",
                displayLabelID: "FAX",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smQtyNc",
            },
            {
                id: "dateIdentified",
                elementType: "date",
                displayLabelID: "CONTACT1",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "dateIdentified",
            },   
            {
                id: "smDateReq",
                elementType: "date",
                displayLabelID: "CONTACT1_PHONE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smDateReq",
            },
            {
                id: "smDrawNum",
                elementType: "input",
                displayLabelID: "CONTACT1_EMAIL",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smDrawNum",
            },
            {
                id: "smBuyer",
                elementType: "input",
                displayLabelID: "CONTACT2",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smBuyer",
            },
            {
                id: "dateResponseReceived",
                elementType: "date",
                displayLabelID: "CONTACT2_PHONE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "dateResponseReceived",
            }, 
             {
                id: "smDrawRev",
                elementType: "input",
                displayLabelID: "CONTACT2_EMAIL",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smDrawRev",
            },   
             {
                id: "smInspector",
                elementType: "input",
                displayLabelID: "WWW",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smInspector",
            }, 
             {
                id: "smExtension",
                elementType: "date",
                displayLabelID: "IAC_D_CAGE_CODE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smExtension",
               
            },
            {
                id: "smPartCriticality",
                elementType: "input",
                displayLabelID: "IAC_LD_DO_DAAC",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smPartCriticality",
            },
            {
                id: "smPartCriticality",
                elementType: "input",
                displayLabelID: "IAC_UN_DUNS",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smPartCriticality",
            }
       
        ];
           this.quantityView = [         
            {
                id: this.counter++,
                elementType: "dropdown",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smSupplierInformationLineItem",
                dropdownselection: "supplierInformationList",
                bindValue: "column" + this.bindCounter,
                ngValue:"HOST_SITE_ID"
            },
            {
                id: this.counter++,
                elementType: "dropdown",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smFilterOperationsLineItem",
                dropdownselection: "filterOperationsList",
                bindValue: "operation" + this.bindCounter,
                ngChangeEventName: "onOperationChange",
                inputBindValue: "",
            },
            {
                id: this.counter++,
                elementType: "inputQB",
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
            {
                id: "smSupplierName",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smSupplierName"
            },
            {
                id: "smSupplierType",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smSupplierType"
            },
            {
                id: "smSRCategory",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smSRCategory"
            },
            {
                id: "smParentSupplier",
                elementType: "input",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smParentSupplier"
            },
    ];
        
    }

    loadSMSurveyResultsData() {   
        this.bindDataToScreen();             
    }

    processSurveyResults( path ) {
        this.location.path( path );
    };

     /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        this.populateCodes();
        this.smRecord = this.smSurveyResultsData.smResults? this.smSurveyResultsData.smResults : this.smRecord;
        this.formatDate();
        this.loadUILayout();
    }

    navigateToSurveyResults(params) {
        this.$state.go('app.suppliermaster.smsurveyresults', params);
    }

    lookUpPart() {
        console.log('ngblur');
        let params = {
            supplierNum: this.userData.restrictSupplier,
            businessUnit: this.userData.businessUnit,
            poNumber: this.smRecord.smPo,
            poLine: this.smRecord.smLn
        }
        if(params.poNumber && params.poLine){
            this.smSurveyResultsService.validatePO(params)
                .then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.smRecord.smPn = data.partNumber;
                        this.smRecord.mfgPartNumber = data.mfgPartNumber;
                        this.smRecord.smCommodity = data.commRefNum;
                        this.smRecord.smPnRev = data.partRevision;
                        // this.domain.setSMList(this.smListGridData);
                    }
                });
        }
    }
populateCodes() {
    this.smFilterOperationsLineItem.filterOperationsList = [];
    this.smFilterOperationsLineItem.filterOperationsList.push({id:1,name:'Which starts with',template:"col not like 'snip%'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:2, name: 'Which contains',template:"col like '%snip%'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:3, name: 'Which is not blank',template:"(col is not null or col != '')"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:4, name: 'Which is blank',template:"(col is null or col = '')"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:5, name: 'Does not contain',template:"col not like '%snip%'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:6, name: 'Ends with',template:"col like '%snip'"});
    this.smFilterOperationsLineItem.filterOperationsList.push({id:7, name: 'Does not end with',template:"col not like '%snip'"});

    this.smSupplierInformationLineItem.supplierInformationList = [];
    this.smSupplierInformationLineItem.supplierInformationList.push({id:1,name:'Supplier Name', group: "- Supplier Information -",column: 'G_VENDOR.V_NAME'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:2,name:'Supplier Type', group: "- Supplier Information -",column: 'G_VENDOR.V_TYPE'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:3,name:'SR Category', group: "- Supplier Information -",column: 'G_VENDOR.SR_CATEGORY'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:4,name:'Parent Supplier', group: "- Supplier Information -",column: 'G_VENDOR.PARENT_V_NUMBER'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:5,name:'Sub-tier Supplier', group: "- Supplier Information -",column: 'G_VENDOR.PARENT_V_NUMBER'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:6,name:'Supplier Status', group: "- Supplier Information -",column: 'G_VENDOR.SUPPLIER_STATUS'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:7,name:'MRP Status', group: "- Supplier Information -",column: 'G_VENDOR.SUPPLIER_STATUS'});
        
    this.smSupplierInformationLineItem.supplierInformationList.push({id:8,name:'Process Code', group: "- Relation Information -",column: 'G_PROCESS_CODES.PROCESS_CODE'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:9,name:'Commodity Code', group: "- Relation Information -",column: 'G_COMM_CODE.COMM_REF_NUM'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:10,name:'City', group: "- Relation Information -",column: 'G_VENDOR_SITES.CITY'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:11,name:'State', group: "- Relation Information -",column: 'G_VENDOR_SITES.STATE'});
    this.smSupplierInformationLineItem.supplierInformationList.push({id:12,name:'Zip', group: "- Relation Information -",column: 'G_VENDOR_SITES.ZIP'});

    this.smSupplierInformationLineItem.supplierInformationList.push({id:13,name:'Part Number', group: "- Part Information -",column: 'SR_PART_NUMBER_STATUS.PART_NUMBER'});
        
        
    }

onOperationChange(bindValue,id) {
        $log.info("Bind Value: " + bindValue.id + " name: " + bindValue.name + " id " + id);

        let menu = this.lookUpUIElementById[id];
       
        if (( menu.dataSource[menu.bindValue] == 3 ) ||
            ( menu.dataSource[menu.bindValue] == 4 )) {
            this.lookUpUIElementById[id+1].isReadOnly = true;
           } else {
            this.lookUpUIElementById[id+1].isReadOnly = false;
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
        let columnSource = this.lookUpUIElementById[1];
        let operationSource = this.lookUpUIElementById[2];
        let criteriaSource = this.lookUpUIElementById[3];

        i++;
        let asInt = parseInt(i);
        let queryIndex = parseInt(asInt)/3;
        columnSource.dataSource["column" + queryIndex] = -1;
        operationSource.dataSource["operation" + queryIndex] = -1;
        criteriaSource.dataSource["criteria" + queryIndex] = -1;
   
        
        if (index !== -1) {
            this.quantityView.splice(index-2, 3);
       this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
       let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
       this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);

        }
    }

newQuery() {
        this.bindCounter++;
        this.quantityView.push({
                id: this.counter++,
                elementType: "dropdown",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smSupplierInformationLineItem",
                dropdownselection: "supplierInformationList",
                bindValue: "column" + this.bindCounter,
                inputBindValue: "",
            });

        this.quantityView.push({
                id: this.counter++,
                elementType: "dropdown",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smFilterOperationsLineItem",
                dropdownselection: "filterOperationsList",
                bindValue: "operation" + this.bindCounter,
                ngChangeEventName: "onOperationChange",
                ngBlurEventName: "lookUpPart"
            });
        
        this.quantityView.push({
                id: this.counter++,
                elementType: "inputQB",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "criteria" + this.bindCounter,
                ngClickEventName: "deleteRow"                
            });

       this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
       let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
       this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
       $log.info('newQuery:counter: ', this.counter);
}
    saveData() {
        if(this.validateRequiredField()){
            this.smRecord.smSupplier = this.smRecord.smSupplier? this.smRecord.smSupplier : this.userData.restrictSupplier;
            this.smRecord.businessUnit = this.smRecord.businessUnit? this.smRecord.businessUnit : this.userData.businessUnit;
            this.smRecord.smType = this.smRecord.smType? this.smRecord.smType : this.smSurveyResultsData.smTypes.type;
            this.smRecord.typeRev = this.smRecord.typeRev? this.smRecord.typeRev : this.smSurveyResultsData.smTypes.typeRev;
            let coRecordParams = angular.copy(this.smRecord);
            if(coRecordParams.dateIdentified){
                coRecordParams.dateIdentified = this.dateToFrmtDate(coRecordParams.dateIdentified);
            }else{
                coRecordParams.dateIdentified = $('#dateIdentified').val()? $('#dateIdentified').val() : null;
            }
            coRecordParams.smDateReq = coRecordParams.smDateReq ? this.dateToFrmtDate(coRecordParams.smDateReq) : null;
            coRecordParams.dateResponseReceived = coRecordParams.dateResponseReceived ? this.dateToFrmtDate(coRecordParams.dateResponseReceived) : null;
            coRecordParams.smExtension = coRecordParams.smExtension ? this.dateToFrmtDate(coRecordParams.smExtension) : null;
            coRecordParams.loginId = this.userData.loginId;
            coRecordParams.isCaCreating = coRecordParams.smsn? false : true;
            coRecordParams.isCaUpdating = coRecordParams.isCaCreating? false : true;
            this.smSurveyResultsService.saveCaSurveyResults(coRecordParams)
                .then(data => {
                    $log.info('Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.smRecord = this.smSurveyResultsData.smResults = angular.copy(data.smRecord);
                        this.formatDate();
                        this.eraseRedBorders();
                        this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
                        // this.domain.setSMList(this.caListGridData);
                    }
                });
        }else{
            this.drawRedBorders();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isCaViewOnly = true;
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);   
    }

    /**Validate required fields */
    validateRequiredField() {
        let smType = this.smSurveyResultsData.smTypes;
        let isValid = true;
        if(this.lookUpUIElementById["smSummary"].isRequired && !this.smRecord.smSummary){
            isValid = isValid ? false : isValid;
        }
        if(!isValid){
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }

    validateQueryBuilderRequiredFields() {
        let menu = this.lookUpUIElementById[1];
        let menu2 = this.lookUpUIElementById[2];
        let crit = this.lookUpUIElementById[3];
     
       for (i = 1; i < 10; i++) {
           if(menu.dataSource["column" + i] != -1 && typeof menu.dataSource["column" + i] !== "undefined"){
        let isValid = true;
        if(this.lookUpUIElementById["smSummary"].isRequired && !this.smRecord.smSummary){
            isValid = isValid ? false : isValid;
        }
        if(!isValid){
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }
}
    }
   saveQueryBuilderData() {
        if(this.validateQueryBuilderRequiredFields()){
            
            buildQuery
            this.smSurveyResultsService.saveCaSurveyResults(coRecordParams)
                .then(data => {
                    $log.info('Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.smRecord = this.smSurveyResultsData.smResults = angular.copy(data.smRecord);
                        this.formatDate();
                        this.eraseRedBorders();
                        this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
                        // this.domain.setSMList(this.caListGridData);
                    }
                });
        }else{
            this.drawRedBorders();
        }
        
    }

builderQuery() {
   
        let menu = this.lookUpUIElementById[1];
        let menu2 = this.lookUpUIElementById[2];
        let crit = this.lookUpUIElementById[3];
        $log.info("yes");
        var i;
        var column;
        var template;
        var clause = '';
        var whereClause = '';
        var full;
       for (i = 1; i < 10; i++) {
           if(menu.dataSource["column" + i] != -1 && typeof menu.dataSource["column" + i] !== "undefined"){
              column = this.getColumn(menu.dataSource["column" + i]);
              template = this.getTemplate(menu2.dataSource["operation" + i]);
              clause = this.parametizeString('col',column,template);
              //$log.info( "column " + i + " " + column + " template " + template);
              $log.info( "clause " + clause);
              if (( menu2.dataSource["operation" + i] == 3 ) ||
                  ( menu2.dataSource["operation" + i] == 4 )) {
                    whereClause = whereClause + " AND " + clause;
                    $log.info( "whereClause " + whereClause);
              } else {
              full = this.parametizeString('snip',crit.dataSource["criteria" + i],clause);
              whereClause = whereClause + " AND " + full;
              $log.info( "whereClause " + whereClause);   
              }     
                    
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
        for (i in this.smFilterOperationsLineItem.filterOperationsList) {
            if (this.smFilterOperationsLineItem.filterOperationsList[i].id == id) {
                return this.smFilterOperationsLineItem.filterOperationsList[i].template;
            }
        }
    }

parametizeString(str0,str1,str2){
    //$log.info(string_parameterize("tableName.columnName","(col is null or col = '')"));
    return str2.split(str0).join(str1);
}

    /**Draw red borders around required fields. */
    drawRedBorders() {
        let smType = this.smSurveyResultsData.smTypes;
        if(this.lookUpUIElementById["smSummary"].isRequired && !this.smRecord.smSummary){
            this.lookUpUIElementById["smSummary"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["smSummary"].drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["smSummary"].drawRedBorder = false;
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {
            ;
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(){
        this.smRecord.dateIdentified = this.smRecord.dateIdentified? this.frmtDateToDate(this.smRecord.dateIdentified) : null;
        this.smRecord.smDateReq = this.smRecord.smDateReq ? this.frmtDateToDate(this.smRecord.smDateReq) : null;
        this.smRecord.dateResponseReceived = this.smRecord.dateResponseReceived ? this.frmtDateToDate(this.smRecord.dateResponseReceived) : null;
        this.smRecord.smExtension = this.smRecord.smExtension ? this.frmtDateToDate(this.smRecord.smExtension) : null;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let smType = this.smRecord.smType
        let params = {
            loginId : this.userData.loginId,
            screenName : 'smSurveyResults',
            typeCode: smType,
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
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+smType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.enableDisableField();
            if(this.smRecord){
                if(this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW'){
                    this.setScreenViewOnly();
                } 
            }
            this.drawAsterisks();
        });
      
    }
    
    /** Disable and enable field based on SM type */
    enableDisableField(){
        let smType = this.smSurveyResultsData.smTypes;
        if(smType) {
            this.lookUpUIElementById["smLotQty"].isReadOnly = smType.lockCaLotQty === 'T'? true : false;
            this.lookUpUIElementById["smQtyInsp"].isReadOnly = smType.lockCaQtyInsp === 'T'? true : false;
            this.lookUpUIElementById["smQtyNc"].isReadOnly = smType.lockCaQtyNc === 'T'? true : false;
            this.lookUpUIElementById["smPo"].isReadOnly = smType.lockPoFld === 'T'? true : false;
            this.lookUpUIElementById["smLn"].isReadOnly = smType.lockPoLineFld === 'T'? true : false;
            this.lookUpUIElementById["smSupPn"].isVisible = smType.supplierPartValidate === 'D'? false : true;
        }
    }


    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let smType = this.smRecord.smType

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: smType,
            businessUnit: this.userData.businessUnit,
            layoutObject: uiLayoutString
        }
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result =>{
            if(result.message){
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }

    processToWCA(){
        let params = {
            nextState: 'WCA',
            currentState: this.smRecord.smStatus,
            smsn: this.smRecord.smsn,
            businessUnit: this.userData.businessUnit,   
            loginid: this.userData.loginId
        }
        this.processCa(params).then(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smSurveyResultsData.smResults = data.smRecord;
                    this.smSurveyResultsData.smlineCaCo = data.smlineCaCo;
                    this.$state.go('app.suppliermaster.smsurveyresults', params);
                }    
        }); 
    }

}

export default SmSurveyResultsController;
