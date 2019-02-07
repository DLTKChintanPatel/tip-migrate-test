// LINT_TAG C75918E03F8FC8C1C5EFD19C61CDCF8F89D177D7EF16F1E650C7FFCB2A3235D4
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openDataSegmentFindForm } from './../common/dataSegmentFindForm/dataSegmentFindForm.controller';

class CorrectiveActionController extends ComponentController {
    constructor ( name, dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope );
        this.domain = correctiveactiondomain;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        // this.$stateParams = $stateParams;
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caTypeListConfigGenericName = 'catypelist';
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.correctiveactionservice = correctiveactionservice;
        this.messageDialogBoxService = messageDialogBoxService;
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

    /**Load custom element in screen */
    loadCustomElements ( ) {
        let params = {
            "moduleFk":  this.domain.getCaType().caTypePk,
            "moduleRev": this.domain.getCaType().typeRev,
            "moduleSn": this.caRecord ? this.caRecord.casn : "",
            "businessUnit": this.caRecord? this.caRecord.businessUnit : "",
            "moduleName": "CA",
            "screenName": this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dataService.getAllCustomElements(params).then(result => {
                let data = result.data;
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for(let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.adminDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        }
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
                "moduleFk":          this.caType.caTypePk,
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
        this.domain.setReassignEnabled( 
            this.domain.userHasEditAccess && 
            this.Scope.name.indexOf( 'calist' ) == -1 && 
            this.domain.getCaRecord() && 
            (!this.domain.getCaRecord().isCaViewOnly || this.domain.getCaRecord().isCaViewOnly == false ) && 
            this.domain.getCaRecord().caStatus != 'CLS' );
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

    returnToParent() {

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

    checkCurrentPage ( pageName ) {
        return this.$state.current.name.indexOf(pageName) != -1;
    }

    allowReverse () {
        let row = this.domain.getSelectedListRow();
        if ( !row ) {
            return false;
        }
        if ( row.caStatus === 'NEW' || row.caStatus === 'VD' ) {
            return false;
        }
        if ( (this.domain.getCaPwadmin().alwRvrsRvsCls !== 'T' || (this.domain.getCaData() && this.domain.getCaData().caTypes && this.domain.getCaData().caTypes.alwRvrsFromCls !== 'T')) && row.caStatus === 'CLS' ) {
            return false;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsOther === 'T' && row.caStatus === 'WCL' &&
             !(this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) ) {
            return true;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsOther === 'T' && row.caStatus === 'WFL' &&
             !(this.checkCurrentPage('followup') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) ) {
            return true;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsOther === 'T' && row.caStatus === 'WA' &&
             !(this.checkCurrentPage('approvals') || this.checkCurrentPage('followup') || this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) ) {
            return true;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsOther === 'T' && row.caStatus === 'WCA' &&
             !(this.checkCurrentPage('causecorrectiveaction') || this.checkCurrentPage('approvals') || this.checkCurrentPage('followup') || 
               this.checkCurrentPage('closure') || this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) ) {
            return true;
        }
        if ( this.domain.getCaPwadmin().alwRvrsRvsCls === 'T' && row.caStatus === 'CLS' &&
             !(this.checkCurrentPage('list') || this.checkCurrentPage('actionhistory')) &&
             this.domain.getCaData() && this.domain.getCaData().caTypes && this.domain.getCaData().caTypes.alwRvrsFromCls === 'T' ) {
            return true;
        }
        return false;
    }

    targetCaStatusForPage () {
        if ( this.checkCurrentPage('identification') ) {
            return 'NEW';
        } else if ( this.checkCurrentPage('discrepancy') ) {
            return 'NEW';
        } else if ( this.checkCurrentPage('causecorrectiveaction') ) {
            return 'WCA';
        } else if ( this.checkCurrentPage('approvals') ) {
            return 'WA';
        } else if ( this.checkCurrentPage('followup')) {
            return 'WFL';
        } else if ( this.checkCurrentPage('closure') ) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseNc () {
        if(this.isEditingRecord()) {
            this.messageDialogBoxService.show(this.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.documentReversalCaStatus = this.targetCaStatusForPage();
        if ( this.documentReversalCaStatus ) {
            $('#documentReversalComments').html('');
            this.documentReversalAskComments = this.domain.getCaData().caTypes && this.domain.getCaData().caTypes.rvrsCmntPrmpt === 'T';
            angular.element('#documentReversalMess').modal('show');
        }
    }
        documentReversalClickRestore () {
        $('#documentReversalComments').html('');
    }

    documentReversalClickOk () {
        let comments = $('#documentReversalComments').html();
        if ( this.domain.getCaData().caTypes && this.domain.getCaData().caTypes.rvrsCmntPrmpt === 'T' ) {
            if ( this.domain.getCaData().caTypes.forceReverseComment === 'T' && comments.trim() === '' ) {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => { $('#documentReversalComments').focus(); }, 0);
                });
                return;
            } else {
                angular.element('#documentReversalMess').modal('hide');
            }
        } else {
            angular.element('#documentReversalMess').modal('hide');
        }
        this.doReverseCa(comments);
    }

    documentReversalClickCancel () {
    }

    doReverseCa ( comments ) {
        let documentReversalCaStatus = this.targetCaStatusForPage();
        if ( documentReversalCaStatus ) {
            let selectedListRow = this.domain.getSelectedListRow();
            let params = {
                casn: selectedListRow.casn,
                businessUnit: selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                loginId: this.userData.loginId,
                newCaStatus: documentReversalCaStatus,
                comments: comments
            }
            this.correctiveactionservice.reverseCa( params ).then( data => {
                if( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let params1 = {
                        "loginId": this.userData.loginId,
                        "businessUnit": this.userData.businessUnit,
                        "casn": this.casn
                    };
                    this.dataService.getCaRecord(params1).then(data1 => {
                        if (data1.data.message) {
                            let warningMessage = this.vari[0][data1.data.message] ? this.vari[0][data1.data.message] : data1.data.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.setCaData(data1.data);
                            this.setHeaderInfo(this.domain.getCaData().caRecord, this.Scope);
                            this.$state.go( this.$state.current.name, {}, { "reload": this.$state.current.name } );
                            this.domain.setProcessEnabled();
                            
                        }
                    });
                    selectedListRow.caStatus = documentReversalCaStatus;
                    this.caStatus = documentReversalCaStatus;
                }
            } );
        }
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
        this.caRecord = this.domain.getCaRecord();
        this.caType = this.domain.getCaType();
        if ( !this.isNullOrEmpty( this.caRecord.casn ) ) {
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
            let self = this;
            this.dataService.reassignCa( params ).then( data =>{
                if ( data.data.message ) {
                    self.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    self.updateCaRecordFieldAfterReassign( self, data.data.caRecord );
                    self.warningMessage = self.vari[0].CA_REASSIGNED_TO + " " + data.data.caRecord.caWhoResp;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } );
        } else {
            this.warningMessage = this.vari[0].SAVE_CA_FIRST;
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    updateCaRecordFieldAfterReassign ( self, data ) {
        let caRecord = self.domain.getCaRecord();
        caRecord.whoModified = data.whoModified;
        caRecord.dateModified = self.frmtDateToDate(data.dateModified);
        caRecord.revision = data.revision;
        caRecord.nextEscDate = self.frmtDateToDate(data.nextEscDate);
        caRecord.lastEscLoginId = data.lastEscLoginId;
        caRecord.caWhoResp = data.caWhoResp;
        caRecord.correctPk = data.correctPk;
        self.domain.setCaRecord( caRecord );
        super.setHeaderInfo( caRecord, self.parentScope );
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
    
    /**Called when user click on Add Data segment from CA Type setup */
    addDataSegment() {
        let findFormParams = {
            appliesTo: "CA"
        }
        openDataSegmentFindForm(this, false, findFormParams, this.timeout);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK (selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if( selectedElements ) {
            for(let i=0; i < selectedElements.length; i++){
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if ( duplicateElement ) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB;
                    this.displayErrorMessage( this.warningMessage );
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
                elementToView[key] = lData[key];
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

    returnToParent() {
        let destination = this.domain.getCaReturnState();
        if(destination) {
            this.domain.setCaReturnState(null);
            this.dataService.setCaReturning(true);
            this.$state.go(destination);
        }
    }
}

export default CorrectiveActionController;
