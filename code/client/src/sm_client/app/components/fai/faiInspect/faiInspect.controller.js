// LINT_TAG D06EF78B63ADE6766B02E3FBD259FCAACAA371BBFE4541381760147F2C5A6F2B
'use strict';
import $log from 'hlog';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openStandardTextFindForm } from '../../common/standardTextFindForm/standardTextFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

import FaiController from '../fai.controller';

class FaiInspectController extends FaiController {
    constructor ( faiInspectService, dataService, $state, faidomain, $stateParams, $q, $scope, $timeout ) {
        super( 'faiInspect', dataService, faidomain, faiInspectService, $state, $stateParams, $q, $scope, $timeout );

        this.timeout = $timeout;
        this.$stateParams = $stateParams;

        if ( this.domain.isNewRecord ) {
            this.userCanEdit = this.domain.userCanEdit;
        } else {
            this.userCanEdit = this.domain.getUserCanEdit();
        }
        this.userViewOnly = !this.userCanEdit && this.userData.businessUnit != this.domain.currentRecord.businessUnit;

        this.turnOffPartRev = this.domain.ipSetup.ignorePartRev == 'T' ? true : false;
        this.turnOffComplete = this.domain.ipPwadmin.allowCheckFaiRecComplete != 'T' ? true : false;

        this.opCodeRequired = this.domain.opCodeRequired;
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;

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
            this.changeSelectedRow();
            // this.getFaiScope();
            // this.loadUILayout( this );
        }
    }

    getFaiScope () {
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
    }

    newRecord ( self ) {
        self.domain.setCurrentRecordToNew();
        self.domain.currentRecord.businessUnit = self.userData.businessUnit;
        self.setSelections();
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        self.initAttachmentBars();
        self.loadUILayout( self );
    }

    initAttachmentBars () {
        this.faiScopeAttachSettings = {
            "isViewOnly":          !this.userCanEdit,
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
        if (!this.userCanEdit) {
            this.setScreenViewOnly();
        }
        self.defaultUiFields();
        let combinedArrayOfAllSection = [ self.criticalView, self.eventView, self.mfgView, self.customerView, self.standardView ];
        self.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
        self.assignViewDataSources( self.criticalView, self.eventView, self.mfgView, self.customerView, self.standardView );
        self.domain.allAttachmentBarSettings = self.getAllAttachmentBarSettings();
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.eventView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.mfgView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.customerView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [ self.criticalView, self.eventView, self.mfgView, self.customerView, self.standardView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "dateModified",
                "elementType":    "datetime",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":             "whoModified",
                "elementType":    "mixedcaseinput",
                "displayLabelID": "REVISED_BY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "whoModified",
                "helpdoc_key":    "REVISED_BY_OR_REVIEWED_BY"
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
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            },
            {
                "id":                "partNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "partNumber",
                "ngClickEventName":  "openPartFind",
                "ngChangeEventName": "valChanged",
                "ngBlurEventName":   "partBlurred",
                "helpdoc_key":       "PART_NUMBER"
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.turnOffPartRev || this.domain.userViewOnly,
                "isRequired":        !this.turnOffPartRev && this.userCanEdit,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "partRevision",
                "maxlength":         20,
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PART_REVISION"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.isNewRecord || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "workOrder",
                "ngClickEventName":  "openWorkOrderFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "WORK_ORDER"
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        this.opCodeRequired,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "operationCode",
                "ngClickEventName":  "openOperationFind",
                "ngChangeEventName": "valChanged",
                "maxlength":         "15",
                "helpdoc_key":       "OPERATION_CODE"
            },
            {
                "id":                "factoryCode",
                "elementType":       "searchableinput",
                // "elementType":       "searchableinput",
                "displayLabelID":    "FACTORY_CODE",
                "isVisible":         true,
                "isReadOnly":        true, //this.userViewOnly || this.domain.isNewRecord || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "factoryCode",
                "ngClickEventName":  "openFactoryFind",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "FACTORY_CODE"
            },
            {
                "id":                "firstDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_FAI",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "firstDate",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DATE_FIRST_ARTICLE"
            },
            {
                "id":                "partType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "PART_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "partType",
                "dropdownselection": "partTypeChoice",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PART_TYPE"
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
                "bindValue":      "reviewDate",
                "helpdoc_key":    "REVIEW_DATE"
            },
            {
                "id":             "reviewedBy",
                "elementType":    "mixedcaseinput",
                "displayLabelID": "REVIEWED_BY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.currentRecord",
                "bindValue":      "reviewedBy",
                "helpdoc_key":    "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":               "review",
                "elementType":      "button",
                "displayLabelID":   "REVIEW",
                "isVisible":        this.userCanEdit,
                "isDisabled":       this.noReview,
                "isRequired":       false,
                "drawRedBorder":    false,
                "ngClickEventName": "doReview",
                "helpdoc_key":      "REVIEW_BUTTON"
            },
            {
                "id":                "faiType",
                "elementType":       "dropdownOper",
                "displayLabelID":    "FAI_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "faiType",
                "dropdownselection": "faiTypeChoice",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "FAI_TYPE"
            },
            {
                "id":                "reason",
                "maxlength":         30,
                "elementType":       "input",
                "displayLabelID":    "PARTIAL_REASON",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "reason",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "REASON_FOR_PARTIAL_FAI"
            },
            {
                "id":                "forceFiOnNextR",
                "elementType":       "uicheckbox",
                "displayLabelID":    "REACTIVATE_FAI",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "forceFiOnNextR",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "REACTIVATE_FIRST_RECEIPT_ART_INSP"
            },
            {
                "id":                "reasonForReactivation",
                "maxlength":         60,
                "elementType":       "input",
                "displayLabelID":    "REACTIVATE_REASON",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "reasonForReactivation",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "REASON_FOR_REACTIVATION"
            },
            {
                "id":                "faiComplete",
                "elementType":       "uicheckbox",
                "displayLabelID":    "FIRST_ARTICLE_INSPECTION_COMPLETE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.turnOffComplete || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "faiComplete",
                "ngChangeEventName": "completeChanged",
                "helpdoc_key":       "FAI_COMPLETE"
            },
            {
                "id":                "completedBy",
                "elementType":       "mixedcasesearchableinput",
                "displayLabelID":    "COMPLETED_BY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "completedBy",
                "ngClickEventName":  "openLoginFind",
                "ngChangeEventName": "valChanged",
                "maxlength":         "8",
                "helpdoc_key":       "COMPLETED_BY"
            },
            {
                "id":                "dateCompleted",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "dateCompleted",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DATE_COMPLETED"
            },
            {
                "id":                "hardCopy",
                "elementType":       "uicheckbox",
                "displayLabelID":    "HARD_COPY_PRINTOUT_ON_FILE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "hardCopy",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "HARD_COPY_ON_FILE"
            }
        ];

        this.eventView = [
            {
                "id":                "designChange",
                "elementType":       "uicheckbox",
                "displayLabelID":    "DESIGN_CHANGE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "designChange",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "DESIGN_CHANGE"
            },
            {
                "id":                "configEffectiveDate",
                "elementType":       "date",
                "displayLabelID":    "CONF_EFFECTIVE_DATE",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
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
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "productionLapse",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PRODUCTION_LAPSE"
            },
            {
                "id":                "naturalManMadeEvent",
                "elementType":       "uicheckbox",
                "displayLabelID":    "NATURAL_MAN_MADE_EVENT",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "naturalManMadeEvent",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "NATURAL_MAN_MADE_EVENT"
            },
            {
                "id":                "toolingMaterials",
                "elementType":       "uicheckbox",
                "displayLabelID":    "TOOLING_MATERIALS",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "toolingMaterials",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "TOOLING_MATERIALS"
            },
            {
                "id":                "faiOther",
                "elementType":       "input",
                "displayLabelID":    "OTHER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "faiOther",
                "maxlength":         "255",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "OTHER"
            }
        ];

        this.mfgView = [
            {
                "id":                "mfgSources",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_SOURCES",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "mfgSources",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "MANUFACTURING_SOURCES"
            },
            {
                "id":                "mfgProcesses",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_PROCESSES",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "mfgProcesses",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "MANUFACTURING_PROCESSES"
            },
            {
                "id":                "mfgInspMethods",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_INSPECTION_METHODS",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "mfgInspMethods",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "MANUFACTURING_INSPECTION_METHODS"
            },
            {
                "id":                "mfgLocation",
                "elementType":       "uicheckbox",
                "displayLabelID":    "MANUFACTURING_LOCATION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "mfgLocation",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "MANUFACTURING_LOCATION"
            }
        ];

        this.customerView = [
            {
                "id":                "customerApprovalReq",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_APPROVAL_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "customerApprovalReq",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "CUSTOMER_APPROVAL_REQUIRED"
            },
            {
                "id":                "customerEngEval",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_ENGINEERING_EVALUATION",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "customerEngEval",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "CUSTOMER_ENGINEERING_EVALUATION"
            },
            {
                "id":                "customerOversightReq",
                "elementType":       "uicheckbox",
                "displayLabelID":    "CUSTOMER_OVERSIGHT_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "customerOversightReq",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "CUSTOMER_OVERSIGHT_REQUIRED"
            }
        ];

        this.standardView = [
            {
                "id":                      "faiScope",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "SCOPE_FAI",
                "isVisible":               true,
                "isReadOnly":              this.userViewOnly || this.domain.userViewOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.currentRecord",
                "bindValue":               "faiScope",
                "zoomMemoEventName":       "openZoomMemo",
                "attachmentSettingsName":  "faiScopeAttachSettings",
                "attachmentSaveEventName": "saveFaiScopeAttachments",
                "ngChangeEventName":       "valChanged",
                "helpdoc_key":             "SCOPE_FAI"
            },
            {
                "id":               "stdRemark",
                "elementType":      "button",
                "displayLabelID":   "STANDARD_REMARKS",
                "isVisible":        this.userCanEdit,
                "isDisabled":       this.userViewOnly || this.domain.userViewOnly,
                "isRequired":       false,
                "drawRedBorder":    false,
                "ngClickEventName": "openStandardTextFind"
            },
            {
                "id":                "faiOrgCode",
                "maxlength":         30,
                "elementType":       "input",
                "displayLabelID":    "FAI_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "faiOrgCode",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "poNumber",
                "maxlength":         20,
                "elementType":       "input",
                "displayLabelID":    "PO_NUMBER",
                "isVisible":         true,
                "isReadOnly":        this.userViewOnly || this.domain.userViewOnly,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.currentRecord",
                "bindValue":         "poNumber",
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "PO_NUMBER"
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
                "bindValue":      "ipsn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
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
                "bindValue":      "businessUnit",
                "helpdoc_key":    "BUSINESS_UNIT"
            }
        ];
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
                    if ( this.domain.currentModified ) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element( '#warnOnUnSavedData' ).modal( 'show' );
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( !this.domain.isNewRecord ) {
                    //this.unlockAudit();
                }
                doLogout = false;
                break;
            case "tip:download":
                // if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                //     this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                //     doLogout = false;
                // }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                //this.unlockAudit( true );
                doLogout = true;
                break;
        }
        return doLogout;
    }

    setSelections () {
        this.domain.currentRecord.partTypeChoice = [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ];
        this.domain.currentRecord.faiTypeChoice = [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ];
    }

    changeSelectedRow () {
        this.setCurrentRecordFromSelected();
        this.setSelections();
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.getFaiScope();
        this.domain.currentModified = false;
        this.domain.isNewRecord = false;
        this.faiScopeAttachSettings.attachmentGrp = this.domain.currentRecord.faiScopeAttachGrp;
        this.loadUILayout( this );
    }

    saveFaiScopeAttachments ( attachmentGrp ) {
        $log.info( "saveFaiScopeAttachments: ", attachmentGrp );
        this.domain.currentRecord.faiScopeAttachGrp = attachmentGrp;
        this.domain.currentRecord.isFaiAttachmentRevised = 'T';
        this.valChanged();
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

    completeChanged () {
        this.noReview = this.domain.currentRecord.faiComplete == 'T' ? false : true;
        this.lookUpUIElementById.review.isDisabled = this.noReview;
        if ( !this.domain.currentRecord.completedBy ) {
            this.domain.currentRecord.completedBy = this.userData.loginId;
        }
        this.valChanged();
    }

    saveRecord ( self ) {
        // validate required fields
        if ( self.validateRecord( self ) ) {
            $log.info( "saveRecord" );
            // save
            if ( self.domain.isNewRecord ) {
                let params = angular.copy(self.domain.currentRecord);
                // new record
                params.firstDate = this.frmtDateDetailedToDate(params.firstDate);
                params.dateModified = this.frmtDateDetailedToDate(params.dateModified);
                params.reviewDate = this.frmtDateDetailedToDate(params.reviewDate);
                params.dateCompleted = this.frmtDateDetailedToDate(params.dateCompleted);
                params.configEffectiveDate = this.frmtDateDetailedToDate(params.configEffectiveDate);
                self.service.saveFirstReceipt(params).then( data => {
                    $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        self.domain.faiListData.push( data );
                        self.domain.faiListIdx = -1;
                        self.domain.selectedRow = data;
                        self.domain.currentRecord = {};
                        self.domain.isNewRecord = false;
                        self.domain.currentModified = false;
                        self.$state.go( 'app.fai.failist' );
                    }
                } );
            } else {
                // existing record
                if ( self.domain.currentRecord.faiScope != self.domain.selectedRow.faiScope ) {
                    self.domain.currentRecord.isFaiScopeTextRevised = 'T';
                }
                let params = angular.copy(self.domain.currentRecord);
                params.firstDate = this.frmtDateDetailedToDate(params.firstDate);
                params.dateModified = this.frmtDateDetailedToDate(params.dateModified);
                params.reviewDate = this.frmtDateDetailedToDate(params.reviewDate);
                params.dateCompleted = this.frmtDateDetailedToDate(params.dateCompleted);
                params.configEffectiveDate = this.frmtDateDetailedToDate(params.configEffectiveDate);
                this.service.saveFirstReceipt(params).then( data => {
                    $log.info( "saveRecord: ", data );
                    if ( data.message ) {
                        this.handleValidationErrors( data.message );
                    } else {
                        // copy to selectedRow
                        angular.copy( data, self.domain.selectedRow );
                        self.domain.currentRecord = data;
                        self.changeSelectedRow();
                    }
                } );
            }
        }
    }

    validateRecord ( self ) {
        $log.info( "validateRecord" );
        let res = true;

        if ( !this.domain.currentRecord.partNumber ) {
            self.warningMessage = self.vari[0].PARTNUM_REQUIRED;
            self.focusId = "partNumber";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.ipSetup.ignorePartRev != 'T' && !this.domain.currentRecord.partRevision ) {
            self.warningMessage = self.vari[0].PARTREV_REQUIRED;
            self.focusId = "partRevision";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( !this.domain.currentRecord.faiType ) {
            self.warningMessage = self.vari[0].FAITYPE_REQUIRED;
            self.focusId = "faiType";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( !this.domain.currentRecord.partType ) {
            self.warningMessage = self.vari[0].PARTTYPE_REQUIRED;
            self.focusId = "partType";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.opCodeRequired && !this.domain.currentRecord.operationCode ) {
            self.warningMessage = self.vari[0].WARNING_ENTER_VALID_OPERATION_CODE;
            self.focusId = "operationCode";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.currentRecord.faiType == 'P' && !this.domain.currentRecord.reason ) {
            self.warningMessage = self.vari[0].PARTIALREASON_REQUIRED;
            self.focusId = "reason";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        if ( this.domain.currentRecord.forceFiOnNextR == 'T' && !this.domain.currentRecord.reasonForReactivation ) {
            self.warningMessage = self.vari[0].ENTER_REASON_FOR_REACTIVATION;
            self.focusId = "reasonForReactivation";
            res = false;
            angular.element( '#warningMess' ).modal( 'show' );
        }

        return res;
    }

    warningClickOk () {
        this.timeout(() => {
            this.doFocus();
        }, 0);
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            if ( this.vari[0][message] ) {
                this.warningMessage = this.vari[0][message];
            } else {
                this.warningMessage = message;
            }
            angular.element( '#warningMess' ).modal( 'show' );
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.domain.currentRecord.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    self.validData = false;
                    self.lookUpUIElementById[key].drawRedBorder = true;
                    //
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.lookUpUIElementById[key].displayLabelID;
                    errorMsg += ( str.replace( "%1%", self.vari[0][dkey] ) + '\n' );
                    if ( self.focusId == "" ) {
                        self.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.savedDataWarningMsgs != [] ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        if ( this.savedDataWarningMsgs.length ) {
            let key = this.savedDataWarningMsgs[0][0];
            let ekey = this.savedDataWarningMsgs[0][1];
            let dkey = this.getLookupObj()[key].displayLabelID;

            this.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            this.warningMessage = createWarningMessage.replace( "%1%", this.vari[0][dkey] );
            angular.element( '#warningMessYesNo' ).modal( 'show' );
            return false;
        } else {
            $log.info( "showNextWarn-save: ", this.domain.ipDto );
            this.saveRecord( this );
            return true;
        }
    }

    clickWarningYes () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        switch ( this.ynSelect ) {
            case "clearReview":
                this.clearReview();
                break;
            case "setReview":
                this.setReview();
                break;
            default: {
                let self = this;
                let index = this.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] == self.focusId;
                } );

                if ( index > -1 ) {
                    this.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.currentRecord.userAcceptedWarnings.push( this.domain.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
        this.ynSelect = "";
    }

    clickWarningNo () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        switch ( this.ynSelect ) {
            case "clearReview":
                //Do nothing on No click
                break;
            case "setReview":
                //Do nothing on No click
                break;
            default:
                this.doFocus();
                break;
        }
        this.ynSelect = "";
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    changeState () {
        this.domain.currentModified = false;
        angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.$state.go( this.goingToStateWithoutSaving, {} );
            });
        }
    }

    doReview () {
        $log.info( "doReview" );
        if ( this.domain.currentRecord.reviewedBy ) {
            this.warningMessage = this.vari[0].FAI_UNREVIEW_QUESTION;
            this.ynSelect = "clearReview";
        } else {
            this.warningMessage = this.vari[0].FAI_REVIEW_QUESTION;
            this.ynSelect = "setReview";
        }
        angular.element( '#warningMessYesNo' ).modal( 'show' );
    }

    clearReview () {
        this.domain.currentRecord.reviewedBy = null;
        this.domain.currentRecord.reviewDate = null;
        this.valChanged();
    }

    setReview () {
        this.domain.currentRecord.reviewedBy = this.userData.loginId;
        this.dataService.getCurrentDBTime().then( result => {
            this.domain.currentRecord.reviewDate = new Date( result.data.currentDate );
            this.valChanged();
        } );
    }

    openStandardRemarks () {
        $log.info( "openStandardRemarks" );
    }

    partBlurred () {
        if (!this.userViewOnly && !this.turnOffPartRev && !this.domain.userViewOnly) {
            let params = {
                "partNumber":   this.domain.currentRecord.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(result => result.data).then(data => {
                if (!data.message && data.itemMaster) {
                    this.domain.currentRecord.partRevision = data.itemMaster.partRevision;
                }
            });
        }
    }
    openPartFind () {
        openPartNumberFindForm ( this, true );
    }
    partNumberFindFormGridClickOK ( selectedRows ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.partNumber != selectedRows[0].partNumber ) {
            this.valChanged();
        }
        this.domain.currentRecord.partNumber = selectedRows[0].partNumber;
        if (!this.userViewOnly && !this.turnOffPartRev && !this.domain.userViewOnly) {
            this.domain.currentRecord.partRevision = selectedRows[0].partRevision;
        }
    }
    partNumberFindFormClickCancel () {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openWorkOrderFind () {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this );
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
        if ( this.domain.currentRecord.operationCode != selectRow[0].operationCode ) {
            this.valChanged();
        }
        this.domain.currentRecord.operationCode = selectRow[0].operationCode;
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
        let copyToAttachmentDTO = {
            "moduleType":    this.faiScopeAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.faiScopeAttachSettings.businessUnit,
            "attachmentGrp": this.faiScopeAttachSettings.attachmentGrp
        };
        openStandardTextFindForm( this, busUnit, "appliesToIpFaiScope", copyToAttachmentDTO );
    }

    standardTextFindFormGridClickOK ( memo, attachmentGrp, attachmentGrpUpdated ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if ( this.domain.currentRecord.faiScope ) {
            this.domain.currentRecord.faiScope = this.domain.currentRecord.faiScope + "\n" + memo;
        } else {
            this.domain.currentRecord.faiScope = memo;
        }
        if (attachmentGrpUpdated) {
            this.faiScopeAttachSettings.attachmentGrp = attachmentGrp;
            this.saveFaiScopeAttachments(attachmentGrp);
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
