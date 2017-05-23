'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';

class AuditIdentificationController extends AuditProcessController {
    constructor(auditIdentificationService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope) {
        super('auditIdentification', dataService, auditprocessdomain, $state, $stateParams, $q, $scope);
         
        this.setActiveTabs();
        this.auditParams = $stateParams.auditDTO;
        console.log('toStateData', this.auditParams);
        this.auditIdentificationData = "";
        this.auditIdentificationService = auditIdentificationService; 
        this.userData = this.dataService.getUser().getUserData();  
        this.lookUp ={};        this.activate();     
    }
    /* This code sets the tabs active and inactive.  Move to a common routine or make a tab component. */
    setActiveTabs(){
        $("#auditList").removeClass("active");
        $("#auditIdentification").addClass("active");
        $("#auditResults").removeClass("active");
    }
    activate() {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();

        if (this.auditParams) {
            this.loadAuditIdentificationData(this.auditParams);
            this.domain.setAuditIdentificationParams(this.auditParams);
        } else {
            this.loadAuditIdentificationData(this.domain.getAuditIdentificationParams());
        }
        this.setProcessCodeListGridAndData();
        this.setCommodityCodeListGridAndData();
        this.setPartGroupListGridAndData();
        this.setPartNumberListGridAndData();          
    }
    cleanup(eventType) {  
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "messageHandler") {
            super.cleanup();
        }
        if (eventType === "unloadHandler") {
            if (this.standardAuditObjectiveAttachSettings.viewingDoc) {
                this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
            }
        }
        return doLogout;
    }    
    initAttachmentBars(){
        this.standardAuditObjectiveAttachSettings = {
            isViewOnly: true,
            moduleType: "AM",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };  
        this.setupAttachBars(this.standardAuditObjectiveAttachSettings);      
    }
    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(){
        this.sortableOptionsAdminDrawer={
            connectWith: '#auditIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
               // console.log('After: ' + logEntry);
            }
        }
        this.sortableOptionsCriticalView={
            connectWith: '#auditIdentificationParentId .tipitem',
            'ui-floating': true,
             stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
              //  console.log('After: ' + logEntry);
            }
        }
        this.sortableOptionsStandardView={
            connectWith: '#auditIdentificationParentId .tipitem',
            'ui-floating': true,
             stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
              //  console.log('After: ' + logEntry);
            }
        }
    }
    /** loadUILayout will attempt to load any custom layout from the server and apply it to the 3 ui areas.  If no result is found on the server then
     * the layout is set to the default layout.       * 
     */
    loadUILayout(auditType){
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: auditType,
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
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+auditType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
        });
    }
    /** saveUILayout takes the current audit type and saves the 3 ui views to the server. */
    saveUILayout(auditType){
        let uiLayout = {criticalView: this.criticalView, standardView: this.standardView, adminDrawerView: this.adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: auditType,
            businessUnit: this.userData.businessUnit,
            layoutObject: uiLayoutString
        }
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result =>{
            if(result.message){
                this.warningMess = "Error saving UI Layout. The layout was not saved. Error is: " + result.data.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }    
    saveConfiguration() {
        this.saveUILayout(this.auditIdentificationData.amRecord.auditType);
    }
    defaultUiFields() {
        this.adminDrawerView = [
            {
                id: 25,
                elementType: "input",
                displayLabelID: "Approved By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "whoApproved",
            },
            {
                id: 26,
                elementType: "input",
                displayLabelID: "Assigned to Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "assignedToName",
            },
            {
                id: 27,
                elementType: "checkbox",
                displayLabelID: "Audit Approved",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "auditApproved",
            },
            {
                id: 28,
                elementType: "input",
                displayLabelID: "Audit Performed By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "auditPerformedBy",
            },
            {
                id: 29,
                elementType: "input",
                displayLabelID: "Audit Performed by Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "auditPerformedByName",
            },
            {
                id: 30,
                elementType: "input",
                displayLabelID: "Complete by Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "completedByName",
            },
            {
                id: 31,
                elementType: "input",
                displayLabelID: "Completed By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "inspBy",
            },
            {
                id: 32,
                elementType: "input",
                displayLabelID: "Customer Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "customerNumber",
            },
            {
                id: 33,
                elementType: "input",
                displayLabelID: "Date Approved",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "dateApproved",
            },
            {
                id: 34,
                elementType: "input",
                displayLabelID: "Pass or Fail",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "passFail",
            },
            {
                id: 35,
                elementType: "textarea",
                displayLabelID: "Schedule Comments",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "scheduleComments",
            },
            {
                id: 36,
                elementType: "input",
                displayLabelID: "Type Revision",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "auditTypeRev",
            },                        
        ];
        this.criticalView = [
            {
                id: 1,
                elementType: "textarea",
                displayLabelID: "Summary",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "summary",
            },             
            {
                id: 2,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "Standard Audit Objective", //STANDARD_AUDIT_OBJECTIVE",  //"Standard Audit Objective",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData,
                bindValue: "objCommentText",
                attachmentSettings: this.standardAuditObjectiveAttachSettings,
                attachmentSaveEvent: "" //no saving at this time but the method would be: vm.saveResultAttachments(attachmentGrp)
            },
            {
                id: 3,
                elementType: "input",
                displayLabelID: "Supplier Name",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "vname",
            },
            {
                id: 4,
                elementType: "input",
                displayLabelID: "Supplier",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "supplier",
            }, 
            {
                id: 5,
                elementType: "input",
                displayLabelID: "Site Code",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "siteCode",
            },  
            {
                id: 6,
                elementType: "input",
                displayLabelID: "Date Audit Due",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "scheduledDate",
            },   
            {
                id: 7,
                elementType: "input",
                displayLabelID: "To Be Audited",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "toBeAudited",
            },                          
            {
                id: 8,
                elementType: "input",
                displayLabelID: "Date Completed",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "dateCompleted",
            },   
            {
                id: 9,
                elementType: "input",
                displayLabelID: "Assigned To", //"ASSIGNED_TO",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "assignedTo",
            },                       
        ];
        this.standardView = [
            {
                id: 10,
                elementType: "input",
                displayLabelID: "Location Code",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "location",
            },   
            {
                id: 11,
                elementType: "input",
                displayLabelID: "Factory Code",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "factoryCode",
            },   
            {
                id: 12,
                elementType: "input",
                displayLabelID: "Program Code",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "programCode",
            },   
            {
                id: 13,
                elementType: "input",
                displayLabelID: "Date Started",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "dateStarted",
            },  
            {
                id: 14,
                elementType: "input",
                displayLabelID: "Started By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "startedBy",
            }, 
            {
                id: 15,
                elementType: "input",
                displayLabelID: "Project",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "project",
            },
            {
                id: 16,
                elementType: "input",
                displayLabelID: "FRACAS Identifier",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "fracasIdentifier",
            },  
            {
                id: 17,
                elementType: "input",
                displayLabelID: "Revision",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "revision",
            }, 
            {
                id: 18,
                elementType: "input",
                displayLabelID: "Revised By",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "whoModified",
            }, 
            {
                id: 19,
                elementType: "input",
                displayLabelID: "Date Revised",
                isVisible: true,
                isReadOnly: true, 
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "dateModified",
            },
            {
                id: 20,
                elementType: "input",
                displayLabelID: "Customer",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "customerNumber",
            },   
            {
                id: 21,
                elementType: "input",
                displayLabelID: "Audit Status", //  "AUDIT_STATUS",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "auditStatus",
            }, 
            {
                id: 22,
                elementType: "input",
                displayLabelID: "Audit Type",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "auditType",
            },
            {
                id: 23,
                elementType: "input",
                displayLabelID: "Business unit",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "businessUnit",
            },     
            {
                id: 24,
                elementType: "input",
                displayLabelID: "Sequence Number",
                isVisible: true,
                isReadOnly: true,
                dataSource: this.auditIdentificationData.amRecord,
                bindValue: "amsn",  
            }, 
        ];
    }
    loadAuditIdentificationData(auditParams) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            amSn: auditParams.amSn,
            auditTypeRev: auditParams.auditTypeRev,
            loginId: userData.loginId,
            businessUnit: auditParams.businessUnit,
            auditTypeCode: auditParams.auditType
        }
        this.auditIdentificationService.getAuditIdentificationData(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                } else {
                    this.bindDataToScreen(data);
                }
            });
    }
    /** bindDataToScreen binds the audit information to the UI: Fields, grids and the Audit Objective attachment bar. */
    bindDataToScreen(data){
        this.auditIdentificationData = data;
        this.processCodeListData = this.auditIdentificationData.amAuditToProcTabDTO;
        this.partGroupListData = this.auditIdentificationData.amAuditToPgrpTabDTO;
        this.commodityCodeListData = this.auditIdentificationData.amAuditToCommCodeTabDTO;
        this.partNumberListData = this.auditIdentificationData.amAuditToPartNumTabDTO;
        this.loadUILayout(data.amRecord.auditType)
        this.lookUp = super.createAndLoadLookUpMap(this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerElements);
        this.standardAuditObjectiveAttachSettings.attachmentGrp = this.auditIdentificationData.amRecord.attachmentGrp2;    
    }
    setProcessCodeListGridAndData(){
        this.gridContainerForProcessCodeList = 'gridContainer1';
        this.gridConfigForProcessCodeList = new GridController().getGridDefaultConfig();
        this.gridConfigForProcessCodeList['columns'] = this.auditIdentificationService.getProcessCodeListGridColumns();
    }

    setCommodityCodeListGridAndData(){
        this.gridContainerForCommodityCodeList = 'gridContainer2';
        this.gridConfigForCommodityCodeList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForCommodityCodeList['columns'] = this.auditIdentificationService.getCommodityCodeListGridColumns();
    }

    setPartGroupListGridAndData(){
        this.gridContainerForPartGroupList = 'gridContainer3';
        this.gridConfigForPartGroupList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForPartGroupList['columns'] = this.auditIdentificationService.getPartGroupListGridColumns();
    }

    setPartNumberListGridAndData(){
        this.gridContainerForPartNumberList = 'gridContaine4';
        this.gridConfigForPartNumberList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForPartNumberList['columns'] = this.auditIdentificationService.getPartNumberListGridColumns();
    }

    clickSave(){
        //phase 2 implementation. 
    }
    clickHideWarning() {
        angular.element('#warningMess').modal('hide');
    }    
}

export default AuditIdentificationController;
