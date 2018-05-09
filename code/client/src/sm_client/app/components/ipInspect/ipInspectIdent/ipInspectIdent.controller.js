'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';


class IpInspectIdentController extends IpInspectController{
    constructor(ipInspectIdentService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipInspectIdent', dataService, ipinspectdomain, ipInspectIdentService, $state, $stateParams, $q, $scope, $timeout);

        this.domain = ipinspectdomain;
        this.ipIdentService = ipInspectIdentService;

        $log.info("ipInspectController-state: ", $state);

        this.sfeRO = this.domain.locus === 'SFE' ? true : false;

        this.activate();
        
    }

    activate() {
        super.activate();
        this.initUISortingOptions();
        this.getInspectionData();
        
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch(eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                super.cleanup();
                let goingTo = super.getGoingToState();
                $log.info("goingtostate=", goingTo);
                if ( goingTo != "app.ipinspect.ipinspectinspect" || 
                    goingTo != "app.ipinspect.ipinspectresult" ||
                    goingTo != "app.shopfloorexecution.sfeipinspect.sfeipinspectinspect" ||
                    goingTo != "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
                    this.unlockIP(false);
                }
                doLogout = false;
                break;
            case "tip:download":
                if (this.standardAuditObjectiveAttachSettings.viewingDoc) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                this.unlockIP(true);
                doLogout = false;
                break;

        }
        return doLogout;
    }

