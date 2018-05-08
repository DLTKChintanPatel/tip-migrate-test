'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

import { openLocationFindForm } from '../locationFindForm/locationFindForm.controller';
import { openProgramFindForm } from '../programFindForm/programFindForm.controller';
import Enums from '../enums'

var parentScope = {};
var ipcf;

class IpCreateFormController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        super("ipCreateForm", dataService, $state, $q, $scope);
        this.name = 'ipCreateForm';
        this.dataService = dataService
        this.myScope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.newrec = {};
        this.ipTypes = [];
        this.banner = "";
        ipcf = this;
        if ( this.vari ) {
            this.loadUILayout();
        }
    }

    loadUILayout(){    
        this.defaultUiFields();
            
        this.assignViewDataSources(this.criticalView);
        let combinedArrayOfAllSection = [this.criticalView];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);   
       
    }

    //**Draw red borders around required fields. */
    drawRedBorders() {
        if ( !this.newRec.iptype ) {
            this.lookUpUIElementById["ipType"].drawRedBorder = true;
        }
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {
        let ipType = []; //get ipType
        if(ipType){
            this.lookUpUIElementById["ipType"].isRequired = true;
        }

    }

    assignViewDataSources(criticalView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
    }

    defaultUiFields() { 
        this.criticalView = [         
            {
                id: "ipType",
                elementType: "dropdownOper",
                displayLabelID: "IP_TYPE",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "typeCode",
                dropdownselection: "ipTypes",
            },
            {
                id: "inspectQty",
                elementType: "number",
                displayLabelID: "INSPQTY",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "lotQty",
            },
            {
                id: "inspectType",
                elementType: "dropdown",
                displayLabelID: "INSPECTION_TYPE",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "iptype",
                dropdownselection: "enumTypes",
                ngChangeEventName: "headerText",
            },
            {
                id: "partNum",
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "partNumber",
            },
            {
                id: "partDesc",
                elementType: "input",
                displayLabelID: "PART_DESCRIPTION",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "partDesc",
            },
            {
                id: "partRev",
                elementType: "input",
                displayLabelID: "PART_REVISION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "partRevision",
            },
            {
                id: "location",
                elementType: "searchableinput",
                displayLabelID: "LOCATION_CODE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "location",
                ngClickEventName: "openLocationFind",
            },
            {
                id: "factory",
                elementType: "input",
                displayLabelID: "FACTORY_CODE",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "factoryCode",
            },
            {
                id: "warehouse",
                elementType: "input",
                displayLabelID: "WAREHOUSE",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "warehouse",
            },
            {
                id: "project",
                elementType: "input",
                displayLabelID: "PROJECT",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "project",
            },
            {
                id: "workOrder",
                elementType: "input",
                displayLabelID: "WORK_ORDER",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "workOrder",
            },
            {
                id: "opCode",
                elementType: "input",
                displayLabelID: "OPERATION_CODE",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "operationCode",
            },
            {
                id: "stepOrder",
                elementType: "input",
                displayLabelID: "STEP_ORDER",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "stepOrder",
            },
            {
                id: "subStep",
                elementType: "input",
                displayLabelID: "SUB_STEP_ORDER",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "stepOrderSub",
            },
            {
                id: "workCenter",
                elementType: "input",
                displayLabelID: "WORK_CENTER",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "workCenter",
            },
            {
                id: "drawRev",
                elementType: "input",
                displayLabelID: "DRAWING_REVISION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "drawingRev",
            },
            {
                id: "programCode",
                elementType: "searchableinput",
                displayLabelID: "PROGRAM_CODE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "programCode",
                ngClickEventName: "openProgramFind",
            },
            {
                id: "salesOrderNum",
                elementType: "input",
                displayLabelID: "SALES_ORDER_NUM",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "salesOrderNumber",
            },
            {
                id: "salesOrderLine",
                elementType: "input",
                displayLabelID: "SALES_ORDER_LINE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "salesOrderLineNumber",
            },
            {
                id: "contract",
                elementType: "input",
                displayLabelID: "CONTRACT",
                isVisible: true,
                isReadOnly: this.sfeRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "contract",
            },
            {
                id: "reinspect",
                elementType: "checkbox",
                displayLabelID: "REINSPECTION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "newRec",
                bindValue: "reinspect",
            },
        ];

        this.viewlooker = this.criticalView;
    }

    saveIPRecord() {
        parentScope.saveIPRecord();
        angular.element("#ipCreateModal").modal("hide");
    }

    doSetup(self) {
        //self.vari = parentScope.vari;
        self.newRec = parentScope.newRec;
        self.newRec.ipTypes = [];
        for ( let i = 0 ; i < parentScope.domain.ipTypes.length; i++) {
            self.newRec.ipTypes.push({ "id": parentScope.domain.ipTypes[i].typeCode,
                                       "name": parentScope.domain.ipTypes[i].typeDesc } );
        }
        if ( self.userData.businessUnitObj.ipTypeCodeDefault ) {
            self.newRec.typeCode = self.userData.businessUnitObj.ipTypeCodeDefault;
        }
        self.newRec.lotQty = 0;
        self.sfeRO = parentScope.domain.locus === 'SFE' ? true : false ;
        self.newRec.enumTypes = self.enums.iptype;
        self.loadUILayout();
        angular.element("#ipCreateModal").modal("show");
    }

    headerText() {
        $log.info("headerText", this.newRec.iptype );
        switch ( this.newRec.iptype ) {
            case 'F':
                this.banner = "** " + this.vari[0].FAI_REQUIRED + " **";
                break;
            case 'L':
                this.banner = "** " + this.vari[0].STAND_LOT_INSPECT + " **";
                break;
            case 'R':
                this.banner = "** " + this.vari[0].REWORK_INSPECT + " **";
                break;
            case 'E':
                this.banner = "** " + this.vari[0].ENGINEER_INSPECT + " **";
                break;
            default:
                this.banner = ""
        }
        $log.info("headerText", this.banner);
    }

    openLocationFind() {
        let params = {};
        params.moduleType = 'IP';
        if ( this.newRec.contract ) {
            params.contract = this.newRec.contract;
        }
        openLocationFindForm(this, params);
        angular.element('#locationQuery').modal('show');
    }

    openProgramFind() {
        let params = {};
        params.moduleType = 'IP';
        if ( this.newRec.contract ) {
            params.contract = this.newRec.contract;
        }
        if ( this.newRec.project ) {
            params.project = this.newRec.project;
        }
        openProgramFindForm(this, params);
        angular.element('#programQuery').modal('show');
    }

    locationFindFormGridClickOK(rowData) {
        angular.element('#locationQuery').modal('hide');
        this.newRec.location = rowData[0].locateCode;
    }

    programFindFormGridClickOK(rowData) {
        angular.element('#programQuery').modal('hide');
        this.newRec.programCode = rowData[0].programCode;
        angular.element("#ipCreateModal").modal("hide");
        angular.element("#ipCreateModal").modal("show");
    }

}

export function openIpCreateForm(pageScope) {
    $log.info("openIpCreateForm");
    parentScope = pageScope;
    ipcf.doSetup(ipcf);
}

export default IpCreateFormController;
