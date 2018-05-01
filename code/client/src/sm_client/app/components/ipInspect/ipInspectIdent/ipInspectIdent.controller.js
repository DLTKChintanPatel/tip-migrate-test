'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';


class IpInspectIdentController extends IpInspectController{
    constructor(ipInspectIdentService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipInspectIdent', dataService, ipinspectdomain, ipInspectIdentService, $state, $stateParams, $q, $scope, $timeout);

        this.domain = ipinspectdomain;

        $log.info("ipInspectController-state: ", $state);

        this.fieldRO = (this.domain.locus === 'SFE' ? true : false) ;

        this.activate();
        this.bindDataToScreen();
    }

    activate() {
        super.activate();
    }

    bindDataToScreen() {
        //this.smRecord = this.smAddressData.smResults? this.smAddressData.smResults : this.smRecord;
        this.loadUILayout();
    }

    loadUILayout(){
        this.defaultUiFields();
            
        this.assignViewDataSources(this.criticalView, this.adminDrawerView);
        let combinedArrayOfAllSection = [this.criticalView, this.adminDrawerView];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        
        
    }

    enableDisableField(){
        let ipType = []; //get type still
        if(ipType) {
            this.lookUpUIElementById["workSupervisor"].isVisible = ipType.workSupervisorValidate == 'D'? false : true;
        }
    }