    getInspectionData() {
        if ( this.domain.selectRow.ipRecordPk ) {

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
                    self.domain.inspectDetails = data; // TODO
                    self.domain.origDetails = angular.copy(self.domain.inspectDetails);
                    self.modified = false;
                    self.loadUILayout(self);
                }
            });

        } else {
            this.loadUILayout(this);
        }
        
    }

    loadUILayout(self){
        let tcode = self.domain.getIsStateFromIpUIConfig() ? self.domain.ipType.typeCode : self.domain.inspectDetails.ipRec.typeCode;
        let params = {
            loginId : self.userData.loginId,
            screenName : 'ipInspectIdent',
            typeCode: tcode,
            businessUnit: self.userData.businessUnit
        }
        //var self = this;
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
             
            self.assignViewDataSources(self.criticalView, self.adminDrawerView);
            self.initUISortingOptions();
            let combinedArrayOfAllSection = [self.criticalView, self.adminDrawerView];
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
                isReadOnly: false,
                isRequired: true,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "ipsn",
            },
            {
                id: "inspStatus",
                elementType: "input",
                displayLabelID: "INSPECTION_STATUS",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "inspStatus",
            },
            {
                id: "iptype",
                elementType: "input",
                displayLabelID: "INSPECTION_TYPE",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "iptype",
            },
            {
                id: "partNumber",
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "partNumber",
            },
            {
                id: "partDesc",
                elementType: "input",
                displayLabelID: "PART_DESCRIPTION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "partDesc",
            },
            {
                id: "partRevision",
                elementType: "input",
                displayLabelID: "PART_REVISION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "partRevision",
            },
            {
                id: "partCriticalityCode",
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
                id: "commRefNum",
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
                id: "productGroup",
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
                id: "productSubgroup",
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
                id: "factoryCode",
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
                id: "workOrder",
                elementType: "input",
                displayLabelID: "WORK_ORDER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "workOrder",
            },
            {
                id: "operationCode",
                elementType: "input",
                displayLabelID: "OPERATION_CODE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "operationCode",
            },
            {
                id: "currentOperDesc",
                elementType: "input",
                displayLabelID: "OPERATION_DESC",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "currentOperDesc",
            },
            {
                id: "stepOrder",
                elementType: "input",
                displayLabelID: "STEP_ORDER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "stepOrder",
            },
            {
                id: "stepOrderSub",
                elementType: "input",
                displayLabelID: "SUB_STEP_ORDER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "stepOrderSub",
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
                id: "drawingRev",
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
                id: "programCode",
                elementType: "searchableinput",
                displayLabelID: "PROGRAM_CODE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "programCode",
                ngClickEventName: "openProgramFind"
            },
            {
                id: "salesOrderNumber",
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
                id: "salesOrderLineNumber",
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
                id: "customerNumber",
                elementType: "input",
                displayLabelID: "CUSTOMER_NUM",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "customerNumber",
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
                id: "fracasIdentifier",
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
                id: "lotQty",
                elementType: "input",
                displayLabelID: "INSPQTY",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "lotQty",
            },
            {
                id: "typeCode",
                elementType: "input",
                displayLabelID: "IP_TYPE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "typeCode",
            },
            {
                id: "hostOrderNumber",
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
                id: "partPlanner",
                elementType: "searchableinput",
                displayLabelID: "PLANNER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "partPlanner",
                ngClickEventName: "findPlanner",
                ngChangeEventName: "validatePlanner"

            },
            {
                id: "orderDate",
                elementType: "input",
                displayLabelID: "DATE_RELEASED",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "orderDate",
            },
            {
                id: "dueDate",
                elementType: "input",
                displayLabelID: "DATE_COMPLETE_SCHED",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "dueDate",
            },
            {
                id: "dateInsp",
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
                id: "startedBy",
                elementType: "input",
                displayLabelID: "STARTED_BY",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "domain.inspectDetails.ipRec",
                bindValue: "startedBy",
            },
            {
                id: "workSupervisor",
                elementType: "searchableinput",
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
                id: "mfgProcessRef",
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
                id: "mfgPartNumber",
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
                id: "supplierPartNumber",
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
        let elem;

        if ( self.mytype ) {
            // work supervisor
            elem = self.lookUpUIElementById["workSupervisor"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.workSupervisorValidate == 'D' ) {
                elem.isVisible = false;
            }
            if ( self.mytype.workSupervisorValidate == 'V' ) {
                elem.isRequired = true;
            }
            elem.isReadOnly = self.mytype.lockWorkSupervisorFld === 'T' ? true : false ;

            // partPlanner
            elem = self.lookUpUIElementById["partPlanner"];
            elem.isVisible = true;
            if ( self.mytype.plannerValidate == 'D' ) {
                elem.isVisible = false;
            }

            // manufacturing process ref
            elem = self.lookUpUIElementById["mfgProcessRef"];
            elem.isVisible = true;
            if ( self.mytype.manProcessRefValidate == 'D' ) {
                elem.isVisible = false;
            }

            if ( self.domain.inspectDetails.ipRec.workOrder && self.mytype.defaultManProcRefToWo === 'T' ) {
                self.domain.inspectDetails.ipRec.mfgProcessRef = self.domain.inspectDetails.ipRec.workOrder;
            } else {
                self.domain.inspectDetails.ipRec.mfgProcessRef = self.domain.origDetails.ipRec.mfgProcessRef;
            }

            // part group
            elem = self.lookUpUIElementById["partGroup"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.partgroupValidate == 'D' ) {
                elem.isVisible = false;
            }
            if ( self.mytype.partgroupValidate == 'V' ) {
                elem.isRequired = true;
            }

            // process code 
            // elem = self.lookUpUIElementById["processCode"];
            // elem.isVisible = true;
            // elem.isRequired = false;
            // if ( self.mytype.pcValidate == 'D' ) {
            //     elem.isVisible = false;
            // }
            // if ( self.mytype.pcValidate == 'V' ) {
            //     elem.isRequired = true;
            // }

            // host order num
            elem = self.lookUpUIElementById["hostOrderNumber"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.hostOrderNumValidate == 'D' ) {
                elem.isVisible = false;
            }
            
            // supplier part number
            elem = self.lookUpUIElementById["supplierPartNumber"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.supplierPartNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            //manufacturing part number
            elem = self.lookUpUIElementById["mfgPartNumber"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.manPartNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            //fracas
            elem = self.lookUpUIElementById["fracasIdentifier"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.fracasIdValidate == 'D' ) {
                elem.isVisible = false;
            }

            //product group
            elem = self.lookUpUIElementById["productGroup"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.productGroupValidate == 'D' ) {
                elem.isVisible = false;
            }

            //product sub group
            elem = self.lookUpUIElementById["productSubgroup"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.productSubGroupValidate == 'D' ) {
                elem.isVisible = false;
            }

            //sales order
            elem = self.lookUpUIElementById["salesOrderNumber"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.salesOrdNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            //sales order line
            elem = self.lookUpUIElementById["salesOrderLineNumber"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.salesOrdLineNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            //commodity code ref
            elem = self.lookUpUIElementById["commRefNum"];
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.mytype.commCodeValidate == 'D' ) {
                elem.isVisible = false;
            }

            // factory
            elem = self.lookUpUIElementById["factoryCode"];
            elem.isVisible = true;
            if ( self.mytype.factoryValidate === 'D' ) {
                elem.isVisible = false;
            }

            // contract
            elem = self.lookUpUIElementById["contract"];
            elem.isVisible = true;
            if ( self.mytype.contractValidate === 'D' ) {
                elem.isVisible = false;
            }

            // gage

            // location
            elem = self.lookUpUIElementById["location"];
            elem.isVisible = true;
            if ( self.mytype.locationValidate === 'D' ) {
                elem.isVisible = false;
            }

            // operationCode
            elem = self.lookUpUIElementById["operationCode"];
            elem.isVisible = true;
            if ( self.mytype.operationValidate === 'D' ) {
                elem.isVisible = false;
            }

            // partNumber
            elem = self.lookUpUIElementById["partNumber"];
            elem.isVisible = true;
            if ( self.mytype.pnValidate === 'D' ) {
                elem.isVisible = false;
            }

            // programCode
            elem = self.lookUpUIElementById["programCode"];
            elem.isVisible = true;
            if ( self.mytype.programValidate === 'D' ) {
                elem.isVisible = false;
            }

            // project
            elem = self.lookUpUIElementById["project"];
            elem.isVisible = true;
            if ( self.mytype.projectValidate === 'D' ) {
                elem.isVisible = false;
            }

            // r nmbr validate

            // sn validate

            // warehouse
            elem = self.lookUpUIElementById["warehouse"];
            elem.isVisible = true;
            if ( self.mytype.warehouseValidate === 'D' ) {
                elem.isVisible = false;
            }

            // workCenter
            elem = self.lookUpUIElementById["workCenter"];
            elem.isVisible = true;
            if ( self.mytype.wcValidate === 'D' ) {
                elem.isVisible = false;
            }

            // workOrder
            elem = self.lookUpUIElementById["workOrder"];
            elem.isVisible = true;
            if ( self.mytype.woValidate === 'D' ) {
                elem.isVisible = false;
            }

            // disable if sfe
            if ( this.domain.locus === 'SFE' ) {
                self.lookUpUIElementById["workOrder"].isReadOnly = true;
                self.lookUpUIElementById["ipsn"].isReadOnly = true;
                self.lookUpUIElementById["partNumber"].isReadOnly = true;
                self.lookUpUIElementById["partDesc"].isReadOnly = true;
                self.lookUpUIElementById["partRevision"].isReadOnly = true;
                self.lookUpUIElementById["operationCode"].isReadOnly = true;
                self.lookUpUIElementById["currentOperDesc"].isReadOnly = true;
                self.lookUpUIElementById["customerNumber"].isReadOnly = true;
                self.lookUpUIElementById["lotQty"].isReadOnly = true;
                self.lookUpUIElementById["startedBy"].isReadOnly = true;
                self.lookUpUIElementById["dueDate"].isReadOnly = true;
                self.lookUpUIElementById["orderDate"].isReadOnly = true;
                self.lookUpUIElementById["iptype"].isReadOnly = true;
                self.lookUpUIElementById["inspStatus"].isReadOnly = true;
                self.lookUpUIElementById["stepOrder"].isReadOnly = true;
                self.lookUpUIElementById["stepOrderSub"].isReadOnly = true;
            }

            //
            if ( self.domain.IPAccess !== 'E' || self.domain.selectRow.inspStatus !== 'S') {
                self.setScreenViewOnly();
            }
        }
    }

    initUISortingOptions() {
        $log.info("initUISortingOptions");
        this.sortableOptionsAdminDrawer = {
            connectWith: '#ipInspectIdentParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#ipInspectIdentParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        
        //Disable drag and drop when accessType is 'N' or 'V'
        if(this.userData.isWebAdmin == false){
            this.sortableOptionsAdminDrawer = {
                disabled : true
            }
            this.sortableOptionsCriticalView = {
                disabled : true
            }
        }
    }

    saveConfiguration() {
        let tCode = this.domain.ipType.typeCode;

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {criticalView: criticalView, adminDrawerView: adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties.

        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: tCode,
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
                this.domain.inspectDetails.ipRec.partPlanner = rowData[0].loginId;
                break;
            case 'super':
                this.domain.inspectDetails.ipRec.workSupervisor = rowData[0].loginId;
                break;
            default:
        }
    }

    openProgramFind() {
        let params = {};
        params.moduleType = 'IP';
        if ( this.domain.inspectDetails.ipRec.contract ) {
            params.contract = this.domain.inspectDetails.ipRec.contract;
        }
        if ( this.domain.inspectDetails.ipRec.project ) {
            params.project = this.domain.inspectDetails.ipRec.project;
        }
        openProgramFindForm(this, params);
        angular.element('#programQuery').modal('show');
    }

    programFindFormGridClickOK(rowData) {
        angular.element('#programQuery').modal('hide');
        this.domain.inspectDetails.ipRec.programCode = rowData[0].programCode;
        // angular.element("#ipCreateModal").modal("hide");
        // angular.element("#ipCreateModal").modal("show");
    }

    validateSupervisor() {
        // TODO
    }

    softValidateSupervisor() {
        // TODO
    }

    validatePlanner() {
        // TODO
    }
    
    validateManRef() {
        // TODO
    }

    unlockIP(cleanup) {
        if ( this.domain.inspectDetails.ipRec ) {
            let params = {
                "ipsn": this.domain.inspectDetails.ipRec.ipsn,
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit
            };
            $log.info('params: ' + params);
            this.dataService.unlockIP(params, cleanup);
        }
    }

}

export default IpInspectIdentController;
    