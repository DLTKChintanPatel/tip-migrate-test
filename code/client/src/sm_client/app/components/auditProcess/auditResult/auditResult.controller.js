'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';

class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope) {
        super('auditResult', dataService, $state, $stateParams, $q, $scope);

        $("#auditIdentification").removeClass("active");
        $("#auditList").removeClass("active");
        $("#auditResults").addClass("active");
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditResultService = auditResultService;
        var self = this;
        this.domain = auditprocessdomain;
        this.gridCanEdit = true;
        this.userData = this.dataService.getUser().getUserData();
        this.activate(self);
        this.params = this.domain.getAuditIdetificationParams();
        this.loadCriteria(this.params);
        this.operationStatus = [{
            "statusCode" : "Tip"
        },{
            "statusCode" : "Tech"
        }]
        this.days = ['0000', '0001', '0011', '0100', '0101', '0111', '1000'];
        
        this.elements = [
       
       {
            "id": 1,
            "elementType": "text",
            "label": "Lot code",
            "data":
            {
                "inputText": "",
                "tipVisible": false,
                "tipText": "This is tip for textbox"
            }
        },
        {
            "id": 2,
            "elementType": "text",
            "label": "Lot code 2",
            "data":
            {
                "inputText": "",
                "tipVisible": false,
                "tipText": "This is tip for textbox"
            }
        },
        {
            "id": 3,
            "elementType": "text",
            "label": "Lot code 3",
            "data":
            {
                "inputText": "",
                "tipVisible": false,
                "tipText": "This is tip for textbox"
            }
        }
        ];

        this.elements2 = [
       
       {
            "id": 1,
            "elementType": "text",
            "label": "Lot code 3",
            "data":
            {
                "inputText": "",
                "tipVisible": false,
                "tipText": "This is tip for textbox"
            }
        },
        {
            "id": 2,
            "elementType": "text",
            "label": "Lot code 4",
            "data":
            {
                "inputText": "",
                "tipVisible": false,
                "tipText": "This is tip for textbox"
            }
        }
        ];

        this.elements3 = [
       
       {
            "id": 1,
            "elementType": "text",
            "label": "Lot code 5",
            "data":
            {
                "inputText": "",
                "tipVisible": false,
                "tipText": "This is tip for textbox"
            }
        },
        {
            "id": 2,
            "elementType": "text",
            "label": "Lot code 6",
            "data":
            {
                "inputText": "",
                "tipVisible": false,
                "tipText": "This is tip for textbox"
            }
        },
        {
            "id": 3,
            "elementType": "text",
            "label": "Lot code 6",
            "data":
            {
                "inputText": "",
                "tipVisible": false,
                "tipText": "This is tip for textbox"
            }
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
                mode: 'cell',
                allowUpdating: 'vm.gridcanedit'    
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
