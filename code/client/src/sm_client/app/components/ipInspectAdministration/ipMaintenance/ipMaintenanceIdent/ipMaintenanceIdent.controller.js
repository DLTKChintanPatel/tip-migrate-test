// LINT_TAG 73679AF79C50CBBF970A770E400D4A9AB5FF3DAEBD533612719C7090565B23A6
'use strict';
import $log from 'hlog';
import IpMaintenanceController from '../ipMaintenance.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFind/workCenterFind.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import GridController from '../../../grid/grid.controller';
import openDataSegmentFindForm from '../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';

import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';

class IpMaintenanceIdentController extends IpMaintenanceController {
    constructor ( ipMaintenanceIdentService, dataService, $state, ipmaintenancedomain, $stateParams, $q, $scope, $location, $timeout, iptypeparamsdomain, $compile) {
        super( 'ipMaintenanceIdent', dataService, ipmaintenancedomain, ipMaintenanceIdentService, $state, $stateParams, $q, $scope, $timeout );
        this.$compile = $compile;
        this.name = "ipMaintenanceIdent";
        this.domain = ipmaintenancedomain;
        this.ipIdentService = ipMaintenanceIdentService;
        $log.info( "ipMaintenanceController-state: ", $state );

        this.inspectionIdentProcessCodeGridContainer = "inspectionIdentProcessCodeGridContainer";

        this.iptypeparamsdomain = iptypeparamsdomain;

        this.activate();

        var self = this;

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            //self.unlockIP( false );
            self.getData();
        } );

        $scope.$on( 'IP_RECORD_SAVE', function () {
            self.saveIpIdent();
        } );

        $scope.$on( 'IP_RECORD_CANCEL', function () {
            self.getInspectionData();
        } );

        $scope.$on( 'IP_FOCUS', function ( arg ) {
            $log.info( "IP_FOCUS", arg );
        } );

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("ipInspectIdentParentId", displayAdminPane);
    }

    activate () {
        super.activate();
        this.initUISortingOptions();
        this.getData();
    }

    changeState () {
        this.domain.setFlagChange( false );
        angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            this.$state.go( this.goingToStateWithoutSaving, {} );
        }
    }

    getData () {
        this.loadUILayout( this );
    }

    setElementState(element, readOnlyValue, validateValue, forceRequired) {
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateIpType(scope) {
        let self = scope;
        self.iptypeparamsdomain.selectedListRow.pnValidate = self.lookUpUIElementById.partNumber.validationType;
        self.iptypeparamsdomain.selectedListRow.editPn = self.lookUpUIElementById.partNumber.isLocked ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.commCodeValidate = self.lookUpUIElementById.commRefNum.validationType;
        self.iptypeparamsdomain.selectedListRow.partgroupValidate = self.lookUpUIElementById.partGroup.validationType;
        // self.iptypeparamsdomain.selectedListRow.productGroupValidate = self.lookUpUIElementById.productGroup.validationType;
        // self.iptypeparamsdomain.selectedListRow.customerNumberValidate = self.lookUpUIElementById.productSubGroup.validationType;
        self.iptypeparamsdomain.selectedListRow.locationValidate = self.lookUpUIElementById.location.validationType;
        self.iptypeparamsdomain.selectedListRow.factoryValidate = self.lookUpUIElementById.factoryCode.validationType;
        self.iptypeparamsdomain.selectedListRow.warehouseValidate = self.lookUpUIElementById.warehouse.validationType;
        self.iptypeparamsdomain.selectedListRow.woValidate = self.lookUpUIElementById.workOrder.validationType;
        self.iptypeparamsdomain.selectedListRow.operationValidate = self.lookUpUIElementById.operationCode.validationType;
        // self.iptypeparamsdomain.selectedListRow.customerNumberValidate = self.lookUpUIElementById.stepOrder.validationType;
        // self.iptypeparamsdomain.selectedListRow.customerNumberValidate = self.lookUpUIElementById.subStepOrder.validationType;
        self.iptypeparamsdomain.selectedListRow.wcValidate = self.lookUpUIElementById.workCenter.validationType;
        self.iptypeparamsdomain.selectedListRow.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
        self.iptypeparamsdomain.selectedListRow.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.programValidate = self.lookUpUIElementById.programCode.validationType;
        self.iptypeparamsdomain.selectedListRow.projectValidate = self.lookUpUIElementById.project.validationType;
        self.iptypeparamsdomain.selectedListRow.editProject = self.lookUpUIElementById.partNumber.isLocked ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.editContract = self.lookUpUIElementById.contract.isLocked ? "T" : "F";
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateIpType);
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    loadUILayout ( self ) {
        this.defaultUiFields();
        if (self.domain.inspectDetails.ipTypeObj) {
            self.myType = self.domain.inspectDetails.ipTypeObj;
        } else {
            self.myType;
        }

        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      self.userData.loginId,
                "screenName":   this.name,
                "typeCode":     self.myType ? self.myType.typeCode : "",
                "typeRev": 		   self.myType ? self.myType.typeRev : "",
                "businessUnit": self.userData.businessUnit
            };
            //var self = this;

            super.loadUILayout( params ).then( result =>{
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView,  uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ self.criticalView,  self.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            self.criticalView = self.mergeUiLayout(uiLayoutObj.criticalView, self.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            self.adminDrawerView = self.mergeUiLayout(uiLayoutObj.adminDrawerView, self.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                    // else {
                    //     self.defaultUiFields();
                    // }
                } else {
                    // self.defaultUiFields();
                    $log.info( "using default UI Layout for screen:" + params.screenName );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }

                self.initUISortingOptions();
                let combinedArrayOfAllSection = [ self.criticalView, self.adminDrawerView ];
                self.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                self.enableDisableShowHideFields( self );
                self.assignViewDataSources( self.criticalView, self.adminDrawerView );
                // if (this.isFromIpUiConfig && this.userData.isWebAdmin) {
                //     this.uiConfigSetup(); //Only for IpType maintenance
                // }
            } );
        });
    }

    //**Draw red borders around required fields. */
    drawRedBorders () {
        //this.lookUpUIElementById["??"].drawRedBorder = true;
    }

    /**Draw red asterisk after field label */
    drawAsterisks () {

        // this.lookUpUIElementById["??"].isRequired = ipType.workSupervisorValidate == 'V' ? true : false;

    }

    assignViewDataSources ( criticalView, adminDrawerView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( adminDrawerView );
    }

    defaultUiFields () {
        this.adminDrawerView = [
            
        ];

        this.criticalView = [

            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.inspectDetails.ipRec",
                "bindValue":      "ipsn",
            },
            {
                "id":                "inspStatus",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_STATUS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "inspStatus",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "iptype",
                "elementType":       "input",
                "displayLabelID":    "IP_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "iptype",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                      "partNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "partNumber",
                "ngClickEventName":        "openPartFind",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                "partDesc",
                "elementType":       "input",
                "displayLabelID":    "PART_DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partDesc",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partRevision",
                "maxlength":         20,
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partCriticalityCode",
                "elementType":       "input",
                "displayLabelID":    "PART_CRITICALITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partCriticalityCode",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                      "commRefNum",
                "elementType":             "searchableinput",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "commRefNum",
                "ngClickEventName":        "openCommodityFind",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "partGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "partGroup",
                "ngClickEventName":        "openPartGroupFind",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                "productGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "productGroup",
                "ngClickEventName":  "openProdGroupFind",
                "ngChangeEventName": "valChanged",
                "maxlength":         16
            },
            {
                "id":                "productSubgroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_SUB_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "productSubgroup",
                "ngClickEventName":  "openProdSubGroupFind",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                      "location",
                "elementType":             "input",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "location",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "factoryCode",
                "elementType":             "input",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "factoryCode",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "warehouse",
                "elementType":             "input",
                "displayLabelID":          "WAREHOUSE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "warehouse",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "workOrder",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "workOrder",
                "ngClickEventName":        "openWorkOrderFind",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "operationCode",
                "elementType":             "input",
                "displayLabelID":          "OPERATION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "operationCode",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                "currentOperDesc",
                "elementType":       "input",
                "displayLabelID":    "OPERATION_DESC",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "currentOperDesc",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "stepOrder",
                "elementType":       "input",
                "displayLabelID":    "STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "stepOrder",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "stepOrderSub",
                "elementType":       "input",
                "displayLabelID":    "SUB_STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "stepOrderSub",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                      "workCenter",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_CENTER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "workCenter",
                "ngClickEventName":        "openWorkCenterFind",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                "drawingRev",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "drawingRev",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                      "programCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "programCode",
                "ngClickEventName":        "openProgramFind",
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                "salesOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "salesOrderNumber",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "salesOrderLineNumber",
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_LINE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "salesOrderLineNumber",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "customerNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "customerNumber",
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "contract",
                "elementType":       "searchableinput",
                "displayLabelID":    "CONTRACT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "contract",
                "ngClickEventName":  "openContractFind",
                "ngChangeEventName": "valChanged",
                "isLockIconVisible": true,
            },
            {
                "id":                      "project",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "project",
                "ngClickEventName":        "openProjectFind",
                "ngChangeEventName":       "valChanged",
                "ngBlurEventName":         "getProjectData",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "projectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
            {
                "id":                "fracasIdentifier",
                "elementType":       "input",
                "displayLabelID":    "FRACAS_IDENTIFIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "fracasIdentifier",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "lotQty",
                "elementType":       "input",
                "displayLabelID":    "INSPQTY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "lotQty",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "typeCode",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "typeCode",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "typeCodeRev",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_TYPE_REVISION",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "typeRev",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "hostOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "HOST_ORDER_NUMBER",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "hostOrderNumber",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partPlanner",
                "elementType":       "searchableinput",
                "displayLabelID":    "PLANNER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partPlanner",
                "ngClickEventName":  "findPlanner",
                "ngChangeEventName": "valChanged"

            },
            {
                "id":                "orderDate",
                "elementType":       "input",
                "displayLabelID":    "DATE_RELEASED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "orderDate",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "dueDate",
                "elementType":       "input",
                "displayLabelID":    "DATE_COMPLETE_SCHED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dueDate",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "dateInsp",
                "elementType":       "input",
                "displayLabelID":    "DATE_INSPECTION_STARTED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dateInsp",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "dateComp",
                "elementType":       "input",
                "displayLabelID":    "DATE_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dateCompleted",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "startedBy",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownStartedBy"
            },
            {
                "id":                      "workSupervisor",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "workSupervisor",
                "ngClickEventName":        "findSuper",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWorkSupervisor",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                "mfgProcessRef",
                "elementType":       "input",
                "displayLabelID":    "MFG_PROCESS_REF",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "mfgProcessRef",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "mfgPartNumber",
                "elementType":       "input",
                "displayLabelID":    "MFG_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "mfgPartNumber",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "supplierPartNumber",
                "elementType":       "input",
                "displayLabelID":    "SUPPLIER_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "supplierPartNumber",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "supplier",
                "elementType":       "input",
                "displayLabelID":    "SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "supplier",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "additionalChanges",
                "elementType":       "input",
                "displayLabelID":    "ADDITIONAL_CHANGES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "additionalChanges",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "orgLotQty",
                "elementType":       "input",
                "displayLabelID":    "ORIGINAL_LOT_QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "origLotQty",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "reinspect",
                "elementType":       "checkbox",
                "displayLabelID":    "REINSPECTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "reinspect",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "fromHost",
                "elementType":       "checkbox",
                "displayLabelID":    "FROM_HOST",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "fromHost",
                "ngChangeEventName": "valChanged"
            },
        ];

        this.viewlooker = this.criticalView;
    }

    drilldownStartedBy () {
        this.viewInfoDrilldown( this.domain.inspectDetails.ipRec.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownWorkSupervisor () {
        this.viewInfoDrilldown( this.domain.inspectDetails.ipRec.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    enableDisableShowHideFields ( self ) {
        if ( self.domain.inspectDetails.ipRec && self.myType ) {
            $log.info( "enableDisableShowHideFields", self.myType );

            // set default readonly and change...
            Object.keys( self.lookUpUIElementById ).forEach( function ( key ) {
                let item = self.lookUpUIElementById[key];
                //item.isReadOnly = false;
                item.ngChangeEventName = "valChanged";
            } );

            // do conditional
            let elem;

            if ( self.myType ) {
                //Work Superviser
                self.setElementState("workSupervisor", self.myType.lockWorkSupervisorFld, self.myType.workSupervisorValidate, "F");
                self.addDisableElementToAdminDrawer(self.myType.workSupervisorValidate, "workSupervisor");

                // partPlanner
                elem = self.lookUpUIElementById.partPlanner;
                elem.isVisible = true;
                if ( self.myType.plannerValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.plannerValidate, "partPlanner");

                // manufacturing process ref
                elem = self.lookUpUIElementById.mfgProcessRef;
                elem.isVisible = true;
                if ( self.myType.manProcessRefValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.manProcessRefValidate, "mfgProcessRef");
                if (self.domain.inspectDetails.ipRec) {
                    if ( self.domain.inspectDetails.ipRec.workOrder && self.myType.defaultManProcRefToWo === 'T' ) {
                        self.domain.inspectDetails.ipRec.mfgProcessRef = self.domain.inspectDetails.ipRec.workOrder;
                    } else {
                        if (self.domain.origDetails.ipRec) {
                            self.domain.inspectDetails.ipRec.mfgProcessRef = self.domain.origDetails.ipRec.mfgProcessRef;
                        }
                    }
                }

                // part group
                elem = self.lookUpUIElementById.partGroup;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.partgroupValidate == 'D' ) {
                    elem.isVisible = false;
                }
                self.setElementState("partGroup", "F", self.myType.partgroupValidate, "F");
                this.addDisableElementToAdminDrawer(self.myType.partgroupValidate, "partGroup");

                // host order num
                elem = self.lookUpUIElementById.hostOrderNumber;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.hostOrderNumValidate == 'D' ) {
                    elem.isVisible = false;
                }
                self.setElementState("hostOrderNumber", "T", self.myType.hostOrderNumValidate, "F");
                this.addDisableElementToAdminDrawer(self.myType.hostOrderNumValidate, "hostOrderNumber");

                // supplier part number
                elem = self.lookUpUIElementById.supplierPartNumber;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.supplierPartNumValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.supplierPartNumValidate, "supplierPartNumber");

                //manufacturing part number
                elem = self.lookUpUIElementById.mfgPartNumber;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.manPartNumValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.manPartNumValidate, "mfgPartNumber");

                //fracas
                elem = self.lookUpUIElementById.fracasIdentifier;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.fracasIdValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.fracasIdValidate, "fracasIdentifier");

                //product group
                elem = self.lookUpUIElementById.productGroup;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.productGroupValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.productGroupValidate, "productGroup");

                //product sub group
                elem = self.lookUpUIElementById.productSubgroup;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.productSubGroupValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.productSubGroupValidate, "productSubgroup");

                //sales order
                elem = self.lookUpUIElementById.salesOrderNumber;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.salesOrdNumValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.salesOrdNumValidate, "salesOrderNumber");

                //sales order line
                elem = self.lookUpUIElementById.salesOrderLineNumber;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.salesOrdLineNumValidate == 'D' ) {
                    elem.isVisible = false;
                }
                this.addDisableElementToAdminDrawer(self.myType.salesOrdLineNumValidate, "salesOrderLineNumber");

                //commodity code ref
                elem = self.lookUpUIElementById.commRefNum;
                elem.isVisible = true;
                elem.isRequired = false;
                if ( self.myType.commCodeValidate == 'D' ) {
                    elem.isVisible = false;
                }
                self.setElementState("commRefNum", "F", self.myType.commCodeValidate, "F");
                this.addDisableElementToAdminDrawer(self.myType.commCodeValidate, "commRefNum");

                self.setElementState("partNumber", self.myType.editPn, self.myType.pnValidate, "F");
                self.setElementState("partGroup", "F", self.myType.partgroupValidate, "F");
                self.setElementState("location", "F", self.myType.locationValidate, "F");
                self.setElementState("factoryCode", "F", self.myType.factoryValidate, "F");
                self.setElementState("warehouse", "F", self.myType.warehouseValidate, "F");
                self.setElementState("workOrder", "F", self.myType.woValidate, "F");
                self.setElementState("operationCode", "F", self.myType.operationValidate, "F");
                self.setElementState("workCenter", "F", self.myType.wcValidate, "F");
                self.setElementState("workSupervisor", self.myType.lockWorkSupervisorFld, self.myType.workSupervisorValidate, "F");
                self.setElementState("programCode", "F", self.myType.programValidate, "F");
                self.setElementState("project", self.myType.editProject, self.myType.projectValidate, "F");
                // r nmbr validate

                // sn validate

                // disable if sfe
                // if ( this.domain.locus === 'SFE' ) {
                //     self.lookUpUIElementById.ipsn.isReadOnly = true;
                //     self.lookUpUIElementById.partDesc.isReadOnly = true;
                //     self.lookUpUIElementById.partRevision.isReadOnly = true;
                //     self.lookUpUIElementById.operationCode.isReadOnly = true;
                //     self.lookUpUIElementById.currentOperDesc.isReadOnly = true;
                //     self.lookUpUIElementById.customerNumber.isReadOnly = true;
                //     self.lookUpUIElementById.lotQty.isReadOnly = true;
                //     self.lookUpUIElementById.startedBy.isReadOnly = true;
                //     self.lookUpUIElementById.dueDate.isReadOnly = true;
                //     self.lookUpUIElementById.orderDate.isReadOnly = true;
                //     self.lookUpUIElementById.iptype.isReadOnly = true;
                //     self.lookUpUIElementById.inspStatus.isReadOnly = true;
                //     self.lookUpUIElementById.stepOrder.isReadOnly = true;
                //     self.lookUpUIElementById.stepOrderSub.isReadOnly = true;
                // }
                if ( self.userData.menuAccessMap.IPfrmIpRecord121.accessType != 'E' || !self.domain.inspectDetails.ipRec || (self.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp == 'F') ) {
                    self.setScreenViewOnly();
                }
            }
        } else {
            self.setScreenViewOnly();
        }
    }

    addDisableElementToAdminDrawer(validateValue) {
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.criticalView = this.criticalView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    initUISortingOptions () {
        let self = this;
        $log.info( "initUISortingOptions" );
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#ipInspectIdentParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#ipInspectIdentParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": function ( e, ui ) {
                if ( !ui.item.sortable.received &&
                    ui.item.sortable.source[0] !== ui.item.sortable.droptarget[0] &&
                    ui.item.sortable.model.isRequired ) {
                    ui.item.sortable.cancel();
                }
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            //self.updateIpType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        // if ( this.userData.isWebAdmin == false ) {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsCriticalView = {
            "disabled": true
        };
        // }
    }

    // saveConfiguration () {
    //     let tCode = this.domain.ipType.typeCode;
    //     let typeRev = this.domain.ipType.typeRev;
    //     let criticalView = this.getViewWithoutDataSources( this.criticalView );
    //     let adminDrawerView = this.getViewWithoutDataSources( this.adminDrawerView );

    //     let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
    //     let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

    //     let params = {
    //         "loginId":      this.userData.loginId,
    //         "screenName":   this.name,
    //         "typeCode":     tCode,
    // 		"typeRev": 		   typeRev,
    //         "businessUnit": this.userData.businessUnit,
    //         "layoutObject": uiLayoutString
    //     };
    //     $log.info( "UI Layout save obj:", params );
    //     super.saveUILayout( params ).then( result =>{
    //         if ( result.message ) {
    //             this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
    //             angular.element( '#warningMess' ).modal( 'show' );
    //         }
    //     } );
    // }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        //First save IP Type then use new revision of IP type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        this.saveIpType().then(success => {
            if (success) {
                // this.updateRecordsToElementsRelation();
                let ncType = this.iptypeparamsdomain.selectedListRow.typeCode;
                let typeRev = this.iptypeparamsdomain.selectedListRow.typeRev;
                let criticalView = this.getViewWithoutDataSources(this.criticalView);
                let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

                let uiLayout = { "criticalView": criticalView,  "adminDrawerView": adminDrawerView };
                let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     ncType,
                    "typeRev":      typeRev,
                    "businessUnit": this.userData.businessUnit,
                    "layoutObject": uiLayoutString
                };
                $log.info("UI Layout save obj:", params);
                super.saveUILayout(params).then(result => {
                    if (result.message) {
                        this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                        angular.element('#warningMess').modal('show');
                    }
                });
            }
        });
    }

    setScreenViewOnly () {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    auditTrail () {
        this.warningMessage = "Coming Soon!";
        angular.element( '#warningMess' ).modal( 'show' );
    }

    findPlanner () {
        this.idSwitch = 'planner';
        openLoginIdFindForm( this );
        angular.element( '#loginIdQuery' ).modal( 'show' );
    }

    findStartBy () {
        this.idSwitch = 'started';
        openLoginIdFindForm( this );
        angular.element( '#loginIdQuery' ).modal( 'show' );
    }

    findSuper () {
        this.idSwitch = 'super';
        openLoginIdFindForm( this );
        angular.element( '#loginIdQuery' ).modal( 'show' );
    }

    loginIdFindFormGridClickOK ( rowData ) {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
        switch ( this.idSwitch ) {
            case 'planner':
                this.domain.inspectDetails.ipRec.partPlanner = rowData[0].loginId;
                break;
            case 'super':
                this.domain.inspectDetails.ipRec.workSupervisor = rowData[0].loginId;
                break;
            case 'started':
                this.domain.inspectDetails.ipRec.startedBy = rowData[0].loginId;
                break;
            default:
        }
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.partNumber = rowData[0].partNumber;
        this.domain.inspectDetails.ipRec.partDesc = rowData[0].partDesc;
        this.domain.inspectDetails.ipRec.partRevision = rowData[0].partRevision;
        this.domain.inspectDetails.ipRec.partCriticalityCode = rowData[0].partCriticalityCode;
    }

    openProgramFind () {
        let params = {};
        params.moduleType = 'IP';
        if ( this.domain.inspectDetails.ipRec.contract ) {
            params.contract = this.domain.inspectDetails.ipRec.contract;
        }
        if ( this.domain.inspectDetails.ipRec.project ) {
            params.project = this.domain.inspectDetails.ipRec.project;
        }
        openProgramFindForm( this, params );
        angular.element( '#programQuery' ).modal( 'show' );
    }

    programFindFormGridClickOK ( rowData ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.programCode = rowData[0].programCode;
        // angular.element("#ipCreateModal").modal("hide");
        // angular.element("#ipCreateModal").modal("show");
    }

    openCommodityFind () {
        openCommodityFindForm( this );
        angular.element( '#commodityQuery' ).modal( 'show' );
    }

    commodityFindFormGridClickOK ( rowData ) {
        angular.element( '#commodityQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.commRefNum = rowData[0].commRefNum;
    }

    openPartGroupFind () {
        openPartGroupFindForm( this );
        angular.element( '#partGroupQuery' ).modal( 'show' );
    }

    partGroupFindFormGridClickOK ( rowData ) {
        angular.element( '#partGroupQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.partGroup = rowData[0].partGroup;
    }

    openProdGroupFind () {
        openProductGroupFindForm( this );
        angular.element( '#productGroupQuery' ).modal( 'show' );
    }

    productGroupFindFormGridClickOK ( rowData ) {
        angular.element( '#productGroupQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.productGroup = rowData[0].productGroup;
    }

    openProdSubGroupFind () {
        openProductSubGroupFindForm( this );
        angular.element( '#productSubGroupQuery' ).modal( 'show' );
    }

    productSubGroupFindFormGridClickOK ( rowData ) {
        angular.element( '#productSubGroupQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.productSubgroup = rowData[0].productSubgroup;
    }

    openWorkOrderFind () {
        openWorkOrderFindForm( this );
        angular.element( '#workOrderQuery' ).modal( 'show' );
    }

    selectWorkOrderFind ( rowData ) {
        angular.element( '#workOrderQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.workOrder = rowData.workOrder;
    }

    openContractFind () {
        openContractFindForm( this, 'IP' );
        angular.element( '#contractQuery' ).modal( 'show' );
    }

    contractFindFormGridClickOK ( rowData ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
    }

    openProjectFind () {
        let params = {};
        params.programCode = this.domain.inspectDetails.ipRec.programCode;
        openProjectFindForm( this, params );
        angular.element( '#projectQuery' ).modal( 'show' );
    }

    projectFindFormGridClickOK ( rowData ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.project = rowData[0].project;
        this.domain.inspectDetails.ipRec.projectDesc = rowData[0].projectDesc;
        this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
        this.domain.inspectDetails.ipRec.priority = rowData[0].priorityRating;
    }

    getProjectData() {
        if (!this.isNullOrEmpty(this.domain.inspectDetails.ipRec.project)) {
            let params = {
                "project":      this.domain.inspectDetails.ipRec.project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.domain.inspectDetails.ipRec.contract = projectList[0].contract;
                        }
                        this.domain.inspectDetails.ipRec.priority = projectList[0].priorityRating;
                        this.domain.inspectDetails.ipRec.projectDesc = projectList[0].projectDesc;
                    } else {
                        this.domain.inspectDetails.ipRec.priority = '';
                        this.domain.inspectDetails.ipRec.projectDesc = '';
                        this.domain.inspectDetails.ipRec.contract = '';
                    }
                }
            });
        }
    }

    openWorkCenterFind () {
        openWorkCenterFindForm( this );
        angular.element( '#workCenterQuery' ).modal( 'show' );
    }

    workCenterFindFormGridClickOK ( rowData ) {
        angular.element( '#workCenterQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.workCenter = rowData[0].workCenter;
    }

    openCustomerFind () {
        openCustomerFindForm( this, "IP" );
        angular.element( '#customerQuery' ).modal( 'show' );
    }

    customerFindFormGridClickOK ( rowData ) {
        angular.element( '#customerQuery' ).modal( 'show' );
        this.domain.inspectDetails.ipRec.customerNumber = rowData[0].customer;
    }

    saveIpIdent () {
        $log.info( "saveIpIdent" );
        var self = this;

        this.ipIdentService.saveIPInspectDTO( this.domain.inspectDetails ).then( data => {
            $log.info( "saveIpIdent: ", data );
            if ( data.message ) {
                super.setLookupObj( self.lookUpUIElementById );
                super.setIpDto( self.domain.inspectDetails );
                self.handleValidationErrors( data.message );
            } else {
                if ( data ) {
                    self.domain.inspectDetails = data;
                    self.domain.origDetails = angular.copy( self.domain.inspectDetails );
                    self.domain.setFlagChange( false );
                    super.ipDataWasSaved();
                }
                //TODO
                self.loadUILayout( self );
            }
        } );
    }

    cancelIpIdent () {
        $log.info( "cancelIpIdent" );
        this.domain.inspectDetails = angular.copy( this.domain.origDetails );
        this.domain.setFlagChange( false );
        this.loadUILayout( this );
    }

    valChanged () {
        this.domain.setFlagChange( true );
    }

    inpspectionIdentProcessCodeModal () {
        angular.element( '#inspectionIdentProcessCodeModal' ).modal( 'show' );
        this.inspectionIdentProcessCodeGridConfig = this.getInspectionIdentProcessCodeConfig(this);
    }

    getInspectionIdentProcessCodeConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getInspectionIdentProcessCodeColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.height = 400;

        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var dataGrid = getGridInstance( this.inspectionIdentProcessCodeGridContainer );

            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.selectedProcessCodeIndex = 0;
                }
            } else {
                //e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.selectedProcessCodeIndex = self.domain.inspectDetails.processCodeRel.indexOf(e.key);
            }
        };

        gridConfig['onRowPrepared'] = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'processCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.processCode) {
                            container.append(`${options.data.processCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openProcessCodeGridFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.processCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openProcessCodeGridFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };
        return gridConfig;
    }

    getInspectionIdentProcessCodeColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": "processCode",
                "caption":   lang.PROCESS_CODE,
            },
            {
                "alignment": "center",
                "dataField": "processDesc",
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": "center",
                "dataField": "processSpec",
                "caption":   lang.SPECIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "customerApproval",
                "caption":   lang.CUSTOMER_APPROVAL_VARIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "specialProcess",
                "caption":   lang.SPECIAL_PROCESS_SUPPLIER_CODE,
            },
            {
                "alignment": "center",
                "dataField": "whoModified",
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": "center",
                "dataField": "dateModified",
                "caption":   lang.DATE_REVISED,
            }
        ];
    }

    inpspectionIdentSerialModal () {
        angular.element( '#inspectionIdentSerialModal' ).modal( 'show' );
        this.inspectionIdentSerialGridConfig = this.getInspectionIdentSerialConfig();
        if (this.domain.inspectDetails && this.domain.inspectDetails.serialList) {
            this.inspectionIdentSerialGridData = this.domain.inspectDetails.serialList;
        } else {
            this.inspectionIdentSerialGridData = [];
        }
    }

    getInspectionIdentSerialConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getInspectionIdentSerialColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };

        return gridConfig;
    }

    getInspectionIdentSerialColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": "serialNum",
                "caption":   lang.SERIAL_NUMBER,
            },
            {
                "alignment": "center",
                "dataField": "partNumber",
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": "center",
                "dataField": "mrpStatus",
                "caption":   lang.MRP_STATUS,
            },
            {
                "alignment": "center",
                "dataField": "businessUnit",
                "caption":   lang.BUSINESS_UNIT,
            },
        ];
    }

    /**Called when user click on Add Data segment from IP Type setup */
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "IP"
        };
        openDataSegmentFindForm(this, false, findFormParams, this.timeout);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK (selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if ( selectedElements ) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if ( duplicateElement ) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    let newElementToAdd = angular.copy( selectedElements[i] );
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay( newElementToAdd );
                    this.adminDrawerView.push( newElementToAdd );
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if ( elementToView.defaultSelectedOption ) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        }
        if ( elementToView.maxLimitTc ) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = ( ) => {
                this[elementToView.ngChangeEventName]( );
            };
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Load custom element in screen */
    loadCustomElements ( ) {
        if (this.myType) {
            let params = {
                "moduleFk":     this.myType.ipTypePk,
                "moduleRev":    this.myType.typeRev,
                "moduleSn":     this.domain.inspectDetails.ipRec ? this.domain.inspectDetails.ipRec.ipsn : "",
                "businessUnit": this.myType ? this.myType.businessUnit : "",
                "moduleName":   "IP",
                "screenName":   this.name
            };
            // this.customDataCaptureView = [];
            this.customElementData = {};
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                return this.dataService.getAllCustomElements(params).then(data => {
                    let message = data.data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        if (data.data.elements && data.data.elements.length > 0) {
                            this.hasCustomElement = true;
                            this.isCustomElementUpdated = false;
                            for (let i = 0; i < data.data.elements.length; i++) {
                                data.data.elements[i].isCustomElement = true;
                                this.prepareElementToDisplay(data.data.elements[i]);
                                this.adminDrawerView.push(data.data.elements[i]);
                            }
                        }
                    }
                });
            }
        }
    }

    addProcessCode() {
        this.valChanged();
        this.processCodeEditing = true;
        let processCode = {
            "processCode":      "",
            "processDesc":      "",
            "processSpec":      "",
            "customerApproval": "",
            "specialProcess":   "",
            "whoModified":      this.userData.loginId,
            "dateModified":     "",
            "businessUnit":     this.userData.businessunit,
            "ipRecordToProcPk": 0
        };
        this.domain.inspectDetails.processCodeRel.push(processCode);
        this.selectedProcessCodeIndex = this.domain.inspectDetails.processCodeRel.length - 1;
        var dataGrid = getGridInstance( this.inspectionIdentProcessCodeGridContainer );
        dataGrid.selectRowsByIndexes( this.selectedProcessCodeIndex );
    }

    openProcessCodeGridFindForm(index) {
        openProcessCodeFindForm( this, false );
        angular.element( '#processCodeQuery' ).modal( 'show' );
    }

    processCodeFindFormGridClickOK ( rowData ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.domain.inspectDetails.processCodeRel[this.selectedProcessCodeIndex].processCode = rowData[0].processCode;
        this.domain.inspectDetails.processCodeRel[this.selectedProcessCodeIndex].processDesc = rowData[0].processDesc;
        this.domain.inspectDetails.processCodeRel[this.selectedProcessCodeIndex].processSpec = rowData[0].processSpec;
        this.domain.inspectDetails.processCodeRel[this.selectedProcessCodeIndex].customerApproval = rowData[0].customerApproval;
        this.domain.inspectDetails.processCodeRel[this.selectedProcessCodeIndex].specialProcess = rowData[0].specialProcess;
    }

    removeProcessCode() {
        this.domain.inspectDetails.processCodeRel.splice(this.selectedProcessCodeIndex, 1);
        var dataGrid = getGridInstance( this.inspectionIdentProcessCodeGridContainer );

        if (this.domain.inspectDetails.processCodeRel.length > 0) {
            if (this.selectedProcessCodeIndex > 0) {
                this.selectedProcessCodeIndex--;
            }
            dataGrid.selectRowsByIndexes( this.selectedProcessCodeIndex );
        }

        this.valChanged();
    }

    saveProcessCode() {
        let add = 0;
        for (var i = 0; i < this.domain.inspectDetails.processCodeRel.length; i++) {
            if (this.domain.inspectDetails.processCodeRel[i].processCode == this.domain.inspectDetails.processCodeRel[this.selectedProcessCodeIndex].processCode) {
                add++;
            }
        }
        if (add <= 1) {
            this.processCodeEditing = false;
        } else {
            this.warningMessage = this.vari[0].DUPLICATE_PROCESS_CODE;
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    cancelProcessCode() {
        if (this.domain.inspectDetails.processCodeRel[this.selectedProcessCodeIndex].ipRecordToProcPk == 0) {
            this.removeProcessCode();
            this.processCodeEditing = false;
        } else {
            //revert toDO
            this.processCodeEditing = false;
        }
    }
}

export default IpMaintenanceIdentController;
