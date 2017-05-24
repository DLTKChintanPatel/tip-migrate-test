'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope) {
        super('auditResult', dataService, auditprocessdomain, $state, $stateParams, $q, $scope);

        $("#auditIdentification").removeClass("active");
        $("#auditList").removeClass("active");
        $("#auditResults").addClass("active");
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.userData = this.dataService.getUser().getUserData();
        this.auditResultService = auditResultService;
        var self = this;
        this.userData = this.dataService.getUser().getUserData();
        this.activate(self);
        this.params = this.domain.getAuditIdentificationParams();
        this.gridCanEdit = this.params.isAuditViewOnly? false : true;
        this.isRecordViewOnly = this.params.isAuditViewOnly? false : true;
        this.loadCriteria(this.params);
        this.instructionText = "Describe Instruction";
        this.placeholderText = "Placeholder Text";
        this.uiDataSource = {
        };

        this.resultAttachSettings = {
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
        this.instructionAttachSettings = {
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
        this.auditorsRemarksAttachSettings = {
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

        this.sortableObptions={
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
            stop: function (e, ui) {
                var logEntry = self.adminDrawerElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
            }
        }
        this.sortableObptions2={
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
             stop: function (e, ui) {
                var logEntry2 = self.criteriaSectionElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry2);
            }
        }
        this.sortableObptions3={
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
             stop: function (e, ui) {
                var logEntry3 = self.resultSectionElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry3);
            }
        }
    }   
   
    setAttachmentBars() {
        $log.info('setAttachmentBars');
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.auditorsRemarksAttachSettings);
    }

    activate(self) {
        super.activate();
        this.isFirstLoad = true;
        //self.inEditing = false;
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
        this.gridConfig['columns'] = this.auditResultService.getAuditResultGridColumns();
        this.gridConfig['editing'] =  {
                mode: 'row'  
        }
        this.gridConfig['bindingOptions'] =  {
                dataSource: 'vm.results',
                'editing.allowUpdating': 'vm.gridcanedit',  
        }
        this.gridConfig['customizeColumns'] = (columns) =>  {
                $.each(columns, function (index, col) {
                    if (col.dataField === 'amResult.pfCode') {
                        col.lookup = {
                            dataSource: self.auditCriteriaAndDetails.passFailCodesListDTO,
                            valueExpr: 'pfCode',
                            displayExpr: 'pfCode'
                        }
                    }
                    if (col.dataField === 'amResult.operationStatus') {
                        col.lookup = {
                            dataSource: self.auditCriteriaAndDetails.gOperationStatusList,
                            valueExpr: 'statusCode',
                            displayExpr: 'statusCode'
                        }
                    }
                });
            }
        // this.gridConfig['selectedRowKeys'] = [1];
        this.gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            // var dataGrid = getGridInstance(this.gridContainer);
            // var keys = dataGrid.getSelectedRowKeys();
            // if(keys.length == 0){
            //     e.component.selectRowsByIndexes(0);
            // }
            if(self.isFirstLoad == true){
                e.component.selectRowsByIndexes(0);
            }
        }
        this.gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            // if(e.selectedRowsData.length > 0){
                // if(self.inEditing == false ){
                    this.updateCriteriaSection(e.selectedRowsData[0]);
                // }
                // if(e.component.)
            // }
        }
        this.gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            // if(self.currentRowKey){
            //     e.component.selectRowsByIndexes(e.component.getRowIndexByKey(self.currentRowKey));
            // }
        }
        this.gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            //self.inEditing = true;
            //self.currentRowKey = e.key;
            e.component.selectRowsByIndexes(e.component.getRowIndexByKey(e.key));
            // this.updateCriteriaSection(e.selectedRowsData[0]);
            self.warningMessage = "";
            let rowData = e.data;
            if (rowData.amResult.skillLevel) {
                if (rowData.amResult.skillLevel != ""){
                    var hasSkill = this.auditCriteriaAndDetails.employeeSkills.some(skill =>{
                        return skill.skillLevel === rowData.amResult.skillLevel;
                    })                    
                    if (!hasSkill) {              
                        this.warningMessage = "You have not been assigned the required Skill Level (".concat(rowData.amResult.skillLevel).concat(") or the required Skill Level has expired.");
                        angular.element('#warningMess').modal('show');
                        var dataGrid = getGridInstance(this.gridContainer);   
                        e.cancel = true;                  
                    }
                }
            }
            self.isFirstLoad = false 
        }
        this.gridConfig['onRowValidating'] = (e) =>{
             $log.info('onRowValidating', e);
             
        }
        this.gridConfig['onRowUpdating'] = (e) =>{
             $log.info('onRowUpdating', e);
              //self.inEditing = false;
        }
        this.gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.saveCriteriaRow(e.data.amResult, e.key.amResult);
            self.isFirstLoad = false
        }
        this.gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
            if (e.isEditing && e.isSelected && this.lookup) {
                this.lookup[2].isReadOnly = false;
                this.resultAttachSettings.isViewOnly = false;
            } else {
                if (this.lookup) {
                    this.lookup[2].isReadOnly = true;
                    this.resultAttachSettings.isViewOnly = true;
                }
            }
        }
    }

    defaultUiFields() {
        this.adminDrawerElements = [

        ];

        this.criteriaSectionElements = [
            {
                id: 1,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "INSTRUCTION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "instructionText",
                attachmentSettingsName: "instructionAttachSettings",
                attachmentSaveEventName: ""
            }, {
                id: 2,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "RESULT",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "resultText",
                attachmentSettingsName: "resultAttachSettings",
                attachmentSaveEventName: "saveResultAttachments"
            }, {
                id: 3,
                elementType: "input",
                displayLabelID: "REVISION",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "critRev"
            }, {
                id: 4,
                elementType: "input",
                displayLabelID: "DATE_REVISED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "revisionDate"
            }
        ];

        this.resultSectionElements = [
            {
                id: 5, 
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "AUDITORS_REMARKS",
                isVisible: true,
                dataSourceName: "uiDataSource",
                bindValue: "auditorsRemarks",
                attachmentSettingsName: "auditorsRemarksAttachSettings",
                attachmentSaveEventName: "saveAuditorRemarksAttachments"
            }, {
                id: 6,
                elementType: "input",
                displayLabelID: "PASS_OR_FAIL",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "passFail",
            }, {
                id: 7,
                elementType: "input",
                displayLabelID: "PERCENT_QUANTITY_PASSED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "qtyPassedPercent",
            }, {
                id: 8,
                elementType: "input",
                displayLabelID: "DATE_COMPLETED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "dateAuditCompleted",
            }, {
                id: 9,
                elementType: "input",
                displayLabelID: "REVISED_BY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "uiDataSource",
                bindValue: "revisedBy",
            }
        ];

        // this.lookUp = super.createAndLoadLookUpMap(this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerElements);
        this.lookup = {}
        for (var i = 0, len = this.criteriaSectionElements.length; i < len; i++) {
            this.lookup[this.criteriaSectionElements[i].id] = this.criteriaSectionElements[i];
        }
    }

    saveCriteriaRow(modifiedData, rowData){
        let params = {
            amsn : rowData.amsn,
            critSn : rowData.critSn,
            critCode : rowData.critCode,
            passFailCode : modifiedData.pfCode ? modifiedData.pfCode : rowData.pfCode,
            operationStatus : modifiedData.operationStatus ? modifiedData.operationStatus : rowData.operationStatus,
            caRequired: rowData.caRequired,
            resultMtsn: rowData.resultMtsn,
            resultMemoText : this.resultText==this.uiDataSource.resultText? '':this.uiDataSource.resultText,
            resultAttachmentGrp: this.resultAttachSettings.attachmentGrp,
            businessUnit : rowData.businessUnit
        }
        if(modifiedData.caRequired != undefined){
            if(modifiedData.caRequired == true){
                params.caRequired = 'T';
            }else{
                params.caRequired = 'F';
            }
        }else{
             params.caRequired = rowData.caRequired
        }
        this.auditResultService.saveCriteriaRow(params)
                .then(data => {
                    if(data.message){
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    }
                });
    }

    loadUILayout(auditType){
        let params = {
            loginId : this.userData.loginId,
            screenName : 'auditResult',
            typeCode: auditType,
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result =>{
            if(result && angular.isString(result.layoutObject)){
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if(uiLayoutObj.criticalView) {
                        this.criteriaSectionElements = uiLayoutObj.criticalView;
                    }
                    if(uiLayoutObj.standardView) {
                        this.resultSectionElements = uiLayoutObj.standardView;
                    }
                    if(uiLayoutObj.adminDrawerView) {
                        this.adminDrawerElements = uiLayoutObj.adminDrawerView;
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
            this.assingViewDataSources(this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerElements);            
        });
    }
    assingViewDataSources(criticalView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(adminDrawerView);
    }
    saveResultAttachments(attachmentGrp) {
        this.resultAttachSettings.attachmentGrp = attachmentGrp;
        //Mark criteria row as updated so it saves.
        //Get editing row and update a value?
        this.auditCriteriaGridData[1].attachmentUpdated = true;
    }
    saveAuditorRemarksAttachments(attachmentGrp) {
        this.auditorsRemarksAttachSettings.attachmentGrp = attachmentGrp;
        //Save the audit record.
        this.clickSave();
    }
    clickSave(){
        if(this.auditorsRemarksText != this.uiDataSource.auditorsRemarks){
            let params = {
                supplier : this.userData.loginId ,
                businessUnit : this.userData.businessUnit,
                amSn : this.uiDataSource.amsn,
                inspMtsn : this.uiDataSource.inspMtsn,
                auditRemarksText : this.uiDataSource.auditorsRemarks,
                attachmentGrp : this.auditorsRemarksAttachSettings.attachmentGrp
            }
            this.auditResultService.saveAuditRecord(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                }
            });
         }
    }

    saveUILayout(auditType){
        //remove dataSource so the object is not saved in the json string in the database.
        let criticalView = this.getViewWithoutDataSources(this.criteriaSectionElements);
        let standardView = this.getViewWithoutDataSources(this.resultSectionElements);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerElements);

        let uiLayout = {criticalView: criticalView, standardView: standardView, adminDrawerView: adminDrawerView};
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
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }    

    saveConfiguration() {
        this.saveUILayout(this.uiDataSource.auditType);
    }
        
    reassignAudit(){
        let params = {
            supplier : this.userData.loginId,
            businessUnit : this.userData.businessUnit,
            amsn: this.uiDataSource.amsn,
            siteCode: this.userData.defaultSiteCode,
            activateSupplierBySiteCode: this.userData.activateSupplierBySiteCode
        }
        $log.info("UI Layout save obj:", params);
        this.auditResultService.reassignAudit(params).then(data =>{
            if(data.message){
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + data.message;
                angular.element('#warningMess').modal('show');
            }else{
                this.warningMessage = "Audit has been reassigned back to SQE.";
                 angular.element('#warningMess').modal('show');
            }
        });
    }

    loadCriteria(params) {
        let request = {
            "amSn" : params.amSn,
            "loginId" : this.userData.loginId,
            "businessUnit" : params.businessUnit,
            "auditTypeCode" : params.auditType,
            "lockRecord" : this.isRecordViewOnly
        }
        this.auditResultService.getCriteria(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message && data.messageType == 'ERROR') {
                    this.$state.go('error', { data: data.message });                    
                }else if(data.message && data.messageType == 'INFO'){
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                }
                this.auditCriteriaAndDetails = data;
                this.auditCriteriaGridData = this.auditCriteriaAndDetails.criteriaDetailsResponseListDTO;
                this.loadUILayout(data.auditRecord.auditType)
                this.updateResultSection(this.auditCriteriaAndDetails.auditRecord);
                this.setAttachmentBars();
            });
    }

    updateCriteriaSection(rowData){
        this.uiDataSource.critRev = rowData.amResult.critRev;
        this.uiDataSource.revisionDate = rowData.amResult.revisionDate;
        this.uiDataSource.instMtsn = rowData.instMtsn;
        this.instructionAttachSettings.attachmentGrp = rowData.attachmentGrp;
        this.resultAttachSettings.attachmentGrp = rowData.amResult.resultAttachmentGrp;
        this.getCriteriaSectionMemoText(rowData);
        this.uiDataSource.resultMtsn = rowData.amResult.resultMtsn;
    }

    updateResultSection(auditRecord){
        let auditorRemarksMemoReqDto = {
                mtsn: auditRecord.inspMtsn,
                businessUnit: auditRecord.businessUnit
        };
        if (auditorRemarksMemoReqDto.mtsn != null && auditorRemarksMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(auditorRemarksMemoReqDto)
                .then(data => {
                    this.uiDataSource.auditorsRemarks = data.text;
                    this.auditorsRemarksText = JSON.stringify(this.uiDataSource.auditorsRemarks);
                });
        } else {
            this.uiDataSource.auditorsRemarks = '';
            this.auditorsRemarksText = '';
        }
        this.auditorsRemarksAttachSettings.attachmentGrp = auditRecord.attachmentGrp;
        this.uiDataSource.amsn = auditRecord.amsn;
        this.uiDataSource.inspMtsn = auditRecord.inspMtsn;
        this.uiDataSource.auditType = auditRecord.auditType;
        this.uiDataSource.passFail = auditRecord.passFail;
        this.uiDataSource.qtyPassedPercent = auditRecord.pcntPassed;
        this.uiDataSource.dateAuditCompleted = auditRecord.dateCompleted;
        this.uiDataSource.revisedBy = auditRecord.whoModified;
        this.uiDataSource.totalPossible = auditRecord.totalPossible;
        this.uiDataSource.totalScore = auditRecord.totalScore;
        this.uiDataSource.totalPosWeighted = auditRecord.totalPosWeighted;
        this.uiDataSource.totalWeighted = auditRecord.totalWeighted;
        this.uiDataSource.pcntMaxWeighted = auditRecord.pcntMaxWeighted;
        this.uiDataSource.totalPassed = auditRecord.totalPassed;
        this.uiDataSource.totalFailed = auditRecord.totalFailed;
    }

    getCriteriaSectionMemoText(rowData) {
        let instMemoReqDto = {
                mtsn: rowData.instMtsn,
                businessUnit: rowData.amResult.businessUnit
        };
        if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(instMemoReqDto)
                .then(data => {
                    this.uiDataSource.instructionText = data.text;
                });
        } else {
            this.uiDataSource.instructionText = '';
        }

        let resultMemoReqDto = {
                mtsn: rowData.amResult.resultMtsn,
                businessUnit: rowData.amResult.businessUnit
        };
        if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(resultMemoReqDto)
                .then(data => {
                    this.uiDataSource.resultText = data.text;
                    this.resultText = JSON.stringify(this.uiDataSource.resultText);
                });
        } else {
            this.uiDataSource.resultText = '';
            this.resultText = '';
        }

    }

    cleanup(eventType) {  
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "stateChange") {
            super.cleanup();
            $log.info("goingtostate=", super.getGoingToState());
            if (super.getGoingToState() != "app.auditprocess.auditidentification") {
                this.unlockAudit();
}
            doLogout = false;
        }
        if (eventType === "unloadHandler") {
            if (this.resultAttachSettings.viewingDoc || this.instructionAttachSettings.viewingDoc || this.auditorsRemarksAttachSettings.viewingDoc) {
                this.resultAttachSettings.viewingDoc = false;
                this.instructionAttachSettings.viewingDoc = false;
                this.auditorsRemarksAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                this.unlockAudit();
            }

        }
        return doLogout;
    }  

    lockAudit() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "amSn": this.uiDataSource.amsn
        }
        this.auditResultService.lockAudit(params);
    }

    unlockAudit() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "amSn": this.uiDataSource.amsn
        }
        this.auditResultService.unlockAudit(params);
    }

}

export default AuditResultController;
