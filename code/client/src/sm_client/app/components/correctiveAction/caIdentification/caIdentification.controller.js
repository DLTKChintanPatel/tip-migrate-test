'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class CaIdentificationController extends CorrectiveActionController {
    constructor ( caIdentificationService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'caIdentification', dataService, correctiveactiondomain, caIdentificationService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.stateName = $state.current.name;
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.caIdentificationService = caIdentificationService;
        this.casn = $stateParams.casn;
        this.isFromCaUIConfig = false;
        this.isCaViewOnly = false;
        this.continueWithoutSaving = false;
        this.isPoValid = true;
        this.parentScope = $scope.$parent.$parent.vm;
        $scope.$on( 'tip:logout', () => {
            $log.info( "caIdent tip:logout" );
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

        this.defaultContacts = [];

        let self = this;
        $scope.$on( 'CA_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            self.activate();
        } );

        $scope.$on( 'CA_RECORD_SAVE', function () {
            self.saveData();
        } );

        $scope.$on( 'CA_RECORD_CREATE', function () {
            self.lookUp = {};
            self.caRecord = {};
            self.caIdentificationData = self.domain.getDomainData();
            self.caPwadmin = self.domain.getCaPwadmin() ? self.domain.getCaPwadmin() : self.caIdentificationData.caPwadmin;
            self.caType = self.caIdentificationData.caTypes ? self.caIdentificationData.caTypes : self.domain.getCaType();
            self.initUISortingOptions();
            self.loadCAIdentificationData();
        } );

        this.activate();

        // $scope.$on('$stateChangeStart',
        // function(event, toState, toParams, fromState, fromParams, options){
        //     event.preventDefault();
        //     if(!self.isFromCaUIConfig && !self.caRecord.casn){
        //         self.warningMessage = self.vari[0].SAVE_CA_FIRST
        //         angular.element('#warningMess').modal('show');
        //         return;
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // })
    }

    activate () {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.loadDataBasedOnPreviousState();
        this.lookUp = {};
        this.caRecord = {};
        if ( this.casn ) {
            let params = {
                "casn":         this.casn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "isCaViewOnly": true,
            };
            this.caIdentificationService.getCaData( params )
                .then( data => {
                    if ( data.message && data.messageType === 'ERROR' ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        if ( data ) {
                            this.domain.setDomainData( data );
                            this.caIdentificationData = ( data );

                            this.caRecord = this.caIdentificationData.caResults;
                            super.setHeaderInfo( this.caRecord, this.parentScope );

                            this.domain.setCaGridList( [] );
                            this.domain.currentCaRecordIndex = 0;
                            this.domain.setSelectedListRow( this.caRecord );
                            this.domain.currentGridResults = [];

                            this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caIdentificationData.caPwadmin;
                            this.caType = this.caIdentificationData.caTypes ? this.caIdentificationData.caTypes : this.domain.getCaType();
                            this.initUISortingOptions();
                            this.loadCAIdentificationData();
                        }
                    }
                } );
        } else {
            this.caIdentificationData = this.domain.getDomainData();
            this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caIdentificationData.caPwadmin;
            this.caType = this.caIdentificationData.caTypes ? this.caIdentificationData.caTypes : this.domain.getCaType();
            this.initUISortingOptions();
            this.loadCAIdentificationData();
        }
    }

    loadDataBasedOnPreviousState () {
        if ( this.state.previousState.name == "app.auditprocess.auditresult" ) {
            console.log( "Generated Ca Info:", this.stateParams );
            this.domain.setDomainData( this.stateParams.caParams );
            this.domain.isCAFromAM = true;
            super.setHeaderInfo( this.stateParams.caParams.caResults, this.parentScope );
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.criticalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsQuantityView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.quantityView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.standardView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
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
            this.sortableOptionsQuantityView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
        }
    }

    assingViewDataSources ( criticalView, quantityView, standardView, adminDrawerView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( quantityView );
        this.assignUILayoutDataSources( adminDrawerView );
    }

    defaultUiFields () {
        this.adminDrawerView = [

        ];
        this.criticalView = [
            {
                "id":                "caSummary",
                "elementType":       "textarea",
                "displayLabelID":    "CA_SUMMARY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "width":             'col-xs-12 col-sm-12 col-md-12',
                "maxlength":         '255',
                "dataSourceName":    "caRecord",
                "bindValue":         "caSummary",
                "zoomMemoEventName": "openZoomMemoForm"
            },
            {
                "id":               "caPn",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "caRecord",
                "bindValue":        "caPn",
                "ngClickEventName": "insertPartNumber"
            },
            {
                "id":                "caPo",
                "elementType":       "searchableinput",
                "displayLabelID":    "PO_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "caRecord",
                "bindValue":         "caPo",
                "ngBlurEventName":   "lookUpPO",
                "ngChangeEventName": "updateReleaseNum",
                "ngClickEventName":  "insertPoNumber"

            },
            {
                "id":             "caPnRev",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caPnRev",
            },
            {
                "id":             "partDescription",
                "elementType":    "input",
                "displayLabelID": "PART_DESCRIPTION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "partDescription",
            },
            {
                "id":              "caLn",
                "elementType":     "number",
                "displayLabelID":  "PO_LINE_NUMBER",
                "isVisible":       true,
                "isReadOnly":      false,
                "isRequired":      false,
                "drawRedBorder":   false,
                "dataSourceName":  "caRecord",
                "bindValue":       "caLn",
                "ngBlurEventName": "lookUpPO",
            },
            {
                "id":             "mfgPartNumber",
                "elementType":    "input",
                "displayLabelID": "MFG_PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "mfgPartNumber",
            },
            {
                "id":             "caDateCreat",
                "elementType":    "input",
                "displayLabelID": "DATE_CREATED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caDateCreat",
            },
            {
                "id":              "releaseNum",
                "elementType":     "number",
                "displayLabelID":  "RELEASE_NUM",
                "isVisible":       true,
                "drawRedBorder":   false,
                "isReadOnly":      false,
                "dataSourceName":  "caRecord",
                "bindValue":       "releaseNum",
                "ngBlurEventName": "lookUpPO"
            },
            {
                "id":             "caSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caSupPn",
            },
            {
                "id":             "caCommodity",
                "elementType":    "input",
                "displayLabelID": "COMMODITY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caCommodity",
            },
            {
                "id":                "caSupplier",
                "elementType":       this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":    "SUPPLIER",
                "isVisible":         true,
                "isRequired":        true,
                "isReadOnly":        false,
                "dataSourceName":    "caRecord",
                "bindValue":         "caSupplier",
                "dropdownselection": "supplierList",
                "ngChangeEventName": "onSupplierChange",
                "ngClickEventName":  "openCaSupplierFindForm"
            },
            {
                "id":                "siteCode",
                "elementType":       "dropdown",
                "displayLabelID":    "SITE_CODE",
                "isVisible":         true,
                "isRequired":        true,
                "isReadOnly":        false,
                "dataSourceName":    "caRecord",
                "bindValue":         "siteCode",
                "dropdownselection": "siteCodeList"
            },
            {
                "id":                "caLocation",
                "elementType":       this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":    "LOCATION_CODE",
                "isVisible":         true,
                "isRequired":        true,
                "isReadOnly":        false,
                "dataSourceName":    "caRecord",
                "bindValue":         "caLocation",
                "dropdownselection": "locationCodeList",
                "ngClickEventName":  "openLocationFindForm"
            },
        ];
        this.quantityView = [
            {
                "id":             "caLotQty",
                "elementType":    "number",
                "displayLabelID": "LOT",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caLotQty",
            },
            {
                "id":             "caQtyInsp",
                "elementType":    "number",
                "displayLabelID": "INSPECTED",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caQtyInsp",
            },
            {
                "id":             "caQtyNc",
                "elementType":    "number",
                "displayLabelID": "NONCONFORMING",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caQtyNc",
            }
        ];
        this.standardView = [
            {
                "id":             "caDateReq",
                "elementType":    "date",
                "displayLabelID": "DATE_RESPONSE_DUE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caDateReq",
            },
            {
                "id":             "caDrawNum",
                "elementType":    "input",
                "displayLabelID": "DRAWING_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caDrawNum",
            },
            {
                "id":             "caBuyer",
                "elementType":    "input",
                "displayLabelID": "BUYER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caBuyer",
            },
            {
                "id":             "dateResponseReceived",
                "elementType":    "date",
                "displayLabelID": "DATE_RESPONSE_RECEIVED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "dateResponseReceived",
            },
            {
                "id":                      "caInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caInspector",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownCaInspector"
            },
            {
                "id":             "caDrawRev",
                "elementType":    "input",
                "displayLabelID": "DRAWING_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caDrawRev",
            },
            {
                "id":             "caExtension",
                "elementType":    "date",
                "displayLabelID": "DATE_EXTENDED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caExtension",
            },
            {
                "id":             "dateIdentified",
                "elementType":    "date",
                "displayLabelID": "DATE_IDENTIFIED",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "dateIdentified",
            },
            {
                "id":             "caPartCriticality",
                "elementType":    "input",
                "displayLabelID": "PART_CRITICALITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caPartCriticality",
            },
            {
                "id":             "mslLevel",
                "elementType":    "input",
                "displayLabelID": "MOISTURE_SENSITIVITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "mslLevel",
            },
            {
                "id":             "caModelNumber",
                "elementType":    "input",
                "displayLabelID": "CA_MODEL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "caModelNumber",
            },
            {
                "id":             "modLinkFrom",
                "elementType":    "input",
                "displayLabelID": "MOD_LINK_FROM",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "modLinkFrom",
            },
            {
                "id":             "modLinkSn",
                "elementType":    "number",
                "displayLabelID": "MOD_LINK_SN",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "modLinkSn",
            },
            {
                "id":                      "whoModified",
                "elementType":             "input",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWhoModified"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "caRecord",
                "bindValue":      "dateModified",
            },
            {
                "id":                "factoryCode",
                "elementType":       this.caIdentificationData.caTypes.useCaTypeToFactory == "T" ? "dropdown" : "searchableinput",
                "displayLabelID":    "FACTORY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "caRecord",
                "bindValue":         "caFactoryCode",
                "dropdownselection": "factoryList",
                "ngClickEventName":  "factoryFindForm",
            },
            {
                "id":               "programCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROGRAM_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "caRecord",
                "bindValue":        "caProgramcode",
                "ngClickEventName": "programFindForm",
            },
            {
                "id":               "project",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROJECT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "caRecord",
                "bindValue":        "caProject",
                "ngClickEventName": "projectFindForm",
            },
        ];
    }

    drilldownCaInspector () {
        this.viewInfoDrilldown( this.caRecord.caInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownWhoModified () {
        this.viewInfoDrilldown( this.caRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    loadCAIdentificationData () {
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            super.lockCa( this.caRecord.casn );
        }
    }

    processIdentification ( path ) {
        this.location.path( path );
    }

    /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    bindDataToScreen () {
        this.caRecord = this.caIdentificationData.caResults ? this.caIdentificationData.caResults : this.caRecord;

        this.populateCodes();
        if ( !this.caIdentificationData.caResults ) {
            this.caRecord.caDateCreat = this.dateToFrmtDate( new Date() );
        }
        this.loadUILayout();
        if ( this.userData.restrictSupplier ) {
            this.caRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
    }

    navigateToIdentification ( params ) {
        this.$state.go( 'app.auditprocess.auditidentification', params );
    }

    populateCodes ( lookUpArrayIsReady ) {
        if ( this.caRecord ) {
            this.caRecord.supplierList = [];
            if ( this.userData.suppliers ) {
                for ( var i = 0; i < this.userData.suppliers.length; i++ ) {
                    this.caRecord.supplierList.push( this.userData.suppliers[i] );
                }
                // if(this.caRecord.supplierList.length == 1 && !this.caRecord.caSupplier){
                //     this.caRecord.caSupplier = this.caRecord.supplierList[0];
                // }
                if ( lookUpArrayIsReady ) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if ( this.caRecord.supplierList.length == 1 && !this.caRecord.caSupplier ) {
                        this.caRecord.caSupplier = this.caRecord.supplierList[0];
                        this.lookUpUIElementById.caSupplier.isReadOnly = true;
                    } else {
                        //Auto select default supplier if there is multiple available in list
                        if ( this.caRecord.supplierList.indexOf( this.userData.restrictSupplier ) > -1 ) {
                            this.caRecord.ncSupplier = this.userData.restrictSupplier;
                        }
                    }
                }
            }
            this.updateFactoryList();
            this.updateSiteCode();
            this.updateLocationCode();
        }
    }

    updateFactoryList () {
        this.caRecord.factoryList = [];
        if ( this.caType ) {
            let params = {
                "caType":       this.caType.type,
                "caTypeRev":    this.caType.typeRev,
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
            };
            this.caIdentificationService.getCaFactoryCodes( params )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        if ( message.indexOf( "exception" ) >= 0 ) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        this.caRecord.factoryList = data.factoryCodes;
                    }
                } );
        }
    }

    updateReleaseNum () {
        if ( this.caRecord && this.caRecord.caPo ) {
            this.caRecord.releaseNum = 0;
        } else if ( this.caRecord ) {
            this.caRecord.releaseNum = null;
        }
    }

    onSupplierChange () {
        this.updateSiteCode();
    }

    updateSiteCode ( lookUpArrayIsReady ) {
        if ( this.caRecord ) {
            if ( this.userData.restrictSupplier ) {
                this.caRecord.siteCodeList = [];
                let caSupplier = this.caRecord.caSupplier;
                for ( var i in this.userData.supplierSiteCodeMap[caSupplier] ) {
                    this.caRecord.siteCodeList.push( this.userData.supplierSiteCodeMap[caSupplier][i] );
                }
                if ( lookUpArrayIsReady ) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if ( this.caRecord.supplierList.length == 1 && this.caRecord.siteCodeList.length == 1 ) {
                        this.caRecord.siteCode = this.caRecord.siteCodeList[0];
                        this.lookUpUIElementById.siteCode.isReadOnly = true;
                    } else {
                        //Auto select default site code if there is multiple available in list
                        if ( this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ) {
                            this.caRecord.siteCode = this.userData.restrictSupplierSite;
                        }
                    }
                }
                //Clear the sitecode on supplier number change
                if ( this.caRecord.siteCodeList && this.caRecord.siteCode && this.caRecord.siteCodeList.indexOf( this.caRecord.siteCode ) < 0 ) {
                    this.caRecord.siteCode = "";
                }
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    updateLocationCode () {
        let params = {
            "appliesToCa":  "T",
            "businessUnit": this.userData.businessUnit
        };
        this.caIdentificationService.getLocationCodes( params ).then( data =>{
            if ( data.message ) {

            } else {
                this.caRecord.locationCodeList = data.locationCodesStringList;
            }
        } );
    }

    validateSupplierAndGetSiteCodes () {
        if ( this.caRecord && this.caRecord.caSupplier ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.caRecord.caSupplier
            };
            this.caIdentificationService.validateSupplier( params ).then( data=>{
                this.caRecord.siteCodeList = data.siteCodeList;
                if ( this.caRecord.siteCodeList && this.caRecord.siteCode && this.caRecord.siteCodeList.indexOf( this.caRecord.siteCode ) < 0 ) {
                    this.caRecord.siteCode = "";
                }
            } );
        }
    }

    lookUpPO () {
        this.isPoValid = true;
        if ( this.caIdentificationData.caTypes.poNumberValidate === "O" || this.caIdentificationData.caTypes.poNumberValidate === "D" ) {
            return this.isPoValid;
        }
        console.log( 'ngblur' );
        let params = {
            // supplierNum: this.caRecord.caSupplier,
            "businessUnit": this.userData.businessUnit,
            "poNumber":     this.caRecord.caPo,
            "poLine":       this.caRecord.caLn,
            "releaseNum":   this.caRecord.releaseNum
        };
        if ( params.poNumber && ( params.poLine || params.poLine == 0 ) && ( params.releaseNum || params.releaseNum == 0 ) ) {
            return this.caIdentificationService.validatePO( params )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        if ( message.indexOf( "exception" ) >= 0 ) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element( '#warningMess' ).modal( 'show' );
                        if ( !this.userData.restrictSupplier ) {
                            this.caRecord.caSupplier = "";
                            this.caRecord.siteCode = "";
                            this.lookUpUIElementById.caSupplier.isReadOnly = false;
                            this.lookUpUIElementById.siteCode.isReadOnly = false;
                        }
                        this.isPoValid = false;
                    } else {
                        this.caRecord.caPn = data.partNumber;
                        this.caRecord.mfgPartNumber = data.mfgPartNumber;
                        this.caRecord.caCommodity = data.commRefNum;
                        this.caRecord.caPnRev = data.partRevision;
                        this.caRecord.partDescription = data.partDesc;
                        this.caRecord.mslLevel = data.mslLevel;
                        this.caRecord.caBuyer = data.partBuyer;
                        this.caRecord.caModelNumber = data.modelNumber;
                        this.caRecord.caPartCriticality = data.partCriticalityCode;
                        this.caRecord.caSupplier = data.supplier;
                        this.caRecord.siteCode = data.siteCode;
                        this.updateSiteCode();
                        // data.siteCode? this.caRecord.siteCodeList = [data.siteCode] : [];
                        this.lookUpUIElementById.caSupplier.isReadOnly = true;
                        this.lookUpUIElementById.siteCode.isReadOnly = true;
                    }
                    return data;
                } );
        }
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.lookUpUIElementById.caSupplier.elementType = this.userData.restrictSupplier ? "dropdown" : "searchableinput";
        this.lookUpUIElementById.factoryCode.elementType = this.caIdentificationData.caTypes.useCaTypeToFactory == "T" ? "dropdown" : "searchableinput";
        this.formatDate();
        this.populateCodes( this.lookUpUIElementById );
        if ( this.caRecord ) {
            this.caRecordOrig = angular.copy( this.caRecord );
        }
        this.assingViewDataSources( this.criticalView, this.quantityView, this.standardView, this.adminDrawerView );
    }

    saveData ( cleanup ) {
        if ( this.validateRequiredField() ) {
            if ( this.isPoValid ) {
                this.caRecord.caSupplier = this.caRecord.caSupplier;
                this.caRecord.businessUnit = this.caRecord.businessUnit ? this.caRecord.businessUnit : this.userData.businessUnit;
                this.caRecord.caType = this.caRecord.caType ? this.caRecord.caType : this.caIdentificationData.caTypes.type;
                this.caRecord.typeRev = this.caRecord.typeRev ? this.caRecord.typeRev : this.caIdentificationData.caTypes.typeRev;
                let coRecordParams = angular.copy( this.caRecord );
                var siteCodeList = this.caRecord.siteCodeList;
                var locationCodeList = this.caRecord.locationCodeList;
                if ( coRecordParams.dateIdentified ) {
                    coRecordParams.dateIdentified = this.dateToFrmtDate( coRecordParams.dateIdentified );
                } else {
                    coRecordParams.dateIdentified = $( '#dateIdentified' ).val() ? $( '#dateIdentified' ).val() : null;
                }
                coRecordParams.caDateReq = coRecordParams.caDateReq ? this.dateToFrmtDate( coRecordParams.caDateReq ) : null;
                coRecordParams.dateResponseReceived = coRecordParams.dateResponseReceived ? this.dateToFrmtDate( coRecordParams.dateResponseReceived ) : null;
                coRecordParams.caExtension = coRecordParams.caExtension ? this.dateToFrmtDate( coRecordParams.caExtension ) : null;
                coRecordParams.loginId = this.userData.loginId;
                coRecordParams.isCaCreating = coRecordParams.casn ? false : true;
                coRecordParams.isCaUpdating = coRecordParams.isCaCreating ? false : true;
                if ( cleanup ) {
                    if ( !coRecordParams.isCaCreating ) {
                        super.saveAndCleanup( coRecordParams, cleanup );
                    }
                } else {
                    this.caIdentificationService.saveCaIdentification( coRecordParams )
                        .then( data => {
                            $log.info( 'Received: ', data );
                            let message = data.message;
                            if ( message ) {
                                if ( message.indexOf( "exception" ) >= 0 ) {
                                    this.warningMessage = message;
                                } else {
                                    this.warningMessage = this.vari[0][message];
                                }
                                angular.element( '#warningMess' ).modal( 'show' );
                            } else {
                                if ( this.state.previousState.name == "app.auditprocess.auditresult" || this.domain.isCAFromAM ) {
                                    this.domain.isCAFromAM = false;
                                    this.$state.go( 'app.auditprocess.auditresult', this.stateParams );
                                } else {
                                    if ( this.caRecord.casn ) {
                                        this.caRecord = this.caIdentificationData.caResults = angular.copy( data.caRecord );
                                        super.setHeaderInfo( this.caRecord, this.parentScope );
                                        this.caRecord.siteCodeList = siteCodeList;
                                        this.caRecord.locationCodeList = locationCodeList;
                                        this.caIdentificationData.caProcessCodes = data.caProcessCodes;
                                        this.caIdentificationData.caDefectLocation = data.caDefectLocation;
                                        this.caIdentificationData.caCode = data.caCode;
                                        this.caIdentificationData.caCauseCodes = data.caCauseCodes;
                                        this.caIdentificationData.riskAssessmentLevels = data.riskAssessmentLevels;
                                        this.caIdentificationData.subtierSuppliers = data.subtierSuppliers;
                                        this.caIdentificationData.caCategories = data.caCategories;
                                        this.eraseRedBorders();
                                        this.updateViews();
                                    } else {
                                        this.caRecord = this.caIdentificationData.caResults = angular.copy( data.caRecord );
                                        super.setHeaderInfo( this.caRecord, this.parentScope );
                                        this.caRecord.siteCodeList = siteCodeList;
                                        this.caRecord.locationCodeList = locationCodeList;
                                        this.caIdentificationData.caProcessCodes = data.caProcessCodes;
                                        this.caIdentificationData.caDefectLocation = data.caDefectLocation;
                                        this.caIdentificationData.caCode = data.caCode;
                                        this.caIdentificationData.caCauseCodes = data.caCauseCodes;
                                        this.caIdentificationData.riskAssessmentLevels = data.riskAssessmentLevels;
                                        this.caIdentificationData.subtierSuppliers = data.subtierSuppliers;
                                        this.caIdentificationData.caCategories = data.caCategories;
                                        this.eraseRedBorders();
                                        this.updateViews();
                                        this.caRecord.isCaViewOnly = false;

                                        let CaList = this.domain.getCaGridList();
                                        CaList.push( this.caRecord );
                                        this.domain.setCaGridList( CaList );
                                        this.domain.currentCaRecordIndex = ( this.domain.getCurrentGridResults().length );

                                        this.domain.setSelectedListRow( this.caRecord );
                                    }
                                    this.drawRedBorders();
                                }
                            }
                        } );
                }
            } else {
                this.warningMessage = this.vari[0].PART_NOT_FOUND;
                angular.element( '#warningMess' ).modal( 'show' );
            }
        } else {
            this.drawRedBorders();
        }
    }

    clickCancel () {
        this.caRecord = this.caIdentificationData.caResults = angular.copy( this.caRecordOrig );
        this.updateViews();
        this.$state.go( 'app.correctiveaction.calist' );
    }

    /**Set scrren in view only mode */
    setScreenViewOnly () {
        this.isCaViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
        if ( this.caIdentificationData.message ) {
            this.warningMessage = this.caIdentificationData.message;
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    applyMenuItemAccess () {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( this.isFromCaUIConfig == false ) {
            if ( this.userData.restrictSupplier ) {
                if ( !this.userData.menuAccessMap.PStsDiscrepancy336 ) {
                    this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
                    this.$state.go( 'error', { "data": this.warningMessage } );
                } else if ( this.userData.restrictSupplier && this.userData.menuAccessMap.PStsDiscrepancy336.accessType == "V" ) {
                    this.setScreenViewOnly();
                }
            } else if ( !this.userData.restrictSupplier ) {
                if ( !this.userData.menuAccessMap.CAtsDiscrepancy336 ) {
                    this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
                    this.$state.go( 'error', { "data": this.warningMessage } );
                } else if ( this.userData.menuAccessMap.CAtsDiscrepancy336.accessType == "V" ) {
                    this.setScreenViewOnly();
                }
            }
        }
    }

    /**Validate required fields */
    validateRequiredField () {
        let isValid = true;
        if ( this.lookUpUIElementById.caSummary.isRequired && !this.caRecord.caSummary ) {
            isValid = isValid ? false : isValid;
        }
        if ( this.lookUpUIElementById.siteCode.isRequired && this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && !this.caRecord.siteCode ) {
            isValid = isValid ? false : isValid;
        }
        if ( this.lookUpUIElementById.caPo.isRequired && !this.caRecord.caPo ) {
            isValid = isValid ? false : isValid;
        }
        if ( this.lookUpUIElementById.caLn.isRequired && this.isNullOrEmpty( this.caRecord.caLn ) ) {
            isValid = isValid ? false : isValid;
        }
        if ( this.lookUpUIElementById.releaseNum.isRequired && this.isNullOrEmpty( this.caRecord.releaseNum ) ) {
            isValid = isValid ? false : isValid;
        }
        if ( this.lookUpUIElementById.caSupplier.isRequired && this.isNullOrEmpty( this.caRecord.caSupplier ) ) {
            isValid = isValid ? false : isValid;
        }
        if ( this.lookUpUIElementById.caLocation.isRequired && this.isNullOrEmpty( this.caRecord.caLocation ) ) {
            isValid = isValid ? false : isValid;
        }
        if ( !isValid ) {
            this.warningMessage = this.vari[0].ENTER_REQUIRED_FIELDS;
            angular.element( '#warningMess' ).modal( 'show' );
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders () {
        this.lookUpUIElementById.caSummary.drawRedBorder = this.lookUpUIElementById.caSummary.isRequired && !this.caRecord.caSummary ? true : false;
        this.lookUpUIElementById.caLocation.drawRedBorder = this.lookUpUIElementById.caLocation.isRequired && !this.caRecord.caLocation ? true : false;
        this.lookUpUIElementById.caPo.drawRedBorder = this.lookUpUIElementById.caPo.isRequired && !this.caRecord.caPo ? true : false;
        this.lookUpUIElementById.caLn.drawRedBorder = this.lookUpUIElementById.caLn.isRequired && this.isNullOrEmpty( this.caRecord.caLn ) ? true : false;
        this.lookUpUIElementById.releaseNum.drawRedBorder = ( this.lookUpUIElementById.releaseNum.isRequired && this.isNullOrEmpty( this.caRecord.releaseNum ) ) ? true : false;
        this.lookUpUIElementById.caSupplier.drawRedBorder = this.lookUpUIElementById.caSupplier.isRequired && !this.caRecord.caSupplier ? true : false;
        this.lookUpUIElementById.siteCode.drawRedBorder = this.lookUpUIElementById.siteCode.isRequired && !this.caRecord.siteCode ? true : false;
    }

    /**Draw red borders around required fields. */
    eraseRedBorders () {
        this.lookUpUIElementById.caSummary.drawRedBorder = false;
    }

    /**Draw red asterisk after field label */
    drawAsterisks () {
        let caType = this.caIdentificationData.caTypes;
        if ( caType ) {
            this.lookUpUIElementById.caSummary.isRequired = caType.forceCaSummary === 'T' ? true : false;
            this.lookUpUIElementById.caPo.isRequired = ( caType.poNumberValidate === 'V' && caType.lockPoFld !== 'T' ) ? true : false;
            this.lookUpUIElementById.caLn.isRequired = ( caType.poNumberValidate === 'V' && caType.lockPoFld !== 'T' ) ? true : false;
            this.lookUpUIElementById.releaseNum.isRequired = ( caType.poNumberValidate === 'V' && caType.lockPoFld !== 'T' ) ? true : false;
            this.lookUpUIElementById.caLocation.isRequired = ( caType.locationValidate === 'V' && caType.lockLocationFld !== 'T' ) ? true : false;
        }
        this.lookUpUIElementById.caSupplier.isRequired = true;
        this.lookUpUIElementById.siteCode.isRequired = false;
        if ( this.lookUpUIElementById.siteCode && this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ) {
            this.lookUpUIElementById.siteCode.isRequired = true;
        }

        if ( this.userData.restrictSupplier && ( this.userData.restrictSupplier && this.userData.suppliers.length == 1 ) && ( this.userData.restrictSupplier && this.caRecord.siteCodeList.length == 1 ) ) {
            this.lookUpUIElementById.caSupplier.isReadOnly = true;
            this.lookUpUIElementById.siteCode.isReadOnly = true;
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        if ( this.caRecord ) {
            this.caRecord.dateIdentified = this.caRecord.dateIdentified ? this.frmtDateToDate( this.caRecord.dateIdentified ) : null;
            this.caRecord.caDateReq = this.caRecord.caDateReq ? this.frmtDateToDate( this.caRecord.caDateReq ) : null;
            this.caRecord.dateResponseReceived = this.caRecord.dateResponseReceived ? this.frmtDateToDate( this.caRecord.dateResponseReceived ) : null;
            this.caRecord.caExtension = this.caRecord.caExtension ? this.frmtDateToDate( this.caRecord.caExtension ) : null;
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        let caType = ( this.caRecord && this.caRecord.caType ) ? this.caRecord.caType : ( this.domain.getCaType() ? this.domain.getCaType().type : null );
        let caTypeRev = (this.caRecord && this.caRecord.typeRev)? this.caRecord.typeRev : (this.domain.getCaType() ? this.domain.getCaType().typeRev : null);
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   'caIdentification',
            "typeCode":     caType,
            typeRev:        caTypeRev,
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout( params ).then( result =>{
            if ( result && angular.isString( result.layoutObject ) ) {
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                this.defaultUiFields();
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ] );
                    if ( uiLayoutObj.criticalView ) {
                        this.criticalView = this.mergeUiLayout( uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.quantityView ) {
                        this.quantityView = this.mergeUiLayout( uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.standardView ) {
                        this.standardView = this.mergeUiLayout( uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.adminDrawerView ) {
                        this.adminDrawerView = this.mergeUiLayout( uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements );
                    }
                }
            } else {
                this.defaultUiFields();
                $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + caType );
                if ( result && result.message ) {
                    $log.warn( "Error from server on uiLoad: ", result.message );
                }
            }
            this.assingViewDataSources( this.criticalView, this.quantityView, this.standardView, this.adminDrawerView );
            let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
            this.enableDisableField();
            if ( this.domain.getIsStateFromCaUIConfig() == true ) {
                // this.setScreenViewOnly();
                this.isCaViewOnly = true;
                this.isFromCaUIConfig = true;
            } else if ( this.caRecord && this.caRecord.casn ) {
                if ( ( ( this.caRecord.caStatus && this.caRecord.caStatus !== 'NEW' ) || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA ) ) || this.caIdentificationData.recordAlreadyLocked ) {
                    this.setScreenViewOnly();
                }
            }
            this.applyMenuItemAccess();
            this.drawAsterisks();
            this.updateViews();
        } );
    }

    /** Disable and enable field based on CA type */
    enableDisableField () {
        let caType = this.caIdentificationData.caTypes;
        if ( caType ) {
            this.lookUpUIElementById.caLotQty.isReadOnly = caType.lockCaLotQty === 'T' ? true : false;
            this.lookUpUIElementById.caQtyInsp.isReadOnly = caType.lockCaQtyInsp === 'T' ? true : false;
            this.lookUpUIElementById.caQtyNc.isReadOnly = caType.lockCaQtyNc === 'T' ? true : false;
            this.lookUpUIElementById.caPo.isReadOnly = caType.lockPoFld === 'T' ? true : false;
            this.lookUpUIElementById.caLn.isReadOnly = caType.lockPoLineFld === 'T' ? true : false;
            this.lookUpUIElementById.releaseNum.isReadOnly = caType.lockPoFld === 'T' ? true : false;
            this.lookUpUIElementById.factoryCode.isReadOnly = caType.lockFactoryFld === 'T' ? true : false;
            this.lookUpUIElementById.programCode.isReadOnly = caType.lockProgramFld === 'T' ? true : false;
            this.lookUpUIElementById.project.isReadOnly = caType.lockProjectFld === 'T' ? true : false;
            this.lookUpUIElementById.caSupPn.isVisible = caType.supplierPartValidate === 'D' ? false : true;
            this.lookUpUIElementById.caPo.isVisible = caType.poNumberValidate === 'D' ? false : true;
            this.lookUpUIElementById.caLn.isVisible = caType.poNumberValidate === 'D' ? false : true; //If PO number is disabled then PO line is not needed
            this.lookUpUIElementById.releaseNum.isVisible = caType.poNumberValidate === 'D' ? false : true; //If PO number is disabled then release number is not needed
        }
        if ( this.lookUpUIElementById.siteCode ) {
            this.lookUpUIElementById.siteCode.isVisible = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        }
        if ( this.caRecord.modLinkFrom == "AM" ) {
            this.lookUpUIElementById.caSupplier.isReadOnly = ( this.caRecord.caSupplier ) ? true : false;
            this.lookUpUIElementById.siteCode.isReadOnly = ( this.caRecord.siteCode ) ? true : false;
            this.lookUpUIElementById.caPo.isReadOnly = ( this.caRecord.caPo ) ? true : false;
            this.lookUpUIElementById.caLn.isReadOnly = ( this.caRecord.caLn ) ? true : false;
            this.lookUpUIElementById.releaseNum.isReadOnly = ( this.caRecord.releaseNum ) ? true : false;
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        let caType = this.caType.type;
        let typeRev = this.caType.typeRev;
        let criticalView = this.getViewWithoutDataSources( this.criticalView );
        let quantityView = this.getViewWithoutDataSources( this.quantityView );
        let standardView = this.getViewWithoutDataSources( this.standardView );
        let adminDrawerView = this.getViewWithoutDataSources( this.adminDrawerView );

        let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     caType,
            typeRev:        typeRev,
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

    processToWCA () {
        let params = {
            "nextState":    'WCA',
            "currentState": this.caRecord.caStatus,
            "casn":         this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.caIdentificationData.caResults = data.caRecord;
                this.caIdentificationData.calineCaCo = data.calineCaCo;
                this.$state.go( 'app.correctiveaction.cacausecorrectiveaction', params );
            }
        } );
    }

    openCaSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( supplierRowData ) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.caRecord.caSupplier = supplierRowData.supplierNumber;
    }

    getDefaultContacts () {
        let params = {
            "supplier":     this.caRecord.caSupplier,
            "siteCode":     this.caRecord.siteCode,
            "businessUnit": this.caRecord.businessUnit
        };
        this.dataService.getSupplierDefaultContacts( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                if ( data.data.contactList.length > 0 ) {
                    this.defaultContacts[0] = data.data.contactList[0];
                    if ( data.data.contactList[1] ) {
                        this.defaultContacts[1] = data.data.contactList[1];
                    }
                }
            }
        } );
    }

    reassignCaPrompt () {
        if ( !this.isNullOrEmpty( this.caRecord.casn ) && this.caRecord.casn != 0 ) {
            if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
                this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                angular.element( '#reassignModel' ).modal( 'show' );
                openReassignModal( this.caType, this, "CA" );
            }
        } else {
            this.warningMessage = this.vari[0].SAVE_CA_FIRST;
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    reassignCa ( newWhoResp ) {
        if ( !this.isNullOrEmpty( this.caRecord.casn ) && this.caRecord.casn != 0 ) {
            let params = {
                "businessUnit":      this.userData.businessUnit,
                "supplierNumber":    this.caRecord.caSupplier,
                "casn":              this.caRecord.casn,
                "reassignComntText": this.reassignComntText ? this.reassignComntText : null,
                "newCaWhoResp":      newWhoResp,
                "isSupplier":        this.userData.restrictSupplier ? true : false
            };
            this.dataService.reassignCa( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.updateCaRecordFieldAfterReassign( data.data.caRecord );
                    this.warningMessage = this.vari[0].CA_REASSIGNED_TO + " " + data.data.caRecord.caWhoResp;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } );
        } else {
            this.warningMessage = this.vari[0].SAVE_CA_FIRST;
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    updateCaRecordFieldAfterReassign ( caRecord ) {
        this.caRecord.whoModified = caRecord.whoModified;
        this.caRecord.dateModified = caRecord.dateModified;
        this.caRecord.revision = caRecord.revision;
        this.caRecord.nextEscDate = caRecord.nextEscDate;
        this.caRecord.lastEscLoginId = caRecord.lastEscLoginId;
        this.caRecord.caWhoResp = caRecord.caWhoResp;
        this.caRecord.correctPk = caRecord.correctPk;
        super.setHeaderInfo( this.caRecord, this.parentScope );
    }

    changeState () {
        this.continueWithoutSaving = true;
        angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            this.$state.go( this.goingToStateWithoutSaving, {} );
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if ( event ) {
                    //Need to show warning when user wants to navigate to different screen without creating a CA
                    if ( !this.isFromCaUIConfig && !this.caRecord.casn && !this.continueWithoutSaving ) {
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
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.caRecord && this.caRecord.casn > 0 ) {
                    super.unlockCa( this.caRecord.casn );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    this.saveData( true );
                    super.unlockCa( this.caRecord.casn );
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    // Part Number tab

    insertPartNumber () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.caRecord.caPn = selectedRow[0].partNumber;
    }

    // PO Number tab

    insertPoNumber () {
        angular.element( '#poNumberQuery' ).modal( 'show' );
        openPoNumberFindForm( this, true );
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        this.caRecord.caPo = selectedRow[0].poNumber;
    }

    //program find form
    programFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( programRowData ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.caRecord.caProgramcode = programRowData[0].programCode;
    }

    //project find form
    projectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( projectRowData ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.caRecord.caProject = projectRowData[0].project;
    }

    //factory find form
    factoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( factoryRowData ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.caRecord.caFactoryCode = factoryRowData[0].factoryCode;
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    //location find form
    openLocationFindForm () {
        let findFormParams = {};
        findFormParams.moduleType = "CA";

        angular.element( '#locationQuery' ).modal( 'show' );
        openLocationFindForm( this, findFormParams );
    }

    locationFindFormGridClickOK ( RowData ) {
        angular.element( '#locationQuery' ).modal( 'hide' );
        this.caRecord.caLocation = RowData[0].locateCode;
    }
}

export default CaIdentificationController;
