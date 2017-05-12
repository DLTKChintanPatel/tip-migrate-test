'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';

class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, $stateParams, $q, $scope) {
        super('auditResult', dataService, $state, $stateParams, $q, $scope);

        $("#auditIdentification").removeClass("active");
        $("#auditList").removeClass("active");
        $("#auditResults").addClass("active");
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.userData = this.dataService.getUser().getUserData();
        this.auditResultService = auditResultService;
        this.activate();
        this.test = "Dhaivat"
        this.days = ['0000', '0001', '0011', '0100', '0101', '0111', '1000'];
        // this.loadUILayout();
        this.elements = [

            {
                "id": 1,
                "elementType": "input",
                "displayLabelID":"Lot Code",
                "isVisible":"true",
                "isReadOnly":"false",
                "isDisabled":"false",
                "isRequired":"false",
                "isAdminEditable":"false",
                "isHalfColumn":"",
                "bindValue":this.test,
                "dropdownSelection":"",
                "radioOptions":"",
                "attachmentSettings":"",
                "attachmentSaveEvent":"",
                "buttonEvent":""
            },
            
            {
                "id": 2,
                "elementType": "input",
                "displayLabelID":"Lot Code",
                "isVisible":"true",
                "isReadOnly":"false",
                "isDisabled":"false",
                "isRequired":"false",
                "isAdminEditable":"false",
                "isHalfColumn":"",
                "bindValue":this.test,
                "dropdownSelection":"",
                "radioOptions":"",
                "attachmentSettings":"",
                "attachmentSaveEvent":"",
                "buttonEvent":""
            },
    //    {
    //         "id": 1,
    //         "elementType": "text",
    //         "label": "Lot code",
    //         "data":
    //         {
    //             "inputText": "",
    //             "tipVisible": false,
    //             "tipText": "This is tip for textbox"
    //         }
    //     },
    //     {
    //         "id": 2,
    //         "elementType": "text",
    //         "label": "Lot code 2",
    //         "data":
    //         {
    //             "inputText": "",
    //             "tipVisible": false,
    //             "tipText": "This is tip for textbox"
    //         }
    //     },
    //     {
    //         "id": 3,
    //         "elementType": "text",
    //         "label": "Lot code 3",
    //         "data":
    //         {
    //             "inputText": "",
    //             "tipVisible": false,
    //             "tipText": "This is tip for textbox"
    //         }
    //     }
        ];

        this.elements2 = [
       
      
        ];

        this.elements3 = [
       
    //    {
    //         "id": 1,
    //         "elementType": "text",
    //         "label": "Lot code 5",
    //         "data":
    //         {
    //             "inputText": "",
    //             "tipVisible": false,
    //             "tipText": "This is tip for textbox"
    //         }
    //     },
    //     {
    //         "id": 2,
    //         "elementType": "text",
    //         "label": "Lot code 6",
    //         "data":
    //         {
    //             "inputText": "",
    //             "tipVisible": false,
    //             "tipText": "This is tip for textbox"
    //         }
    //     },
    //     {
    //         "id": 3,
    //         "elementType": "text",
    //         "label": "Lot code 6",
    //         "data":
    //         {
    //             "inputText": "",
    //             "tipVisible": false,
    //             "tipText": "This is tip for textbox"
    //         }
    //     }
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
    
    activate() {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
        this.gridConfig['bindingOptions'] = {
            // dataSource: 'vm.results'
        };
        this.gridConfig['columns'] = this.auditResultService.getAuditResultGridColumns();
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
        

    
}

export default AuditResultController;
