'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { getGridInstance } from '../../grid/grid.controller';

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
        //this.domain = auditprocessdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.activate(self);
        this.params = this.domain.getAuditIdentificationParams();
        this.gridCanEdit = this.params.isAuditViewOnly? false : true;
        this.loadCriteria(this.params);
        this.instructionText = "Describe Instruction";
        this.placeholderText = "Placeholder Text";
        // this.loadUILayout();

        this.elements = [

            
        ];

        this.elements2 = [
            {
                "id": 1,
                "elementType": "textarea",
                "displayLabelID": "Instruction",
                "isVisible": true,
                "isReadOnly": true,
                "isDisabled": false,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": false,
                "bindValue": this.instructionText,
                "dropdownSelection":"",
                "radioOptions":"",
                "attachmentSettings":"",
                "attachmentSaveEvent":"",
                "buttonEvent":""
            }, {
                "id": 2,
                "elementType": "textarea",
                "displayLabelID": "Result",
                "isVisible": true,
                "isReadOnly": false,
                "isDisabled": false,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": false,
                "bindValue": this.instructionText,
                "dropdownSelection":"",
                "radioOptions":"",
                "attachmentSettings":"",
                "attachmentSaveEvent":"",
                "buttonEvent":""
            }, {
                "id": 3,
                "elementType": "input",
                "displayLabelID": "Revision",
                "isVisible": true,
                "isReadOnly": true,
                "isDisabled": true,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": false,
                "bindValue": this.placeholderText,
                "dropdownSelection": "",
                "radioOptions": "",
                "attachmentSettings": "",
                "attachmentSaveEvent": "",
                "buttonEvent":""
            }, {
                "id": 4,
                "elementType": "input",
                "displayLabelID":"Lot Code",
                "isVisible": true,
                "isReadOnly": false,
                "isDisabled": false,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": "",
                "bindValue": this.test,
                "dropdownSelection": "",
                "radioOptions": "",
                "attachmentSettings": "",
                "attachmentSaveEvent": "",
                "buttonEvent": ""
            }
      
        ];

        this.elements3 = [
            {
                "id": 5,
                "elementType": "textarea",
                "displayLabelID": "Auditor's Remarks",
                "isVisible": true,
                "isReadOnly": false,
                "isDisabled": false,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": false,
                "bindValue": this.instructionText,
                "dropdownSelection": "",
                "radioOptions":"",
                "attachmentSettings":"",
                "attachmentSaveEvent":"",
                "buttonEvent":""
            }, {
                "id": 6,
                "elementType": "input",
                "displayLabelID": "Pass or Fail",
                "isVisible": true,
                "isReadOnly": true,
                "isDisabled": false,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": false,
                "bindValue": this.placeholderText,
                "dropdownSelection": "",
                "radioOptions": "",
                "attachmentSettings": "",
                "attachmentSaveEvent": "",
                "buttonEvent":""
            }, {
                "id": 7,
                "elementType": "input",
                "displayLabelID": "% Quantity Passed",
                "isVisible": true,
                "isReadOnly": true,
                "isDisabled": false,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": false,
                "bindValue": this.placeholderText,
                "dropdownSelection": "",
                "radioOptions": "",
                "attachmentSettings": "",
                "attachmentSaveEvent": "",
                "buttonEvent":""
            }, {
                "id": 8,
                "elementType": "input",
                "displayLabelID": "Date Completed",
                "isVisible": true,
                "isReadOnly": true,
                "isDisabled": false,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": false,
                "bindValue": this.placeholderText,
                "dropdownSelection": "",
                "radioOptions": "",
                "attachmentSettings": "",
                "attachmentSaveEvent": "",
                "buttonEvent":""
            }, {
                "id": 9,
                "elementType": "input",
                "displayLabelID": "Revised By",
                "isVisible": true,
                "isReadOnly": true,
                "isDisabled": false,
                "isRequired": false,
                "isAdminEditable": false,
                "isHalfColumn": false,
                "bindValue": this.placeholderText,
                "dropdownSelection": "",
                "radioOptions": "",
                "attachmentSettings": "",
                "attachmentSaveEvent": "",
                "buttonEvent":""
            }
        ];
        var self=this;
        this.sortableObptions={
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
            stop: function (e, ui) {
                var logEntry = self.elements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
            }
        }
        this.sortableObptions2={
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
             stop: function (e, ui) {
                var logEntry2 = self.elements2.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry2);
            }
        }
        this.sortableObptions3={
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
             stop: function (e, ui) {
                var logEntry3 = self.elements3.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry3);
            }
        }

        


    }   
    
    activate(self) {
        super.activate();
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
        this.gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady');
    }
        this.gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick');
        }
        this.gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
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
        }
        this.gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
        }
    }

    loadUILayout(){
        let params = {
            loginId : this.userData.loginId,
            screenName : "auditResult",
            typeCode: "Default",
            businessUnit: this.userData.businessUnit
        }
        this.auditResultService.loadUILayout(params).then(result =>{
            if(result){
                this.uiLayoutObj = result.layout;
            }
            else{
                this.uiLayoutObj = this.auditResultService.loadDeafaultUiLayoutObj();
                console.log("this.uiLayoutObj", this.uiLayoutObj);
            }
        });

    }

    saveUILayout(){
        let params = {
            loginId : this.userData.loginId,
            screenName : "auditResult",
            typeCode: "Default",
            businessUnit: this.userData.businessUnit,
            layoutObject: this.uiLayoutObj
        }
        this.auditResultService.saveUILayout(params).then(result =>{
            if(result.message){
                // TODO: Don't know display model or not
            }
        });

    }
        
    loadCriteria(params) {
        let request = {
            "amSn" : params.amSn,
            "loginId" : this.userData.loginId,
            "businessUnit" : params.businessUnit,
            "auditTypeCode" : params.auditType
        }
        this.auditResultService.getCriteria(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.auditCriteriaAndDetails = data;
                this.auditCriteriaGridData = this.auditCriteriaAndDetails.criteriaDetailsResponseListDTO;
            });
    }
}

export default AuditResultController;
