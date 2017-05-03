'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';

class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, $stateParams, $q, $scope) {
        super('auditResult', dataService, $state, $stateParams, $q, $scope);

        $("#auditIdentification").removeClass("active");
        $("#auditList").removeClass("active");
        $("#auditResults").addClass("active");
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditResultService = auditResultService;
        this.activate();
        this.days = ['0000', '0001', '0011', '0100', '0101', '0111', '1000'];
        this.elements = [
        {
            "id": 1,
            "elementType": "grid",
            "label": "Associated documents",
            "data":
            {
                "status": "",
                "tipVisible": false,
                "tipText": "This is tip for grid"
            }
        },
        {
            "id": 2,
            "elementType": "dropdown",
            "label": "Site code",
            "data":
            {
                "selection": "",
                "tipVisible": false,
                "tipText": "This is tip for dropdown menu"
            }
        },
        {
            "id": 3,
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
            "id": 4,
            "elementType":
            "checkbox",
            "label": "Repeat discrepancy",
            "data":
            {
                "checked": "",
                "tipVisible": false,
                "tipText":
                "This is tip for cehckbox"
            }
        }];

    }   
    
    activate() {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
        this.gridConfig['bindingOptions'] = {
            // dataSource: 'vm.results'
        };
        this.gridConfig['columns'] = this.auditResultService.getAuditResultGridColumns();
    }
}

export default AuditResultController;
