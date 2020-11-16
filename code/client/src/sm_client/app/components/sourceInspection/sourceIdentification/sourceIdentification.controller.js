// LINT_TAG 16AC215FA1690C3E86DBC5CDB584C525CD3CA0A325063B0A1D343D3EC1B8C191
'use strict';
import $log from 'hlog';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class SourceIdentificationController extends SourceInspectionController {
    constructor ( sourceIdentificationService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'sourceIdentification', dataService, sourceinspectiondomain, sourceIdentificationService, $state, $stateParams, $q, $scope, $timeout, $location );

        this.location = $location;
        this.stateName = $state.current.name;
        this.state = $state;
        self = this;
        this.fromState = $stateParams.fromState;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.siIdentificationData = this.domain.getDomainData();
        this.siConfigData = this.domain.getSiConfig();
        this.siResultsData = this.domain.getDomainData();
        this.recordIsViewOnly = false;
        this.invalidInput = true;
        this.defaultReadOnly();
        this.sourceIdentificationService = sourceIdentificationService;
        this.activate();
        this.sourceIdentificationGridContainer = 'sourceIdentificationGridContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.initUISortingOptions();
        //this.sourceIdentificationGridConfig = this.listGetGridConfig();
        this.sourceIdentificationgridCanEdit = this.gridCanEdit;
        this.loadSIIdentificationData();
        this.validateSetUp();
        $scope.$on( 'SI_RECORD_CHANGED', function ( event, arg ) {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            self.activate();
        } );
    }

    activate () {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.siRecord = {};
        this.selectedRowData = {};
    }

    assingViewDataSources ( criticalView, quantityView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( quantityView );
    }

    initUISortingOptions () {
        this.sortableOptionsCriticalView = {
            "connectWith": '#SIIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        ( e, ui ) => {
                var logEntry = this.criticalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };

        this.sortableOptionsQuantityView = {
            "connectWith": '#SIIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        ( e, ui ) => {
                var logEntry = this.quantityView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":             "supplier",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "supplier",
            },
            {
                "id":             "siteCode",
                "elementType":    "input",
                "displayLabelID": "SITE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "siteCode",
            },
            {
                "id":             "partNumber",
                "elementType":    "input",
                "displayLabelID": "PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "partNumber",
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "siRecord",
                "bindValue":               "startedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownStartedBy"
            },
            {
                "id":             "dateInsp",
                "elementType":    "date",
                "displayLabelID": "DATE_INSPECTION_STARTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "dateInsp",
            },
            {
                "id":             "partDesc",
                "elementType":    "input",
                "displayLabelID": "DESCRIPTION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "selectedRowData",
                "bindValue":      "partDesc",
            },
            {
                "id":                      "whoResp",
                "elementType":             "input",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "siRecord",
                "bindValue":               "whoResp",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownAssignedTo"
            },
            {
                "id":             "lotQty",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_QTY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "lotQty",
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "partRevision",
            },
            {
                "id":                      "inspBy",
                "elementType":             "input",
                "displayLabelID":          "INSPECTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "siRecord",
                "bindValue":               "inspBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownInspectedBy"
            },
            {
                "id":             "dateCompleted",
                "elementType":    "date",
                "displayLabelID": "DATE_COMPLETED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "dateCompleted",
            },
            {
                "id":             "manufacturer",
                "elementType":    "input",
                "displayLabelID": "MANUFACTURER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "manufacturer",
            },
            {
                "id":             "dateSourceInspDue",
                "elementType":    "date",
                "displayLabelID": "DATE_SOURCE_INSPECTION_DUE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "dateSourceInspDue",
            },
            {
                "id":             "reinspect",
                "elementType":    "checkbox",
                "displayLabelID": "REINSPECTION",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "siRecord",
                "bindValue":      "reinspect",
            },

        ];
        this.quantityView = [
            {
                "id":             "poNumber",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "poNumber",
            },
            {
                "id":             "releaseNum",
                "elementType":    "input",
                "displayLabelID": "RELEASE_NUM",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "releaseNum",
            },

            {
                "id":             "lineNumber",
                "elementType":    "input",
                "displayLabelID": "PO_LINE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "lineNumber",
            },
            {
                "id":             "partCriticalityCode",
                "elementType":    "input",
                "displayLabelID": "PART_CRITICALITY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "partCriticalityCode",
            },
            {
                "id":             "commRefNum",
                "elementType":    "input",
                "displayLabelID": "COMMODITY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "commRefNum",
            },
            {
                "id":             "srcDateInserted",
                "elementType":    "date",
                "displayLabelID": "DATE_SOURCE_INSERTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "srcDateInserted",
            },
            {
                "id":             "dueDate",
                "elementType":    "date",
                "displayLabelID": "DATE_RESPONSE_DUE",
                "isVisible":      true,
                "isReadOnly":     this.dataResponseDue,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "siRecord",
                "bindValue":      "dueDate",
            },

        ];
    }

    loadSIIdentificationData () {
        this.lockInspection();
        this.bindDataToScreen();
        this.setCanInitiateRecord();
    }

    /** bindDataToScreen binds the SI information to the UI: Fields, grids and the SI Objective attachment bar. */
    bindDataToScreen () {
        this.siRecord = this.siIdentificationData.riRecord ? this.siIdentificationData.riRecord : this.siRecord;
        this.selectedRowData = this.siIdentificationData;
        this.formatDate();
        this.loadUILayout();
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        this.updateReadOnly();
        this.defaultUiFields();
        this.assingViewDataSources( this.criticalView, this.quantityView );
        this.applyMenuItemAccess();
    }

    // Initiate Criteria on status of W
    initiateCrit () {
        let params = {
            "riRecord": this.siIdentificationData.riRecord,
            "serials":  this.serialsList
        };

        this.sourceIdentificationService.getInitiatedCritData( params )
            .then( data => {
                $log.info( 'Received Selected Row Data: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.setDomainData( data );
                    this.siResultData = data;
                    this.siRecord = this.siResultData.riRecord;
                    this.domain.setResultData( this.siResultData );
                    super.setHeaderInfo( this.siResultData.riRecord, this.parentScope );
                    this.setCanInitiateRecord();
                }
            } );
    }

    applyMenuItemAccess () {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( (this.userData.menuAccessMap.RIfrmRIInspect2.accessType == "V" ) || ( this.siIdentificationData.riRecord && this.siIdentificationData.riRecord.whoResp != this.userData.loginId ) ) {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly () {
        this.recordIsViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
        if ( this.siIdentificationData.message ) {
            this.warningMessage = this.siIdentificationData.message;
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    initiateSI () {
        if ( this.siRecord.isSerialized == "F" ) {
            angular.element( '#userInput' ).modal( 'show' );
        } else {
            angular.element( '#siSerial' ).modal( 'show' );
        }
    }

    yesInitSi () {
        angular.element( '#siSerial' ).modal( 'show' );
    }

    /**set the default isReadOnly status */
    defaultReadOnly () {
        this.dataResponseDue = true;
    }

    /** update isReadOnly status base on conditions*/
    updateReadOnly () {
        if ( this.internalUser && this.siIdentificationData.inspStatus == "C" ) {
            if ( this.siIdentificationData.riPwadmin.editClosedInsp == "T" ) {
                this.dataResponseDue = false;
            } else {
                this.dataResponseDue = true;
            }
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        if ( this.siRecord ) {
            this.siRecord.srcDateInserted = this.siRecord.srcDateInserted ? this.frmtDateToDate( this.siRecord.srcDateInserted ) : null;
            this.siRecord.dueDate = this.siRecord.dueDate ? this.frmtDateToDate( this.siRecord.dueDate ) : null;
            this.siRecord.dateInsp = this.siRecord.dateInsp ? this.frmtDateToDate( this.siRecord.dateInsp ) : null;
            this.siRecord.dateCompleted = this.siRecord.dateCompleted ? this.frmtDateToDate( this.siRecord.dateCompleted ) : null;
        }
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( super.getGoingToState() != "app.sourceinspection.sourceresults" ) {
                    this.unlockInspection( true );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                this.unlockInspection( true );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    unlockInspection ( isCleanup ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "whoModified":  this.userData.loginId,
            "risn":         this.siIdentificationData.risn
        };
        $log.info( 'params: ' + params );
        this.dataService.unlockSourceInspection( params, isCleanup );
    }

    lockInspection () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "whoModified":  this.userData.loginId,
            "risn":         this.siIdentificationData.risn
        };

        if ( this.siIdentificationData.risn > 0 ) {
            this.dataService.lockSourceInspection( params );
        }
    }

    clearSerialNums () {
        this.serialPattern = '';
        this.startSerialNum = '';
        this.endSerialNum = '';
        this.invalidSerialRange = false;
        this.invalidSerialRangeMessage = '';
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        this.getSerialsFromFile().then((serials) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.serialsList,
                    "quantity":              this.domain.currentSelectedRI.lotQty,
                    "serialPattern":         this.serialPattern,
                    "moduleType":            'RI',
                    "partNumber":            this.domain.currentSelectedRI.partNumber,
                    "checkDupPnSn":          this.domain.riSetup.checkDupPnSn,
                    "businessUnit":          this.domain.currentSelectedRI.businessUnit
                };
                this.dataService.validateSerialNumbers(params).then(data => {
                    if (data.data.message) {
                        switch (data.data.messageCode) {
                            case 4:
                                this.invalidSerialRange = false;
                                if (this.domain.riSetup.checkDupPnSn == "M") {
                                    this.invalidInput = false;
                                    this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                                    angular.element('#confirmModalRiSerial').modal('show');
                                }
                                if (this.domain.riSetup.checkDupPnSn == "P") {
                                    this.invalidInput = true;
                                    this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                                    angular.element('#warningMessRiSerial').modal('show');
                                }
                                break;
                            default:
                                this.invalidSerialRange = true;
                                this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                                if (data.data.message == 'SERIAL_IS_TOO_LONG') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                                } else if (data.data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.data.errorPattern);
                                }
                        }
                    } else {
                        for (let serial of data.data.serialNumbers) {
                            this.serialsList.push(serial);
                        }
                        this.invalidInput = false;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    generateSerialNums () {
        let params = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       this.siRecord.lotQty - this.serialsList.length,
            "moduleType":     "SI",
            "checkDupPnSn":   this.siConfigData.checkDupPnSn,
            "businessUnit":   this.siRecord.businessUnit
        };

        this.dataService.getSerialNumberRange( params ).then( data =>{
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if ( data.data.message ) {
                this.invalidSerialRange = true;
                switch ( data.data.messageCode ) {
                    case 1: {
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace( "%1%", data.data.messageText );
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 4:
                        this.invalidSerialRange = false;
                        if ( this.siConfigData.checkDupPnSn == "M" ) {
                            this.invalidInput = false;
                            this.infoMessage = this.vari[0].DUPLICATE_SERIAL_M;
                            angular.element( '#infoMess' ).modal( 'show' );
                        }
                        if ( this.siConfigData.checkDupPnSn == "P" ) {
                            this.invalidInput = true;
                            this.warningMessage = this.vari[0].DUPLICATE_SERIAL_P;
                            angular.element( '#warningMess' ).modal( 'show' );
                        }
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.data.message + " " + data.data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.vari[0][data.data.message] + " " + data.data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                }
            } else {
                if (data.data.serialNumbers.length + this.serialsList.length <= this.siRecord.lotQty) {
                    this.serialsList = data.data.serialNumbers;
                    this.invalidInput = false;
                } else {
                    this.invalidSerialRange = true;
                    this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                }
            }
        } );
    }

    reinspectRecord () {
        this.siIdentificationData.riRecord.reinspect = "T";
    }

    setCanInitiateRecord () {
        this.canInitiateRecord = ( this.siRecord.inspStatus == 'W' ) && ( !this.recordIsViewOnly );
    }

    validateSetUp() {
        let supplierDetail = this.siResultsData.supplierStatus;
        if (supplierDetail != null) {
            let supplierStatus = supplierDetail.newStatus;
            if ((this.siConfigData.srStatusPrevent != null && this.siConfigData.srStatusPrevent == supplierStatus) || (this.siConfigData.srStatusPrevent2 != null && this.siConfigData.srStatusPrevent2 == supplierStatus) || (this.siConfigData.srStatusPrevent3 != null && this.siConfigData.srStatusPrevent3 == supplierStatus)) {
                this.notifyUser();
            }
        } else if (this.siConfigData.srStatusPrevent != null && this.siConfigData.srStatusPrevent != "" && this.siConfigData.srStatusPrevent2 != null && this.siConfigData.srStatusPrevent2 != "" && this.siConfigData.srStatusPrevent3 != null && this.siConfigData.srStatusPrevent3 != "") {
            this.notifyUser();
        }
    }

    notifyUser () {
        this.errorMessage = this.vari[0].CONTACT_ADMINISTRATION;
        if ( this.siConfigData.dfltContact1 ) {
            this.errorMessage = this.siConfigData.dfltContact1;
        }
        if ( this.siConfigData.dfltContact2 ) {
            this.errorMessage = this.errorMessage + " " + this.siConfigData.dfltContact2;
        }
        angular.element( "#warnMess" ).modal( 'show' );
    }

    drilldownStartedBy() {
        this.viewInfoDrilldown(this.siRecord.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.siRecord.whoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownInspectedBy() {
        this.viewInfoDrilldown(this.siRecord.inspBy, this.vari[0].INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }
}

export default SourceIdentificationController;
