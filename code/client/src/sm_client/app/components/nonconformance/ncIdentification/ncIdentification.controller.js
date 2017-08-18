'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class NcIdentificationController extends NonconformanceController {
    constructor(ncIdentificationService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location) {
        super('ncIdentification', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $location);
        
        this.stateParams = $stateParams;
        this.location =  $location;
        this.ncIdentificationService = ncIdentificationService;
        this.activate();
        this.initUISortingOptions();
        this.loadNcIdentificationData();
    }
    
     activate() {
        super.activate();
        this.isNcCreating = false;
        this.isNcUpdating = false;
        if(this.domain.getNcType().typeCode){
            console.log("ncTypeObj: ",this.domain.getNcType())
            this.isNcCreating = true;
            this.isTraceByNone = true;
            this.isTraceByLotDateHeat = false;
            this.isTraceBySerial = false;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.ncRecord = {};
        this.ncIdentificationData = this.domain.getNcData();

        this.serialMasterList = [
            {
                "businessUnit": this.userData.businessUnit,
                "transactSn": 0,
                "serialNumber":"DDD1001",
                "dateCode": null,
                "heatCode": null,
                "lotCode": null,
                "traceCode": null,
                "quantity": 1,
                "modLinkTransactSn": null,
                "modLinkFrom": null
            }];
    }

     /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsCADrawer = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.NcDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsQuantityView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.quantityView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsStandardView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }
    
    saveData() {
        if(this.validateRequiredFields()){
            if(this.validateQtyInfo()){
                // this.popUpTracebilityModal()
                this.saveNcDataToDb();
            }
        }else{
            this.drawRedBorders();
        }
    }

    saveNcDataToDb(){
        this.ncRecord.ncSupplier = this.ncRecord.ncSupplier? this.ncRecord.ncSupplier : this.userData.restrictSupplier;
        this.ncRecord.businessUnit = this.ncRecord.businessUnit? this.ncRecord.businessUnit : this.userData.businessUnit;
        this.ncRecord.ncType = this.ncRecord.ncType? this.ncRecord.ncType : this.domain.getNcType().typeCode;
        this.ncRecord.ncTypeRev = this.ncRecord.ncTypeRev? this.ncRecord.ncTypeRev : this.domain.getNcType().typeRev;
        if(this.ncRecord.ncDateCreat){
            this.ncRecord.ncDateCreat = this.dateToFrmtDate(this.ncRecord.ncDateCreat);
        }else{
            this.ncRecord.ncDateCreat = $('#ncDateCreat').val()? $('#ncDateCreat').val() : null;
        }
        let ncRecordParams = {};
        ncRecordParams.nonconformance = angular.copy(this.ncRecord);
        ncRecordParams.loginId = this.userData.loginId;
        ncRecordParams.businessUnit = this.userData.businessUnit;
        ncRecordParams.isNcCreating = this.isNcCreating;
        ncRecordParams.isNcUpdating = this.isNcUpdating;
        ncRecordParams.ncsn = this.ncRecord.ncsn? this.ncRecord.ncsn : 0;
        ncRecordParams.isSerialized = this.ncIdentificationData.seralized;
        ncRecordParams.isLotControlled = this.ncIdentificationData.lotControlled;
        ncRecordParams.serialMaster = this.serialMasterList;
        this.ncIdentificationService.saveNcIdentification(ncRecordParams)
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
                    let reqParams = {
                        ncnumber:data.nonconformance.ncnumber,
                        loginId:this.userData.loginId,
                        businessUnit:this.userData.businessUnit
                    }
                    this.ncIdentificationService.getNcRecord(reqParams).
                        then(ncData => {
                            if(ncData.message){

                            }else{
                                this.domain.setNcData(ncData);
                                this.ncRecord = ncData.ncRecord;
                            }
                        })
                    this.formatDate();
                    this.eraseRedBorders();
                    this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
                    // this.domain.setCAList(this.caListGridData);
            }
        });
    }

     /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isNcViewOnly = true;
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);   
    }
    
    /** Validate Qty info */
    validateQtyInfo(){
         this.warningMessage ="";
        if(!this.ncRecord.ncLotQty || this.ncRecord.ncLotQty == 0){
            this.lookUpUIElementById["ncLotQty"].drawRedBorder = true;
            this.warningMessage = this.vari[0]['LOT_QTY_NOT_EMPTY']
            angular.element('#warningMess').modal('show');
            return false;
        }
        if(!this.ncRecord.ncQtyNc || this.ncRecord.ncQtyNc == 0){
            this.lookUpUIElementById["ncQtyNc"].drawRedBorder = true;
            this.warningMessage = this.vari[0]['NC_QTY_NOT_EMPTY']
            angular.element('#warningMess').modal('show');
            return false;
        }
        if(this.ncRecord.ncQtyNc > this.ncRecord.ncLotQty){
            this.lookUpUIElementById["ncQtyNc"].drawRedBorder = true;
            this.lookUpUIElementById["ncLotQty"].drawRedBorder = true;
            this.warningMessage = this.vari[0]['NC_QTY_GREATER_THAN_LOT_QTY']
            angular.element('#warningMess').modal('show');
            return false;
        }
        return true;
    }
    
    /**Validate required fields */
    validateRequiredFields() {
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        let isValid = false;
        if(this.ncRecord.ncSummary || !this.lookUpUIElementById["ncSummary"].isRequired ){
            if(this.ncRecord.ncDrawNum || !this.lookUpUIElementById["ncDrawNum"].isRequired){
                if(this.ncRecord.ncDrawRev || !this.lookUpUIElementById["ncDrawRev"].isRequired){
                    if(this.ncRecord.ncPo || !this.lookUpUIElementById["ncPo"].isRequired){
                        if(this.ncRecord.ncLn || !this.lookUpUIElementById["ncLn"].isRequired){
                            if(this.ncRecord.ncQtyInsp != false || this.ncRecord.ncQtyInsp == 0   || !this.lookUpUIElementById["ncQtyInsp"].isRequired){
                                isValid = true;
                            }
                        }
                    }
                }
            }
        }
        if(!isValid){
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(this.lookUpUIElementById["ncSummary"].isRequired && !this.ncRecord.ncSummary){
            this.lookUpUIElementById["ncSummary"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncSummary"].drawRedBorder = false;
        }
        if(this.lookUpUIElementById["ncDrawNum"].isRequired && !this.ncRecord.ncDrawNum){
            this.lookUpUIElementById["ncDrawNum"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncDrawNum"].drawRedBorder = false;
        }
        if(this.lookUpUIElementById["ncDrawRev"].isRequired && !this.ncRecord.ncDrawRev){
            this.lookUpUIElementById["ncDrawRev"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncDrawRev"].drawRedBorder = false;
        }
        
        if(this.lookUpUIElementById["ncQtyInsp"].isRequired && !this.ncRecord.ncQtyInsp){
            this.lookUpUIElementById["ncQtyInsp"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncQtyInsp"].drawRedBorder = false;
        }
        
    }

    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["ncSummary"].drawRedBorder = false;
        this.lookUpUIElementById["ncDrawNum"].drawRedBorder = false;
        this.lookUpUIElementById["ncDrawRev"].drawRedBorder = false;
        this.lookUpUIElementById["ncQtyNc"].drawRedBorder = false;
        this.lookUpUIElementById["ncQtyInsp"].drawRedBorder = false;
    }

    popUpTracebilityModal(){
        this.isTraceBySerial = false;
        this.isTraceByLotDateHeat = false;
        angular.element('#tracebility').modal('show');
        
    }

    clickOkOnTraceModal(){
        if(this.isTraceBySerial == true && this.isTraceByLotDateHeat == false){
            //Modal for Serail Number generation
        }
        else if(this.isTraceBySerial == false && this.isTraceByLotDateHeat == true){
            //Modal for Heat,Lot and Date Code
        }
        else if(this.isTraceBySerial == true && this.isTraceByLotDateHeat == true){
            //Modal for both
        }
        else{

        }
    }

    noTrace(){
        this.isTraceBySerial = false;
        this.isTraceByLotDateHeat = false;
    }

    generateSerialNums(){
        this.serialsList = ["DDD1001","DDD1002","DDD1003","DDD1004"];
        
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let ncType = this.ncRecord.ncType
        let params = {
            loginId : this.userData.loginId,
            screenName : 'ncIdentification',
            typeCode: ncType,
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
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+ncType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);            
            this.enableDisableField();
            if(this.ncRecord){
                if(this.ncRecord.ncStatus && this.ncRecord.ncStatus != 'NEW'){
                    this.setScreenViewOnly();
                }
            }
            this.drawAsterisks();
        });
    }

    /** Disable and enable field based on NC type */
    enableDisableField(){
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType) {
            this.lookUpUIElementById["ncLotQty"].isReadOnly = ncType.lockNcLotQty === 'T'? true : false;
            this.lookUpUIElementById["ncPo"].isReadOnly = ncType.lockPoFld === 'T'? true : false;
            this.lookUpUIElementById["ncLn"].isReadOnly = ncType.lockPoLineFld === 'T'? true : false;
            this.lookUpUIElementById["ncSupPn"].isVisible = ncType.supplierPartValidate === 'D'?  false: true;
        }
    }

    drawAsterisks() {
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType.forceNcSummary === 'T'){
            this.lookUpUIElementById["ncSummary"].isRequired = true;
        }else{
            this.lookUpUIElementById["ncSummary"].isRequired = false;
        }
        if(this.lookUpUIElementById["ncPo"].isReadOnly == false && (ncType.poNumberValidate == 'V' || ncType.poNumberValidate == 'N')){
            this.lookUpUIElementById["ncPo"].isRequired = true
        }else{
            this.lookUpUIElementById["ncPo"].isRequired = false
        }
        this.lookUpUIElementById["ncLn"].isRequired = this.lookUpUIElementById["ncLn"].isReadOnly == false? true: false;
        this.lookUpUIElementById["ncDrawNum"].isRequired = ncType.forceDrawingNum == 'T'? true: false;
        this.lookUpUIElementById["ncDrawRev"].isRequired = ncType.forceDrawingRev == 'T'? true: false;
        this.lookUpUIElementById["ncQtyInsp"].isRequired = ncType.forceInspectQty == 'T'? true: false;
        this.lookUpUIElementById["ncQtyNc"].isRequired = true;
    
    }

    assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView)
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    dataModified(){
        if(this.ncRecord.ncsn){
            this.isNcUpdating = true;
        }
    }

    defaultUiFields() {
        this.adminDrawerView = [
                            
        ];

        this.criticalView = [
            {
                id: "ncSummary",
                elementType: "textarea",
                displayLabelID: "NC_SUMMARY",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                drawRedBorder: false,
                dataSourceName: "ncRecord",
                bindValue: "ncSummary",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncPn",
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncPn",
            },
            {
                id: "ncPnDesc",
                elementType: "input",
                displayLabelID: "PART_DESCRIPTION",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncPnDesc",
            }, 
            {
                id: "ncRecNum",
                elementType: "input",
                displayLabelID: "RECEIVER_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncRecNum",
            },      
            {
                id:  "ncPnRev",
                elementType: "input",
                displayLabelID: "PART_REVISION",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncPnRev",
            },         
            {
                id: "ncPo",
                elementType: "input",
                displayLabelID: "PO_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncPo",
                ngChangeEventName: "dataModified",
            },   
            {
                id: "ncCommodity",
                elementType: "input",
                displayLabelID: "COMMODITY_CODE",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncCommodity",
            },
            {
                id: "ncLn",
                elementType: "number",
                displayLabelID: "PO_LINE_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncLn",
                ngBlurEventName: "lookUpPart",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncSupplier",
                elementType: "input",
                displayLabelID: "SUPPLIER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncSupplier",
            },
            {
                id: "ncSupPn",
                elementType: "input",
                displayLabelID: "SUPPLIER_PART_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncSupPn",
                ngChangeEventName: "dataModified",
            },
            {
                id: "siteCode",
                elementType: "input",
                displayLabelID: "SITE_CODE",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "siteCode",
            },
            {
                id: "mfgPartNumber",
                elementType: "input",
                displayLabelID: "MFG_PART_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "mfgPartNumber",
            }
            

        ];
        this.quantityView = [
            {
                id: "ncLotQty",
                elementType: "number",
                displayLabelID: "LOT",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncLotQty",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncQtyInsp",
                elementType: "number",
                displayLabelID: "INSPECTED",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncQtyInsp",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncQtyNc",
                elementType: "number",
                displayLabelID: "NONCONFORMING",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncQtyNc",
                ngChangeEventName: "dataModified",
            }
           
        ];
        this.standardView = [
            {
                id: "ncBuyer",
                elementType: "input",
                displayLabelID: "BUYER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncBuyer",
            },
            {
                id: "customerNumber",
                elementType: "input",
                displayLabelID: "CUSTOMER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "customerNumber",
            },
            {
                id: "ncInspector",
                elementType: "input",
                displayLabelID: "AUTHOR",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncInspector",
            },
            {
                id: "ncDrawNum",
                elementType: "input",
                displayLabelID: "DRAWING_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncDrawNum",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncDateCreat",
                elementType: "date",
                displayLabelID: "DATE_CREATED",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncDateCreat",
            },
            {
                id: "ncDrawRev",
                elementType: "input",
                displayLabelID: "DRAWING_REVISION",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncDrawRev",
                ngChangeEventName: "dataModified",
            },
            {
                id: "mslLevel",
                elementType: "input",
                displayLabelID: "MOISTURE",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "mslLevel",
            }
        ];
    }

    loadNcIdentificationData() {   
        this.bindDataToScreen();
    }

     /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    bindDataToScreen() {
        this.ncRecord = this.ncIdentificationData.ncRecord? this.ncIdentificationData.ncRecord : this.ncRecord;
        if(this.isNcCreating){
            this.ncRecord.ncInspector = this.userData.loginId;
            this.ncRecord.ncDateCreat = this.getCurrentDate();
            this.ncRecord.ncSupplier = this.userData.restrictSupplier;
            this.ncRecord.siteCode = this.userData.restrictSupplierSite;
        }  
        this.formatDate();
        this.loadUILayout();
    }

       /** Convert all string date into javascript object to display in UI*/
    formatDate(){
        this.ncRecord.ncDateCreat = this.ncRecord.ncDateCreat? this.frmtDateToDate(this.ncRecord.ncDateCreat) : null;
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate) {
        let date = new Date(strDate);
        return date;
    }

    getCurrentDate(){
        let currentDate = new Date();
        return currentDate;
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
        return frmtDate;
    }

    // navigateToIdentification(params) {
    //     this.$state.go('app.auditprocess.auditidentification', params);
    // }

     lookUpPart() {
        console.log('ngblur');
        let params = {
            supplierNum: this.userData.restrictSupplier,
            businessUnit: this.userData.businessUnit,
            poNumber: this.ncRecord.ncPo,
            poLine: this.ncRecord.ncLn
        }
        if(params.poNumber && params.poLine){
            this.ncIdentificationService.validatePO(params)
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
                        this.ncRecord.ncPn = data.partNumber;
                        this.ncRecord.ncPnDesc = data.partDesc;
                        this.ncRecord.mfgPartNumber = data.mfgPartNumber;
                        this.ncRecord.ncCommodity = data.commRefNum;
                        this.ncRecord.ncPnRev = data.partRevision;
                        this.ncRecord.mslLevel = data.mslLevel;
                        this.ncRecord.ncBuyer = data.partBuyer;
                        // this.domain.setCAList(this.caListGridData);
                    }
                });
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let ncType = this.ncRecord.ncType

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: ncType,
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

    // saveData() {
    //     this.caRecord.caSupplier = 10;
    //     // this.caIdentificationService.saveCaIdentification(this.caRecord)
    //     //     .then(data => {
    //     //         $log.info('Received: ', data);
    //     //         if (message) {
    //     //             if (message.indexOf("exception") >= 0) {
    //     //                 this.warningMessage = message;
    //     //             } else {
    //     //                 this.warningMessage = this.vari[0][message];
    //     //             }
    //     //             angular.element('#warningMess').modal('show');
    //     //         } else {
    //     //             this.caRecord = data.caRedord;
    //     //             // this.domain.setCAList(this.caListGridData);
    //     //         }
    //     //     });
    // }
    
}

export default NcIdentificationController;
