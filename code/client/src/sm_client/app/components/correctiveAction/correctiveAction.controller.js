// LINT_TAG DE999CE329ED4E4F98354B50079D07BDBCE4C4981F6731DF5DE49F02E42BA3FE
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

class CorrectiveActionController extends ComponentController {
    constructor ( name, dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = correctiveactiondomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caTypeListConfigGenericName = 'catypelist';
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.correctiveactionservice = correctiveactionservice;
        this.vari = this.dataService.returnLanguage();
        this.getPwadmin();
        this.setReassignButton();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );        
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation ( ) {
        let elementIds = {};
        for ( let element in this.lookUpUIElementById) {
            if( this.lookUpUIElementById[element].isCustomElement ) {
                elementIds[this.lookUpUIElementById[element].elementId] = this.lookUpUIElementById[element].isRequired ? "T" : "F";
            }
        }
        if ( this.hasCustomElement && this.isCustomElementUpdated ) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.caType.ncTypePk,
                "moduleRev":         this.caType.typeRev,
                "moduleName":        "CA",
                "loginId":           this.userData.loginId,
                "elementIds":        elementIds,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.dataService.updateRecordsToElementsRelation( params ).then( result => {
                let message = result.data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage( this.warningMessage );
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            } );
        }
    }

    setHeaderInfo ( rowData, thisScope ) {
        if ( rowData ) {
            thisScope.revision = rowData.revision;
            thisScope.caStatus = rowData.caStatus;
            thisScope.whoModified = rowData.whoModified;
            thisScope.dateModified = rowData.dateModified;
            thisScope.caWhoResp = rowData.caWhoResp;
            thisScope.caSupplier = rowData.caSupplier;
            thisScope.siteCode = rowData.siteCode;
            thisScope.businessUnit = rowData.businessUnit;
            thisScope.modLinkFrom = rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn( rowData.modLinkSn ) : "";
            thisScope.canumber = rowData.canumber;
            thisScope.casn = rowData.casn;
        }
    }

    getUserHasEditAccess ( thisScope, portalTab, normalTab ) {
        if ( thisScope.userData.restrictSupplier ) {
            return ( !thisScope.objectIsEmpty( portalTab ) && portalTab.accessType == 'E' );
        } else {
            return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType == 'E' );
        }
    }

    getUserCanViewPage ( thisScope, portalTab, normalTab ) {
        if ( thisScope.userData.restrictSupplier ) {
            return ( !thisScope.objectIsEmpty( portalTab ) && portalTab.accessType != 'N' );
        } else {
            return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
        }
    }

    isProcessEnabled () {
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled () {
        return this.domain.getReassignEnabled();
    }

    setReassignButton () {
        this.domain.setReassignEnabled( this.domain.userHasEditAccess && this.Scope.name.indexOf( 'calist' ) == -1 && this.domain.getCaRecord() && this.domain.getCaRecord().isCaViewOnly == false && this.domain.getCaRecord().caStatus != 'CLS' );
    }

    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getCaPwAdmin( params )
            .then( data => {
                $log.info( 'get pwadmin: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.setCaPwadmin( data.data.caPwadmin );
                }
            } );
    }

    getPaddedSn ( casn ) {
        if ( casn != null ) {
            let padding = "00000000";
            let paddedCasn = padding.substring( casn.toString().length ) + casn;
            return paddedCasn;
        } else {
            return "";
        }
    }

    navigateToIdentification () {
        this.$state.go( 'app.correctiveaction.caidentification', {} );
    }

    processCa ( params ) {
        return this.dataService.processCa( params ).then( result => result.data );
    }

    processNc ( params ) {
        return this.dataService.processNc( params ).then( result => result.data );
    }

    getCALine ( lines, currentLetter ) {
        if ( currentLetter != '' ) {
            if ( lines && lines.length > 0 ) {
                for ( let i = 0; i < lines.length; i++ ) {
                    if ( lines[i].caLetter === currentLetter ) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getCALineIndex ( lines, currentLetter ) {
        if ( lines && lines.length > 0 ) {
            for ( let i = 0; i < lines.length; i++ ) {
                if ( lines[i].caLetter === currentLetter ) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
    }

    getLetterFromNumber ( currentNumber ) {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

    getNumberFromLetter ( letter ) {
        if ( letter.length > 1 ) {
            return ( letter.charCodeAt( 0 ) - 64 ) * 26 + letter.charCodeAt( 1 ) - 65;
        } else {
            return letter.charCodeAt( 0 ) - 65;
        }
    }

    getHighestCALine ( lines ) {
        if ( lines && lines.length > 0 ) {
            let largestCALineIndex = 0;
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].caLetter ) > this.getNumberFromLetter( lines[largestCALineIndex].caLetter ) ) {
                    largestCALineIndex = i;
                }
            }
            return lines[largestCALineIndex];
        }
        return {};
    }

    getMessageOrException ( message ) {
        if ( message ) {
            if ( message.indexOf( "exception" ) >= 0 ) {
                return message;
            } else {
                return this.vari[0][message];
            }
        } else {
            return null;
        }
    }

    saveAndCleanup ( request, cleanup ) {
        return this.dataService.saveAndCleanupCa( request, cleanup );
    }

    unlockCa ( casn, cleanup ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       casn,
            "moduleCode":   "CA"
        };

        this.dataService.unlockCa( params, cleanup );
        this.domain.setSelectedViewOnlyStatus( true );
        this.setReassignButton();
    }

    lockCa ( casn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       casn,
        };

        this.dataService.lockCa( params ).then ( () => {
            this.domain.setSelectedViewOnlyStatus( false );
            this.setReassignButton();
        } );
    }

    printCa () {
        $( 'input:text, input[type="date"]' ).each( function () {
            $( this ).attr( 'value', $( this ).val() );
        } );
        $( 'input[type="checkbox"]' ).each( function () {
            var $this = $( this );
            if ( $this.is( ':checked' ) ) {
                $this.attr( 'checked', true );
            } else {
                $this.removeAttr( 'checked' );
            }
        } );
        $( '#print-view-container' ).printThis( {
            "printContainer": true, // preserve the BASE tag, or accept a string for the URL
            "formValues":     true, // copy classes from the html & body tag
        } );
    }

    //navigation
    navigateCaRecord ( indexMove ) {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectCaGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectCaGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectCaGridRow( this.domain.currentCaRecordIndex + indexMove );
            }
        }
    }

    selectCaGridRow ( index ) {
        if ( index > -1 ) {
            if ( this.domain.getCaRecord() && this.domain.getCaRecord().casn > 0 ) {
                this.unlockCa( this.domain.getCaRecord().casn );
            }

            this.domain.currentCaRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCaRecordIndex], this.Scope );
        }
    }

    prevRecord () {
        this.navigateCaRecord ( -1 );
    }

    nextRecord () {
        this.navigateCaRecord ( 1 );
    }

    firstRecord () {
        this.navigateCaRecord ( 0 );
    }

    lastRecord () {
        this.navigateCaRecord( this.domain.currentGridResults.length );
    }

    setCurrentRecord ( record, scope ) {
        // this.setHeaderInfo( record, scope );
        this.domain.setSelectedListRow( record );
        this.domain.setCaRecord( {} );
        this.domain.setCaType( {} );
        this.correctiveactionservice.getCaData( record )
            .then( data => {
                if ( !data.message || data.messageType === 'INFO' ) {
                    this.updateDomainData( data, scope );
                    this.lockCa( data.caResults.casn );
                    this.scope.$broadcast( 'CA_RECORD_CHANGED' );
                }
            } );
    }

    updateDomainData ( caData, scope ) {
        this.formatDatesUX( caData.caResults );
        // this.domain.setDomainData( data, scope );
        this.domain.setCaData( caData );
        this.setHeaderInfo( caData.caResults, scope );
    }

    formatDatesUX ( caRecord ) {
        if ( caRecord ) {
            caRecord.caActionBy = caRecord.caActionBy ? this.frmtDateToDate( caRecord.caActionBy ) : null;
            caRecord.caDateCreat = caRecord.caDateCreat ? this.frmtDateToDate( caRecord.caDateCreat ) : null;
            caRecord.caDateEff = caRecord.caDateEff ? this.frmtDateToDate( caRecord.caDateEff ) : null;
            caRecord.caDateReq = caRecord.caDateReq ? this.frmtDateToDate( caRecord.caDateReq ) : null;
            caRecord.caDAnswer = caRecord.caDAnswer ? this.frmtDateToDate( caRecord.caDAnswer ) : null;
            caRecord.caEffectivity = caRecord.caEffectivity ? this.frmtDateToDate( caRecord.caEffectivity ) : null;
            caRecord.caExtension = caRecord.caExtension ? this.frmtDateToDate( caRecord.caExtension ) : null;
            caRecord.caFlwActionDue = caRecord.caFlwActionDue ? this.frmtDateToDate( caRecord.caFlwActionDue ) : null;
            caRecord.caFlwDate = caRecord.caFlwDate ? this.frmtDateToDate ( caRecord.caFlwDate ) : null;
            caRecord.customerDueDate = caRecord.customerDueDate ? this.frmtDateToDate( caRecord.customerDueDate ) : null;
            caRecord.dateEffectVerified = caRecord.dateEffectVerified ? this.frmtDateToDate( caRecord.dateEffectVerified ) : null;
            caRecord.dateIdentified = caRecord.dateIdentified ? this.frmtDateToDate( caRecord.dateIdentified ) : null;
            caRecord.dateModified = caRecord.dateModified ? this.frmtDateToDate( caRecord.dateModified ) : null;
            caRecord.datePcaVerified = caRecord.datePcaVerified ? this.frmtDateToDate( caRecord.datePcaVerified ) : null;
            caRecord.dateResponseReceived = caRecord.dateResponseReceived ? this.frmtDateToDate( caRecord.dateResponseReceived ) : null;
            caRecord.dateSubmitToCust = caRecord.dateSubmitToCust ? this.frmtDateToDate( caRecord.dateSubmitToCust ) : null;
            caRecord.flwDateModified = caRecord.flwDateModified ? this.frmtDateToDate( caRecord.flwDateModified ) : null;
        }
    }

    formatDatesDB ( caRecord ) {
        if ( caRecord ) {
            caRecord.caActionBy = caRecord.caActionBy ? this.dateToFrmtDate( caRecord.caActionBy ) : null;
            caRecord.caDateCreat = caRecord.caDateCreat ? this.dateToFrmtDate( caRecord.caDateCreat ) : null;
            caRecord.caDateEff = caRecord.caDateEff ? this.dateToFrmtDate( caRecord.caDateEff ) : null;
            caRecord.caDateReq = caRecord.caDateReq ? this.dateToFrmtDate( caRecord.caDateReq ) : null;
            caRecord.caDAnswer = caRecord.caDAnswer ? this.dateToFrmtDate( caRecord.caDAnswer ) : null;
            caRecord.caEffectivity = caRecord.caEffectivity ? this.dateToFrmtDate( caRecord.caEffectivity ) : null;
            caRecord.caExtension = caRecord.caExtension ? this.dateToFrmtDate( caRecord.caExtension ) : null;
            caRecord.caFlwActionDue = caRecord.caFlwActionDue ? this.dateToFrmtDate( caRecord.caFlwActionDue ) : null;
            caRecord.caFlwDate = caRecord.caFlwDate ? this.dateToFrmtDate ( caRecord.caFlwDate ) : null;
            caRecord.customerDueDate = caRecord.customerDueDate ? this.dateToFrmtDate( caRecord.customerDueDate ) : null;
            caRecord.dateEffectVerified = caRecord.dateEffectVerified ? this.dateToFrmtDate( caRecord.dateEffectVerified ) : null;
            caRecord.dateIdentified = caRecord.dateIdentified ? this.dateToFrmtDate( caRecord.dateIdentified ) : null;
            caRecord.dateModified = caRecord.dateModified ? this.dateToFrmtDate( caRecord.dateModified ) : null;
            caRecord.dateModified = caRecord.dateModified ? this.dateToFrmtDate( caRecord.dateModified ) : null;
            caRecord.datePcaVerified = caRecord.datePcaVerified ? this.dateToFrmtDate( caRecord.datePcaVerified ) : null;
            caRecord.dateResponseReceived = caRecord.dateResponseReceived ? this.dateToFrmtDate( caRecord.dateResponseReceived ) : null;
            caRecord.dateSubmitToCust = caRecord.dateSubmitToCust ? this.dateToFrmtDate( caRecord.dateSubmitToCust ) : null;
            caRecord.flwDateModified = caRecord.flwDateModified ? this.dateToFrmtDate( caRecord.flwDateModified ) : null;
        }
    }

    isEditingRecord () {
        return ( this.domain.currentGridResults && ( this.domain.getIsCaUpdating() || this.domain.getIsCaCreating() ) );
    }

    allowPrev () {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentCaRecordIndex > 0 );
    }

    allowNext () {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentCaRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    saveOrCancelData () {
        let canSave = false;
        // users can save without being able to create a document
        if ( this.domain.getCaRecord() && this.domain.userHasEditAccess && this.isEditingRecord() ) {
            canSave = true;
        }

        if ( this.domain.getCaPwadmin().allowDocumentCreation == 'T' ) {
            if ( this.Scope.canumber == "CA-NEW" ) {
                canSave = true;
            }
            if ( this.domain.isCAFromAM ) {
                canSave = true;
            }
        }
        return canSave;
    }

    canCreateCorrectiveAction () {
        return ( this.domain.userHasEditAccess && !this.isEditingRecord() && ( this.domain.getCaPwadmin().allowDocumentCreation == 'T' ) );
    }

    //no CA delete functionality
    canDeleteCA () {
        return false;
    }

    cancelChanges () {
        if ( this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getCaRecord() ) {
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCaRecordIndex], this.Scope );
            this.domain.setIsCaCreating( false );
            this.domain.setIsCaUpdating( false );
            //this.scope.$broadcast('CA_RECORD_CHANGED');
        } else {
            this.domain.clear();
            // this.domain.setCAList( {} );
            this.domain.setCaData( {} );
            this.domain.setIsCaCreating( false );
            this.domain.setIsCaUpdating( false );

            this.$state.go( 'app.correctiveaction.calist' );
        }
    }

    saveChanges () {
        this.scope.$broadcast( 'CA_RECORD_SAVE' );
    }

    process () {
        this.scope.$broadcast( 'CA_RECORD_PROCESS' );
    }

    createCorrectiveAction () {
        //Clear domain data
        this.caTypeListGridConfig = this.getCaTypeListGrid();
        this.correctiveactionservice.getCaTypeList()
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.caTypeListGridData = data.caTypes;
                    // this.domain.setCAList(this.caListGridData);
                }
            } );
        angular.element( '#CaTypeSelect' ).modal( 'show' );
        // this.domain.setDomainData([]);
        // this.navigateToIdentificationTab();
    }

    navigateToIdentificationTab ( caRecord ) {
        this.setHeaderInfo( caRecord, this.Scope );
        this.navigateToIdentification();
    }

    objectIsEmpty ( obj ) {
        return ( !obj || Object.keys( obj ).length <= 0 );
    }

    caTypeSelectOKClick () {
        $log.info( 'Submit CA type' );
        let newCaRecord = {
            "revision":     1,
            "caStatus":     'NA',
            "whoModified":  'NA',
            "caWhoResp":    this.userData.loginId,
            "caSupplier":   this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "canumber":     'CA-NEW'
        };
        this.setHeaderInfo( newCaRecord, this.Scope );
        let dataGrid = getGridInstance( this.caTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        let self = this;
        angular.element( '#CaTypeSelect' ).modal( 'hide' );

        if ( selectedRows.length > 0 ) {
            let caType = selectedRows[0];
            this.domain.clear();
            this.domain.setCaData( {} );

            let params = {
                "casn":         0,
                "caType":       caType.type,
                "typeRev":      caType.typeRev,
                "isCaViewOnly": true,
                "siteCode":     ""
            };

            this.correctiveactionservice.getCaData( params )
                .then( data => {
                    if ( !data.message || data.messageType === 'INFO' ) {
                        self.domain.setCaData( data );
                        self.domain.setCaRecord( newCaRecord );
                        self.domain.setSelectedListRow( null );
                        self.domain.setIsCaCreating( true );
                        self.domain.setIsCaUpdating( false );
                        self.domain.setCaType( caType );
                        self.navigateToIdentificationCreate();
                    }
                } );
        }
    }

    navigateToIdentificationCreate () {
        this.$state.go( 'app.correctiveaction.caidentification', {} );
        this.scope.$broadcast( 'CA_RECORD_CREATE' );
    }

    getCaTypeListGrid () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.correctiveactionservice.getCaTypeListGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.caTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            if ( gridDoubleClick( e ) ) {
                this.caTypeSelectOKClick();
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.jQueryEvent.key );
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.caTypeSelectOKClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element( '#CaTypeSelect' ).modal( 'hide' );
                    break;
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.caTypeListGridContainer, this.caTypeListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    downloadReport () {
        if ( this.validateRequestData() ) {
            let form = this.constructDownloadForm();
            form.submit();
            document.body.removeChild( form );
        }
        return;
    }

    validateRequestData () {
        let isValid = true;
        if ( !this.canumber || !this.userData.businessUnit ) {
            $log.info( "Select Corrective Action before continue." );
            isValid = false;
            // this.warningMessage = "Select Corrective Action before continue.";
            // angular.element('#warningMess').modal('show');
        }
        //Todo
        return isValid;
    }

    reassignCaPrompt () {
        let caRecord = this.domain.getCaRecord();

        if ( !this.isNullOrEmpty( caRecord.casn ) ) {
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
        let caRecord = this.domain.getCaRecord();
        if ( !this.isNullOrEmpty( caRecord.casn ) && caRecord.casn != 0 ) {
            let params = {
                "businessUnit":      this.userData.businessUnit,
                "supplierNumber":    caRecord.caSupplier,
                "casn":              caRecord.casn,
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

    updateCaRecordFieldAfterReassign ( data ) {
        let caRecord = this.domain.getCaRecord();
        caRecord.whoModified = data.whoModified;
        caRecord.dateModified = data.dateModified;
        caRecord.revision = data.revision;
        caRecord.nextEscDate = data.nextEscDate;
        caRecord.lastEscLoginId = data.lastEscLoginId;
        caRecord.caWhoResp = data.caWhoResp;
        caRecord.correctPk = data.correctPk;
        this.domain.setCaRecord( caRecord );
        super.setHeaderInfo( caRecord, this.parentScope );
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'ca/getReport';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForReport();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForReport () {
        let params = {};
        params.casn = this.casn;
        params.businessUnit = this.userData.businessUnit;
        return params;
    }

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.caWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)
    }

    drilldownRevisedBy() {
        this.viewInfoDrilldown(this.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)
    }

    setRecord(record, scope) {
        this.setHeaderInfo(record, scope);
        this.domain.setCaType([]);
        this.domain.setSelectedListRow(record);
    }

    saveCaType(){
        let defer = $.Deferred();
        let promise = defer.promise();
        this.caTypeDomain.convertDataForServer(this.caTypeDomain.currentSelectedRecord);
        let params = {
            caTypeRecord: this.caTypeDomain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit,
            isNew: this.caTypeDomain.newRecord
        }
        if(params.caTypeRecord.type && params.caTypeRecord.type != '') {
            this.dataService.updateSaveCaTypeRecord(params).then(result => {
                let data = result.data;
                if(data.message) {
                    defer.resolve(false);
                } else {
                    this.caTypeDomain.currentSelectedRecordOriginalData = data.caTypeRecord;
                    this.caTypeDomain.convertDataForUi(this.caTypeDomain.currentSelectedRecordOriginalData);
                    this.caTypeDomain.currentSelectedRecord = angular.copy(this.caTypeDomain.currentSelectedRecordOriginalData);
                    this.caTypeDomain.updateCaTypeGridData();
                    this.caTypeDomain.clearFlags();
                    this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
                    this.caType = this.domain.getCaType();
                    defer.resolve(true);
                }
            });
        } else {
            this.caTypeDomain.convertDataForUi(this.caTypeDomain.currentSelectedRecord);
            defer.resolve(false);
        }
        return promise;
    }
}

export default CorrectiveActionController;
