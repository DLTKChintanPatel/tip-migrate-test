// LINT_TAG 97A3CC1C0B33F9D4E66BF673D162C9BAA82A324D2B6A9D133C6DED5D04A34FE0
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class ncCauseCorrectiveActionController extends NonconformanceController {
    constructor ( ncCauseCorrectiveActionService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, nctypesetupdomain, messageDialogBoxService, notificationService, shopfloorexecutiondomain ) {
        super( 'ncCauseCorrectiveAction', dataService, nonconformancedomain, ncCauseCorrectiveActionService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain );
        this.stateName = $state.current.name;
        this.ncScope = $scope;
        this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.ncCaCoService = ncCauseCorrectiveActionService;
        this.lookUp = {};
        this.parentScope = $scope.$parent.$parent.vm;
        this.loginIdContainer = 'loginIdContainer';
        this.location = $location;
        this.scope = {};
        this.screenPerm =  this.userData.menuAccessMap.NCtsCauseCorrect349 && this.userData.menuAccessMap.NCtsCauseCorrect349.accessType == 'E';
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isFromNcUIConfig = false;
        if ( this.$state.current.name.includes('nctypesetupuiconfig') ) {
            this.isFromNcUIConfig = true;
            this.domain.clear();
            this.nctypesetupdomain = nctypesetupdomain;
            this.domain.setNcType( this.nctypesetupdomain.ncType );
            this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
            this.setLanguageFromUiConfiguration();
        }
        this.domain.defaultContacts = [];
        this.hasDependency = true;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.setIsStatusViewOnly( false );
        this.loadData( this );

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncCauseCorrective tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if (doLogout && window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                this.samlUserLogout();
            } else if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        } );

        let self = this;
        $scope.$on( 'NC_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // self.activate();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            //Called from UI config tab of NC Type Setup
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        $scope.$on( 'CANCEL_DATA', () => {
            $log.info("CANCEL_DATA");
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'NC_RECORD_SAVE', function () {
            // self.saveCustomElementsData( self.ncLineItem.ncLetter );
            self.saveData();
        } );
        //        $scope.$on( 'NC_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newNcStatus );
        //        } );
        $scope.$on( 'NC_RECORD_PROCESS', function () {
            // self.saveCustomElementsData( self.ncLineItem.ncLetter );
            self.process();
        } );

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("NCCauseParentId", displayAdminPane);

        if ($stateParams.reverse) {
            this.handleReverse();
        }
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "nctypesetupdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    loadData ( self ) {
        // No need to check where it came from, ncList always loads current record
        self.dataLoading = true;
        self.ncData = self.domain.getNcData();
        self.ncRecord = self.ncData.ncRecord;
        self.ncType = self.ncData.ncTypeObject ? self.ncData.ncTypeObject : self.domain.getNcType();
        self.ncPwAdmin = self.domain.getPwadmin();
        if ( self.userData.restrictSupplier ) {
            self.getDefaultContacts();
        }

        if ( ( self.ncRecord && self.ncRecord.ncsn ) || self.isFromNcUIConfig ) {
            self.activate();
        } else {
            if (this.domain.isNcUpdating || this.domain.isNcCreating) {
                self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST;
                angular.element( '#warningMessNcCause' ).modal( 'show' );
            }
        }
        setTimeout( function () {
            self.dataLoading = false;
        }, 250 );
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNcDomainData();
        this.updateViews();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsAdminDrawerView = {
            "connectWith": '#NCCauseParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                super.checkValidationType(this.NCDrawerView, this.receiving, this.updateNcType, this);
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#NCCauseParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateNcType(self);
            },
        };
        this.sortableOptionsPopupView = {
            "connectWith": '#NCCauseParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                this.receiving = true;
            }
        };

        if ( !this.userData.isWebAdmin || !this.isFromNcUIConfig || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsAdminDrawerView = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars () {
        this.causeAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.correctiveActionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.causeAttachSettings );
        this.setupAttachBars( this.correctiveActionAttachSettings );
    }

    assignViewDataSources ( generalView, adminDrawerView, popupView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( adminDrawerView );
        this.assignUILayoutDataSources( popupView );
    }

    dataModified () {
        if ( this.ncRecord.ncsn && !this.dataLoading ) {
            this.domain.isNcUpdating = true;
            //Lock the record
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        }
    }

    caCodeModified() {
        this.dataModified();
        if (this.ncType.ncShowCcDesc == 'T' && this.ncLineItem.caCode != '') {
            this.getCauseCodeDesc();
        }
    }

    corrCodeModified() {
        this.dataModified();
        if (this.ncType.ncShowCaDesc == 'T' && this.ncLineItem.corrCode != '') {
            this.getCorrCodeDesc();
        }
    }

    drilldownRevisedBy() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.ncLineItem.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    defaultUiFields () {
        this.NCDrawerView = [];

        this.popupView = [];

        this.generalView = [
            {
                "id":             "ncLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "ncLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "scope",
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "loginId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":          "ncLineItem",
                "bindValue":               "loginid",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "ndate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "ndate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "caCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "causeCodeList",
                "bindValue":               "caCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEventName":       "caCodeModified",
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "corrCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CORRECTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "correctCodeList",
                "bindValue":               "corrCode",
                "codePropertyName":        "correctCode",
                "descriptionPropertyName": "correctLongDesc",
                "ngChangeEventName":       "corrCodeModified",
                "drawRedBorder":           false,
                "helpdoc_key":             "CORRECTIVE_ACTION"
            },
            {
                "id":                      "subtierSupplier",
                "elementType":             "dropdown",
                "displayLabelID":          "SUBTIER_SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "subtierSupplier",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "subtierSupplierList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       true,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUB_TIER_SUPPLIER"
            },
            {
                "id":                      "causeDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CAUSE_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "ncLineItem",
                "bindValue":               "causeDescription",
                "attachmentSettingsName":  "causeAttachSettings",
                "attachmentSaveEventName": "saveCauseAttachments",
                "ngChangeEventName":       "updateCauseDescription",
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "CAUSE_DESCRIPTION"
            },
            {
                "id":                      "correctiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CORRECTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "ncLineItem",
                "bindValue":               "correctiveActionDescription",
                "attachmentSettingsName":  "correctiveActionAttachSettings",
                "attachmentSaveEventName": "saveCorrectiveActionAttachments",
                "ngChangeEventName":       "updateCorrectiveActionDescription",
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "CORRECTIVE_ACTION_DESCRIPTION"
            },

        ];

        if (this.isFromNcUIConfig && this.nctypesetupdomain) {
            [ ...this.generalView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "nctypesetupdomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadNcDomainData () {
        this.bindDataToScreen();
    }

    //  /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen () {
        this.ncDomainData = this.domain.getNcData();
        // this.caLineItem = this.caDomainData.calineCaCo[0];
        let currentLetter = 'A';
        if (this.domain.currentSelectedLetter) {
            currentLetter = this.domain.currentSelectedLetter;
        }
        this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, currentLetter );
        if ( !this.objectIsEmpty( this.ncLineItem ) ) {
            this.scope.currentNumber = this.getNumberFromLetter(this.ncLineItem.ncLetter);
            this.scope.letterHighest = this.getHighestNCLine( this.ncDomainData.nclinesCaCo ).ncLetter;
            this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
        }
        this.updateWithNcRecord(this.ncDomainData.ncRecord);
        //If user is coming from NC Type then don't worry about the NC data
        if ( this.ncRecord ) {
            this.checkModifyNclineC();
        }
        this.loadUILayout();
    }

    populateCodes () {
        this.ncLineItem.causeCodeList = [];
        if ( this.ncDomainData.ncCauseCodes ) {
            this.ncLineItem.causeCodeList = this.ncDomainData.ncCauseCodes.filter(row => row.ncTraceCauseScr === "T") ;
            this.ncLineItem.causeCodeList.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
        }
        this.ncLineItem.correctCodeList = [];
        if ( this.ncDomainData.ncCaCodes ) {
            this.ncLineItem.correctCodeList =  this.ncDomainData.ncCaCodes;
            this.ncLineItem.correctCodeList.sort((a, b) => (a.correctCode > b.correctCode) ? 1 : -1);
        }

        this.ncLineItem.subtierSupplierList = [];
        if ( this.ncDomainData.subtierSuppliers ) {
            this.ncLineItem.subtierSupplierList.push( "" );
            for ( let i = 0; i < this.ncDomainData.subtierSuppliers.length; i++ ) {
                this.ncLineItem.subtierSupplierList.push( this.ncDomainData.subtierSuppliers[i] );
            }
            this.ncLineItem.subtierSupplierList.sort();
        }

        if (this.ncLineItem.caCode) {
            let causeList = this.ncLineItem.causeCodeList.filter(row => row.causeCode === this.ncLineItem.caCode);
            if (causeList.length == 0) {
                this.ncLineItem.causeCodeList.push({ "causeCode": this.ncLineItem.caCode });
            }
        }

        if (this.ncLineItem.corrCode) {
            let causeList = this.ncLineItem.correctCodeList.filter(row => row.correctCode === this.ncLineItem.corrCode);
            if (causeList.length == 0) {
                this.ncLineItem.correctCodeList.push({ "correctCode": this.ncLineItem.corrCode });
            }
        }
    }

    saveData ( cleanup ) {
        return this.$q((resolve, reject) => {
            let ncLineList = angular.copy(this.ncDomainData.nclinesCaCo);
            for (let i = 0; i < ncLineList.length; i++) {
                if (this.domain.isNcUpdating && this.ncLineItem.ncLetter == ncLineList[i].ncLetter) {
                    ncLineList[i].isLetterUpdating = "T";
                }
            }
            let self = this;
            let params = {
                "ncLineCList":  ncLineList,
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };

            this.domain.clearMemoText();

            if (cleanup) {
                super.saveAndCleanup(params, cleanup);
                resolve([]);
            } else {
                this.ncCaCoService.saveCaCoForNc(params)
                    .then(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            if (message.indexOf("exception") >= 0) {
                                self.warningMessage = message;
                            } else {
                                self.warningMessage = self.vari[0][message];
                            }
                            angular.element('#warningMessNcCause').modal('show');
                            resolve([]);
                        } else {
                            let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineCList);

                            self.saveCustomElementsData(self.ncLineItem.ncLetter, null, null, docRevision).then(() => {
                                self.ncDomainData.nclinesCaCo = data.ncLineCList;
                                self.domain.lineItemUpdated = true;
                                super.ncDataWasSaved();
                                self.dataLoading = true;
                                self.ncLineItem = self.getNCLine(self.ncDomainData.nclinesCaCo, self.getLetterFromNumber(self.scope.currentNumber));
                                self.checkModifyNclineC();
                                self.updateViews();
                                self.resetMemoTextFlags();
                                if (!self.processClick) {
                                    self.checkFromState();
                                }
                                setTimeout(function () {
                                    self.dataLoading = false;
                                }, 250);
                                resolve([]);
                            });
                        }
                    });
            }
        });
    }

    checkFromState () {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.$state.go( 'app.sourceinspection.sourceresults' );
        }
        // else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
        //     this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
        // }
        // else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
        //     this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        // }
    }

    setActiveRecord ( index ) {
        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly ) {
            this.scope.currentNumber = index;
            this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
            this.domain.currentSelectedLine = "";
            this.loadCustomElementsData( this.ncLineItem.ncLetter );
            this.checkModifyNclineC();
            this.updateViews();
        } else {
            this.saveData().then( () => {
                this.scope.currentNumber = index;
                this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
                this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                this.domain.currentSelectedLine = "";
                this.loadCustomElementsData( this.ncLineItem.ncLetter );
                this.checkModifyNclineC();
                this.updateViews();
            } );
        }
    }

    clickPrevious () {
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        let index = this.scope.currentNumber - 1;
        this.setActiveRecord( index );
    }

    clickNext () {
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let index = this.scope.currentNumber + 1;
        this.setActiveRecord( index );
    }

    clickFirst () {
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        this.setActiveRecord( 0 );
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let index = this.getNumberFromLetter( this.scope.letterHighest );
        this.setActiveRecord( index );
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.ncLineItem = this.ncDomainData.nclinesCaCo[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
        this.loadCustomElementsData( this.ncLineItem.ncLetter );
        this.checkModifyNclineC();
        this.updateViews();
    }

    checkModifyNclineC() {
        if (this.ncLineItem) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter
            };
            this.ncCaCoService.checkModifyNclineC(params).then(data => {
                this.hasDependency = !data.modifiable;
                this.enableDisableFields();
            });
        }
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
        // this.formatDate();
        this.populateCodes();
        this.causeAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCa;
        this.resetMemoTextFlags();
        let promise1 = this.loadMemosForLine();
        promise1.then( () => {
            this.assignViewDataSources( this.generalView, this.NCDrawerView, this.popupView );
        } );
    }

    updateMemosTextForLetter () {
        if ( this.ncLineItem.isCauseTextRevised == 'T' ) {
            this.domain.setMemoText( this.ncLineItem.causeMtsn, this.ncLineItem.causeDescription );
        }

        if ( this.ncLineItem.isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.ncLineItem.correctMtsn, this.ncLineItem.correctiveActionDescription );
        }
    }

    getCauseCodeDesc() {
        for (var i = 0; i < this.ncData.ncCauseCodes.length; i++) {
            if (this.ncData.ncCauseCodes[i].causeCode == this.ncLineItem.caCode) {
                this.ncLineItem.causeDescription = ( this.ncLineItem.causeDescription || '' ) + '\n' + ( this.ncData.ncCauseCodes[i].causeLongDesc || '' );
            }
        }
        this.ncLineItem.isCauseTextRevised = 'T';
    }

    getCorrCodeDesc() {
        for (var i = 0; i < this.ncData.ncCaCodes.length; i++) {
            if (this.ncData.ncCaCodes[i].correctCode == this.ncLineItem.corrCode) {
                this.ncLineItem.correctiveActionDescription = ( this.ncLineItem.correctiveActionDescription || '' ) + '\n' + ( this.ncData.ncCaCodes[i].correctLongDesc || '' );
            }
        }
        this.ncLineItem.isCaTextRevised = 'T';
    }

    loadMemosForLine (  ) {
        var deferred = this.$q.defer();
        // if ( lineIndex > -1 && this.ncData.nclines.length > lineIndex ) {
        let promise1 = this.loadCauseTextForLetter(  );
        let promise2 = this.loadCorrActionMemoTextForLetter(  );
        Promise.all( [ promise1, promise2 ] ).then( function () {
            deferred.resolve( [] );
        } );
        // } else {
        //     deferred.resolve( [] );
        // }
        return deferred.promise;
    }

    loadCauseTextForLetter() {
        var deferred1 = this.$q.defer();
        let self = this;
        let causeMemoReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.causeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0 ) {
            let caMemoText = this.domain.getMemoText( causeMemoReqDto.mtsn );

            if ( caMemoText != null ) {
                this.ncLineItem.causeDescription = caMemoText;
                deferred1.resolve( [] );
            } else {
                return this.ncCaCoService.getMemoText( causeMemoReqDto )
                    .then( data => {
                        if (causeMemoReqDto.mtsn == this.ncLineItem.causeMtsn) {
                            self.ncLineItem.causeDescription = data.text;
                            self.domain.setMemoText( causeMemoReqDto.mtsn, data.text );
                        }
                        deferred1.resolve( [] );
                    } );
            }
        } else {
            this.ncLineItem.causeDescription = '';
            deferred1.resolve( [] );
        }
        return deferred1.promise;
    }

    loadCorrActionMemoTextForLetter () {
        var deferred2 = this.$q.defer();
        let self = this;
        let correctMemoReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.correctMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( correctMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.ncLineItem.correctiveActionDescription = coMemoText;
                deferred2.resolve( [] );
            } else {
                return this.ncCaCoService.getMemoText( correctMemoReqDto )
                    .then( data => {
                        if (correctMemoReqDto.mtsn == this.ncLineItem.correctMtsn) {
                            self.ncLineItem.correctiveActionDescription = data.text;
                            self.domain.setMemoText( correctMemoReqDto.mtsn, data.text );
                        }
                        deferred2.resolve( [] );
                    } );
            }
        } else {
            this.ncLineItem.correctiveActionDescription = '';
            deferred2.resolve( [] );
        }

        return deferred2.promise;
    }

    saveCauseAttachments ( attachmentGrp ) {
        console.log( "saveCauseAttachments" );
        this.ncLineItem.attachGrpCause = attachmentGrp;
        this.ncLineItem.isCauseAttachmentRevised = 'T';
        this.dataModified();
    }

    saveCorrectiveActionAttachments ( attachmentGrp ) {
        console.log( "saveCorrectiveActionAttachments" );
        this.ncLineItem.attachGrpCa = attachmentGrp;
        this.ncLineItem.isCaAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCauseDescription () {
        console.log( "updateCauseDescription" );
        this.ncLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    updateCorrectiveActionDescription () {
        console.log( "updateCorrectiveActionDescription" );
        this.ncLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        console.log( "resetMemoTextFlags" );
        if ( this.ncDomainData.nclinesCaCo ) {
            for ( let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++ ) {
                this.ncDomainData.nclinesCaCo[i].isCauseTextRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCaTextRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCauseAttachmentRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly (canEditThisStatus) {
        this.setIsStatusViewOnly( true, canEditThisStatus );
        this.causeAttachSettings.isViewOnly = true;
        this.correctiveActionAttachSettings.isViewOnly = true;
        $('#causeDescription').attr('contenteditable', false);
        $('#correctiveActionDescription').attr('contenteditable', false);
        setTimeout(()=>{
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled, canEditThisStatus ) {
        this.domain.setProcessEnabled( !disabled );
        if (!canEditThisStatus) {
            this.isStatusViewOnly = disabled;
        }
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly;
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    process () {
        this.processClick = true;
        this.saveData().then( () => {
            let promise1 = this.loadCustomElementsDataForValidation(this.ncDomainData.nclinesCaCo);
            Promise.all( [ promise1 ] ).then( () => {
                if ( this.validateNcLinesCaCo() ) {
                    this.processToNextNcStatus();
                }
            }, () => {
                return false;
            } );
        } );
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    isRequired ( element, value, message ) {
        $log.info( "isValidField" );
        if ( this.lookUpUIElementById[element].isRequired && this.isNullOrEmpty( value ) ) {
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": " + this.ncLineItem.ncLetter;
            this.focusId = element;
            angular.element( '#warningMessNcCause' ).modal( 'show' );
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate () {
        if ( this.scope.currentNumber != this.origIdx ) {
            this.updateViews();
        }
    }

    validateNcLinesCaCo () {
        this.warningMessage = '';
        this.origIdx = this.scope.currentNumber;

        for ( let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++ ) {
            if ( this.scope.currentNumber != i ) {
                this.scope.currentNumber = i;
                this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
            }
            if ( this.isRequired( "caCode", this.ncLineItem.caCode, this.vari[0].CAUSE_CODE_REQUIRED ) ) {
                this.checkModifyNclineC();
                return false;
            }
            if (this.ncLineItem.caCode && this.ncType.srCauseCodeUsedFromTab == 'C' && this.checkIfSupplierNeeded(this.ncLineItem, this.ncDomainData.ncCauseCodes, "caCode", "warningMessNcCause")) {
                this.checkModifyNclineC();
                return false;
            }
            if ( this.isRequired( "corrCode", this.ncLineItem.corrCode, this.vari[0].CORRECTIVE_ACTION_REQUIRED ) ) {
                this.checkModifyNclineC();
                return false;
            }
            if ( this.isRequired( "subtierSupplier", this.ncLineItem.subtierSupplier, this.vari[0].ENTER_SUBTIER_SUPPLIER_REQUIRED ) ) {
                this.checkModifyNclineC();
                return false;
            }
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            let self = this;
            this.validData = true;
            this.focusId = "";
            this.generalView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            this.popupView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            if (!this.validData) {
                angular.element( '#warningMessNcCause' ).modal( 'show' );
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.ncLine);
                this.checkViewUpdate();
                this.checkModifyNclineC();
                return false;
            }
            /* Custom Element validation ends */
        }
        if ( this.scope.currentNumber != this.origIdx ) {
            this.scope.currentNumber = this.origIdx;
            this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
        }
        return true;
    }

    processToNextNcStatus () {
        let self = this;
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncCaCoService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                self.warningMessage = data.message;
                angular.element( '#warningMessNcCause' ).modal( 'show' );
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if ( self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase() ) {
                        self.ncRecord.ncWhoResp = self.nextStatusAssignee;
                        self.processToNextStatus();
                    } else {
                        params = {
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.ncCaCoService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    if (self.vari[0][result.message]) {
                                        self.warningMessage = self.vari[0][result.message];
                                    } else {
                                        self.warningMessage = result.message;
                                    }
                                    angular.element( '#warningMessNcCause' ).modal( 'show' );
                                } else {
                                    self.loginIdGridData = result.loginIdList;
                                    if ( self.loginIdGridData && self.loginIdGridData.length > 0 ) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        self.doProcessToNextStatus = true;
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        self.ncRecord.ncWhoResp = result.approvalGroup;
                                        self.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    self.processToNextStatus();
                }
            }
        } );
    }

    handleReverse () {
        let self = this;
        let nextStatusAssignee = self.ncRecord.ncWhoResp;
        if (nextStatusAssignee === nextStatusAssignee.toLowerCase()) {
            self.ncRecord.ncWhoResp = nextStatusAssignee;
        } else {
            let params = {
                "businessUnit":  self.userData.businessUnit,
                "approvalGroup": nextStatusAssignee
            };
            self.ncCaCoService.getApprovalData(params)
                .then(appData => {
                    if (appData.message) {
                        if (self.vari[0][appData.message]) {
                            self.warningMessage = self.vari[0][appData.message];
                        } else {
                            self.warningMessage = appData.message;
                        }
                        //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                        self.displayErrorMessage(self.warningMessage);
                    } else {
                        self.loginIdGridData = appData.loginIdList;
                        if (self.loginIdGridData && self.loginIdGridData.length > 0) {
                            self.loginIdGridConfig = self.getLoginIdGridConfig();
                            self.doProcessToNextStatus = false;
                            angular.element('#loginIdModal').modal('show');
                        } else {
                            self.ncRecord.ncWhoResp = appData.approvalGroup;
                            super.setHeaderInfo( this.ncRecord, this.parentScope );
                            this.domain.isNcUpdating = true;
                            super.saveNcData(this.ncRecord);
                        }
                    }
                });
        }
    }

    clickOkWarnModal () {
        angular.element( '#warningMess' ).modal( 'hide' );
        this.doFocus();
    }

    loginIdModalClickOk () {
        this.ncRecord.ncWhoResp = this.assignToTemp;
        angular.element( '#loginIdModal' ).modal( 'hide' );
        if (this.doProcessToNextStatus) {
            this.processToNextStatus();
        } else {
            super.setHeaderInfo( this.ncRecord, this.parentScope );
            this.domain.isNcUpdating = true;
            super.saveNcData(this.ncRecord);
        }
    }

    loginIdModalClickCancel () {
        this.assignToTemp = null;
        angular.element( '#loginIdModal' ).modal( 'hide' );
    }

    processToNextStatus () {
        let self = this;
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation ? this.ncRecord.ncLocation : "",
            "loginId":                    this.userData.loginId,
            "ncWhoResp":                  this.ncRecord.ncWhoResp
        };
        this.ncCaCoService.processToNextNcStatus( params )
            .then( data => {
                if (data.message && data.message.includes("PROCESSING_NC_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED")) {
                    self.warningMessage = self.getVariMessage(data.message);
                    this.messageDialogBoxService.show(self.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    self.warningMessage = self.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    angular.element( '#warningMessNcCause' ).modal( 'show' );
                } else if (data.message && data.message.includes(self.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                    self.warningMessage = data.message;
                    angular.element( '#warningMessNcAppr' ).modal( 'show' );
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.ncScope.$emit("SET_WARNING_MESS", this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED);
                        angular.element('#warningMess').modal('show');
                    }
                    if ( data.isCreateApprovalGroup ) {
                        self.isCreateApprovalGroup = data.isCreateApprovalGroup;
                        self.domain.findFormLoaded.reassign = true;
                        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                            let supplierRestObj = self.getRestrictSupplierParamInfoObj(self, self.ncRecord.ncSupplier, self.ncRecord.siteCode, self.domain.supplierRestrictionObj.supplierRestricted, true, true);
                            openPersonApprovalGroupModal( self, "NC_APPROVALS", false, false, supplierRestObj);
                        }, 0);
                    } else {
                        let reqParams = {
                            "ncnumber":       data.ncRecord.ncnumber,
                            "loginId":        self.userData.loginId,
                            "businessUnit":   self.userData.businessUnit,
                            "ncsn":           data.ncRecord.ncsn,
                            "siteCode":       data.ncRecord.siteCode,
                            "supplierNumber": data.ncRecord.ncSupplier,
                            "securityGroups": self.userData.securityGroups
                        };
                        self.ncCaCoService.getNcRecord( reqParams )
                            .then( ncData => {
                                if ( ncData.message ) {
                                    //
                                } else {
                                    self.domain.setNcData( ncData );
                                    self.ncRecord = ncData.ncRecord;
                                    this.updateWithNcRecord(self.ncRecord);
                                    // self.eraseRedBorders();
                                    // Based on NC status change the state
                                    self.changeState();
                                }
                            } );
                    }
                }
            } );
    }

    changeState () {
        this.clearSelectedLetterAndLine();
        if ( this.ncRecord.ncStatus == 'WPD' ) {
            // this.$state.go('app.nonconformance.ncdiscrepancy');
            let isAutoDisplayPopup75 = this.ncType ? (this.ncType.frcDsplyPrePop == 'T' && this.ncType.typePrePopup == 75) : false;
            super.navigateToPage( 'ncdiscrepancy', { "autoDisplayPopup75": isAutoDisplayPopup75 } );
            // super.navigateToPage( 'ncdiscrepancy' );
        } else if ( this.ncRecord.ncStatus == 'WD' ) {
            if (this.domain.pwAdmin.allowViewWdPriorToWcl == 'F' ) {
                // this.$state.go('app.nonconformance.ncidentification');
                super.navigateToPage( 'ncidentification' );
            } else {
                super.navigateToPage( 'ncdisposition' );
            }
        } else if ( this.ncRecord.ncStatus == 'WA' ) {
            // this.$state.go('app.nonconformance.ncapprovals');
            super.navigateToPage( 'ncapprovals' );
        } else if ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' ) {
            // this.$state.go('app.nonconformance.ncclosure');
            super.navigateToPage( 'ncclosure' );
        }
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        let supplierRestrictionReadOnlyPromise = this.setReadOnlyFlagForSupplierRestrictedUser();
        Promise.all( [ loadCustomElementPromise, supplierRestrictionReadOnlyPromise ] ).then( () => {
            let ncType = this.ncType.typeCode;
            let typeRev = this.ncType.typeRev;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     ncType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result => {
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView ] );
                        let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.NCDrawerView, this.popupView ] );
                        if ( uiLayoutObj.adminDrawerView ) {
                            this.NCDrawerView = this.mergeUiLayout( uiLayoutObj.adminDrawerView, this.NCDrawerView, allSavedElements, allDefaultElements );
                            this.originalNCDrawerView = [];
                            this.NCDrawerView.forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if ( uiLayoutObj.generalView ) {
                            this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.popupView ) {
                            this.popupView = this.mergeUiLayout( uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + ncType );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.assignViewDataSources( this.generalView, this.NCDrawerView, this.popupView );
                let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                super.setHeaderInfo( this.ncRecord, this.parentScope );
                if ( this.isFromNcUIConfig ) {
                    this.setScreenViewOnly( true );
                    this.scope.letterHighest = '';
                } else {
                    let userCanEdit = ( this.domain.userHasEditAccess && this.ncRecord && this.ncRecord.ncStatus
                                        && !this.ncData.recordAlreadyLocked && this.screenPerm && this.domain.relatedNcTypeAllowsEdit);
                    this.canEditWithoutReverse = false;
                    this.canEditThisStatus = false;
                    if ( userCanEdit ) {
                        this.canEditThisStatus = ( this.ncRecord.ncStatus == "WCA" );
                        if ( !this.canEditThisStatus ) {
                            switch ( this.ncRecord.ncStatus ) {
                                case "VD":
                                    this.canEditWithoutReverse = false;
                                    break;
                                case "CLS":
                                    this.canEditWithoutReverse = ( this.ncPwAdmin.alwEditWoRevCls == 'T' ) ? true : false;
                                    break;
                                default:
                                    this.canEditWithoutReverse = ( this.ncPwAdmin.alwEditWoRev == 'T' ) ? true : false;
                            }
                        }
                    }
                    let canEditThisStatus = this.ncRecord.ncStatus == "WCA" || this.canEditWithoutReverse;
                    if ( !userCanEdit || !this.canEditThisStatus || (this.domain.isNCOnHold()) || this.readOnlyForSupplierRestrictedUser) {
                        this.setScreenViewOnly(canEditThisStatus);
                    }
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if (data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    let warningMessage = this.generateRecordLockInfoMessage(data);
                                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                this.enableDisableFields();
                if ( this.isFromNcUIConfig ) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                } else {
                    this.loadCustomElementsData( this.ncLineItem.ncLetter );
                }
                // this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            } );
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() || this.readOnlyForSupplierRestrictedUser) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( this.canEditThisStatus || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessNcType;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = ( readOnlyValue != 'T' ) && ( validateValue == 'V' || ( validateValue != 'D' && forceRequired == 'T' ) ) ? true : false;
    }

    enableDisableFields () {
        if (this.lookUpUIElementById) {
            this.setElementState("subtierSupplier", "F", this.ncType.subtierSupplierValidate, "F");
            this.setElementState("caCode", "F", "O", this.ncType.fillCcWca, this.ncType.editCauseOnCauseTab);
            this.setElementState("causeDescription", "F", "O", "F", this.ncType.editCauseDescOnCauseTab);
            $('#causeDescription').attr('contenteditable', !this.lookUpUIElementById["causeDescription"].isReadOnly);
            this.setElementState("corrCode", "F", "O", this.ncType.fillCaWca, this.ncType.editCaOnCauseTab);
            this.setElementState("correctiveActionDescription", "F", "O", "F", this.ncType.editCaDescOnCauseTab);
            $('#correctiveActionDescription').attr('contenteditable', !this.lookUpUIElementById["correctiveActionDescription"].isReadOnly);
        } else {
            setTimeout(() => this.enableDisableFields(), 0);
        }
        if (this.ncRecord) {
            if (this.readOnlyForSupplierRestrictedUser) {
                this.domain.setProcessEnabled(false);
            } else if ( this.ncPwAdmin.allowProcWca == 'T' && this.ncRecord.ncStatus == 'WCA' ) {
                this.domain.setProcessEnabled( true );
            } else if ( this.ncPwAdmin.allowProcWca != 'T' && this.ncRecord.ncStatus == 'WCA' ) {
                this.domain.setProcessEnabled( false );
            }
        }
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType( scope ) {
        let self = scope;
        self.updateCustomElementValidations(self);
        self.ncType.subtierSupplierValidate = self.lookUpUIElementById.subtierSupplier.validationType;
        self.nctypesetupdomain.createNewDisable = true;
        self.nctypesetupdomain.deleteDisable = true;
        self.nctypesetupdomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
        super.activateTypeCodeSetup( combinedArrayOfAllSection );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.NCDrawerView, this.popupView ];
        super.assignTypeCodeChangeEvent( combinedArrayOfAllSection, this.updateNcType );
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        //First save NC Type then use new revision of NC type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveNcType().then( success => {
        //     if (success) {
        this.domain.setNcType(this.nctypesetupdomain.ncType);
        this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
        this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let NCDrawerView = this.getViewWithoutDataSources( this.NCDrawerView );
        let generalView = this.getViewWithoutDataSources( this.generalView );
        let popupView = this.getViewWithoutDataSources( this.popupView );
        let uiLayout = { "adminDrawerView": NCDrawerView, "generalView": generalView, "popupView": popupView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.ncType.typeCode,
            "typeRev":      this.ncType.typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result => {
            if ( result.message ) {
                this.warningMessage = this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element( '#warningMessNcCause' ).modal( 'show' );
            }
        } );
        //     }
        // });
    }

    openTaskPlanning () {
        let params = {
            "currentLetter": this.ncLineItem.ncLetter,
            "fromState":     this.$state.current.name
        };
        // this.$state.go('app.nonconformance.nctaskplan', params);
        super.navigateToPage( 'nctaskplan', params );
    }

    getDefaultContacts () {
        if ( this.ncRecord && this.ncRecord.ncSupplier ) {
            let self = this;
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty( this.ncRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data => {
                if ( data.data.message ) {
                    self.warningMessage = self.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessNcCause' ).modal( 'show' );
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        self.domain.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            self.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncCaCoService.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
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

    setData ( data ) {
        if ( data ) {
            this.assignToTemp = data.loginid;
        }
    }

    contWithoutSave() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                this.ncLineItem = this.ncDomainData.nclinesCaCo[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                this.timeout(() => {
                    this.$state.go(this.goingToStateWithoutSaving, {});
                }, 100);
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.ncRecord ) {
            switch ( eventType ) {
                case "stateChange": {
                    if (event) {
                        // Done button is enabled and User is not allowed to change state without clicking the Done button.
                        if (this.canClickDone() && !this.domain.isDoneButtonClicked && this.ncRecord && this.ncRecord.ncsn
                            && (this.invalidGoingToStateForSFETestInspection() || this.invalidGoingToStateForSNTestInspection())) {
                            event.preventDefault();
                            let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            break;
                        }
                        //warn user if data is not saved
                        if (!this.isFromNcUIConfig && this.ncRecord && this.ncRecord.ncsn && !this.continueWithoutSaving && this.domain.isNcUpdating) {
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            angular.element('#warnOnUnSavedData').modal('show');
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info( "goingtostate=", super.getGoingToState() );
                    // this.saveData();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState.url == "/sfeipinspectresult";
                    if (((!super.getGoingToState().includes("app.nonconformance") && !super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance"))
                            || super.getGoingToState().includes("app.nonconformance.nclist") || super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                    } else {
                        // this.updateMemosTextForLetter();
                    }
                    this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
                }
                case "tip:download":
                    if ( this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc ) {
                        this.causeAttachSettings.viewingDoc = false;
                        this.correctiveActionAttachSettings.viewingDoc = false;
                        doLogout = false;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    super.cleanup();
                    if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
                        this.saveData( true );
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    /**Used when WD status is disabled and while processing from WCA to WA */
    createNCApprovalGroup ( newWhoResp, approvalGroup ) {
        if ( newWhoResp ) {
            let self = this;
            let params = {

                "ncsn":                       this.ncRecord.ncsn,
                "ncType":                     this.ncType.typeCode,
                "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.ncRecord.ncLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,
                "ncWhoResp":                  newWhoResp,

            };
            self.createApproval( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        self.warningMessage = message;
                    } else {
                        self.warningMessage = self.vari[0][message];
                    }
                    angular.element( '#warningMessNcCause' ).modal( 'show' );
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    self.ncRecord = data.ncRecord;
                    self.ncData.ncRecord = data.ncRecord;
                    this.updateWithNcRecord(self.ncRecord);
                    // self.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                    super.navigateToPage( 'ncapprovals', {}, true );
                }
            } );
        }
    }

    createApproval ( params ) {
        return this.dataService.processToNextNcStatus( params ).then( result => result.data );
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessNcCause' ).modal( 'show' );
    }

    cancleDisable() {
        let isDisable = !this.userData.menuAccessMap || this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V'
            || this.userData.menuAccessMap.NCtsCauseCorrect349.accessType == 'V' || this.readOnlyForSupplierRestrictedUser;
        return isDisable;
    }

    allowNavNextLine() {
        if ( !this.isNullOrEmpty( this.ncDomainData.nclinesCaCo )
        && (this.scope.currentNumber != null || this.scope.currentNumber != undefined)
        && this.ncDomainData.nclinesCaCo.length - 1 > this.scope.currentNumber
        && !this.isFromNcUIConfig ) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine() {
        if ( !this.isNullOrEmpty( this.ncDomainData.nclinesCaCo )
        && (this.scope.currentNumber != null || this.scope.currentNumber != undefined)
        && this.scope.currentNumber > 0
        && !this.isFromNcUIConfig ) {
            return false;
        }
        return true;
    }
}

export default ncCauseCorrectiveActionController;
