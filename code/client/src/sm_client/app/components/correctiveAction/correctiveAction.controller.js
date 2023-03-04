// LINT_TAG A1AF3EDBC35FA08A2C4EF13A014D2FD643B45861998906C6EFE29E1C47438426
import * as dx from 'DevExpress/dist/js/dx.all';
import $log from 'hlog';
import lodash from 'lodash';
import { openLoginIdFindForm } from '../common/loginIdFindForm/loginIdFindForm.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import ComponentController from '../components.controller';
import GridController, { getGridInstance, getToolBarConfig, gridDoubleClick, initGridStateStoring } from '../grid/grid.controller';
import { openDataSegmentFindForm } from './../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openEmailReport } from './../common/emailReport/emailReport.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';
import { downloadFileFromServer } from '../common/downloadFile/downloadFile.controller';

class CorrectiveActionController extends ComponentController {
    constructor ( name, dataService, correctiveactiondomain, correctiveactionservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService) {
        super( name, dataService, $state, $q, $scope, correctiveactiondomain);
        this.domain = correctiveactiondomain;
        if (!this.domain.startMs) {
            this.domain.startMs = this.dataService.getStartMs();
        }
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.$compile = $compile;
        this.cascope = $scope;
        // this.$stateParams = $stateParams;
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caTypeListConfigGenericName = 'catypelist';
        this.dataService = dataService;
        this.findFormLoaded = {};
        this.userData = this.dataService.getUser().getUserData();
        this.correctiveactionservice = correctiveactionservice;
        this.messageDialogBoxService = messageDialogBoxService;
        this.notificationService = notificationService;
        this.caSubscriptionGridContainer = 'caSubscriptionGridContainer';
        this.caSubscriptionGridGenericName = 'caSubscriptionGridGenericName';
        this.caSubscriptionGridData = [];
        this.caSubscriptionGridConfig = null;
        this.caSubscriptionModified = false;
        this.caSubscriptionModifiedRow = null;
        this.caSubscriptionSavedRow = null;
        this.caTypeListGridData = [];
        this.allAttachmentBarSettings = [];
        this.okAction = () => {
            angular.element('#warningMessCa').modal('hide');
        };
        this.processReport = {
            "reportOption":            "selectedCurCa",
            "printRelatedAttachments": false,
            "useEmail":                false,
            "headerImage":             true,
            "businessUnit":            this.userData.businessUnit
        };
        this.focusId = null;
        this.subscriptionIdentifiers = [];
        this.vari = this.dataService.returnLanguage();
        this.getSubscriptionIdentifiers();
        this.domain.pwadminLoaded = this.getPwadmin();
        this.domain.userHasViewAccessCaType = this.getUserHasViewAccess(this);
        this.setReassignButton();
        this.setCaTypeAllowEdit(this);
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation(this);

        super.activate();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "tip:logout" );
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
        this.addCaSubTemplate = false;
        this.currentCaSubIndex = 0;
    }

    getUserHasViewAccess(thisScope) {
        return (!thisScope.objectIsEmpty(thisScope.userData.menuAccessMap.CAfrmCaType416) && thisScope.userData.menuAccessMap.CAfrmCaType416.accessType == 'V');
    }

    /**Load custom element in screen */
    loadCustomElements ( ) {
        if (this.domain.getCaType()) {
            let params = {
                "moduleFk":     this.domain.getCaType().caTypePk,
                "moduleRev":    this.domain.getCaType().typeRev,
                "moduleSn":     this.caRecord ? this.caRecord.casn : "",
                "businessUnit": this.caRecord ? this.caRecord.businessUnit : "",
                "moduleName":   "CA",
                "screenName":   this.name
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
                        this.customDataDivArray = [];
                        if (data.elements && data.elements.length > 0) {
                            this.hasCustomElement = true;
                            this.isCustomElementUpdated = false;
                            for (let i = 0; i < data.elements.length; i++) {
                                data.elements[i].isCustomElement = true;
                                this.prepareElementToDisplay(data.elements[i]);
                                if (data.elements[i].carryForwardData) {
                                    this.popupView = this.popupView ? this.popupView : [];
                                    this.popupView.push(data.elements[i]);
                                } else {
                                    this.adminDrawerView.push(data.elements[i]);
                                }
                                this.customDataDivArray.push(data.elements[i].id);
                            }
                        }
                    }
                });
            }
        }
    }

    setCaTypeAllowEdit(thisScope) {
        this.domain.relatedCaTypeAllowsEdit = this.getCaTypeAllowEdit(thisScope);
    }

    getCaTypeAllowEdit(thisScope) {
        return (!thisScope.domain.getCaRecord() || !thisScope.domain.getCaRecord().caType
                    || thisScope.userData.allowDenyMap.CATypesEdit.includes(thisScope.domain.getCaRecord().caType));
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation ( ) {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if ( this.lookUpUIElementById[element].isCustomElement ) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.isLocked = this.lookUpUIElementById[element].isLocked ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if ( this.hasCustomElement && this.isCustomElementUpdated ) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.caType.caTypePk,
                "moduleRev":         this.caType.typeRev,
                "moduleName":        "CA",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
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
            thisScope.caRev = rowData.caRev;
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
            thisScope.caSubscriptionCasn = rowData.casn;
        }
    }

    getUserHasEditAccess ( thisScope, normalTab ) {
        return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType == 'E' );
    }

    getUserCanViewPage ( thisScope, normalTab ) {
        return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
    }

    isProcessEnabled () {
        return this.domain.getProcessEnabled() && !this.domain.lockedByOther;
    }

    isReassignEnabled () {
        return this.domain.getReassignEnabled();
    }

    setReassignButton () {
        this.domain.setReassignEnabled(this.domain.userHasEditAccess &&
            this.Scope.name.indexOf( 'calist' ) == -1 &&
            this.domain.getCaRecord() &&
            this.domain.getCaRecord().casn > 0 &&
            (!this.domain.getCaRecord().isCaViewOnly || this.domain.getCaRecord().isCaViewOnly == false ) &&
            this.domain.getCaRecord().caStatus != 'CLS' &&  this.domain.getCaRecord().caStatus != 'VD' &&
            !this.domain.lockedByOther &&
            this.domain.getCaPwadmin() && this.domain.getCaPwadmin().alwReassign == 'T'
            && ((this.domain.getCaType() && this.domain.getCaType().limitReassignToAuthor == "T")
                ? this.userData.loginId == this.domain.getCaRecord().caInspector : true)
            && this.domain.relatedCaTypeAllowsEdit);
    }

    canReassign() {
        return this.domain.userHasEditAccess &&
        this.domain.sName.indexOf( 'calist' ) == -1 &&
        this.domain.getCaRecord() &&
        this.domain.getCaRecord().casn > 0 &&
        (!this.domain.getCaRecord().isCaViewOnly || this.domain.getCaRecord().isCaViewOnly == false ) &&
        this.domain.getCaRecord().caStatus != 'CLS' &&  this.domain.getCaRecord().caStatus != 'VD' &&
        !this.domain.lockedByOther &&
        this.domain.getCaPwadmin() && this.domain.getCaPwadmin().alwReassign == 'T' &&
        ((this.domain.getCaType() && this.domain.getCaType().limitReassignToAuthor == "T")
            ? this.userData.loginId == this.domain.getCaRecord().caInspector : true)
        && this.domain.relatedCaTypeAllowsEdit;
    }

    getPwadmin () {
        if ( this.domain.getCaPwadmin() && !this.objectIsEmpty(this.domain.getCaPwadmin()) ) {
            return new Promise((resolve, reject) => {
                resolve([]);
            });
        } else {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return new Promise((resolve, reject) => {
                this.dataService.getCaPwAdmin(params)
                    .then(data => {
                        $log.info('get pwadmin: ', data);
                        if (data.message) {
                            this.$state.go('error', { "data": data.message });
                        } else {
                            this.domain.setCaPwadmin(data.data.caPwadmin);
                            resolve([]);
                        }
                    });
            });
        }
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

    printRelAttachDisable() {
        let result = true;
        if (this.processReport.reportOption  != 'listOfAllCa' && !this.processReport.useEmail) {
            result = false;
        } else {
            this.processReport.printRelatedAttachments = false;
        }
        return result;
    }

    useSupEmailDisable() {
        let result = true;
        if (this.processReport) {
            if (this.domain.caPwadmin && this.domain.caPwadmin.allowMassEmail === 'T' &&
                    this.caProcessReport && this.caProcessReport.caEnableSupEmailDest === 'T' &&
                     this.processReport.reportOption === "selectedCa" &&
                    this.checkMultipleRecordsWithSameSupplierSelected())  {
                result = false;
            } else {
                this.processReport.useEmail = false;
            }
        }
        return result;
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

    getLowestCALine ( lines ) {
        if ( lines && lines.length > 0 ) {
            let lowestCALineIndex = 0;
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].caLetter ) < this.getNumberFromLetter( lines[lowestCALineIndex].caLetter ) ) {
                    lowestCALineIndex = i;
                }
            }
            return lines[lowestCALineIndex];
        }
        return {};
    }

    getNextCaLine( lines, currentLetter ) {
        if ( lines && lines.length > 0 ) {
            let newCALineIndex = 99999;
            let newLine = {};
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].caLetter ) > this.getNumberFromLetter( currentLetter ) && this.getNumberFromLetter( lines[i].caLetter ) < newCALineIndex ) {
                    newCALineIndex = this.getNumberFromLetter( lines[i].caLetter );
                    newLine = lines[i];
                }
            }
            return newLine;
        }
        return {};
    }

    getPrevCaLine( lines, currentLetter ) {
        if ( lines && lines.length > 0 ) {
            let newCALineIndex = -1;
            let newLine = {};
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].caLetter ) < this.getNumberFromLetter( currentLetter ) && this.getNumberFromLetter( lines[i].caLetter ) > newCALineIndex ) {
                    newCALineIndex = this.getNumberFromLetter( lines[i].caLetter );
                    newLine = lines[i];
                }
            }
            return newLine;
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

    unlockCa ( casn, cleanup, hideLoadPanel ) {
        if (casn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       casn,
                "moduleCode":   "CA"
            };
            this.dataService.unlockCa( params, cleanup, hideLoadPanel );
            this.domain.setSelectedViewOnlyStatus( true );
            this.setReassignButton();
            this.updateLockStatus(0, false);
        }
    }

    lockCa ( casn ) {
        if (casn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       casn,
            };

            return this.dataService.lockCa(params).then( result => {
                if ( result && result.data && result.data.lockStatus) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                    if (result.data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.setSelectedViewOnlyStatus( false );
                        if (result.data.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("CA", casn).then(() => {
                                        return result.data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(casn, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                        this.domain.setSelectedViewOnlyStatus( true );
                    }
                    return result.data.lockStatus;
                }
                return null;
            });
        }
    }

    checkRecordLockStatus(lockSn) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "CA"
        };
        return this.dataService.recordLockStatus(params).then( result => {
            if (result && result.data) {
                if ( result.data.isLocked && result.data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                    this.updateLockStatus(0, true);
                } else if ( result.data.isLocked && result.data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                    if (result.data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("CA", lockSn).then(() => {
                                    return result.data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return result.data;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                }
                return result.data;
            }

            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = angular.copy(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "CA", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.updateLockStatus(data.lockSn, false);
                },
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    resetEditFlags() {
        this.domain.setIsCaCreating( false );
        this.domain.setIsCaUpdating( false );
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
        if ((this.domain.currentCaRecordIndex != index) && this.domain.getIsCaUpdating()) {
            this.messageDialogBoxService(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX_OK);
            return;
        }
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
        // if (record != this.domain.getSelectedListRow()) {
        //     if (this.domain.getSelectedListRow() && this.domain.getSelectedListRow().casn) {
        //         this.unlockCa(this.domain.getSelectedListRow.casn, false, false );
        //     }
        // }
        this.domain.setSelectedListRow( record );
        this.domain.setCaRecord( {} );
        this.domain.setCaType( {} );
        this.correctiveactionservice.getCaData( record )
            .then( data => {
                if ( data.caResults && (!data.message || data.messageType === 'INFO' )) {
                    this.updateDomainData( data, scope );
                    this.domain.clearPreviousStateData();
                    this.scope.$broadcast( 'CA_RECORD_CHANGED' );
                    this.setCaTypeAllowEdit(this);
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
            caRecord.dateEffectivenessDue = caRecord.dateEffectivenessDue ? this.frmtDateToDate( caRecord.dateEffectivenessDue ) : null;
        }
    }

    formatDatesDB ( caRecord ) {
        if ( caRecord ) {
            caRecord.caActionBy = caRecord.caActionBy ? this.dateToFrmtDate( caRecord.caActionBy ) : null;
            caRecord.caDateCreat = caRecord.caDateCreat ? this.dateToFrmtDateDetailedWithoutAmPm( caRecord.caDateCreat ) : null;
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
            caRecord.dateModified = caRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm( caRecord.dateModified ) : null;
            caRecord.datePcaVerified = caRecord.datePcaVerified ? this.dateToFrmtDate( caRecord.datePcaVerified ) : null;
            caRecord.dateResponseReceived = caRecord.dateResponseReceived ? this.dateToFrmtDate( caRecord.dateResponseReceived ) : null;
            caRecord.dateSubmitToCust = caRecord.dateSubmitToCust ? this.dateToFrmtDate( caRecord.dateSubmitToCust ) : null;
            caRecord.flwDateModified = caRecord.flwDateModified ? this.dateToFrmtDateDetailedWithoutAmPm( caRecord.flwDateModified ) : null;
            caRecord.nextEscDate = caRecord.nextEscDate ? this.dateToFrmtDate( caRecord.nextEscDate ) : null;
            caRecord.dateEffectivenessDue = caRecord.dateEffectivenessDue ? this.dateToFrmtDate( caRecord.dateEffectivenessDue ) : null;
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
        if ( this.domain.lockedByOther ) {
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

    reverseCa () {
        if (this.isEditingRecord()) {
            this.messageDialogBoxService.show(this.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.documentReversalCaStatus = this.targetCaStatusForPage();
        if ( this.documentReversalCaStatus ) {
            this.documentReversalCommentModel = "";
            this.documentReversalAskComments = this.domain.getCaData().caTypes && this.domain.getCaData().caTypes.rvrsCmntPrmpt === 'T';
            angular.element('#documentReversalMess').modal('show');
        }
    }
    documentReversalClickRestore () {
        this.documentReversalCommentModel = "";
    }

    documentReversalClickOk () {
        let comments = this.documentReversalCommentModel;
        if ( this.domain.getCaData().caTypes && this.domain.getCaData().caTypes.rvrsCmntPrmpt === 'T' ) {
            if ( this.domain.getCaData().caTypes.forceReverseComment === 'T' && comments.trim() === '' ) {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        // $('#documentReversalComments').focus();
                    }, 0);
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
                "casn":         selectedListRow.casn,
                "businessUnit": selectedListRow.businessUnit ? selectedListRow.businessUnit : this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "newCaStatus":  documentReversalCaStatus,
                "comments":     comments
            };
            this.correctiveactionservice.reverseCa( params ).then( data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let params1 = {
                        "loginId":      this.userData.loginId,
                        "businessUnit": this.userData.businessUnit,
                        "casn":         this.casn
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
        if ( this.domain.getCaRecord() && this.domain.userHasEditAccess && this.isEditingRecord() && this.domain.relatedCaTypeAllowsEdit ) {
            canSave = true;
        }

        if ( this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowDocumentCreation == 'T' ) {
            if ( this.Scope.canumber == "CA-NEW" ) {
                canSave = true;
            }
            if ( this.domain.isCAFromAM ) {
                canSave = true;
            }
        }
        if (this.domain.getCaRecord() && this.domain.getCaRecord().caStatus && this.domain.getCaRecord().caStatus.match(/^(NEW|NA)$/) && this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowFullAccessDiscrep == "T" && this.userData.menuAccessMap.CAtsDiscrepancy336.accessType == "V" && this.isEditingRecord()) {
            canSave = true;
        }
        return canSave;
    }

    canCreateCorrectiveAction () {
        return (  this.domain.getCaPwadmin() && this.domain.userHasEditAccess && !this.isEditingRecord() && ( this.domain.getCaPwadmin().allowDocumentCreation == 'T' )
            && (this.userData.menuAccessMap.CAtsDiscrepancy336 && this.userData.menuAccessMap.CAtsDiscrepancy336.accessType != 'N'));
    }

    //no CA delete functionality
    canDeleteCA () {
        return false;
    }

    cancelChanges () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.getIsCaCreating()) {
                this.messageDialogBoxService.show(this.getVariMessage('WARN_ON_NAVIGATION'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.clear();
                        this.domain.setCaData({});
                        this.domain.setIsCaCreating(false);
                        this.domain.setIsCaUpdating(false);
                        this.$state.go('app.correctiveaction.calist');
                    }
                });
            } else {
                if ( this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getCaRecord() ) {
                    if (this.domain.getCaRecord() && this.domain.getCaRecord().casn) {
                        this.unlockCa(this.domain.getCaRecord().casn);
                    }
                    this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCaRecordIndex], this.Scope );
                    this.domain.setIsCaCreating( false );
                    this.domain.setIsCaUpdating( false );
                    this.scope.$broadcast('CANCEL_DATA_ACTION_HISTORY');
                }
            }
        });
    }

    saveChanges () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast( 'CA_RECORD_SAVE' );
        });
    }

    process () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast( 'CA_RECORD_PROCESS' );
        });
    }

    createCorrectiveAction () {
        //Clear domain data
        this.caTypeListGridContainer = 'caTypeListGridContainer';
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
        // let dataGrid = getGridInstance( this.caTypeListGridContainer );
        // let selectedRows = dataGrid.getSelectedRowsData( 0 );
        let selectedRows = [];
        selectedRows.push(this.caTypeSelect);
        let newCaRecord = {
            "revision":     1,
            "caStatus":     'NA',
            "whoModified":  'NA',
            "caWhoResp":    this.userData.loginId,
            "caDeptResp":   this.userData.deptResp,
            "caSupplier":   this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "canumber":     selectedRows[0] ? selectedRows[0].type + '-NEW' : 'CA-NEW'
        };
        this.setHeaderInfo( newCaRecord, this.Scope );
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
                        newCaRecord.caDateReq = this.dateToFrmtDate(data.caDateReq);
                        self.domain.setCaRecord( newCaRecord );
                        self.domain.setSelectedListRow( null );
                        self.domain.setIsCaCreating( true );
                        self.domain.setIsCaUpdating( false );
                        self.domain.setCaType( caType );
                        self.domain.clearPreviousStateData();
                        self.navigateToIdentificationCreate();
                    }
                } );
        }
    }

    navigateToIdentificationCreate () {
        if (this.$state.current.name.includes('app.correctiveaction.caidentification')) {
            this.scope.$broadcast( 'CA_RECORD_CREATE' );
        } else {
            this.$state.go( 'app.correctiveaction.caidentification', {} );
        }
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
                if (this.caTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( 0 );
                    // this.caTypeSelect = this.caTypeListGridData[0];
                }
            // this.caType = e.component.getSelectedRowsData(0)[0];
            // if(this.caType){
            //     this.getCA(this.caType);
            // }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.caTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    this.caTypeSelectOKClick();
                }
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
            downloadFileFromServer('POST', 'ca/getReport', this.prepParamsForReport());
        }
    }

    emailReport() {
        if ( this.validateRequestData() ) {
            if (this.processReport.useEmail) {
                this.getVendorContactAndSend();
            } else {
                openEmailReport(this, this.prepParamsForReport(), 'CaReportRequestDTO');
            }
        }
    }

    validateRequestData () {
        let isValid = true;
        if ( !this.canumber || !this.userData.businessUnit ) {
            $log.info( "Select Corrective Action before continue." );
            isValid = false;
            // this.warningMessage = "Select Corrective Action before continue.";
            // angular.element('#warningMessCa').modal('show');
        }
        //Todo
        return isValid;
    }

    reassignCaPrompt () {
        this.caRecord = this.domain.getCaRecord();
        this.caType = this.domain.getCaType();
        if (!this.isNullOrEmpty(this.domain.selectedListRow.casn)) {
            this.lockCa(this.domain.selectedListRow.casn).then(data => {
                if (this.domain.lockedSn == this.domain.selectedListRow.casn) {
                    this.reassignmentSupplier = this.caRecord.caSupplier;
                    this.reassignmentSiteCode = this.caRecord.siteCode; 
                    this.findFormLoaded.reassign = true;
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.caRecord.caSupplier, this.caRecord.siteCode, true, true, true);
                    setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                        angular.element('#reassignModel').modal('show');
                        openReassignModal(this.caType, this, "CA", this.domain.getCaPwadmin().allowReassignEmailCc == 'T', supplierRestObj);
                    }, 0);
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            this.warningMessage = this.vari[0].SAVE_CA_FIRST;
            angular.element( '#warningMessCa' ).modal( 'show' );
        }
    }

    reassignCa ( newWhoResp, reassignComntText, ccLoginId) {
        let caRecord = this.domain.getCaRecord();
        if (!this.isNullOrEmpty(caRecord.caWhoResp) && caRecord.caWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            angular.element('#warningMessCa').modal('show');
            this.unlockCa(this.domain.selectedListRow.casn);
        } else if ( !this.isNullOrEmpty( caRecord.casn ) && caRecord.casn != 0 ) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   caRecord.caSupplier,
                "siteCode":                   caRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };

            this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMessCa' ).modal( 'show' );
                    this.unlockCa(this.domain.selectedListRow.casn);
                } else if (!data.data.valid) {
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                    angular.element('#warningMessCa').modal('show');
                    this.unlockCa(this.domain.selectedListRow.casn);
                } else {
                    let params = {
                        "businessUnit":      this.userData.businessUnit,
                        "supplierNumber":    caRecord.caSupplier,
                        "casn":              caRecord.casn,
                        "reassignComntText": reassignComntText ? reassignComntText : null,
                        "newCaWhoResp":      newWhoResp,
                        "isSupplier":        this.userData.restrictSupplier ? true : false,
                        "ccLoginId":         ccLoginId ? ccLoginId : ""
                    };
                    let self = this;
                    this.dataService.reassignCa( params ).then( data =>{
                        if ( data.data.message ) {
                            self.warningMessage = data.data.message;
                            angular.element( '#warningMessCa' ).modal( 'show' );
                        } else {
                            self.updateCaRecordFieldAfterReassign( self, data.data.caRecord );
                            self.warningMessage = self.vari[0].CA_REASSIGNED_TO + " " + data.data.caRecord.caWhoResp;
                            angular.element( '#warningMessCa' ).modal( 'show' );
                            this.scope.$broadcast( 'CA_REASSIGNED' );
                        }
                        this.unlockCa(this.domain.selectedListRow.casn);
                    } );
                }
            });
        } else {
            this.warningMessage = this.vari[0].SAVE_CA_FIRST;
            angular.element( '#warningMessCa' ).modal( 'show' );
            this.unlockCa(this.domain.selectedListRow.casn);
        }
    }

    cancelReassignModal() {
        this.unlockCa(this.domain.selectedListRow.casn);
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
        this.setHeaderInfo( caRecord, this.Scope);
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'ca/getReport';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm( form );

    //     document.body.appendChild( form );
    //     //this.processReport.reportOption = "selectedCurCa";
    //     return form;
    // }

    // addFieldsToDownloadForm ( form ) {
    //     let params = this.prepParamsForReport();

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    // }

    prepParamsForReport () {
        let params = {};
        params.casn = this.casn;
        params.caNumber = "";
        params.caBusinessUnit =  this.userData.businessUnit;
        params.reportBusinessUnit = ((this.caProcessReport && this.caProcessReport.businessUnit) ?  this.caProcessReport.businessUnit : this.userData.businessUnit);
        params.casnList = [];
        params.reportType = this.processReport.reportType.caRptType;
        params.reportOption = this.processReport.reportOption;
        params.printRelatedAttachments = this.processReport.printRelatedAttachments;
        params.useEmail = this.processReport.useEmail;
        params.headerImage = this.processReport.headerImage;
        let  casnTempList = [];
        if (this.processReport.reportOption == "selectedCa") {
            angular.forEach(this.domain.allSelectedListRows, function (value) {
                casnTempList.push(value.casn);
            });
            $.each(casnTempList, function(i, el) {
                if ($.inArray(el, params.casnList) === -1) params.casnList.push(el);
            });
        } else if (this.processReport.reportOption == "allCaInCq" || this.processReport.reportOption == "listOfAllCa") {
            angular.forEach(this.domain.currentGridResults, function (value) {
                params.casnList.push(value.casn);
            });
        }

        return params;
    }

    drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.caWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    setRecord(record, scope) {
        if (record != this.domain.getSelectedListRow()) {
            if (this.domain.getSelectedListRow() && this.domain.getSelectedListRow().casn) {
                this.unlockCa(this.domain.getSelectedListRow.casn, false, false );
            }
        }
        this.setHeaderInfo(record, scope);
        this.domain.setCaType([]);
        this.domain.setSelectedListRow(record);
    }

    saveCaType() {
        let defer = $.Deferred();
        let promise = defer.promise();
        this.caTypeDomain.convertDataForServer(this.caTypeDomain.currentSelectedRecord);
        let params = {
            "caTypeRecord": this.caTypeDomain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.caTypeDomain.newRecord
        };
        if (params.caTypeRecord.type && params.caTypeRecord.type != '') {
            this.dataService.updateSaveCaTypeRecord(params).then(result => {
                let data = result.data;
                if (data.message) {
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
        this.findFormLoaded.dataSegment = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {
                "appliesTo": "CA"
            };
            openDataSegmentFindForm(this, false, findFormParams, this.timeout);
        }, 0);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK (selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if ( selectedElements ) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if ( duplicateElement ) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB;
                    this.displayErrorMessage( this.warningMessage );
                } else {
                    let newElementToAdd = angular.copy( selectedElements[i] );
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay( newElementToAdd, true );
                    this.adminDrawerView.push( newElementToAdd );
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateCaType(this);
                }
            }
        }
    }

    updateCustomElementsValidations(self) {
        if (self.lookUpUIElementById) {
            for (let key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if (self.lookUpUIElementById[key].isRequired != self.lookUpUIElementById[key].forceRequired) {
                        self.lookUpUIElementById[key].isRequired = self.lookUpUIElementById[key].forceRequired;
                        self.isCustomElementUpdated = true;
                    }
                    if (self.name == "caIdentification") {
                        if (self.lookUpUIElementById[key].orignalIsLocked != self.lookUpUIElementById[key].isLocked) {
                            self.lookUpUIElementById[key].orignalIsLocked = self.lookUpUIElementById[key].isLocked;
                            self.isCustomElementUpdated = true;
                        }
                        if (self.lookUpUIElementById[key].orignalCanFlowOver != self.lookUpUIElementById[key].canFlowOver) {
                            self.lookUpUIElementById[key].orignalCanFlowOver = self.lookUpUIElementById[key].canFlowOver;
                            self.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay( elementToView, isFieldReadOnly = false ) {
        elementToView.id = elementToView.elementId;
        elementToView.carryForwardData = elementToView.carryForwardData == "T" ? true : false;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;

        if (this.name == "caIdentification") {
            elementToView.isLocked = elementToView.isLocked === "T" ? true : false;
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value for isLocked and canFlowOver
            elementToView.orignalIsLocked = angular.copy(elementToView.isLocked);
            elementToView.orignalCanFlowOver = angular.copy(elementToView.canFlowOver);
        }
        if (this.isFromCaUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateCaType(this);
            };
        }
        if (this.name == "caIdentification") {
            elementToView.isFlowOverIconVisible = true;
            elementToView.isLockIconVisible = true;
        }
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        let isReadOnly = this.isFromCaUIConfig || this.isStatusViewOnly || super.objectIsEmpty(this.caRecord) || isFieldReadOnly;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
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
            elementToView.attachmentSettings = this.getAttachmentSettings(isReadOnly);
            elementToView.attachmentSaveEvent = ( ) => {
                this[elementToView.ngChangeEventName]( );
            };
        }
    }

    getAttachmentSettings(isReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isReadOnly,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    returnToParent() {
        let destination = this.domain.getCaReturnState();
        if (destination) {
            this.dataService.setCaReturning(true);
            if (destination == "app.correctiveaction.caidentification") {
                this.$state.go(destination, { "casn": this.domain.caReturnStateCasn }, { "reload": destination });
            } else {
                this.$state.go(destination);
            }
            this.domain.setCaReturnState(null);
        }
    }

    getSubscriptionIdentifiers () {
        if (this.correctiveactionservice.getSubscriptionIdentifierList) {
            this.subscriptionIdentifiers = [];
            let params = {
                "subscriptionIdent": null,
                "subscriptionDesc":  null,
                "rStatus":           'A',
                "businessUnit":      this.userData.businessUnit,
                "includeChild":      false
            };
            this.correctiveactionservice.getSubscriptionIdentifierList(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessCa').modal('show');
                } else {
                    this.subscriptionIdentifiers = [];
                    for (let subscriptionIdentifier of data.subscriptionIdentifierList) {
                        this.subscriptionIdentifiers.push(subscriptionIdentifier);
                    }
                }
            });
        }
    }

    showCaSubscription () {
        if (this.caSubscriptionCasn) {
            if (!this.caSubscriptionGridConfig) {
                this.caSubscriptionGridConfig = this.getCaSubscriptionGridConfig();
            }
            this.caSubscriptionModified = false;
            this.caSubscriptionModifiedRow = null;
            this.caSubscriptionSavedRow = null;
            let params = {
                "casn":         this.caSubscriptionCasn,
                "businessUnit": this.userData.businessUnit
            };
            this.correctiveactionservice.getCaSubscriptionList(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessCa').modal('show');
                } else {
                    this.caSubscriptionGridData = data.subscriptions;
                    angular.element('#caSubscriptionModal').modal('show');
                }
                getGridInstance(this.caSubscriptionGridContainer).refresh();
            });
        }
    }

    allowSubscription () {
        return this.caSubscriptionCasn && this.domain.getCaPwadmin() && (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' || this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T');
    }

    warningClickOk () {
        let okAction = this.okAction;
        this.okAction = () => {
            angular.element('#warningMessCa').modal('hide');
        };
        okAction();
    }

    caSubscriptionClickOk () {
        if (this.canSaveCaSubscription()) {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.timeout(() => {
                angular.element('#caSubscriptionCloseButton').trigger('click');
            }, 0);
        }
    }

    caSubscriptionClickCancel () {
        angular.element('#caSubscriptionModal').modal('hide');
    }

    getFilteredCaSubscriptionData () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = DevExpress.data.query(this.caSubscriptionGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getCaSubscriptionGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.correctiveactionservice.getCaSubscriptionGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' ||
                           this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.caSubscriptionModified && !this.caSubscriptionSavedRow) {
                this.caSubscriptionSavedRow = angular.copy(e.oldData);
            }
            if (e.newData.subscriptionIdent != null) {
                e.newData.subscriptionIdent = e.newData.subscriptionIdent ? e.newData.subscriptionIdent.toUpperCase() : null;
            }
            if (e.newData.loginId != null) {
                e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
            }
        };
        gridConfig.onRowInserting = ( e ) => {
            if ( e.newData.loginId ) {
                e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.caSubscriptionModified = true;
                this.caSubscriptionModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.caSubscriptionModified && (e.row.data.casn != this.caSubscriptionModifiedRow.casn ||
                                                     e.row.data.loginId != this.caSubscriptionModifiedRow.loginId ||
                                                     e.row.data.caSubscriptionRelationPk != this.caSubscriptionModifiedRow.caSubscriptionRelationPk) ) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginId') {
                    // e.editorElement.addClass( "lowercase" );
                    if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' &&
                        'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorOptions.disabled = false;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    if (this.domain.getCaPwadmin().allowSubscribeOwnLogin !== 'T' &&
                        this.domain.getCaPwadmin().allowSubscribeAllLogin !== 'T') {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorElement.addClass('uppercase');
                        e.editorOptions.maxLength = 30;
                        this.columnValueChanged(e, 'subscriptionIdent');
                    }
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, index) => {
            superCustomizeColumns(columns, index);
            $.each(columns, (index_, col) => {
                if (col.dataField === 'loginId') {
                    if (//this.domain.getCaPwadmin().allowSubscribeOwnLogin !== 'T' &&
                        this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T') {
                        col.cellTemplate = (container, options) => {
                            if (options.data.loginId) {
                                container.append(`${options.data.loginId} `);
                            } else {
                                container.append(`${""} `);
                            }
                            container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(this.cascope));
                        };
                        col.editCellTemplate = (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":     options.data.loginId,
                                    "inputAttr": {
                                        'style': "text-transform: lowercase"
                                    },
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value ? e.value.toLowerCase() : '');
                                        self.caSubscriptionModified = true;
                                        self.caSubscriptionModifiedRow = angular.copy(self.getFilteredCaSubscriptionData()[self.currentCaSubIndex]);
                                        self.caSubscriptionModifiedRow.loginId = e.value ? e.value.toLowerCase() : '';
                                    }
                                });
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        };
                    }
                } else if (col.dataField === 'subscriptionIdent') {
                    col.lookup = {
                        "dataSource": options => {
                            let dataSourceConfiguration = {
                                "store": this.subscriptionIdentifiers
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'subscriptionIdent',
                        "displayExpr": 'subscriptionIdent'
                    };
                }
            });
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.getFilteredCaSubscriptionData().indexOf(e.data);
            if (index != self.currentCaSubIndex) {
                e.cancel = true;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.caSubscriptionModified === false) {
                self.currentCaSubIndex = self.getFilteredCaSubscriptionData().indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRowsByIndexes(self.currentCaSubIndex);
            }
        };
        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (self.caSubscriptionModified === false) {
                let index = self.getFilteredCaSubscriptionData().indexOf(e.data);
                self.caSubscriptionSavedRow = angular.copy(e.data);
                if (index > -1) {
                    self.currentCaSubIndex = index;
                }
                e.component.selectRowsByIndexes(self.currentCaSubIndex);
            } else {
                e.cancel = true;
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.caSubscriptionGridContainer, this.caSubscriptionGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.caSubscriptionGridContainer, this.caSubscriptionGridGenericName, this.gridConfigList, this.vari[0] );
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            if (!this.caSubscriptionModified && !this.caSubscriptionSavedRow) {
                this.caSubscriptionSavedRow = angular.copy(e.row.data);
            }
            this.caSubscriptionModified = true;
            this.caSubscriptionModifiedRow = e.row.data;
        };
    }

    allowCaSubscriptionFirst () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        let keys;
        if ( dataGrid ) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index > 0;
        } else {
            return this.getFilteredCaSubscriptionData().length > 0;
        }
    }

    allowCaSubscriptionPrev () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        let keys;
        if ( dataGrid ) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index > 0;
        } else {
            return false;
        }
    }

    allowCaSubscriptionNext () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        let keys;
        if ( dataGrid ) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        }
        if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredCaSubscriptionData().length - 1;
        } else {
            return false;
        }
    }

    allowCaSubscriptionLast () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        let keys;
        if ( dataGrid ) {
            keys = dataGrid.getSelectedRowKeys();
        } else {
            keys = [];
        } if (keys.length > 0) {
            let index = dataGrid.getRowIndexByKey(keys[0]);
            return index < this.getFilteredCaSubscriptionData().length - 1;
        } else {
            return this.getFilteredCaSubscriptionData().length > 0;
        }
    }

    canCreateCaSubscription() {
        if (this.domain.getCaPwadmin() && (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' ||
                                             this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T')) {
            if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' && 'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
                for (let row of this.caSubscriptionGridData) {
                    if (this.userData.loginId === row.loginId) {
                        return false;
                    }
                }
            }
            return true;
        } else {
            return false;
        }
    }

    canDeleteCaSubscription() {
        if (!this.caSubscriptionModified && this.domain.getCaPwadmin() && (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T' ||
                                             this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T')) {
            let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
            if ( dataGrid ) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length > 0) {
                    if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T'
                    && 'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
                        let index = dataGrid.getRowIndexByKey(keys[0]);
                        let row = this.getFilteredCaSubscriptionData()[index];
                        if (row) {
                            return row.loginId === this.userData.loginId;
                        }
                    } else {
                        return this.domain.getCaPwadmin().allowSubscribeAllLogin === 'T';
                    }
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    canSaveCaSubscription () {
        return this.caSubscriptionModified && this.caSubscriptionModifiedRow.loginId;
    }

    canCancelCaSubscription () {
        return this.caSubscriptionModified;
    }

    firstCaSubscription () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(0), false);
    }

    prevCaSubscription () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) - 1), false);
        }
    }

    nextCaSubscription () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(dataGrid.getRowIndexByKey(keys[0]) + 1), false);
        }
    }

    lastCaSubscription () {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredCaSubscriptionData().length - 1), false);
    }

    createCaSubscription () {
        if (this.canCreateCaSubscription()) {
            if (this.caSubscriptionModified) {
                this.addCaSubTemplate = true;
                this.saveCaSubscription();
            } else {
                this.insertNewCaSubscriptionTemplate();
            }
        }
    }

    insertNewCaSubscriptionTemplate() {
        let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
        let caSubscription = {
            "casn":                     this.caSubscriptionCasn,
            "subscriptionIdent":        '',
            "loginId":                  '',
            "firstName":                '',
            "lastName":                 '',
            "deptNum":                  '',
            "deptName":                 '',
            "personnelTitle":           '',
            "phone":                    '',
            "phoneExtension":           '',
            "email":                    '',
            "dateModified":             null,
            "whoModified":              '',
            "caSubscriptionRelationPk": 0,
            "businessUnit":             this.userData.businessUnit
        };
        if (this.domain.getCaPwadmin().allowSubscribeOwnLogin === 'T'
        && 'T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
            /**for (let row of this.caSubscriptionGridData) {
                if (row.loginId === this.userData.loginId) {
                    this.warningMessage = this.vari[0].DUPLICATE_SUBSCRIBED_LOGIN_ID_FOR_CA;
                    angular.element('#warningMessCa').modal('show');
                    return;
                }
            } */
            if ('T' != this.domain.getCaPwadmin().allowSubscribeAllLogin) {
                caSubscription.loginId = this.userData.loginId;
            }
        }
        this.caSubscriptionGridData.push(caSubscription);
        this.caSubscriptionModified = true;
        this.caSubscriptionModifiedRow = caSubscription;
        this.caSubscriptionSavedRow = null;
        this.currentCaSubIndex = this.getFilteredCaSubscriptionData().length - 1;
        dataGrid.refresh();
        setTimeout(() => {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredCaSubscriptionData().length - 1), false);
        }, 0);
    }

    deleteCaSubscription () {
        if (this.canDeleteCaSubscription()) {
            let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredCaSubscriptionData();
                let row = rows[rowIndex];
                let params = {
                    "casn":         row.casn,
                    "loginId":      row.loginId,
                    "businessUnit": row.businessUnit ? row.businessUnit : this.userData.businessUnit
                };
                this.correctiveactionservice.deleteCaSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessCa').modal('show');
                        return;
                    } else {
                        for (let i = 0; i < this.caSubscriptionGridData.length; i++) {
                            if (this.caSubscriptionGridData[i].loginId == row.loginId) {
                                this.caSubscriptionGridData.splice(i, 1);
                                return;
                            }
                        }
                    }
                });
            }
        }
    }

    saveCaSubscription () {
        if (this.canSaveCaSubscription()) {
            if (this.caSubscriptionModifiedRow.caSubscriptionRelationPk === 0) {
                let params = {
                    "relation": {
                        "caSubscriptionRelationPk": 0,
                        "casn":                     this.caSubscriptionModifiedRow.casn,
                        "loginid":                  this.caSubscriptionModifiedRow.loginId,
                        "businessUnit":             this.caSubscriptionModifiedRow.businessUnit,
                        "subscriptionIdent":        this.caSubscriptionModifiedRow.subscriptionIdent
                    },
                    "businessUnit": this.userData.businessUnit
                };
                this.correctiveactionservice.saveCaSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.getFocusOnEditedLoginId();
                        });
                    } else {
                        let casn = this.caSubscriptionModifiedRow.casn;
                        let loginId = this.caSubscriptionModifiedRow.loginId;
                        let businessUnit = this.caSubscriptionModifiedRow.businessUnit;
                        this.caSubscriptionModified = false;
                        this.caSubscriptionModifiedRow = null;
                        this.caSubscriptionSavedRow = null;
                        this.getCaSubscription(casn, loginId, businessUnit);
                        if (this.addCaSubTemplate) {
                            this.addCaSubTemplate = false;
                            this.insertNewCaSubscriptionTemplate();
                        }
                    }
                });
            } else {
                let params = {
                    "caSubscriptionRelationPk": this.caSubscriptionModifiedRow.caSubscriptionRelationPk,
                    "loginId":                  this.caSubscriptionModifiedRow.loginId,
                    "subscriptionIdent":        this.caSubscriptionModifiedRow.subscriptionIdent,
                    "businessUnit":             this.userData.businessUnit
                };
                this.correctiveactionservice.updateCaSubscriptionRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.getFocusOnEditedLoginId();
                        });
                    } else {
                        let casn = this.caSubscriptionModifiedRow.casn;
                        let loginId = this.caSubscriptionModifiedRow.loginId;
                        let businessUnit = this.caSubscriptionModifiedRow.businessUnit;
                        this.caSubscriptionModified = false;
                        this.caSubscriptionModifiedRow = null;
                        this.caSubscriptionSavedRow = null;
                        this.getCaSubscription(casn, loginId, businessUnit);
                        if (this.addCaSubTemplate) {
                            this.addCaSubTemplate = false;
                            this.insertNewCaSubscriptionTemplate();
                        }
                    }
                });
            }
        } else if (this.caSubscriptionModified && !this.caSubscriptionModifiedRow.loginId) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_LOGIN_ID;
            this.okAction = () => {
                let rows = this.getFilteredCaSubscriptionData();
                angular.element('#warningMessCa').modal('hide');
                for (let i = 0; i < rows.length; i++) {
                    if (rows[i].caSubscriptionRelationPk === this.caSubscriptionModifiedRow.caSubscriptionRelationPk) {
                        getGridInstance(this.caSubscriptionGridContainer).editCell(i, 'loginId');
                        break;
                    }
                }
            };
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.getFocusOnEditedLoginId();
            });
        }
    }

    getFocusOnEditedLoginId() {
        this.addCaSubTemplate = false;
        if (this.currentCaSubIndex != null) {
            let grid = getGridInstance(this.caSubscriptionGridContainer);
            grid.editRow(this.currentCaSubIndex);
            grid.focus(grid.getCellElement(this.currentCaSubIndex, 'loginId'));
        }
    }

    cancelCaSubscriptionChanges () {
        if (this.canCancelCaSubscription()) {
            if (this.caSubscriptionModifiedRow.caSubscriptionRelationPk === 0) {
                this.caSubscriptionGridData.splice(this.caSubscriptionGridData.length - 1, 1);
            } else if (this.caSubscriptionSavedRow) {
                for (let i = 0; i < this.caSubscriptionGridData.length; i++) {
                    if (this.caSubscriptionGridData[i].caSubscriptionRelationPk === this.caSubscriptionSavedRow.caSubscriptionRelationPk) {
                        this.caSubscriptionGridData[i] = this.caSubscriptionSavedRow;
                    }
                }
            }
            this.caSubscriptionModified = false;
            this.caSubscriptionModifiedRow = null;
            this.caSubscriptionSavedRow = null;
            this.currentCaSubIndex = 0;
        }
    }

    getCaSubscription(casn, loginId, businessUnit) {
        let params = {
            "casn":         casn,
            "loginId":      loginId,
            "businessUnit": businessUnit
        };
        this.correctiveactionservice.getCaSubscriptionList(params).then( data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessCa').modal('show');
            } else {
                if (data.subscriptions.length > 0) {
                    for (let i = 0; i < this.caSubscriptionGridData.length; i++) {
                        if (this.caSubscriptionGridData[i].casn === data.subscriptions[0].casn &&
                           this.caSubscriptionGridData[i].loginId === data.subscriptions[0].loginId &&
                           this.caSubscriptionGridData[i].businessUnit === data.subscriptions[0].businessUnit) {
                            this.caSubscriptionGridData[i] = data.subscriptions[0];
                            break;
                        }
                    }
                }
            }
        } );
    }

    openLoginIdFindForm (rowIndex) {
        if (!this.caSubscriptionModified || this.getFilteredCaSubscriptionData()[rowIndex].caSubscriptionRelationPk == this.caSubscriptionModifiedRow.caSubscriptionRelationPk) {
            this.findFormLoaded.loginId = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.loginIdRowIndex = rowIndex;
                angular.element('#loginIdQuery').modal('show');
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.caData.caResults.caSupplier, this.domain.caData.caResults.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                openLoginIdFindForm(this, false, supplierRestObj);
            }, 0);
        }
    }

    loginIdFindFormGridClickOK (rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.caSubscriptionGridContainer);
            dataGrid.byKey(dataGrid.getKeyByRowIndex(this.loginIdRowIndex)).then(data => {
                for (let i = 0; i < this.caSubscriptionGridData.length; i++) {
                    if (this.caSubscriptionGridData[i].caSubscriptionRelationPk === data.caSubscriptionRelationPk) {
                        if (!this.caSubscriptionModifiedRow) {
                            this.caSubscriptionModified = true;
                            this.caSubscriptionModifiedRow = this.caSubscriptionGridData[i];
                            if (!this.caSubscriptionSavedRow) {
                                this.caSubscriptionSavedRow = angular.copy(this.caSubscriptionGridData[i]);
                            }
                        }
                        this.caSubscriptionGridData[i].loginId = rows[0].loginId;
                        this.caSubscriptionGridData[i].email = rows[0].email;
                        this.caSubscriptionGridData[i].phone = rows[0].phone;
                        this.caSubscriptionGridData[i].phoneExtension = rows[0].phoneExtension;
                        this.caSubscriptionGridData[i].deptNum = rows[0].deptNum;
                        this.caSubscriptionGridData[i].lastName = rows[0].lastName;
                        this.caSubscriptionGridData[i].firstName = rows[0].firstName;
                        this.caSubscriptionGridData[i].personnelTitle = rows[0].personnelTitle;
                        this.caSubscriptionGridData[i].deptName = rows[0].departmentName;
                        break;
                    }
                }
            });
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData ( caLetter ) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( var key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if ( this.domain.getCaRecord() && this.domain.getCaRecord().casn && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "casn":         this.domain.getCaRecord().casn,
                "screenName":   this.name,
                "caLetter":     caLetter,
                "businessUnit": this.domain.getCaRecord().businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            return this.dataService.getSavedCustomElementDataForCa( params ).then( data => {
                data = data.data;
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage( this.warningMessage );
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData, false, caLetter );
                    }
                }
            } );
        } else {
            //if we have an CA record and an elementIdList without an casn, we are creating a record
            //Call clearCustomDataElementValues to populate the custom data elements with their default values.
            if ( this.domain.getCaRecord() && elementIdList.length > 0) {
                this.clearCustomDataElementValues(elementIdList);
            }
        }
    }

    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList) {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let key in this.lookUpUIElementById) {
                if (elementIdList[i] == this.lookUpUIElementById[key].elementId) {
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            this.customElementData[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':

                            this.customElementData[elementIdList[i]] = "";
                            if (this.lookUpUIElementById[key].attachmentSettings) {
                                this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = '';
                            }
                            break;
                        case 'number':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'date':
                        case 'datetime':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'timeControlled':
                            this.customElementData[elementIdList[i]] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev2'] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev3'] = "";
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb, validationOnly, caLetter, moduleName, isfromOtherModule ) {
        let customElementData = validationOnly ? {} : this.customElementData;
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                if ( caLetter && caLetter != dataFromDb[i].caLetter ) {
                    continue;
                }
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    if (validationOnly) {
                                        customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    } else {
                                        if (isfromOtherModule) {
                                            this.getMemoTextByMtsnFromOtheModule( dataFromDb[i].textMtsn, moduleName).then( data => {
                                                this.lookUpUIElementById[key].memoTextOriginal = angular.copy(customElementData[ dataFromDb[i].elementId ]);
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                            });
                                        } else {
                                            this.getMemoTextByMtsn( dataFromDb[i].textMtsn).then( data => {
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                                this.lookUpUIElementById[key].memoTextOriginal = angular.copy(customElementData[ dataFromDb[i].elementId ]);
                                            });
                                        }
                                    }
                                } else {
                                    customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    if ( !validationOnly ) {
                                        if (isfromOtherModule) {
                                            this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                "CA", this.userData.businessUnit).then(data => {
                                                this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                        }
                                    }
                                }
                                break;
                            case 'number':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                customElementData[ dataFromDb[i].elementId ] = this.frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                customElementData[ dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate( dataFromDb[i].startTime, true );
                                customElementData[ dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
        return customElementData;
    }

    loadCustomElementsDataForValidation ( caLines ) {
        var deferred = this.$q.defer();
        var promiseList = [];
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }
        this.customElementDataByLetter = {};
        for ( let i = 0; i < caLines.length;i++ ) {
            let promise = this.loadCustomElementDataForLine( i, elementIdList, caLines, caLines[i].caLetter );
            promiseList.push( promise );
        }

        Promise.all( promiseList ).then( function () {
            deferred.resolve( [] );
        } );
        return deferred.promise;
    }

    loadCustomElementDataForLine ( lineIndex, elementIdList, caLines, caLetter ) {
        var deferred = this.$q.defer();
        if ( lineIndex > -1 && caLines.length > lineIndex && elementIdList.length > 0 ) {
            let promise1 = this.getCustomElementsDataByLetterForValidation( elementIdList, caLetter );
            Promise.all( [ promise1 ] ).then( function () {
                deferred.resolve( [] );
            } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    /**Get custom element data from DB */
    getCustomElementsDataByLetterForValidation(elementIdList, caLetter) {
        //No need to call if there are no custom elements in screen
        if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "casn":         this.domain.getCaRecord().casn,
                "screenName":   this.name,
                "caLetter":     caLetter,
                "businessUnit": this.domain.getCaRecord().businessUnit
            };
            return this.dataService.getSavedCustomElementDataForCa(params).then(data => {
                data = data.data;
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#warningMessCa').modal('show');
                } else {
                    if (data.customElementsData) {
                        let customElementData = this.assignCustomDataToElement(data.customElementsData, true);
                        this.customElementDataByLetter[caLetter] = angular.copy(customElementData);
                    }
                }
            });
        }
    }

    isCustomElementValid(element, chLetter) {
        $log.info("isElementValid --> " + element);
        let customElementData = this.customElementDataByLetter[chLetter];
        if (element.isRequired && element.isCustomElement && customElementData && ((element.elementType == 'checkbox' && customElementData[element.bindValue] == 'F') || this.isNullOrEmpty(customElementData[element.bindValue]))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (element.elementType == 'number') {
                this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
            } else {
                this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
            }
            if (element.isCustomElement) {
                this.warningMessage = this.warningMessage.replace("%1%", element.label);
            } else {
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    isCustomElementValidReturn(element, chLetter) {
        $log.info("isElementValid --> " + element);
        let warningMess = "";
        let customElementData = this.customElementDataByLetter[chLetter];
        if (element.isRequired && element.isCustomElement && customElementData && (this.isNullOrEmpty(customElementData[element.bindValue]) ||  (element.elementType == "checkbox" && customElementData[element.bindValue] == "F"))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (element.elementType == 'number') {
                warningMess = this.vari[0].ENTER_VALID_QUANTITY;
            } else {
                warningMess = this.vari[0].ENTER_VALID_VARIABLE;
            }
            if (element.isCustomElement) {
                warningMess = warningMess.replace("%1%", element.label) + " for letter:" + chLetter;
            } else {
                warningMess = warningMess.replace("%1%", this.vari[0][element.displayLabelID]);
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
        return warningMess;
    }

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule( mtsn, moduleName ) {
        let caParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText( caParams ).then( data => {
            if ( data.data ) {
                return data.data;
            }
        } );
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn( mtsn ) {
        let caParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'CA',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText( caParams ).then( data => {
            if ( data.data ) {
                return data.data;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData ( caLetter ) {
        return this.$q((resolve, reject) => {
            let dataToSave = this.createCustomElementDataDto();
            if (this.domain.getCaRecord() && this.domain.getCaRecord().casn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "casn":               this.domain.getCaRecord().casn,
                    "screenName":         this.name,
                    "caLetter":           caLetter
                };
                this.dataService.saveCustomElementDataForCa( params ).then( data => {
                    data = data.data;
                    let message = data.message;
                    if ( message ) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.displayErrorMessage(this.warningMessage);
                    }
                    resolve([]);
                } );
            } else {
                resolve([]);
            }
        });
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            //TODO: Time duration element for CA
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.carryForwardData = this.lookUpUIElementById[key].carryForwardData;
                    if (!data.carryForwardData || data.carryForwardData == "F") {
                        data.carryForwardData = false;
                    } else if (data.carryForwardData == "T") {
                        data.carryForwardData = true;
                    }
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if ((data.memoText != this.lookUpUIElementById[key].memoTextOriginal) || this.saveCustomDataFromOtherModule ) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }

    isZeroNullOrEmpty ( field ) {
        if ( !field || field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    forceLoginIdOpen(loginList) {
        this.loginIdContainer = 'loginIdContainer';
        this.loginIdGridConfig = this.getLoginIdGridConfig();
        this.loginIdGridData = loginList;
        angular.element( '#forceLoginIdModal' ).modal( 'show' );
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            if (this.loginIdGridData.length > 0) {
                $log.info( 'onContentReady', e );
                superOnContentReady(e);
                let dataGrid = getGridInstance( this.loginIdContainer );
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.setData( e.component.getSelectedRowsData( 0 )[0] );
                } else {
                    this.setData( e.component.getSelectedRowsData( 0 ) );
                }
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getLoginIdGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    setData ( data ) {
        if ( data ) {
            this.assignToTemp = data.loginid;
        }
    }

    forceLoginIdModalClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        angular.element( '#forceLoginIdModal' ).modal( 'hide' );
    }

    forceLoginIdModalClickOk() {
        let dataGrid = getGridInstance( this.loginIdContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        this.assignToTemp = selectedRows[0].loginid;
        angular.element( '#forceLoginIdModal' ).modal( 'hide' );
        console.log("parent", this.assignToTemp);
        this.scope.$broadcast( 'CA_RECORD_PROCESS', { "assignTo": this.assignToTemp } );
    }

    returnToModule() {
        if (this.domain.amIdentificationParams && this.domain.amIdentificationParams.amsn) {
            let params = {
                "amIdentificationParams": this.domain.amIdentificationParams
            };
            this.$state.go('app.auditprocess.auditresult', params);
        }
        this.domain.clearPreviousStateData();
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) ) ) {
                    //needs to be inside child methods otherwise if you are in edit mode you lose your link to parent if save was not done first
                    //this.domain.clearPreviousStateData();
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfigDocRev() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.documentReversalCommentModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    caReportOptionChanged() {
        console.log("caReportOptionChanged");
        this.reportTypeList = [];
        this.processReport.reportType = '';
        if (this.processReport.reportOption == "listOfAllCa") {
            this.setCaTypeToCaProcessReportType();
            this.reportTypeDisable = true;
        } else if (this.processReport.reportOption == "selectedCurCa") {
            this.reportTypeDisable = false;
            this.setCaTypeToCaProcessReportType();
        } else if (this.processReport.reportOption == "allCaInCq") {
            this.reportTypeDisable = false;
            this.setCaTypeToCaProcessReportType();
        } else if (this.processReport.reportOption == "selectedCa") {
            this.reportTypeDisable = false;
            this.setCaTypeToCaProcessReportType();
        }
    }

    setCaTypeToCaProcessReportType() {
        $log.info("setCaTypeToCaProcessReportType");
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.caProcessTypeList == null || this.domain.caProcessTypeList.length < 1) {
            this.dataService.getCaProcessReportList(params).then(data => {
                console.log(data);
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let tempCaProcessTypeList = [];
                    if (data.data.caProcessReportList) {
                        tempCaProcessTypeList = data.data.caProcessReportList.sort((a, b) => a.caRptTypeOrder - b.caRptTypeOrder);
                    }
                    this.domain.caProcessTypeList = tempCaProcessTypeList;
                    if (this.domain.caTypeToCaProcessReportList == null || this.domain.caTypeToCaProcessReportList.length < 1) {
                        params.type = this.domain.caData.caTypes.type;
                        this.dataService.getCaTypeReportTypeRelList(params).then(data => {
                            console.log(data);
                            if (data.data.message) {
                                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.caTypeToCaProcessReportList = data.data.caTypeReportTypeRelList;
                                this.filterReportSetup();
                            }
                        });
                    }
                }
            });
        } else {
            this.filterReportSetup();
        }
    }

    filterReportSetup() {
        let selectedCaType = [];
        if (this.processReport.reportOption == "selectedCurCa") {
            selectedCaType.push(this.domain.caData.caTypes.type);
        } else if (this.processReport.reportOption == "selectedCa") {
            selectedCaType = this.domain.allSelectedListRows.map(item => item.caType);
        } else {
            selectedCaType = this.domain.gridList.map(item => item.caType);
        }

        let reportTypeRelList = this.domain.caTypeToCaProcessReportList
            .filter(item => selectedCaType.includes(item.caType))
            .map(item => item.caRptType);

        this.reportTypeList = this.domain.caProcessTypeList.map(item => item);
        if (reportTypeRelList != null && reportTypeRelList.length > 0) {
            this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item.caRptType));
        }

        if (this.reportTypeList != null && this.reportTypeList.length > 0) {
            this.processReport.reportTypeObj = this.reportTypeList[0];
            this.processReport.reportType = this.reportTypeList[0].caRptType;
            this.processReport.businessUnit = this.reportTypeList[0].businessUnit;
        }
        this.caProcessReportTypeChanged();
    }

    caProcessReportTypeChanged() {
        console.log('CA Process Setup Changed');
        let processReportSetup = this.domain.caProcessTypeList.find(item => (item.caRptType == this.processReport.reportTypeObj.caRptType
            && item.businessUnit == this.processReport.reportTypeObj.businessUnit));
        this.caProcessReport = processReportSetup ? processReportSetup : {};
        this.processReport.reportType = this.caProcessReport;
        this.processReport.includePopUpInformation = processReportSetup ? processReportSetup.defaultPopupCheckbox == 'T' : false;
    }

    toggleReport() {
        if (this.domain.caData) {
            this.setCaTypeToCaProcessReportType();
            angular.element( '#processReport' ).modal( 'show' );
        }
    }

    downloadProcessReport() {
        this.downloadReport();
    }

    // check the view-only user in caType screen
    isViewOnlyUIConfig() {
        return this.isFromCaUIConfig && this.caTypeDomain && ((this.caTypeDomain.isScreenReadOnly ? true : false) || !this.userData.isWebAdmin);
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return this.dataService.updateRecordLockWithNewSession(params).then(data => {
            if (data.data) {
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.recordLock) {
                    this.updateLockStatus(data.data.recordLock.lockSn, false);
                }
            }
        });
    }

    canEditThisRecord(record) {
        let setup = this.domain.getCaType();
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && record.caStatus == 'WCL' && setup.restrictCls == 'T' && currentLoginId != record.caWhoResp);
    }

    startStampClickEvent(element) {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.dataService.getCurrentDBTime().then(result => {
                    element.dataSource[element.bindValue] = this.frmtDateToDate(result.data.currentDate, true);
                    this.cascope.$broadcast('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.cascope.$broadcast('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    allowCopyToClipboard() {
        if ( this.domain.getCaRecord() &&  this.domain.getCaRecord().casn && !this.domain.getIsCaCreating()) {
            return true;
        } else {
            return false;
        }
    }

    copyToClipboard() {
        let link = window.location.href;
        let split = link.split("/", 3);
        //let clipboardLink = split[0] + "//" + split[2];
        let clipboardLink = "%http%//%url%/TipQAWeb/views/home.html?state=app.correctiveaction.caidentification&casn=%casn%&businessUnit=%bu%";
        clipboardLink = clipboardLink.replace("%http%", split[0]);
        clipboardLink = clipboardLink.replace("%url%", split[2]);
        clipboardLink = clipboardLink.replace("%casn%", this.domain.getCaRecord().casn);
        clipboardLink = clipboardLink.replace("%bu%", this.domain.getCaRecord().businessUnit);
        var textArea = document.createElement("textarea");
        document.body.appendChild(textArea);
        textArea.value = clipboardLink;
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
    }

    checkMultipleRecordsWithSameSupplierSelected() {
        return this.domain.allSelectedListRows.length > 1 &&
            !this.domain.allSelectedListRows.some(record =>
                record.caSupplier != this.domain.allSelectedListRows[0].caSupplier
                || record.siteCode != this.domain.allSelectedListRows[0].siteCode);
    }

    getVendorContactAndSend() {
        let params = {
            "supplier":     this.domain.allSelectedListRows[0].caSupplier,
            "siteCode":     this.domain.allSelectedListRows[0].siteCode,
            "contactType":  this.caProcessReport.massEmailSelection,
            "businessUnit": this.userData.businessUnit
        };

        this.correctiveactionservice.getVendorContactInfoForMassEmail(params)
            .then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let emailData = {
                        "emailTo":      this.caProcessReport.massEmailSelection == "R" ? data.vQualEmail : data.contact2Email,
                        "emailSubject": this.caProcessReport.caHeaderSubject,
                        "bodyHeader":   this.caProcessReport.caHeaderMessage,
                        "emailFrom":    this.caProcessReport.caHeaderFrom
                    };
                    openEmailReport(this, this.prepParamsForReport(), 'CaReportRequestDTO', emailData);
                }
            } );
    }
}

export default CorrectiveActionController;
