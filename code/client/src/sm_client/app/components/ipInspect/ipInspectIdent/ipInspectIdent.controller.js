// LINT_TAG EBF353EC49550CA6B4D8FE2467A1B02A8C7DF1430F0CA8C9B9BE0786561AE533
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openPartGroupFindForm } from '../../common/partGroupFindForm/partGroupFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFindForm/workCenterFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridDeleteRow } from '../../grid/grid.controller';

class IpInspectIdentController extends IpInspectController {
    constructor ( ipInspectIdentService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipInspectIdent', dataService, ipinspectdomain, ipInspectIdentService, $state, $stateParams, $q, $scope, $timeout );

        this.domain = ipinspectdomain;
        this.ipIdentService = ipInspectIdentService;

        $log.info( "ipInspectController-state: ", $state );

        this.sfeRO = ( this.domain.locus === 'SFE' ? true : false );

        this.inspectionIdentProcessCodeGridContainer = "inspectionIdentProcessCodeGridContainer";
        this.inspectionIdentProcessCodeGridData = [];

        this.activate();

        var self = this;

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "auditident tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            self.unlockIP( false );
            self.getData();
        } );

        $scope.$on( 'IP_RECORD_SAVE', function () {
            self.saveIpIdent();
        } );

        $scope.$on( 'IP_RECORD_CANCEL', function () {
            self.cancelIpIdent();
        } );

        $scope.$on( 'IP_FOCUS', function ( arg ) {
            $log.info( "IP_FOCUS", arg );
        } );

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("ipInspectIdentParentId",displayAdminPane);
    }

    activate () {
        super.activate();
        this.initUISortingOptions();
        this.getData();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if ( event ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.getFlagChange() ) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element( '#warnOnUnSavedData' ).modal( 'show' );
                        break;
                    }
                }
                super.cleanup();
                let goingTo = super.getGoingToState();
                $log.info( "goingtostate=", goingTo );
                if ( goingTo != "app.ipinspect.ipinspectinspect" ||
                    goingTo != "app.ipinspect.ipinspectresult" ||
                    goingTo != "app.shopfloorexecution.sfeipinspect.sfeipinspectinspect" ||
                    goingTo != "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
                    this.unlockIP( false );
                }
                doLogout = false;
                break;
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                this.unlockIP( true );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    changeState () {
        this.domain.setFlagChange( false );
        angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            this.$state.go( this.goingToStateWithoutSaving, {} );
        }
    }

    typeCodeShift () {
        this.setConditionalAttributes( 'domain.inspectDetails.ipRec' );
    }

    getData () {
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk && !this.domain.getIsStateFromIpUIConfig() ) {
            var self = this;
            this.getInspectionData().then( data => {
                $log.info( "getData: ", data );
                self.loadUILayout( self );
            } );
        } else {
            this.loadUILayout( this );
        }
    }

    loadUILayout ( self ) {
        self.myType = self.domain.getIsStateFromIpUIConfig() ? self.domain.ipType : self.domain.inspectDetails.ipTypeObj;
        let tcode = self.myType.typeCode;
        let typeRev = self.myType.typeRev;
        let params = {
            "loginId":      self.userData.loginId,
            "screenName":   'ipInspectIdent',
            "typeCode":     tcode,
            "typeRev": 		   typeRev,
            "businessUnit": self.userData.businessUnit
        };
        //var self = this;
        super.loadUILayout( params ).then( result =>{
            if ( result && angular.isString( result.layoutObject ) ) {
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    if ( uiLayoutObj.criticalView ) {
                        self.criticalView = uiLayoutObj.criticalView;
                    }
                    if ( uiLayoutObj.quantityView ) {
                        self.quantityView = uiLayoutObj.quantityView;
                    }
                    if ( uiLayoutObj.standardView ) {
                        self.standardView = uiLayoutObj.standardView;
                    }
                    if ( uiLayoutObj.partView ) {
                        self.partView = uiLayoutObj.partView;
                    }
                    if ( uiLayoutObj.adminDrawerView ) {
                        self.adminDrawerView = uiLayoutObj.adminDrawerView;
                    }
                } else {
                    self.defaultUiFields();
                }
            } else {
                self.defaultUiFields();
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
        } );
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
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "domain.inspectDetails.ipRec",
                "bindValue":      "ipsn",
            },
            {
                "id":                "inspStatus",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_STATUS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "inspStatus",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "iptype",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "iptype",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partNumber",
                "ngClickEventName":  "openPartFind",
                "ngChangeEventName": "valChanged"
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
                "id":                "commRefNum",
                "elementType":       "searchableinput",
                "displayLabelID":    "COMMODITY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "commRefNum",
                "ngClickEventName":  "openCommodityFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partGroup",
                "ngClickEventName":  "openPartGroupFind",
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "location",
                "elementType":       "input",
                "displayLabelID":    "LOCATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "location",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "factoryCode",
                "elementType":       "input",
                "displayLabelID":    "FACTORY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "factoryCode",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "warehouse",
                "elementType":       "input",
                "displayLabelID":    "WAREHOUSE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "warehouse",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "workOrder",
                "ngClickEventName":  "openWorkOrderFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "operationCode",
                "elementType":       "input",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "operationCode",
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "workCenter",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_CENTER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "workCenter",
                "ngClickEventName":  "openWorkCenterFind",
                "ngChangeEventName": "valChanged"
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
                "id":                "programCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "PROGRAM_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "programCode",
                "ngClickEventName":  "openProgramFind",
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "project",
                "elementType":       "searchableinput",
                "displayLabelID":    "PROJECT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "project",
                "ngClickEventName":  "openProjectFind",
                "ngChangeEventName": "valChanged"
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
                "displayLabelID":    "IP_TYPE",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "typeCode",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "hostOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "HOST_ORDER_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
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
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dateInsp",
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
                "drilldownClickEventName": "drilldownWorkSupervisor"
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
                "ngChangeEventName": "valChanged"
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
        $log.info( "enableDisableShowHideFields", self.myType );

        // set default readonly and change...
        Object.keys( self.lookUpUIElementById ).forEach( function ( key ) {
            let item = self.lookUpUIElementById[key];
            item.isReadOnly = false;
            item.ngChangeEventName = "valChanged";
        } );
        // special readonly
        self.lookUpUIElementById.ipsn.isReadOnly = true;
        self.lookUpUIElementById.typeCode.isReadOnly = true;

        // do conditional
        let elem;
        self.setConditionalAttributes( self, self.domain.inspectDetails.ipRec, self.lookUpUIElementById );

        if ( self.myType ) {
            // work supervisor
            elem = self.lookUpUIElementById.workSupervisor;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.workSupervisorValidate == 'D' ) {
                elem.isVisible = false;
            }
            if ( self.myType.workSupervisorValidate == 'V' ) {
                elem.isRequired = true;
            }
            elem.isReadOnly = self.myType.lockWorkSupervisorFld === 'T' ? true : false ;

            // partPlanner
            elem = self.lookUpUIElementById.partPlanner;
            elem.isVisible = true;
            if ( self.myType.plannerValidate == 'D' ) {
                elem.isVisible = false;
            }

            // manufacturing process ref
            elem = self.lookUpUIElementById.mfgProcessRef;
            elem.isVisible = true;
            if ( self.myType.manProcessRefValidate == 'D' ) {
                elem.isVisible = false;
            }

            if ( self.domain.inspectDetails.ipRec.workOrder && self.myType.defaultManProcRefToWo === 'T' ) {
                self.domain.inspectDetails.ipRec.mfgProcessRef = self.domain.inspectDetails.ipRec.workOrder;
            } else {
                self.domain.inspectDetails.ipRec.mfgProcessRef = self.domain.origDetails.ipRec.mfgProcessRef;
            }

            // part group
            elem = self.lookUpUIElementById.partGroup;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.partgroupValidate == 'D' ) {
                elem.isVisible = false;
            }
            if ( self.myType.partgroupValidate == 'V' ) {
                elem.isRequired = true;
            }

            // host order num
            elem = self.lookUpUIElementById.hostOrderNumber;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.hostOrderNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            // supplier part number
            elem = self.lookUpUIElementById.supplierPartNumber;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.supplierPartNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            //manufacturing part number
            elem = self.lookUpUIElementById.mfgPartNumber;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.manPartNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            //fracas
            elem = self.lookUpUIElementById.fracasIdentifier;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.fracasIdValidate == 'D' ) {
                elem.isVisible = false;
            }

            //product group
            elem = self.lookUpUIElementById.productGroup;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.productGroupValidate == 'D' ) {
                elem.isVisible = false;
            }

            //product sub group
            elem = self.lookUpUIElementById.productSubgroup;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.productSubGroupValidate == 'D' ) {
                elem.isVisible = false;
            }

            //sales order
            elem = self.lookUpUIElementById.salesOrderNumber;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.salesOrdNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            //sales order line
            elem = self.lookUpUIElementById.salesOrderLineNumber;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.salesOrdLineNumValidate == 'D' ) {
                elem.isVisible = false;
            }

            //commodity code ref
            elem = self.lookUpUIElementById.commRefNum;
            elem.isVisible = true;
            elem.isRequired = false;
            if ( self.myType.commCodeValidate == 'D' ) {
                elem.isVisible = false;
            }

            // r nmbr validate

            // sn validate

            // disable if sfe
            if ( this.domain.locus === 'SFE' ) {
                self.lookUpUIElementById.ipsn.isReadOnly = true;
                self.lookUpUIElementById.partDesc.isReadOnly = true;
                self.lookUpUIElementById.partRevision.isReadOnly = true;
                self.lookUpUIElementById.operationCode.isReadOnly = true;
                self.lookUpUIElementById.currentOperDesc.isReadOnly = true;
                self.lookUpUIElementById.customerNumber.isReadOnly = true;
                self.lookUpUIElementById.lotQty.isReadOnly = true;
                self.lookUpUIElementById.startedBy.isReadOnly = true;
                self.lookUpUIElementById.dueDate.isReadOnly = true;
                self.lookUpUIElementById.orderDate.isReadOnly = true;
                self.lookUpUIElementById.iptype.isReadOnly = true;
                self.lookUpUIElementById.inspStatus.isReadOnly = true;
                self.lookUpUIElementById.stepOrder.isReadOnly = true;
                self.lookUpUIElementById.stepOrderSub.isReadOnly = true;
            }

            //
            if ( self.domain.IPAccess !== 'E' || self.domain.inspectDetails.ipRec.inspStatus !== 'S' ) {
                self.setScreenViewOnly();
            }
        }
    }

    initUISortingOptions () {
        $log.info( "initUISortingOptions" );
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#ipInspectIdentParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#ipInspectIdentParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.criticalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            },
            "update": function ( e, ui ) {
                if ( !ui.item.sortable.received &&
                    ui.item.sortable.source[0] !== ui.item.sortable.droptarget[0] &&
                    ui.item.sortable.model.isRequired ) {
                    ui.item.sortable.cancel();
                }
            }
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( this.userData.isWebAdmin == false ) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
        }
    }

    saveConfiguration () {
        let tCode = this.domain.ipType.typeCode;
        let typeRev = this.domain.ipType.typeRev;
        let criticalView = this.getViewWithoutDataSources( this.criticalView );
        let adminDrawerView = this.getViewWithoutDataSources( this.adminDrawerView );

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     tCode,
 			"typeRev": 		   typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element( '#warningMess' ).modal( 'show' );
            }
        } );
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
        angular.element( '#partNumberQuery' ).modal( 'show' );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.domain.inspectDetails.ipRec.partNumber = rowData[0].partNumber;
        this.domain.inspectDetails.ipRec.partDesc = rowData[0].partDesc;
        this.domain.inspectDetails.ipRec.partRevision = rowData[0].partRevision;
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
        this.inspectionIdentProcessCodeGridConfig = this.getInspectionIdentProcessCodeConfig();
        if(this.domain.inspectDetails && this.domain.inspectDetails.processCodeRel){
            this.inspectionIdentProcessCodeGridData = this.domain.inspectDetails.processCodeRel;
        }else{
            this.inspectionIdentProcessCodeGridData = [];
        }
    }

    getInspectionIdentProcessCodeConfig () {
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
        if(this.domain.inspectDetails && this.domain.inspectDetails.serialList){
            this.inspectionIdentSerialGridData = this.domain.inspectDetails.serialList;
        }else{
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
}

export default IpInspectIdentController;
