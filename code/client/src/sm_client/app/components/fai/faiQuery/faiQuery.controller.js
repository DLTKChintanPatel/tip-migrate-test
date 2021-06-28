// LINT_TAG D8876829BF5A2C197B8C8B88305AAC392ED4D0B86E384030E64E7A71B0DFB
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

        if (!this.$state.previousState.name.includes("app.shopfloorexecution.sfelist")) {
            if (this.userData.menuAccessMap.IPfrmIpFirstReceipt121 && this.userData.menuAccessMap.IPfrmIpFirstReceipt121.accessType == 'E') {
                this.domain.userCanEdit = true;
            } else {
                this.domain.userCanEdit = false;
            }
        }

        if (this.$state.previousState.name.includes("app.shopfloorexecution.sfelist")) {
            if (this.userData.menuAccessMap.SFEfrmIpFirstReceipt827 && this.userData.menuAccessMap.SFEfrmIpFirstReceipt827.accessType == 'E') {
                this.domain.userCanEdit = true;
            } else {
                this.domain.userCanEdit = false;
            }
        }

        this.domain.userViewOnly = !this.domain.userCanEdit;
        this.domain.recAreActive = false;

        this.loginField = "";

        if ( !this.domain.queryData ) {
            this.initQueryData();
        }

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

    checkBoxToggled(e) {
        $log.info(e);
        if (e.value == undefined) {
            /**
             * Return - in this case, else we get into a loop
             *  and go out of stack.
             */
            return;
        }
        if (e.previousValue) {
            /** Handles the case when the previous value is true */
            $("#" + e.element.context.id).dxCheckBox({
                "value": false
            });
        } else {
            if (e.previousValue === false) {
                /** Handles the case when the previous value is defined and is false */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": undefined
                });
            } else {
                /** Handles the case when the previous value is undefined */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": true
                });
            }
        }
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
                "dataSourceName":   "domain.queryData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openPartFind",
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.queryData",
                "maxlength":      20,
                "bindValue":      "partRevision",
                "helpdoc_key":    "PART_REVISION"
            },
            {
                "id":               "workOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "domain.queryData",
                "bindValue":        "workOrder",
                "ngClickEventName": "openWorkOrderFind",
                "helpdoc_key":      "WORK_ORDER"
            },
            {
                "id":               "operationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "domain.queryData",
                "bindValue":        "operationCode",
                "ngClickEventName": "openOperationFind",
                "helpdoc_key":      "OPERATION_CODE"
            },
            {
                "id":               "factoryCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "FACTORY_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "domain.queryData",
                "bindValue":        "factoryCode",
                "ngClickEventName": "openFactoryFind",
                "helpdoc_key":      "FACTORY_CODE"
            },
            {
                "id":             "firstDate",
                "elementType":    "date",
                "displayLabelID": "DATE_FAI",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.queryData",
                "bindValue":      "firstDate",
                "max":            "9999-12-31",
                "helpdoc_key":    "DATE_FIRST_ARTICLE"
            },
            {
                "id":                "partType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "PART_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "partType",
                "dropdownselection": "partTypeChoice",
                "helpdoc_key":       "PART_TYPE"
            },
            {
                "id":             "reviewDate",
                "elementType":    "date",
                "displayLabelID": "DATE_REVIEW",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.queryData",
                "bindValue":      "reviewDate",
                "max":            "9999-12-31",
                "helpdoc_key":    "REVIEW_DATE"
            },
            {
                "id":               "reviewedBy",
                "elementType":      "mixedcasesearchableinput",
                "displayLabelID":   "REVIEWED_BY",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "domain.queryData",
                "bindValue":        "reviewedBy",
                "ngClickEventName": "openLoginFind",
                "helpdoc_key":      "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                "faiType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "FAI_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "faiType",
                "dropdownselection": "faiTypeChoice",
                "helpdoc_key":       "FAI_TYPE"
            },
            {
                "id":                "faiComplete",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "FIRST_ARTICLE_INSPECTION_COMPLETE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "faiComplete",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "FAI_COMPLETE"
            },
            {
                "id":                "hardCopy",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "HARD_COPY_PRINTOUT_ON_FILE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "hardCopy",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "HARD_COPY_ON_FILE"
            }
        ];

        this.eventView = [
            {
                "id":                "designChange",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "DESIGN_CHANGE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "designChange",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "DESIGN_CHANGE"
            },
            {
                "id":             "configEffectiveDate",
                "elementType":    "date",
                "displayLabelID": "CONF_EFFECTIVE_DATE",
                "IsVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.queryData",
                "bindValue":      "configEffectiveDate",
                // "ngChangeEventName":  "checkBoxToggled"
            },
            {
                "id":                "productionLapse",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "PRODUCTION_LAPSE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "productionLapse",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "PRODUCTION_LAPSE"
            },
            {
                "id":                "naturalManMadeEvent",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "NATURAL_MAN_MADE_EVENT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "naturalManMadeEvent",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "NATURAL_MAN_MADE_EVENT"
            },
            {
                "id":                "toolingMaterials",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "TOOLING_MATERIALS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "toolingMaterials",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       'TOOLING_MATERIALS'
            },
            {
                "id":             "faiOther",
                "elementType":    "mixedcaseinput",
                "displayLabelID": "OTHER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.queryData",
                "bindValue":      "faiOther",
                "maxlength":      "255",
                // "ngChangeEventName":  "checkBoxToggled",
                "helpdoc_key":    "OTHER"
            }
        ];

        this.mfgView = [
            {
                "id":                "mfgSources",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "MANUFACTURING_SOURCES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "mfgSources",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "MANUFACTURING_SOURCES"
            },
            {
                "id":                "mfgProcesses",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "MANUFACTURING_PROCESSES",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "mfgProcesses",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "MANUFACTURING_PROCESSES"
            },
            {
                "id":                "mfgInspMethods",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "MANUFACTURING_INSPECTION_METHODS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "mfgInspMethods",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "MANUFACTURING_INSPECTION_METHODS"
            },
            {
                "id":                "mfgLocation",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "MANUFACTURING_LOCATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "mfgLocation",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "MANUFACTURING_LOCATION"
            }
        ];

        this.customerView = [
            {
                "id":                "customerApprovalReq",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "CUSTOMER_APPROVAL_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "customerApprovalReq",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "CUSTOMER_APPROVAL_REQUIRED"
            },
            {
                "id":                "customerEngEval",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "CUSTOMER_ENGINEERING_EVALUATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "customerEngEval",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "CUSTOMER_ENGINEERING_EVALUATION"
            },
            {
                "id":                "customerOversightReq",
                "elementType":       "uiquerycheckbox",
                "displayLabelID":    "CUSTOMER_OVERSIGHT_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.queryData",
                "bindValue":         "customerOversightReq",
                "ngChangeEventName": "checkBoxToggled",
                "helpdoc_key":       "CUSTOMER_OVERSIGHT_REQUIRED"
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
                "dataSourceName": "domain.queryData",
                "bindValue":      "faiOrgCode",
                "helpdoc_key":    "FAI_SUPPLIER_CODE"
            },
            {
                "id":             "poNumber",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.queryData",
                "bindValue":      "poNumber",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.queryData",
                "bindValue":      "ipsn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            },
            {
                "id":               "completedBy",
                "elementType":      "mixedcasesearchableinput",
                "displayLabelID":   "COMPLETED_BY",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "domain.queryData",
                "bindValue":        "completedBy",
                "ngClickEventName": "openLoginFind2",
                "helpdoc_key":      "COMPLETED_BY"
            },
            {
                "id":             "dateCompleted",
                "elementType":    "date",
                "displayLabelID": "DATE_COMPLETED",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.queryData",
                "bindValue":      "dateCompleted",
                "max":            "9999-12-31",
                "helpdoc_key":    "DATE_COMPLETED"
            }
        ];
    }

    selectTForAny(state) {
        return state ? 'T' : state == false ? 'F' : null;
    }

    runFaiQuery () {
        // build params
        let params = {};
        params.partNumber = this.domain.queryData.partNumber;
        params.partRevision = this.domain.queryData.partRevision;
        params.workOrder = this.domain.queryData.workOrder;
        params.operationCode = this.domain.queryData.operationCode;
        params.factoryCode = this.domain.queryData.factoryCode;
        params.firstDate = this.dateToFrmtDateDetailed(this.domain.queryData.firstDate);
        params.reviewDate = this.dateToFrmtDateDetailed(this.domain.queryData.reviewDate);
        params.reviewedBy = this.domain.queryData.reviewedBy;
        params.partType = this.domain.queryData.partType;
        params.faiType = this.domain.queryData.faiType;
        params.faiComplete = this.selectTForAny(this.domain.queryData.faiComplete);
        params.hardCopy = this.selectTForAny(this.domain.queryData.hardCopy);
        params.designChange = this.selectTForAny(this.domain.queryData.designChange);
        params.configEffectiveDate = this.dateToFrmtDateDetailed( this.domain.queryData.configEffectiveDate );
        params.productionLapse = this.selectTForAny(this.domain.queryData.productionLapse);
        params.naturalManMadeEvent = this.selectTForAny(this.domain.queryData.naturalManMadeEvent);
        params.toolingMaterials = this.selectTForAny(this.domain.queryData.toolingMaterials);
        params.mfgSources = this.selectTForAny(this.domain.queryData.mfgSources);
        params.mfgInspMethods = this.selectTForAny(this.domain.queryData.mfgInspMethods);
        params.mfgProcesses = this.selectTForAny(this.domain.queryData.mfgProcesses);
        params.mfgLocation = this.selectTForAny(this.domain.queryData.mfgLocation);
        params.customerApprovalReq = this.selectTForAny(this.domain.queryData.customerApprovalReq);
        params.customerEngEval = this.selectTForAny(this.domain.queryData.customerEngEval);
        params.customerOversightReq = this.selectTForAny(this.domain.queryData.customerOversightReq);
        params.faiOrgCode = this.domain.queryData.faiOrgCode;
        params.faiOther = this.domain.queryData.faiOther;
        params.poNumber = this.domain.queryData.poNumber;
        params.ipsn = this.domain.queryData.ipsn;
        params.completedBy = this.domain.queryData.completedBy;
        params.dateCompleted = this.dateToFrmtDateDetailed( this.domain.queryData.dateCompleted );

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
                self.domain.selectedRow = null;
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
        this.domain.queryData = {
            "partTypeChoice": [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ],
            "faiTypeChoice":  [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ]
        };
    }

    clearFaiQuery () {
        $log.info( "clearFaiQuery" );
        this.initQueryData();
        this.loadUILayout( this );
    }

    openPartFind () {
        openPartNumberFindForm ( this, true );
    }
    partNumberFindFormGridClickOK ( selectedRows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.domain.queryData.partNumber = selectedRows[0].partNumber;
    }
    partNumberFindFormClickCancel () {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openWorkOrderFind () {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this, null, null );
        //DDD: was "traceMethod" in place of null. Idk Why?
    }
    selectWorkOrderFind ( selectRow ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        this.domain.queryData.workOrder = selectRow.workOrder;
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
        this.domain.queryData.operationCode = selectRow[0].operationCode;
    }

    openFactoryFind () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this, "IP" );
    }
    factoryFindFormGridClickOK ( selectedRows ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.domain.queryData.factoryCode = selectedRows[0].factoryCode;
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
        this.domain.queryData[this.loginField] = selectedRows[0].loginId;
    }
}

export default FaiQueryController;
