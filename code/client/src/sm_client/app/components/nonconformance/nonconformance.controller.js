// LINT_TAG C86BEF1CD3F1A8DEFBA65E2626B116367F01EB505A79B42FE55F604F0B3ED737
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { hideFirstPane, showFirstPane } from '../splitter/splitter'

class NonconformanceController extends ComponentController {
    constructor ( name, dataService, nonconformancedomain, nonconformanceservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = nonconformancedomain;
        this.nonconformanceservice = nonconformanceservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.getPwadmin();
        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        this.ncTypeListGridData = [];
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.domain.isShopFloorNc = ( $state.current.name.includes( 'shopfloorexecution' ) );
        // for standalone this should always be true, from external need to set according to their rules
        this.domain.externalCreateFlag = ( !this.domain.isShopFloorNc );

        this.domain.isNcUpdating = false;
        this.domain.isNcCreating = false;
        this.domain.userHasEditAccess = this.getUserHasEditAccess( this );

        this.setReassignButton();

        $scope.$on( 'UPDATE_LANG', function () {
            this.vari = this.dataService.returnLanguage();
        } );

        if ( this.objectIsEmpty( this.userData.menuAccessMap.NCfrmNcProcess65 ) || this.userData.menuAccessMap.NCfrmNcProcess65 == 'N' ) {
            $state.go( this.$state.previousState.name );
        }
    }

    getUserHasEditAccess ( thisScope ) {
        if ( this.userData.restrictSupplier ) {
            return ( !thisScope.objectIsEmpty( thisScope.userData.menuAccessMap.PSfrmNcProcess65 ) && thisScope.userData.menuAccessMap.PSfrmNcProcess65.accessType == 'E' );
        } else {
            return ( !thisScope.objectIsEmpty( thisScope.userData.menuAccessMap.NCfrmNcProcess65 ) && thisScope.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'E' );
        }
    }

    //Set the header information
    setHeaderInfo ( rowData, thisScope ) {
        if ( rowData ) {
            thisScope.revision = rowData.revision;
            thisScope.ncStatus = rowData.ncStatus;
            thisScope.ncType = rowData.ncType;
            thisScope.ncTypeRev = rowData.ncTypeRev;
            thisScope.whoModified = rowData.whoModified;
            thisScope.dateModified = rowData.dateModified;
            thisScope.ncWhoResp = rowData.ncWhoResp;
            thisScope.ncSupplier = rowData.ncSupplier;
            thisScope.siteCode = rowData.siteCode;
            thisScope.businessUnit = rowData.businessUnit;
            thisScope.modLinkFrom = rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn( rowData.modLinkSn ) : "";
            thisScope.ncnumber = ( rowData.ncNumber ? rowData.ncNumber : rowData.ncnumber );
            thisScope.ncsn = rowData.ncsn;
        }
    }

    emptyHeaderInfo ( thisScope ) {
        thisScope.revision = "";
        thisScope.ncStatus = "";
        thisScope.ncType = "";
        thisScope.ncTypeRev = "";
        thisScope.whoModified = "";
        thisScope.dateModified = "";
        thisScope.ncWhoResp = "";
        thisScope.ncSupplier = "";
        thisScope.siteCode = "";
        thisScope.businessUnit = "";
        thisScope.modLinkFrom = "";
        thisScope.ncnumber = "";
        thisScope.ncsn = "";
    }

