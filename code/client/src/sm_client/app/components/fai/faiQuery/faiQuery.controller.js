'use strict';
import $log from 'hlog';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';

import FaiController from '../fai.controller';

class FaiQueryController extends FaiController {
    constructor ( faiQueryService, dataService, $state, faidomain, $stateParams, $q, $scope, $timeout ) {
        super( 'faiQuery', dataService, faidomain, faiQueryService, $state, $stateParams, $q, $scope, $timeout );
        this.$stateParams = $stateParams;
        $log.info( "FaiQuery Constructor" );

        if ( this.userData.menuAccessMap.SFEfrmIpFirstReceipt827.accessType == 'E' ||
             this.userData.menuAccessMap.IPfrmIpFirstReceipt121.accessType == 'E' ) {
            this.domain.userCanEdit = true;
        } else {
            this.domain.userCanEdit = false;
        }
        this.domain.userViewOnly = !this.userCanEdit;
        this.domain.recAreActive = false;

        this.queryData = {};

        this.loginField = "";

        this.initQueryData();

        this.activate();

        var self = this;
        this.service.getIpSetup().then( data => {
            $log.info( "getIpSetup: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.ipSetup = data.ipSetup;
            }
        } );

        this.service.getIpPwAdmin().then( data => {
            $log.info( "getIpPwAdmin: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.ipPwadmin = data.ipPwadmin;
            }
        } );

        this.service.getIpTypeList().then( data => {
            $log.info( "getIpTypeList: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.ipTypes = data.types;
                self.domain.processTypesForFAI();
            }
        } );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "faiQuery tip:logout", event );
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
    }

    activate () {
        this.loadUILayout( this );
    }

    loadUILayout ( self ) {
        self.defaultUiFields();
        let combinedArrayOfAllSection = [ self.criticalView, self.eventView, self.mfgView, self.customerView, self.standardView ];
        self.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
        self.assignViewDataSources( self.criticalView, self.eventView, self.mfgView, self.customerView, self.standardView );
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "queryData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openPartFind"
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "partRevision"
            },
            {
                "id":               "workOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "queryData",
                "bindValue":        "workOrder",
                "ngClickEventName": "openWorkOrderFind"
            },
            {
                "id":               "operationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "queryData",
                "bindValue":        "operationCode",
                "ngClickEventName": "openOperationFind"
            },
            {
                "id":               "factoryCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "FACTORY_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "queryData",
                "bindValue":        "factoryCode",
                "ngClickEventName": "openFactoryFind"
            },
            {
                "id":             "firstDate",
                "elementType":    "date",
                "displayLabelID": "DATE_FAI",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "firstDate"
            },
            {
                "id":                "partType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "PART_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "queryData",
                "bindValue":         "partType",
                "dropdownselection": "partTypeChoice"
            },
            {
                "id":             "reviewDate",
                "elementType":    "date",
                "displayLabelID": "DATE_REVIEW",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "reviewDate"
            },
            {
                "id":               "reviewedBy",
                "elementType":      "searchableinput",
                "displayLabelID":   "REVIEWED_BY",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "queryData",
                "bindValue":        "reviewedBy",
                "ngClickEventName": "openLoginFind"
            },
            {
                "id":                "faiType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "FAI_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "queryData",
                "bindValue":         "faiType",
                "dropdownselection": "faiTypeChoice"
            },
            {
                "id":             "faiComplete",
                "elementType":    "uicheckbox",
                "displayLabelID": "FIRST_ARTICLE_INSPECTION_COMPLETE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "faiComplete"
            },
            {
                "id":             "hardCopy",
                "elementType":    "uicheckbox",
                "displayLabelID": "HARD_COPY_PRINTOUT_ON_FILE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "hardCopy"
            }
        ];

        this.eventView = [
            {
                "id":             "designChange",
                "elementType":    "uicheckbox",
                "displayLabelID": "DESIGN_CHANGE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "designChange"
            },
            {
                "id":             "configEffectiveDate",
                "elementType":    "date",
                "displayLabelID": "CONF_EFFECTIVE_DATE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "configEffectiveDate"
            },
            {
                "id":             "productionLapse",
                "elementType":    "uicheckbox",
                "displayLabelID": "PRODUCTION_LAPSE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "productionLapse"
            },
            {
                "id":             "naturalManMadeEvent",
                "elementType":    "uicheckbox",
                "displayLabelID": "NATURAL_MAN_MADE_EVENT",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "naturalManMadeEvent"
            },
            {
                "id":             "toolingMaterials",
                "elementType":    "uicheckbox",
                "displayLabelID": "TOOLING_MATERIALS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "toolingMaterials"
            },
            {
                "id":             "faiOther",
                "elementType":    "input",
                "displayLabelID": "OTHER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "faiOther",
                "maxlength":      "255"
            }
        ];

        this.mfgView = [
            {
                "id":             "mfgSources",
                "elementType":    "uicheckbox",
                "displayLabelID": "MANUFACTURING_SOURCES",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "mfgSources"
            },
            {
                "id":             "mfgProcesses",
                "elementType":    "uicheckbox",
                "displayLabelID": "MANUFACTURING_PROCESSES",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "mfgProcesses"
            },
            {
                "id":             "mfgInspMethods",
                "elementType":    "uicheckbox",
                "displayLabelID": "MANUFACTURING_INSPECTION_METHODS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "mfgInspMethods"
            },
            {
                "id":             "mfgLocation",
                "elementType":    "uicheckbox",
                "displayLabelID": "MANUFACTURING_LOCATION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "mfgLocation"
            }
        ];

        this.customerView = [
            {
                "id":             "customerApprovalReq",
                "elementType":    "uicheckbox",
                "displayLabelID": "CUSTOMER_APPROVAL_REQUIRED",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "customerApprovalReq"
            },
            {
                "id":             "customerEngEval",
                "elementType":    "uicheckbox",
                "displayLabelID": "CUSTOMER_ENGINEERING_EVALUATION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "customerEngEval"
            },
            {
                "id":             "customerOversightReq",
                "elementType":    "uicheckbox",
                "displayLabelID": "CUSTOMER_OVERSIGHT_REQUIRED",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "customerOversightReq"
            }
        ];

        this.standardView = [
            {
                "id":             "faiOrgCode",
                "elementType":    "input",
                "displayLabelID": "FAI_SUPPLIER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "faiOrgCode"
            },
            {
                "id":             "poNumber",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "poNumber"
            },
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "ipsn"
            },
            {
                "id":               "completedBy",
                "elementType":      "searchableinput",
                "displayLabelID":   "COMPLETED_BY",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "queryData",
                "bindValue":        "completedBy",
                "ngClickEventName": "openLoginFind2"
            },
            {
                "id":             "dateCompleted",
                "elementType":    "date",
                "displayLabelID": "DATE_COMPLETED",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "queryData",
                "bindValue":      "dateCompleted"
            }
        ];
    }

    runFaiQuery () {
        // build params
        let params = {};
        params.partNumber = this.queryData.partNumber;
        params.partRevision = this.queryData.partRevision;
        params.workOrder = this.queryData.workOrder;
        params.operationCode = this.queryData.operationCode;
        params.factoryCode = this.queryData.factoryCode;
        params.firstDate = this.dateToFrmtDate( this.queryData.firstDate );
        params.reviewDate = this.dateToFrmtDate( this.queryData.reviewDate );
        params.reviewedBy = this.queryData.reviewedBy;
        params.faiType = this.queryData.faiType;
        params.faiComplete = this.queryData.faiComplete;
        params.hardCopy = this.queryData.hardCopy;
        params.designChange = this.queryData.designChange;
        params.configEffectiveDate = this.dateToFrmtDate( this.queryData.configEffectiveDate );
        params.productionLapse = this.queryData.productionLapse;
        params.naturalManMadeEvent = this.queryData.naturalManMadeEvent;
        params.toolingMaterials = this.queryData.toolingMaterials;
        params.mfgSources = this.queryData.mfgSources;
        params.mfgInspMethods = this.queryData.mfgInspMethods;
        params.mfgProcesses = this.queryData.mfgProcesses;
        params.mfgLocation = this.queryData.mfgLocation;
        params.customerApprovalReq = this.queryData.customerApprovalReq;
        params.customerEngEval = this.queryData.customerEngEval;
        params.customerOversightReq = this.queryData.customerOversightReq;
        params.faiOrgCode = this.queryData.faiOrgCode;
        params.poNumber = this.queryData.poNumber;
        params.ipsn = this.queryData.ipsn;
        params.completedBy = this.queryData.completedBy;
        params.dateCompleted = this.dateToFrmtDate( this.queryData.dateCompleted );
        if ( !this.selectActive ) {
            params.rStatus = "I";
        }
        // execute/store/goto list
        var self = this;
        this.service.queryFai( params ).then( data => {
            $log.info( "queryFai: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.faiListData = data.faiList;
                self.domain.recAreActive = self.selectActive;
                self.$state.go( 'app.fai.failist' );
            }
        } );
    }

    assignViewDataSources ( criticalView, eventView, mfgView, customerView, standardView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( eventView );
        this.assignUILayoutDataSources( mfgView );
        this.assignUILayoutDataSources( customerView );
    }

    initQueryData () {
        this.queryData = {
            "partTypeChoice": [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ],
            "faiTypeChoice":  [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ]
        };
        this.selectActive = true;
    }

    clearFaiQuery () {
        $log.info( "clearFaiQuery" );
        this.initQueryData();
        this.loadUILayout( this );
    }

    openPartFind () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm ( this, true );
    }
    partNumberFindFormGridClickOK ( selectedRows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.queryData.partNumber = selectedRows[0].partNumber;
    }
    partNumberFindFormClickCancel () {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openWorkOrderFind () {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this, traceMethod, forcedPartNumber );
    }
    selectWorkOrderFind ( selectRow ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        this.queryData.workOrder = selectRow.workOrder;
    }
    workOrderFindFormClickCancel () {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
    }

    openOperationFind () {
        let findFormParams = {};
        findFormParams.appliesTo = [ "APPLIES_TO_IP" ];
        angular.element( '#OperationFind' ).modal( 'show' );
        openOperationFindForm( this, findFormParams );
    }
    selectOperationFind ( selectRow ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        this.queryData.operationCode = selectRow.operationCode;
    }

    openFactoryFind () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this, "IP" );
    }
    factoryFindFormGridClickOK ( selectedRows ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.queryData.factoryCode = selectedRows[0].factoryCode;
    }
    factoryFindFormClickCancel () {
        angular.element( '#factoryQuery' ).modal( 'hide' );
    }

    openLoginFind () {
        this.loginField = "reviewedBy";
        angular.element( '#loginIdQuery' ).modal( 'show' );
        openLoginIdFindForm( this );
    }
    openLoginFind2 () {
        this.loginField = "completedBy";
        angular.element( '#loginIdQuery' ).modal( 'show' );
        openLoginIdFindForm( this );
    }
    loginIdFindFormGridClickOK ( selectedRows ) {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
        this.queryData[this.loginField] = selectedRows[0].loginId;
    }
}

export default FaiQueryController;