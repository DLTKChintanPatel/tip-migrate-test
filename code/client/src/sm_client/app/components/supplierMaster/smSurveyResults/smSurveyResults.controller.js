'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SmSurveyResultsController extends SupplierMasterController {
    constructor(smSurveyResultsService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smSurveyResults', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        
        this.stateParams = $stateParams;
        this.location =  $location;
        this.smSurveyResultsService = smSurveyResultsService;
        this.activate();
        this.initUISortingOptions();
        this.loadSMSurveyResultsData();
        this.userData = this.dataService.getUser().getUserData();
        this.internalUser = (this.userData.restrictSupplier==null? true:false);
     
        this.isSmViewOnly = this.internalUser;
        this.isSmSurveyViewOnly = false;

        if (this.domain.smRecords.smResults && this.domain.smRecords.smResults.siteCode){
            
            let vendorSurveyRequestDTO = {
                    businessUnit: this.userData.businessUnit,
                    siteCode: this.domain.smRecords.smResults.siteCode,
                    supplierNumber: this.domain.smRecords.smResults.supplier
            };
            this.dataService.getSurveyRecord(vendorSurveyRequestDTO)
                .then(data => {
                    this.smRecord = data.data; 
                    this.smRecord.isSmUpdating = "T";
                    this.smRecord.isSmCreating = "F";
                    this.smRecord.isCommentsRevised = "F";            
                    this.loadMemoText();
                    this.loadUILayout();    
                    this.initAttachmentBars();
                    this.formatDateForDB();
                    if (this.isSmViewOnly)
                    {
                        this.setScreenViewOnly();
                    }
                });      
        } else {
                this.smRecord.isSmUpdating = "F";
                this.smRecord.isSmCreating = "T";
                this.emptySiteInfo();
        }    
    }
    
    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.smRecord = {};
        this.smSurveyResultsData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
        this.initAttachmentBars();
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
    }
    // loadUILayout() {

    //     this.defaultUiFields();
    //     let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //     this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);      
    // }

    assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(adminDrawerView);
        
    }

    defaultUiFields() {
        this.adminDrawerView = [
                            
        ];
        this.criticalView = [         
            {
                id: "surveyLast",
                elementType: "date",
                displayLabelID: "DATE_LAST_SURVEYED",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "surveyLast"
            },
            {
                id: "surveyBy",
                elementType: "input",
                displayLabelID: "SURVEY_BY",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "surveyBy"
            },
            {
                id: "amsn",
                elementType: "number",
                displayLabelID: "SEQUENCE_NUMBER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "amsn"
            },
            {
                id: "surveyNext",
                elementType: "date",
                displayLabelID: "DATE_SURVEY_DUE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "surveyNext"
            },
            {
                id: "SFollowDue",
                elementType: "date",
                displayLabelID: "DATE_FOLLOW_UP_DUE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "SFollowDue"
            },   
            {
                id: "pcntMaxWeighted",
                elementType: "input",
                displayLabelID: "PERCENT_MAX_WEIGHTED_SCORE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "pcntMaxWeighted"
            },
            {
                id: "surveyType",
                elementType: "input",
                displayLabelID: "SURVEY_TYPE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "surveyType"
            },
            {
                id: "SFollowDone",
                elementType: "date",
                displayLabelID: "DATE_FOLLOW_UP_COMPLETED",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "SFollowDone"
            },
            {
                id: "pcntPassed",
                elementType: "number",
                displayLabelID: "PERCENT_QUALITY_PASSED",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "pcntPassed"
            },
            {
                id: "surveyReq",
                elementType: "input",
                displayLabelID: "SURVEY_REQUIRED",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "surveyReq"
            },
            {
                id: "appClass",
                elementType: "input",
                displayLabelID: "SURVEY_APPROVAL_CLASS",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "appClass"
            }, 
            {
                id: "certificationFlag",
                elementType: "checkbox",
                displayLabelID: "CERTIFIED_SUPPLIER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "certificationFlag"
            },
            {
                id: "comments",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "SM_COMMENTS",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "comments",
                width: "col-xs-12 col-sm-12 col-md-12",
                attachmentSettingsName: "commentsAttachSettings",
                attachmentSaveEventName: "saveCommentsAttachments",
                ngChangeEventName: "updateCommentsText" 
            }
            
        ];
        
    }

    initAttachmentBars() {
        this.commentsAttachSettings = {
            isViewOnly: false,
            moduleType: "SR",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: this.smRecord.attachmentGrp,
            viewingDoc: false
        };
        this.standardTextAttachSettings = {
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
        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.standardTextAttachSettings);
    }


    loadSMSurveyResultsData() {   
        this.bindDataToScreen();             
    }

    processSurveyResults( path ) {
        this.location.path( path );
    };

     /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        //this.smRecord = this.smSurveyResultsData.smResults? this.smSurveyResultsData.smResults : this.smRecord;
       // this.formatDateForScreen();
        this.loadUILayout();
    }

    navigateToSurveyResults(params) {
        this.$state.go('app.suppliermaster.smsurveyresults', params);
    }

    saveData() {
        if(this.validateRequiredField()){
            this.smRecord.businessUnit = this.smRecord.businessUnit? this.smRecord.businessUnit : this.userData.businessUnit;
            this.formatDateForScreen();
            let smRecordParams = angular.copy(this.smRecord);
            this.smSurveyResultsService.saveSmSurveyResults(smRecordParams)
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
                        //this.smRecord = this.smAddressData.smResults = angular.copy(data.smRecord);
                        //this.formatDate();
                        this.eraseRedBorders();
                        this.assingViewDataSources(this.criticalView, this.adminDrawerView);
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
        let isValid = true;
        if(this.lookUpUIElementById["certificationFlag"].isRequired && !this.smRecord.certificationFlag){
            isValid = isValid ? false : isValid;
        }
        if(!this.smRecord.skipLotUseSupplier){
            isValid = isValid ? false : isValid;
        }
        if(!isValid){
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {
        
        if(this.lookUpUIElementById["certificationFlag"].isRequired && !this.smRecord.certificationFlag){
            this.lookUpUIElementById["certificationFlag"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["certificationFlag"].drawRedBorder = false;
        }
   }


    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["certificationFlag"].drawRedBorder = false;
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {
            ;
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
            this.assingViewDataSources(this.criticalView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if(this.smRecord){
                if(this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW'){
                    this.setScreenViewOnly();
                } 
            }
            this.drawAsterisks();
            if (this.isSmViewOnly)
            {
                this.setScreenViewOnly();
            }
            this.applyMenuItemAccess();
        });
        this.formatDateForDB();
        if (this.isSmViewOnly)
        {
            this.setScreenViewOnly();
        }
}
    
    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let smType = this.smRecord.smType

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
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

emptySiteInfo(){
    
            // SurveyResultsTab
            this.smRecord.supplier = '';
            this.smRecord.siteCode = '';
            this.smRecord.businessUnit = '';
            this.smRecord.GVendorSurveyPk = 0;
            this.smRecord.surveyLast = null;
            this.smRecord.surveyNext = null;
            this.smRecord.surveyType = '';
            this.smRecord.surveyReq = '';
            this.smRecord.surveyBy = '';
            this.smRecord.SFollowDue = null;
            this.smRecord.SFollowDone = null;
            this.smRecord.appClass = '';
            this.smRecord.certificationFlag = '';
            this.smRecord.amsn = 0;
            this.smRecord.pcntMaxWeighted = 0;
            this.smRecord.pcntPassed = 0;
            this.smRecord.surveyMtsn = 0;
            this.smRecord.attachmentGrp = 0;
            this.smRecord.skipLotUseSupplier = '';
            this.smRecord.isCommentsRevised = "F";            
        }
    
        setDefaultValues(){
            this.smRecord.certificationFlag = 'F';
            this.smRecord.attachmentGrp = 0;
            this.smRecord.skipLotUseSupplier = 'F';

            let srConfigurationReRequestDTO = {
                businessUnit: this.userData.businessUnit,
                srCategory: 'DEFAULT'
                };
            this.dataService.getSrConfigurationDetails(srConfigurationReRequestDTO)
                    .then(data => {
                        this.smRecord.dfltIntQualContactLoginId = data.data.dfltIntQualContactLoginId; 
                        this.smRecord.dfltIntQualContactApprvlGroup = data.data.dfltIntQualContactApprvlGroup;    
                    });      
            this.setHeaderInfo(this.smRecord);    
        }
    
        clearFields(){
            this.emptySiteInfo();
            this.setDefaultValues();
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
            this.smRecord.isCommentsRevised = "F";            
        }
        
        updateViews(){
            $log.info('updateViews');
            this.commentsAttachSettings.attachmentGrp = this.smRecord.attachmentGrp;
            this.loadMemoText();
            this.assingViewDataSources(this.criticalView, this.adminDrawerView);
        }
    
        loadMemoText(){
            let userData = this.dataService.getUser().getUserData();
            let memoRequestDto = {
                moduleType: "SR",
                rStatus: "A",
                mtsn: this.smRecord.surveyMtsn,
                businessUnit: this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        this.smRecord.comments = data.data.text;
                        $log.info("memo:" + data.data.text)
                    });
            } else {
                this.smRecord.comments = '';
            }
        }
    
        saveCommentsAttachments(attachmentGrp) {
            this.smRecord.attachmentGrp = attachmentGrp;
            this.smRecord.isAttachmentRevised = 'T';
        }
    
        updateCommentsText() {
            console.log("updateCommentsText");
            this.smRecord.isCommentsRevised = "T";
            
        }
    
        appendStandardText() {
            this.smRecord.descriptionText = (this.smRecord.descriptionText || '') + '\n' + (this.standardTextModalValue || '');
            this.updateCommentsText();
    
            if (this.standardTextAttachSettings.attachmentGrp != 0) {
                var copyAttachmentsDTO = {
                    copyFromAttachmentDTO: {},
                    copyToAttachmentDTO: {}
                };
    
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;
    
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.commentsAttachSettings.moduleType;
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.commentsAttachSettings.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.commentsAttachSettings.attachmentGrp;
    
                this.dataService.copyAttachments(copyAttachmentsDTO)
                    .then(result => {
                        this.smRecord.attachmentGrp = this.commentsAttachSettings.attachmentGrp = result.data;
                        this.smRecord.isAttachmentRevised = 'T';
                    });
            }
        }
        
    frmtDateToDate(strDate) {
        let date = new Date(strDate);
        return date;
    }
    
    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        if(dateObj){
            let date = new Date(dateObj);
            let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
            return frmtDate;
        }else{
            return null;
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDateForScreen(){
        this.smRecord.surveyLast = this.smRecord.surveyLast? this.dateToFrmtDate(this.smRecord.surveyLast) : null;
        this.smRecord.surveyNext = this.smRecord.surveyNext ? this.dateToFrmtDate(this.smRecord.surveyNext) : null;
        this.smRecord.SFollowDue = this.smRecord.SFollowDue ? this.dateToFrmtDate(this.smRecord.SFollowDue) : null;
        this.smRecord.SFollowDone = this.smRecord.SFollowDone ? this.dateToFrmtDate(this.smRecord.SFollowDone) : null;
    }
    formatDateForDB(){
        this.smRecord.surveyLast = this.smRecord.surveyLast? this.frmtDateToDate(this.smRecord.surveyLast) : null;
        this.smRecord.surveyNext = this.smRecord.surveyNext ? this.frmtDateToDate(this.smRecord.surveyNext) : null;
        this.smRecord.SFollowDue = this.smRecord.SFollowDue ? this.frmtDateToDate(this.smRecord.SFollowDue) : null;
        this.smRecord.SFollowDone = this.smRecord.SFollowDone ? this.frmtDateToDate(this.smRecord.SFollowDone) : null;   
    }

    setVisibility(){

        if (this.isSmViewOnly)
        {
            this.lookUpUIElementById["surveyLast"].isReadOnly = true;
            this.lookUpUIElementById["surveyNext"].isReadOnly = true;
            this.lookUpUIElementById["surveyType"].isReadOnly = true;
            this.lookUpUIElementById["surveyReq"].isReadOnly = true;
            this.lookUpUIElementById["surveyBy"].isReadOnly = true;
            this.lookUpUIElementById["SFollowDue"].isReadOnly = true;
            this.lookUpUIElementById["SFollowDone"].isReadOnly = true;
            this.lookUpUIElementById["appClass"].isReadOnly = true;
            this.lookUpUIElementById["amsn"].isReadOnly = true;
            this.lookUpUIElementById["pcntMaxWeighted"].isReadOnly = true;
            this.lookUpUIElementById["pcntPassed"].isReadOnly = true;
            this.lookUpUIElementById["comments"].isReadOnly = true;
            this.lookUpUIElementById["certificationFlag"].isReadOnly = true;
        }
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly() {
        this.isSmSurveyViewOnly = true;
        let combinedArrayOfAllSection = [this.criticalView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);   
    }    
}
export default SmSurveyResultsController;
