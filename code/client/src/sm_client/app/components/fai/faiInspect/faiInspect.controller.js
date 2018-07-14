'use strict';
import $log from 'hlog';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openStandardTextFindForm } from '../../common/standardTextFindForm/standardTextFindForm.controller';

import FaiController from '../fai.controller';

class FaiInspectController extends FaiController {
    constructor ( faiInspectService, dataService, $state, faidomain, $stateParams, $q, $scope, $timeout ) {
        super( 'faiInspect', dataService, faidomain, faiInspectService, $state, $stateParams, $q, $scope, $timeout );

        this.$stateParams = $stateParams;

        if ( this.domain.isNewRecord ) {
            this.userCanEdit = this.domain.userCanEdit;
        } else {
            this.userCanEdit = this.domain.getUserCanEdit();
        }
        this.userViewOnly = !this.userCanEdit;

        this.turnOffPartRev = this.domain.ipSetup.ignorePartRev == 'T' ? true : false;
        this.turnOffComplete = this.domain.ipPwadmin.allowCheckFaiRecComplete != 'T' ? true : false;

        this.setSelections();

        this.activate();

        var self = this;
        $scope.$on( 'FAI_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        } );

        $scope.$on( 'FAI_NEW_RECORD', function () {
            self.newRecord( self );
        } );

        $scope.$on( 'FAI_SAVE_RECORD', function () {
            self.saveRecord( self );
        } );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "faiInspect tip:logout", event );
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
        if ( this.domain.isNewRecord ) {
            this.newRecord( this );
        } else {
            this.initAttachmentBars();
            if ( this.domain.currentRecord.faiScopeMtsn && this.domain.currentRecord.faiScopeMtsn > 0 && !this.domain.currentRecord.faiScope ) {
                let params = {};
                params.moduleType = "IP";
                params.rStatus = "A";
                params.mtsn = this.domain.currentRecord.faiScopeMtsn;
                params.businessUnit = this.domain.currentRecord.businessUnit;

                let self = this;
                this.service.getMemoText( params ).then( data => {
                    $log.info( "getMemoText: ", data );
                    if ( data.message ) {
                        if ( self.vari[0][data.message] ) {
                            self.warningMessage = self.vari[0][data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        self.domain.currentRecord.faiScope = data.text;
                        self.domain.selectedRow.faiScope = data.text;
                    }
                } );
            }
            this.loadUILayout( this );
        }
    }

    newRecord ( self ) {
        self.domain.setCurrentRecordToNew();
        self.setSelections();
        self.initAttachmentBars();
        self.loadUILayout( self );
    }

    initAttachmentBars () {
        this.faiScopeAttachSettings = {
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

        this.setupAttachBars( this.faiScopeAttachSettings );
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
                "id":             "dateModified",
                "elementType":    "date",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "dateModified"
            },
            {
                "id":             "whoModified",
                "elementType":    "input",
                "displayLabelID": "REVISED_BY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "whoModified"
            },
            {
                "id":             "revision",
                "elementType":    "number",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "revision"
            },
            {
                "id":                "partNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "partNumber",
                "ngClickEventName":  "openPartFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.turnOffPartRev,
                "isRequired":        !this.turnOffPartRev && this.userCanEdit,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "partRevision",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.isNewRecord,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "workOrder",
                "ngClickEventName":  "openWorkOrderFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "operationCode",
                "ngClickEventName":  "openOperationFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "factoryCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "FACTORY_CODE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.isNewRecord,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "factoryCode",
                "ngClickEventName":  "openFactoryFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "firstDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_FAI",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "firstDate",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "PART_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "partType",
                "dropdownselection": "partTypeChoice",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":             "reviewDate",
                "elementType":    "date",
                "displayLabelID": "DATE_REVIEW",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "reviewDate"
            },
            {
                "id":             "reviewedBy",
                "elementType":    "input",
                "displayLabelID": "REVIEWED_BY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "reviewedBy"
            },
            {
                "id":               "review",
                "elementType":      "button",
                "displayLabelID":   "REVIEW",
                "isVisible":        this.userCanEdit,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "ngClickEventName": "doReview"
            },
            {
                "id":                "faiType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "FAI_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "faiType",
                "dropdownselection": "faiTypeChoice",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "reason",
                "elementType":       "input",
                "displayLabelID":    "PARTIAL_REASON",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "reason",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "faiComplete",
                "elementType":       "uicheckbox",
                "displayLabelID":    "FIRST_ARTICLE_INSPECTION_COMPLETE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.turnOffComplete,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "faiComplete",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "completedBy",
                "elementType":       "searchableinput",
                "displayLabelID":    "COMPLETED_BY",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "completedBy",
                "ngClickEventName":  "openLoginFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "dateCompleted",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "dateCompleted",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "hardCopy",
                "elementType":       "uicheckbox",
                "displayLabelID":    "HARD_COPY_PRINTOUT_ON_FILE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "hardCopy",
                "ngChangeEventName": "valChanged"
            }
        ];

        this.eventView = [
            {
                "id":                "designChange",
                "elementType":       "uicheckbox",
                "displayLabelID":    "DESIGN_CHANGE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "designChange",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "configEffectiveDate",
                "elementType":       "date",
                "displayLabelID":    "CONF_EFFECTIVE_DATE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "configEffectiveDate",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "productionLapse",
                "elementType":       "uicheckbox",
                "displayLabelID":    "PRODUCTION_LAPSE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "productionLapse",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "naturalManMadeEvent",
                "elementType":       "uicheckbox",
                "displayLabelID":    "NATURAL_MAN_MADE_EVENT",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "naturalManMadeEvent",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "toolingMaterials",
                "elementType":       "uicheckbox",
                "displayLabelID":    "TOOLING_MATERIALS",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "toolingMaterials",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "faiOther",
                "elementType":       "input",
                "displayLabelID":    "OTHER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "faiOther",
                "maxlength":         "255",
                "ngChangeEventName": "valChanged"
            }
        ];

        this.mfgView = [
            {
                "id":                "mfgSources",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_SOURCES",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "mfgSources",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "mfgProcesses",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_PROCESSES",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "mfgProcesses",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "mfgInspMethods",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_INSPECTION_METHODS",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "mfgInspMethods",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "mfgLocation",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_LOCATION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "mfgLocation",
                "ngChangeEventName": "valChanged"
            }
        ];

        this.customerView = [
            {
                "id":                "customerApprovalReq",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_APPROVAL_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "customerApprovalReq",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "customerEngEval",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_ENGINEERING_EVALUATION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "customerEngEval",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "customerOversightReq",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_OVERSIGHT_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "customerOversightReq",
                "ngChangeEventName": "valChanged"
            }
        ];

        this.standardView = [
            {
                "id":                      "faiScope",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "SCOPE_FAI",
                "isVisible":               true,
                "isReadOnly":              this.userViewOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.currentRecord",
                "bindValue":               "faiScope",
                "zoomMemoEventName":       "openZoomMemo",
                "attachmentSettingsName":  "faiScopeAttachSettings",
                "attachmentSaveEventName": "saveFaiScopeAttachments",
                "ngChangeEventName":       "valChanged"
            },
            {
                "id":               "stdRemark",
                "elementType":      "button",
                "displayLabelID":   "STANDARD_REMARKS",
                "isVisible":        this.userCanEdit,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "ngClickEventName": "openStandardTextFind"
            },
            {
                "id":                "faiOrgCode",
                "elementType":       "input",
                "displayLabelID":    "FAI_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "faiOrgCode",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "poNumber",
                "elementType":       "input",
                "displayLabelID":    "PO_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "poNumber",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "ipsn"
            },
            {
                "id":             "businessUnit",
                "elementType":    "input",
                "displayLabelID": "BUSINESS_UNIT",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "businessUnit"
            }
        ];
    }

    setSelections () {
        this.domain.currentRecord.partTypeChoice = [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ];
        this.domain.currentRecord.faiTypeChoice = [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ];
    }

    changeSelectedRow () {
        this.domain.setCurrentRecordFromSelected();
        this.setSelections();
        this.faiScopeAttachSettings.attachmentGrp = this.domain.currentRecord.faiScopeAttachGrp;
        this.loadUILayout( this );
    }

    saveFaiScopeAttachments ( attachmentGrp ) {
        $log.info( "saveFaiScopeAttachments: ", attachmentGrp );
        this.domain.currentRecord.faiScopeAttachmentGrp = attachmentGrp;
        this.domain.currentRecord.isFaiAttachmentRevised = 'T';
    }

    assignViewDataSources ( criticalView, eventView, mfgView, customerView, standardView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( eventView );
        this.assignUILayoutDataSources( mfgView );
        this.assignUILayoutDataSources( customerView );
    }

    valChanged () {
        this.domain.setCurrentModified();
    }

    saveRecord ( self ) {
        $log.info( "saveRecord" );
    }

    validateRecord ( self ) {
        $log.info( "validateRecord" );
    }

    doReview () {
        $log.info( "doReview" );
    }

    openStandardRemarks () {
        $log.info( "openStandardRemarks" );
    }

    openPartFind () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm ( this, true );
    }
    partNumberFindFormGridClickOK ( selectedRows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.partNumber != selectedRows[0].partNumber ) {
            this.valChanged();
        }
        this.domain.currentRecord.partNumber = selectedRows[0].partNumber;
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
        if ( this.domain.currentRecord.workOrder != selectRow.workOrder ) {
            this.valChanged();
        }
        this.domain.currentRecord.workOrder = selectRow.workOrder;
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
        if ( this.domain.currentRecord.operationCode != selectRow.operationCode ) {
            this.valChanged();
        }
        this.domain.currentRecord.operationCode = selectRow.operationCode;
    }

    openFactoryFind () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this, "IP" );
    }
    factoryFindFormGridClickOK ( selectedRows ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.factoryCode != selectedRows[0].factoryCode ) {
            this.valChanged();
        }
        this.domain.currentRecord.factoryCode = selectedRows[0].factoryCode;
    }
    factoryFindFormClickCancel () {
        angular.element( '#factoryQuery' ).modal( 'hide' );
    }

    openLoginFind () {
        angular.element( '#loginIdQuery' ).modal( 'show' );
        openLoginIdFindForm( this );
    }
    loginIdFindFormGridClickOK ( selectedRows ) {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.completedBy != selectedRows[0].loginId ) {
            this.valChanged();
        }
        this.domain.currentRecord.completedBy = selectedRows[0].loginId;
    }

    openStandardTextFind () {
        angular.element( '#standardTextQuery' ).modal( 'show' );
        let busUnit;
        if ( this.domain.isNewRecord ) {
            busUnit = this.userData.businessUnit;
        } else {
            busUnit = this.domain.currentRecord.businessUnit;
        }
        openStandardTextFindForm( this, busUnit, "appliesToIpFaiScope" );
    }
    standardTextFindFormGridClickOK ( memo ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.faiScope ) {
            this.domain.currentRecord.faiScope = this.domain.currentRecord.faiScope + "\n" + memo;
        } else {
            this.domain.currentRecord.faiScope = memo;
        }
        this.valChanged();
    }

    openZoomMemo ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default FaiInspectController;