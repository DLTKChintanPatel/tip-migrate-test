'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';


class IpInspectIdentController extends IpInspectController{
    constructor(ipInspectIdentService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipInspectIdent', dataService, ipinspectdomain, ipInspectIdentService, $state, $stateParams, $q, $scope, $timeout);

        this.domain = ipinspectdomain;
        this.ipIdentService = ipInspectIdentService;

        $log.info("ipInspectController-state: ", $state);

        this.fieldRO = (this.domain.locus === 'SFE' ? true : false) ;

        this.activate();
        this.getInspectionData();
        
    }

    activate() {
        super.activate();
        
    }

    getInspectionData() {
        let params = {
            "ipRecordPk": this.domain.selectRow.ipRecordPk,
            "lockRecord": this.canEditIP()
        }
        var self = this;
        this.ipIdentService.getIPInspectDTO(params).then( data => {
            $log.info("getInspectionData: ", data);
            //
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element('#warningMess').modal('show');
            } else {
                this.domain.inspectDetails = data; // TODO
                angular.copy(this.domain.inspectDetails, this.domain.origDetails);
                this.modified = false;
                this.bindDataToScreen();
            }
        });
    }

    bindDataToScreen() {
        //this.smRecord = this.smAddressData.smResults? this.smAddressData.smResults : this.smRecord;
        this.loadUILayout();
        if ( this.domain.IPAccess !== 'E' || this.domain.selectRow.inspStatus !== 'S') {
            this.setScreenViewOnly();
        }
    }

    loadUILayout(){
        let params = {
            loginId : this.userData.loginId,
            screenName : 'ipInspectIdent',
            typeCode: this.domain.inspectDetails.ipRec.typeCode,
            businessUnit: this.userData.businessUnit
        }
        var self = this;
        super.loadUILayout(params).then(result =>{
            if(result && angular.isString(result.layoutObject)){
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if(uiLayoutObj.criticalView) {
                        self.criticalView = uiLayoutObj.criticalView;
                    }
                    if(uiLayoutObj.quantityView) {
                        self.quantityView = uiLayoutObj.quantityView;
                    }
                    if(uiLayoutObj.standardView) {
                        self.standardView = uiLayoutObj.standardView;
                    }
                    if(uiLayoutObj.partView) {
                        self.partView = uiLayoutObj.partView;
                    }
                    if(uiLayoutObj.adminDrawerView) {
                        self.adminDrawerView = uiLayoutObj.adminDrawerView;
                    }
                } else {
                    self.defaultUiFields();
                }
            }
            else{
                self.defaultUiFields();
                $log.info("using default UI Layout for screen:"+params.screenName);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
             
            self.assignViewDataSources(self.criticalView);
            let combinedArrayOfAllSection = [self.criticalView];
            self.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            self.enableDisableShowHideFields(self);
        });
    }

    //**Draw red borders around required fields. */
    drawRedBorders() {
        //this.lookUpUIElementById["??"].drawRedBorder = true;
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {
        
        // this.lookUpUIElementById["??"].isRequired = ipType.workSupervisorValidate == 'V' ? true : false;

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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "operationCode",
            },
            {
                id: "ipType",
                elementType: "input",
                displayLabelID: "IP_TYPE",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "currentOperDesc",
            },
            {
                id: "hostOrderNum",
                elementType: "input",
                displayLabelID: "HOST_ORDER_NUMBER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "partPlanner",
                ngClickEventName: "findPlanner",
                ngChangeEventName: "validatePlanner"

            },
            {
                id: "partDesc",
                elementType: "input",
                displayLabelID: "PART_DESCRIPTION",
                isVisible: true,
                isReadOnly: this.fieldRO,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "workSupervisor",
                ngClickEventName: "findSuper",
                ngChangeEventName: "validateSupervisor"
            },
            {
                id: "prodGroup",
                elementType: "input",
                displayLabelID: "PRODUCT_GROUP",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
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
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "reinspect",
            },
        ];

        this.viewlooker = this.criticalView;
    }

    dataModified() {
        this.modified = true;
    }

    enableDisableShowHideFields(self) {
        self.mytype = self.domain.inspectDetails.ipTypeObj;
        if ( self.mytype ) {
            // work supervisor
            let elem = self.lookUpUIElementById["workSuper"];
            elem.isVisible = true;
            elem.isRequired = false;
            switch ( self.mytype.workSupervisorValidate ) {
                case 'D':
                    elem.isVisible = false;
                    break;
                case 'V':
                    elem.isRequired = true;
                case 'N':
                    elem.ngChangeEventName = 'validateSupervisor';
                    break;
                case 'L':
                    elem.ngChangeEventName = 'softValidateSupervisor';
                    break;
                case 'O':
                    elem.ngChangeEventName = 'dataModified';
                    break;
                default:
                    elem.ngChangeEventName = 'validateSupervisor';
                    break;
            }
            elem.isReadOnly = self.mytype.lockWorkSupervisorFld === 'T' ? false : true ;
            //
            elem = self.lookUpUIElementById["planner"];
            switch ( self.mytype.plannerValidate ) {
                case 'D':
                    elem.isVisible = false;
                case 'O':
                    elem.isVisible = true;
                default:
                    elem.isVisible = true;

            }

            //
            if ( self.domain.IPAccess !== 'E' || self.domain.selectRow.inspStatus !== 'S') {
                self.setScreenViewOnly();
            }
        }
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [this.criticalView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);   
    }

    auditTrail() {
        this.warningMessage = "Coming Soon!";
        angular.element('#warningMess').modal('show');
    }

    findPlanner() {
        this.idSwitch = 'planner';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    findSuper() {
        this.idSwitch = 'super';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        switch ( this.idSwitch ) {
            case 'planner':
                this.domain.inspectDetails.planner = rowData[0].loginId;
                break;
            case 'super':
                this.domain.inspectDetails.workSupervisor = rowData[0].loginId;
                break;
            default:
        }
    }

    validateSupervisor() {
        // TODO
    }

    softValidateSupervisor() {
        // TODO
    }

    
    

}

export default IpInspectIdentController;
    