    //**Draw red borders around required fields. */
    drawRedBorders() {
        this.lookUpUIElementById["??"].drawRedBorder = true;
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {
        let ipType = []; //get ipType
        if(ipType){
            this.lookUpUIElementById["??"].isRequired = ipType.workSupervisorValidate == 'V' ? true : false;
        }

    }

    assignViewDataSources(criticalView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() { 
        this.adminDrawerView = [
                            
        ];
        this.criticalView = [         
            {
                id: "ipsn",
                elementType: "input",
                displayLabelID: "INSPECTION_SEQUENCE_NUMBER",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: true,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "ipsn",
            },
            {
                id: "workOrder",
                elementType: "input",
                displayLabelID: "WORK_ORDER",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "workOrder",
            },
            {
                id: "inspectQty",
                elementType: "input",
                displayLabelID: "INSPQTY",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "lotQty",
            },
            {
                id: "inspectStatus",
                elementType: "input",
                displayLabelID: "INSPECTION_STATUS",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "inspStatus",
            },
            {
                id: "opCode",
                elementType: "input",
                displayLabelID: "OPERATION_CODE",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "operationCode",
            },
            {
                id: "ipType",
                elementType: "input",
                displayLabelID: "IP_TYPE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "typeCode",
            },
            {
                id: "inspectType",
                elementType: "input",
                displayLabelID: "INSPECTION_TYPE",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "iptype",
            },
            {
                id: "opDesc",
                elementType: "input",
                displayLabelID: "OPERATION_DESC",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "currentOperDesc",
            },
            {
                id: "hostOrderNum",
                elementType: "input",
                displayLabelID: "HOST_ORDER_NUMBER",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "hostOrderNumber",
            },
            {
                id: "partNum",
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "partNumber",
            },
            {
                id: "stepOrder",
                elementType: "input",
                displayLabelID: "STEP_ORDER",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "stepOrder",
            },
            {
                id: "planner",
                elementType: "input",
                displayLabelID: "PLANNER",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "partPlanner",
            },
            {
                id: "partDesc",
                elementType: "input",
                displayLabelID: "PART_DESCRIPTION",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "partDesc",
            },
            {
                id: "subStep",
                elementType: "input",
                displayLabelID: "SUB_STEP_ORDER",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "stepOrderSub",
            },
            {
                id: "dateReleased",
                elementType: "input",
                displayLabelID: "DATE_RELEASED",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "orderDate",
            },
            {
                id: "partRev",
                elementType: "input",
                displayLabelID: "PART_REVISION",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "partRevision",
            },
            {
                id: "workCenter",
                elementType: "input",
                displayLabelID: "WORK_CENTER",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "workCenter",
            },
            {
                id: "dateScheduled",
                elementType: "input",
                displayLabelID: "DATE_COMPLETE_SCHED",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "dueDate",
            },
            {
                id: "partCriticality",
                elementType: "input",
                displayLabelID: "PART_CRITICALITY",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "partCriticalityCode",
            },
            {
                id: "drawRev",
                elementType: "input",
                displayLabelID: "DRAWING_REVISION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "drawingRev",
            },
            {
                id: "dateStarted",
                elementType: "input",
                displayLabelID: "DATE_INSPECTION_STARTED",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "dateInsp",
            },
            {
                id: "commodityCode",
                elementType: "input",
                displayLabelID: "COMMODITY_CODE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "commRefNum",
            },
            {
                id: "programCode",
                elementType: "input",
                displayLabelID: "PROGRAM_CODE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "programCode",
            },
            {
                id: "startedBy",
                elementType: "input",
                displayLabelID: "STARTED_BY",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "startedBy",
            },
            {
                id: "partGroup",
                elementType: "input",
                displayLabelID: "PART_GROUP",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "partGroup",
            },
            {
                id: "salesOrderNum",
                elementType: "input",
                displayLabelID: "SALES_ORDER_NUM",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "salesOrderNumber",
            },
            {
                id: "workSuper",
                elementType: "input",
                displayLabelID: "WORK_SUPERVISOR",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "workSupervisor",
            },
            {
                id: "prodGroup",
                elementType: "input",
                displayLabelID: "PRODUCT_GROUP",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "productGroup",
            },
            {
                id: "salesOrderLine",
                elementType: "input",
                displayLabelID: "SALES_ORDER_LINE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "salesOrderLineNumber",
            },
            {
                id: "currentCrit",
                elementType: "input",
                displayLabelID: "CRITERIA_CODE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "",
            },
            {
                id: "prodSubGroup",
                elementType: "input",
                displayLabelID: "PRODUCT_SUB_GROUP",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "productSubgroup",
            },
            {
                id: "custNum",
                elementType: "input",
                displayLabelID: "CUSTOMER_NUM",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "customerNumber",
            },
            {
                id: "critDesc",
                elementType: "input",
                displayLabelID: "CRITERIA_TYPE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "",
            },
            {
                id: "location",
                elementType: "input",
                displayLabelID: "LOCATION_CODE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "location",
            },
            {
                id: "contract",
                elementType: "input",
                displayLabelID: "CONTRACT",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "contract",
            },
            {
                id: "mfgProcess",
                elementType: "input",
                displayLabelID: "MFG_PROCESS_REF",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "mfgProcessRef",
            },
            {
                id: "factory",
                elementType: "input",
                displayLabelID: "FACTORY_CODE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "factoryCode",
            },
            {
                id: "project",
                elementType: "input",
                displayLabelID: "PROJECT",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "project",
            },
            {
                id: "mfgPart",
                elementType: "input",
                displayLabelID: "MFG_PART_NUMBER",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "mfgPartNumber",
            },
            {
                id: "warehouse",
                elementType: "input",
                displayLabelID: "WAREHOUSE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "warehouse",
            },
            {
                id: "fracas",
                elementType: "input",
                displayLabelID: "FRACAS_IDENTIFIER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "fracasIdentifier",
            },
            {
                id: "supplierPart",
                elementType: "input",
                displayLabelID: "SUPPLIER_PART_NUMBER",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "supplierPartNumber",
            },
            {
                id: "reinspect",
                elementType: "checkbox",
                displayLabelID: "REINSPECTION",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.selectRow",
                bindValue: "reinspect",
            },
        ];

        this.viewlooker = this.criticalView;
    }

    auditTrail() {
        this.warningMessage = "Coming Soon!"
        angular.element('#warningMess').modal('show');
    }

}

export default IpInspectIdentController;
    