    setReassignButton () {
        this.domain.setReassignEnabled( this.domain.userHasEditAccess && this.Scope.name.indexOf( 'nclist' ) == -1 && this.domain.getSelectedListRow() && this.domain.getSelectedListRow().isNcViewOnly == false && this.domain.getSelectedListRow().ncStatus != 'CLS' );
    }

    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getNcPwAdmin( params )
            .then( data => {
                $log.info( 'get pwadmin: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.setPwadmin( data.data.ncPwAdmin );
                }
            } );
    }

    getPaddedSn ( ncsn ) {
        if ( ncsn != null ) {
            let padding = "00000000";
            let paddedNcsn = padding.substring( ncsn.toString().length ) + ncsn;
            return paddedNcsn;
        } else {
            return "";
        }
    }

    navigateToIdentification ( params ) {
        // this.$state.go('app.nonconformance.ncidentification', params);
        this.navigateToPage( 'ncidentification', params );
    }

    objectIsEmpty ( obj ) {
        return ( !obj || Object.keys( obj ).length <= 0 );
    }

    getNc ( row ) {
        if ( row ) {
            if ( !row.isNcViewOnly ) {
                row.isNcViewOnly = ( !this.domain.userHasEditAccess || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC ) ) ? true : false;
                // ((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC))? true : false;
            }
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           row.ncsn,
                "ncnumber":       row.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   row.isNcViewOnly
            };
            return this.dataService.getNcRecord( request );
        }
    }

    getNCLine ( lines, currentLetter ) {
        if ( currentLetter != '' ) {
            if ( lines && lines.length > 0 ) {
                for ( let i = 0; i < lines.length; i++ ) {
                    if ( lines[i].ncLetter === currentLetter ) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getNCLineIndex ( lines, currentLetter ) {
        if ( lines && lines.length > 0 ) {
            for ( let i = 0; i < lines.length; i++ ) {
                if ( lines[i].ncLetter === currentLetter ) {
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

    getHighestNCLine ( lines ) {
        if ( lines && lines.length > 0 ) {
            let largestNCLineIndex = 0;
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].ncLetter ) > this.getNumberFromLetter( lines[largestNCLineIndex].ncLetter ) ) {
                    largestNCLineIndex = i;
                }
            }
            return lines[largestNCLineIndex];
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

    unlockNc ( ncsn, cleanup ) {
        // if ( this.domain.lockedNcsn != 0 ) {
        if ( ncsn != 0 ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "ncsn":         ncsn,
                "moduleCode":   "NC"
            };

            this.dataService.unlockNc( params, cleanup );
            this.domain.lockedNcsn = 0;
        }
    }

    lockNc ( ncsn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "ncsn":         ncsn,
        };

        this.dataService.nonconformanceLock( params );
        this.domain.lockedNcsn = ncsn;
    }

    saveAndCleanup ( request, cleanup ) {
        this.ncDataWasSaved() ;
        return this.dataService.saveAndCleanupNc( request, cleanup );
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
        //Todo
        if ( !this.ncsn || !this.userData.businessUnit ) {
            $log.info( "Select Nonconformance before continue." );
            isValid = false;
            // this.warningMessage = "Select Nonconformance before continuing.";
            // angular.element('#warningMess').modal('show');
        }
        return isValid;
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'nc/getReport';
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
        params.ncsn = this.ncsn;
        params.businessUnit = this.userData.businessUnit;
        return params;
    }

    isEditingRecord () {
        return ( this.domain.currentGridResults && ( this.domain.isNcUpdating || this.domain.isNcCreating ) );
    }
    allowPrev () {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentNcRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentNcRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    canDelete () {
        return false;
    }

    canCreate () {
        //aef 8/7/2018
        //added (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType')) ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false)
        //this is for when we are coming from shop floor:
        //since the nc tab should always be available, but the create button should be disabled if the current record launchExternalType != "N"
        //if this is not coming from shop floor, just default allowNcCreation to "true"
        let allowNcCreation = false;
        if(this.domain.isShopFloorNc){
            allowNcCreation = (this.domain.externalDomain && lodash.has(this.domain.externalDomain, 'currentOperationInfo.woOperationStepRecord.launchExternalType') ? this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType === 'N' : false);
        }else{
            allowNcCreation = true;
        }
        return ( this.domain.userHasEditAccess && this.domain.getPwadmin().allowDocumentCreation == 'T' && !this.isEditingRecord() && this.domain.externalCreateFlag && allowNcCreation );
    }

    saveOrCancelData () {
        return this.isEditingRecord();
    }

    cancelChanges () {
        if ( this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getSelectedListRow() ) {
            this.domain.isNcUpdating = false;
            this.domain.isNcCreating = false;
            this.setRecord( this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope );
            this.scope.$broadcast( 'NC_RECORD_CHANGED' );
        } else {
            this.domain.clear();
            this.domain.isNcUpdating = false;
            this.domain.isNcCreating = false;
            this.navigateToPage( 'nclist' );
        }
    }

    prevRecord () {
        this.navigateNcRecord( -1 );
    }

    nextRecord () {
        this.navigateNcRecord( 1 );
    }

    firstRecord () {
        this.navigateNcRecord( 0 );
    }

    lastRecord () {
        this.navigateNcRecord( this.domain.currentGridResults.length );
    }

    navigateNcRecord ( indexMove ) {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectNcGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectNcGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectNcGridRow( this.domain.currentNcRecordIndex + indexMove );
            }
        }
    }

    selectNcGridRow ( index ) {
        if ( index > -1 ) {
            this.unlockNc( this.domain.selectedListRow.ncsn );
            this.domain.currentNcRecordIndex = index;
            this.setRecord( this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope );
        }
    }

    saveData () {
        this.scope.$broadcast( 'NC_RECORD_SAVE' );
    }

    process () {
        this.scope.$broadcast( 'NC_RECORD_PROCESS' );
    }

    setRecord ( record, scope ) {
        if ( record ) {
            this.domain.setSelectedListRow( record );
            this.setReassignButton();

            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           record.ncsn,
                "ncnumber":       record.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   record.isNcViewOnly
            };
            this.dataService.getNcRecord( request )
                .then( data => {
                    if ( !data.message || data.messageType === 'INFO' ) {
                        this.domain.setNcData( data.data );
                        this.setHeaderInfo( data.data.ncRecord, scope );
                        this.ncscope.$broadcast( 'NC_RECORD_CHANGED' );
                    }
                } );
        }
    }

    createNc () {
        if ( this.domain.isShopFloorNc ) {
            this.checkClockOn();
        } else {
            this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
            let typeSrClass = this.domain.isShopFloorNc ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
            let modLinkFrom = ""; // rjw: this will need to be assigned in some places. ie. creating NC from RI should assign RI, NC from IP = IP, etc. Only use NC when we're doing a failchaing (creating child NC from existing NC)

            this.nonconformanceservice.getNcTypeList( modLinkFrom, typeSrClass )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.ncTypeListGridData = data.ncTypeList;
                        this.domain.isNcCreating = true;
                        angular.element( '#NcTypeSelect' ).modal( 'show' );
                    }
                } );
        }
    }

    getNcTypeListGridConfigs () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.nonconformanceservice.getNcTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.ncTypeListGridContainer );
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
                this.ncTypeSelectOkClick();
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.jQueryEvent.key );
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.ncTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element( '#NcTypeSelect' ).modal( 'hide' );
                    break;
            }
        };
        return gridConfig;
    }

    ncTypeSelectOkClick () {
        $log.info( 'Submit NC type' );
        let dataGrid = getGridInstance( this.ncTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        let pass = true;

        if ( selectedRows.length > 0 ) {
            if ( this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn ) {
                this.unlockNc( this.domain.getNcData().ncRecord.ncsn );
            }
            if ( this.domain.getPwadmin().allowViewWdPriorToWcl == 'F' ) {
                $( '#ncDisposition' ).hide();
            }
            let ncType = selectedRows[0];
            this.domain.setSelectedListRow( null );
            this.domain.clear();
            angular.element( '#NcTypeSelect' ).modal( 'hide' );

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if ( this.domain.isShopFloorNc ) {
                if ( ncType.forceSerialUse == 'T' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0 ) {
                    pass = false;
                    this.domain.isNcCreating = false;
                    this.warningMessage = this.vari[0].NC_REQUIRES_SERIAL_NUMBERS;
                    angular.element ( '#warningMessNc' ).modal ( 'show' );
                }
            }
            if ( pass ) {
                this.domain.setNcType( ncType );
                this.navigateToIdentification();
            }
        }
    }

    ncTypeSelectCancelClick () {
        this.domain.isNcCreating = false;
    }

    navigateToPage ( pageName, params, reloadPage ) {
        let pagePath = this.$state.current.name;
        if ( pagePath.indexOf( 'app.nonconformance' ) != -1 ) {
            pagePath = 'app.nonconformance.' + pageName;
        } else {
            pagePath = 'app.shopfloorexecution.sfenonconformance.sfe' + pageName;
        }
        if ( reloadPage ) {
            this.$state.go( pagePath, params, { "reload": true } );
        } else {
            this.$state.go( pagePath, params );
        }
    }

    isProcessEnabled () {
        return this.domain.getProcessEnabled();
    }

    isReassignEnabled () {
        return this.domain.getReassignEnabled();
    }

    reassignNcPrompt () {
        this.ncRecord = this.domain.getNcData();
        this.ncType = this.domain.getNcType();
        if ( !this.isNullOrEmpty( this.ncRecord.ncsn ) ) {
            if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
                this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                angular.element( '#warningMessNc' ).modal( 'show' );
            } else {
                angular.element( '#reassignModel' ).modal( 'show' );
                openReassignModal( this.ncType, this, "NC" );
            }
        } else {
            this.warningMessage = this.vari[0].SAVE_NC_FIRST;
            angular.element( '#warningMessNc' ).modal( 'show' );
        }
    }

    reassignNc ( newWhoResp ) {
        if ( !this.isNullOrEmpty( this.ncRecord.ncsn ) ) {
            let params = {
                "businessUnit":      this.userData.businessUnit,
                "supplierNumber":    this.ncRecord.ncSupplier,
                "ncsn":              this.ncRecord.ncsn,
                "reassignComntText": this.reassignComntText ? this.reassignComntText : null,
                "newNcWhoResp":      newWhoResp,
                "isSupplier":        this.userData.restrictSupplier ? true : false
            };
            this.dataService.reassignNc( params ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMessNc' ).modal( 'show' );
                } else {
                    // this.updateNcRecordFieldAfterReassign(data.data.ncRecord);
                    this.setHeaderInfo( data.data.ncRecord, this );
                    this.warningMessage = this.vari[0].NC_REASSIGNED_TO + " " + data.data.ncRecord.ncWhoResp;
                    this.scope.$broadcast( 'NC_RECORD_CHANGED' );
                }
            } );
        } else {
            this.warningMessage = this.vari[0].SAVE_NC_FIRST;
            angular.element( '#warningMessNc' ).modal( 'show' );
        }
    }

    ncDataWasSaved () {
        this.domain.isNcCreating = false;
        this.domain.isNcUpdating = false;
        if ( this.domain.externalDomain ) {
            this.domain.externalDomain.refreshData = true;
        }
    }

    fullScreenModal () {
        if ( angular.element( '#pageContent' ).hasClass( "no-margin" ) ) {
            angular.element( "#stickySidebar" ).show();
            angular.element( "#shopFloorUiTop" ).show();
            angular.element( '#pageContent' ).removeClass( "no-margin" );
            showFirstPane("ShopFloorSplitter");
        } else {
            angular.element( "#stickySidebar" ).hide();
            angular.element( "#shopFloorUiTop" ).hide();
            angular.element( '#pageContent' ).addClass( "no-margin" );
            hideFirstPane("ShopFloorSplitter");
        }
    }

    ncTypeSelectCreate () {
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        let typeSrClass = this.domain.isShopFloorNc ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
        let modLinkFrom = ""; // rjw: this will need to be assigned in some places. ie. creating NC from RI should assign RI, NC from IP = IP, etc. Only use NC when we're doing a failchaing (creating child NC from existing NC)

        this.nonconformanceservice.getNcTypeList( modLinkFrom, typeSrClass )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    this.domain.isNcCreating = true;
                    angular.element( '#NcTypeSelect' ).modal( 'show' );
                }
            } );
    }

    checkClockOn () {
        if ( this.domain.sfeClockState && ( this.domain.sfeClockState.workOrder != this.domain.sfeWorkOrder.workOrder || this.domain.sfeClockState.operationCode != this.domain.sfeOperation.woOperationStepRecord.operationCode )) {
            this.warningMessage = this.vari[0].BEGIN_CHARGING_FOR_OPERATION;
            angular.element( "#ncClockMessYesNo" ).modal( "show" );
        } else {
            this.ncTypeSelectCreate();
        }
    }

    ncClockOnWarningMessYes () {
        angular.element( "#ncClockMessYesNo" ).modal( "hide" );
        this.performClockOn();
    }

    ncClockOnWarningMessNo () {
        angular.element( "#ncClockMessYesNo" ).modal( "hide" );
        this.ncTypeSelectCreate();
    }

    performClockOn () {
        if ( this.domain.sfeClockState && this.domain.sfeClockState.transactType == "I" ) {
            let warningMessage = this.vari[0].CLOCK_OFF_WARNING_MSG;
            this.warningMessage = warningMessage.replace( "%1%", this.domain.sfeClockState.operationCode );
            angular.element( "#ncAlreadyClockedOnModal" ).modal( "show" );
        } else {
            this.openClockOnModal();
        }
    }

    ncAlreadyClockedOnYes () {
        angular.element( "#ncAlreadyClockedOnModal" ).modal( "hide" );
        this.clockOnOrClockOff( false );
        this.openClockOnModal();
    }

    ncAlreadyClockedOnNo () {
        angular.element( "#ncAlreadyClockedOnModal" ).modal( "hide" );
        this.ncTypeSelectCreate();
    }

    openClockOnModal () {
        this.laborType = "REG";
        this.isNcNumberDisabled = true;
        this.laborTypeDisable = false;
        if ( this.domain.sfeOperation.operation && this.domain.sfeOperation.operation.reworkStep == "T" ) {
            this.laborType = "REW";
            this.laborTypeDisable = true;
        }
        angular.element( "#ncClockOnModal" ).modal( "show" );
    }

    ncClockOnClickCancel () {
        this.ncTypeSelectCreate();
    }

    ncClockOnClickOk () {
        angular.element( "#ncClockOnModal" ).modal( "hide" );

        // unused vars
        // let currentOp = this.domain.sfeOperation;
        // let params = {
        //     "workOrder":    this.domain.sfeWorkOrder.workOrder,
        //     "businessUnit": this.userData.businessUnit,
        //     "operation":    currentOp.woOperationStepRecord.operationCode,
        //     "stepOrder":    currentOp.woOperationStepRecord.stepOrder,
        //     "subStepOrder": currentOp.woOperationStepRecord.stepOrderSub,
        //     "controlMfg":   currentOp.operation.opControlManufacturing
        // };
        this.clockOnOrClockOff( true );
        this.ncTypeSelectCreate();
    }

    clockOnOrClockOff ( clockOn ) {
        if ( this.domain.sfeWorkOrder && this.domain.sfeWorkOrder.workOrder && this.domain.sfeOperation.woOperationStepRecord && this.domain.sfeOperation.woOperationStepRecord.operationCode ) {
            let sfeClock = {
                "clockSn":        0,
                "loginid":        this.userData.loginId,
                "workOrder":      this.domain.sfeWorkOrder.workOrder,
                "operationCode":  this.domain.sfeOperation.woOperationStepRecord.operationCode,
                "transactType":   clockOn == true ? "I" : "O",
                "stepOrder":      this.domain.sfeOperation.woOperationStepRecord.stepOrder ? this.domain.sfeOperation.woOperationStepRecord.stepOrder : 0,
                "stepOrderSub":   this.domain.sfeOperation.woOperationStepRecord.stepOrderSub ? this.domain.sfeOperation.woOperationStepRecord.stepOrderSub : 0,
                "workCenter":     this.domain.sfeOperation.woOperationStepRecord.workCenter,
                "clockInOutTime": null,
                "businessUnit":   this.userData.businessUnit,
                "laborType":      this.laborType ? this.laborType : this.domain.sfeClockState.laborType,
                "rejectDocument": this.ncNumber,
                "deptNum":        this.domain.sfeOperation.woOperationStepRecord.deptCode
            };
            let gWorkOrderStep = {
                "workOrder":       this.domain.sfeWorkOrder.workOrder,
                "operationStatus": this.domain.sfeOperation.woOperationStepRecord.operationStatus,
                "whoModifiedStep": this.userData.loginId,
                "stepOrder":       this.domain.sfeOperation.woOperationStepRecord.stepOrder ? this.domain.sfeOperation.woOperationStepRecord.stepOrder : 0,
                "stepOrderSub":    this.domain.sfeOperation.woOperationStepRecord.stepOrderSub ? this.domain.sfeOperation.woOperationStepRecord.stepOrderSub : 0,
                "businessUnit":    this.userData.businessUnit,
                "routeRev":        this.domain.sfeOperation.woOperationStepRecord.routeRev ? this.domain.sfeOperation.woOperationStepRecord.routeRev : 0,
                "mfgQty":          null,
                "partNumber":      this.domain.sfeWorkOrder.partNumber
            };
            let params = {
                "sfeClock":       sfeClock,
                "gWorkOrderStep": gWorkOrderStep
            };

            this.dataService.saveClockOnClockOffData( params ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    if ( clockOn ) {

                    }
                    // else
                    angular.element( "#warningMessNc" ).modal( "show" );
                } else {
                    if ( clockOn ) {
                        $log.info( "clocked on" );
                        this.clockOnActive = true;
                    } else {
                        $log.info( "clocked off" );
                        this.clockOnActive = false;
                    }
                    this.getClockState();
                    // this.scope.$broadcast('LOAD_OPERATIONS');
                }
            } );
        }
    }

    getClockState () {
        let self = this;
        this.clockStatePromise = this.dataService.getSfeClockState().then( data => {
            $log.info( 'getClockState: ', data );
            if ( data.data.message ) {
                self.warningMessage = data.data.message;
                angular.element( '#warningMessNc' ).modal( 'show' );
            } else {
                self.domain.sfeClockState = data.data.clock;
            }
        } );
    }

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.ncWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownRevisedBy() {
        this.viewInfoDrilldown(this.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }
}

export default NonconformanceController;
