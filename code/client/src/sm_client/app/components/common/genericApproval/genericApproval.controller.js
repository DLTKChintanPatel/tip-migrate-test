// LINT_TAG 28385DE83CE46679F11E9B2977FC02014D87532C587C92D69CE0F0DDC131D0A5
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import ComponentController from '../../components.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class GaApprovalsController extends ComponentController {
    constructor ( gaApprovalsService, dataService, $state, $stateParams, $q, $scope, $compile, $location) {
        super( 'gaApprovals', dataService, $state, $q, $scope);
        this.scope = $scope;
        this.dataService = dataService;
        this.stateName = $state.current.name;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.gaApprovalsService = gaApprovalsService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.gaApprovalsGridContainer = 'gaApprovalsGridContainer';
        this.domain.setProcessEnabled( false );
        this.setIsStatusViewOnly( true );

        this.parentScope = $scope.$parent.$parent.vm;//WHAT TO DO
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.defaultContacts = [];
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        this.gaApprovalsgridCanEdit = false;

        if ( this.vari ) {
            this.gaApprovalsGridConfig = this.getApprovalsGridConfig( this.vari );
        } else {
            let self = this;
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.gaApprovalsGridConfig = self.getApprovalsGridConfig( self.vari );
            } );
        }

        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.updatecommentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentsAttachSettings );
        this.setupAttachBars( this.updatecommentsAttachSettings );
        $scope.$on( 'tip:logout', () => {
            $log.info( "gaApprovals tip:logout" );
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

        let self = this;
        $scope.$on( 'GA_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            self.activate();
        } );

        this.messageHandler = (event) => {
            if (event.data === 'iframe_close') {
                $log.info("CAPTURED iframe_close.");
                if (this.cleanup("unloadHandler")) {
                    this.logout(true);
                } else {
                    this.logout(false);
                }
            }
        };

        //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
        this.unloadHandler = () => {
            $log.info("CAPTURED unload via unload event.");
            if (this.cleanup("unloadHandler")) { //JPC 5/27/16 ID#32765 Don't logout in some cases of this event. Let decendent decide.
                this.logout(true); //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
            }
        };

        this.beforeunloadHandler = () => {
            $log.info("CAPTURED beforeUnload event.");
            this.cleanup("tip:download");
        };

        this.activate();
    }

    activate () {
        this.activateSuper();
        this.gaData = this.domain.getGaData();
        this.gaPwadmin = this.domain.getGaPwadmin();
        this.gaRecord = this.gaData.gaResults;
        this.gaData.descriptionText = "";
        this.curruntRevision = "";
        this.gaType = this.gaData.gaTypes ? this.gaData.gaTypes : this.domain.getGaType();

        if ( this.gaRecord ) {
            this.loadGAApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.gaRecord.attachGrpAppr;
        }
        this.addApprovalGrp = false;
        if ( this.gaRecord && this.gaRecord.casn > 0 ) {
            this.applyMenuItemAccess();
            this.loadCommentMemoText();
            this.lockCa( this.gaRecord.casn );
        }
    }

    lockCa ( casn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       casn,
        };

        this.dataService.lockGa( params ).then ( () => {
            this.domain.setSelectedViewOnlyStatus( false );
            this.setReassignButton();
        } );
    }

    setReassignButton () {
        this.domain.setReassignEnabled( 
            this.domain.userHasEditAccess && 
            this.Scope.name.indexOf( 'calist' ) == -1 && 
            this.domain.getGaRecord() && 
            (!this.domain.getGaRecord().isGaViewOnly || this.domain.getGaRecord().isGaViewOnly == false ) && 
            this.domain.getGaRecord().caStatus != 'CLS' );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.getUserCanViewPage( this, this.userData.menuAccessMap.PStsApprovals336, this.userData.menuAccessMap.CAtsApprovals336 ) ) {
            if ( this.getUserHasEditAccess( this, this.userData.menuAccessMap.PStsApprovals336, this.userData.menuAccessMap.CAtsApprovals336 ) ) {
                this.setIsStatusViewOnly( false );
                this.domain.userHasEditAccess = true;
            } else {
                this.setIsStatusViewOnly( true );
            }
        } else {
            this.setIsStatusViewOnly( true );
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_GA_WA;
            this.$state.go( 'error', { "data": this.warningMessage } );
        }
    }

    getUserCanViewPage ( thisScope, portalTab, normalTab ) {
        if ( thisScope.userData.restrictSupplier ) {
            return ( !thisScope.objectIsEmpty( portalTab ) && portalTab.accessType != 'N' );
        } else {
            return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
        }
    }

    getUserHasEditAccess ( thisScope, portalTab, normalTab ) {
        if ( thisScope.userData.restrictSupplier ) {
            return ( !thisScope.objectIsEmpty( portalTab ) && portalTab.accessType == 'E' );
        } else {
            return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType == 'E' );
        }
    }

    loadGAApprovalsGrid () {
        let param = {
            "casn":         this.gaData.gaResults.casn,
            "businessUnit": this.userData.businessUnit,
        };
        this.gaApprovalsGridData = this.gaApprovalsService.getGAApprovalsData( param )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.gaApprovalsGridData = data.approvalsResponseDTO;
                    this.getCurruntRevision( this.gaApprovalsGridData );
                }
            } );
    }

    getCurruntRevision ( data ) {
        let revisions = [];
        for ( let i = 0; i < data.length; i++ ) {
            revisions.push( data[i].revision );
        }
        revisions.sort();
        let result = revisions[revisions.length - 1];
        this.curruntRevision = result;
    }

    activateSuper() {
        this.removeOrAddListeners(true);
    }

    removeOrAddListeners(add) {
        if (window.addEventListener) {
            $log.info("removeOrAddListeners remove: " + "window");
            window.removeEventListener("message", this.messageHandler, false);
            window.removeEventListener("beforeunload", this.beforeunloadHandler, false);
            window.removeEventListener("unload", this.unloadHandler, false);
        } else {
            $log.info("removeOrAddListeners remove: " + "no window");
            detachEvent("onmessage", this.messageHandler);
            detachEvent("onunload", this.unloadHandler);
            detachEvent("onbeforeunload", this.beforeunloadHandler);
        }

        if (add) {
            if (window.addEventListener) {
                $log.info("removeOrAddListeners add: " + "window");
                window.addEventListener("message", this.messageHandler, false);
                window.addEventListener("beforeunload", this.beforeunloadHandler, false);
                window.addEventListener("unload", this.unloadHandler, false); //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
            } else {
                $log.info("removeOrAddListeners add: " + "no window");
                attachEvent("onmessage", this.messageHandler);
                attachEvent("onunload", this.unloadHandler);
                attachEvent("onbeforeunload", this.beforeunloadHandler);
            }
        }
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
    }

    getApprovalsGridConfig ( vari ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gaApprovalsService.getApprovalsGridColumns( vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.selectedRowData = e.data;
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.gaApprovalsGridContainer );
            if ( dataGrid ) {
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.gaRowData = e.component.getSelectedRowsData( 0 )[0];
            	    this.selectedRowData = this.gaRowData;
                }
            }
            if ( ( this.gaPwadmin.alwApprGroupAdd == "T" ) && ( !this.gaData.recordAlreadyLocked ) ) {
                this.initDragging( e.element, this );
            }
            if ( this.gaApprovalsGridData ) {
                if ( this.gaApprovalsGridData.length > 0 && this.gaRecord.caStatus == "WA" ) {
                    this.process();
                }
            }
        };
        gridConfig.forceIsoDateParsing = false;
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }
            e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key );
        };
        gridConfig.hoverStateEnabled = true;
        //gridConfig['stateStoring'] = initGridStateStoring(this, this.caListGridContainer, this.caListConfigGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
        return gridConfig;
    }

    loadGAApprovalsGrid () {
        let param = {
            "casn":         this.gaData.gaResults.casn,
            "businessUnit": this.userData.businessUnit,
        };
        this.gaApprovalsGridData = this.gaApprovalsService.getCAApprovalsData( param )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.gaApprovalsGridData = data.approvalsResponseDTO;
                    this.getCurruntRevision( this.gaApprovalsGridData );
                }
            } );
    }

    getCurruntRevision ( data ) {
        let revisions = [];
        for ( let i = 0; i < data.length; i++ ) {
            revisions.push( data[i].revision );
        }
        revisions.sort();
        let result = revisions[revisions.length - 1];
        this.curruntRevision = result;
    }

    getDefaultContacts () {
        if ( this.gaRecord ) {
            let params = {
                "supplier":     this.gaRecord.gaSupplier,
                "siteCode":     this.gaRecord.siteCode,
                "businessUnit": this.gaRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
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
    }

    addRequirement () {
        this.addApprovalGrp = true;
        openPersonApprovalGroupModal( this, "GA_APPROVALS" );
    }

    createCAApprovalGroup ( newWhoResp ) {
        this.incrementOrd();
        let params = {

            "casn":                       this.gaRecord.casn,
            "gaType":                     this.gaType.type,
            "enableApprovalByLocateCode": this.gaType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.gaRecord.caLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "groupId":                    newWhoResp,
            "asmntOrder":                 this.nextOrder,
            "isInternalUser":             this.isInternalUser,
            "isInsert":                   true

        };
        this.createApproval( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMessCaAppr' ).modal( 'show' );
            } else {
                angular.element( '#findAssigneeModel' ).modal( 'hide' );
                this.gaData.gaResults = data.gaRecord;
                this.setHeaderInfo( this.gaData.gaResults, this.parentScope );
                this.$state.go( 'app.gaapprovals', {}, { "reload": 'app.gaapprovals' } );
            }
        } );
    }

    setCurrentRecord ( record, scope ) {
        // this.setHeaderInfo( record, scope );
        this.domain.setSelectedListRow( record );
        this.domain.setCaRecord( {} );
        this.domain.setCaType( {} );
        
        // WHAT TO DO
        this.correctiveactionservice.getGaData( record ) 
            .then( data => {
                if ( !data.message || data.messageType === 'INFO' ) {
                    this.updateDomainData( data, scope );
                    this.lockCa( data.gaResults.casn );
                    this.scope.$broadcast( 'GA_RECORD_CHANGED' );
                }
            } );
    }

    updateDomainData ( gaData, scope ) {
        this.formatDatesUX( gaData.gaResults );
        // this.domain.setDomainData( data, scope );
        this.domain.setCaData( gaData );
        this.setHeaderInfo( gaData.gaResults, scope );
    }

    formatDatesUX ( gaRecord ) {
        if ( gaRecord ) {
            gaRecord.gaActionBy = gaRecord.gaActionBy ? this.frmtDateToDate( gaRecord.gaActionBy ) : null;
            gaRecord.gaDateCreat = gaRecord.gaDateCreat ? this.frmtDateToDate( gaRecord.gaDateCreat ) : null;
            gaRecord.gaDateEff = gaRecord.gaDateEff ? this.frmtDateToDate( gaRecord.gaDateEff ) : null;
            gaRecord.gaDateReq = gaRecord.gaDateReq ? this.frmtDateToDate( gaRecord.gaDateReq ) : null;
            gaRecord.gaDAnswer = gaRecord.gaDAnswer ? this.frmtDateToDate( gaRecord.gaDAnswer ) : null;
            gaRecord.gaEffectivity = gaRecord.gaEffectivity ? this.frmtDateToDate( gaRecord.gaEffectivity ) : null;
            gaRecord.gaExtension = gaRecord.gaExtension ? this.frmtDateToDate( gaRecord.gaExtension ) : null;
            gaRecord.gaFlwActionDue = gaRecord.gaFlwActionDue ? this.frmtDateToDate( gaRecord.gaFlwActionDue ) : null;
            gaRecord.gaFlwDate = gaRecord.gaFlwDate ? this.frmtDateToDate ( gaRecord.gaFlwDate ) : null;
            gaRecord.customerDueDate = gaRecord.customerDueDate ? this.frmtDateToDate( gaRecord.customerDueDate ) : null;
            gaRecord.dateEffectVerified = gaRecord.dateEffectVerified ? this.frmtDateToDate( gaRecord.dateEffectVerified ) : null;
            gaRecord.dateIdentified = gaRecord.dateIdentified ? this.frmtDateToDate( gaRecord.dateIdentified ) : null;
            gaRecord.dateModified = gaRecord.dateModified ? this.frmtDateToDate( gaRecord.dateModified ) : null;
            gaRecord.datePcaVerified = gaRecord.datePcaVerified ? this.frmtDateToDate( gaRecord.datePcaVerified ) : null;
            gaRecord.dateResponseReceived = gaRecord.dateResponseReceived ? this.frmtDateToDate( gaRecord.dateResponseReceived ) : null;
            gaRecord.dateSubmitToCust = gaRecord.dateSubmitToCust ? this.frmtDateToDate( gaRecord.dateSubmitToCust ) : null;
            gaRecord.flwDateModified = gaRecord.flwDateModified ? this.frmtDateToDate( gaRecord.flwDateModified ) : null;
        }
    }

    incrementOrd () {
        let orders = [];
        for ( var i = 0; i < this.gaApprovalsGridData.length; i++ ) {
            orders.push( this.gaApprovalsGridData[i].asmntOrder );
        }
        orders.sort();
        let lastOrder = orders.slice( -1 ).pop();
        this.nextOrder = lastOrder + 1;
    }

    createApproval ( params ) {
        return this.dataService.createOrUpdateCaApproval( params ).then( result => result.data );
    }

    initDragging ( $gridElement, self ) {
        $gridElement.find( '.myRow' ).draggable( {
            "cursor": "move",
            "helper": 'clone',
            "start":  function ( event, ui ) {
                var $originalRow = $( this ),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for ( var i = 0; i < $originalRowCells.length; i++ ) {
                    $( $clonedRowCells.get( i ) ).width( $( $originalRowCells.get( i ) ).width() );
                }
                $clonedRow
                    .width( $originalRow.width() )
                    .addClass( 'drag-helper' );
            }
        } );
        $gridElement.find( '.myRow' ).droppable( {
            "drop": function ( event, ui ) {
                let draggingRowKey = ui.draggable.data( "keyValue" );
                let targetRowKey = $( event.target ).data( "keyValue" );
                let draggingIndex = null;
                let targetIndex = null;
                if ( ( draggingRowKey.revision == self.curruntRevision ) && ( targetRowKey.revision == self.curruntRevision ) ) {
                    draggingIndex = self.gaApprovalsGridData.indexOf( draggingRowKey );
                    targetIndex = self.gaApprovalsGridData.indexOf( targetRowKey );
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.asmntOrder;
                    targetSequence = targetRowKey.asmntOrder;
                    var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                    var moveTo = angular.copy( self.gaApprovalsGridData[targetIndex] );
                    for ( var dataIndex = 0; dataIndex < self.gaApprovalsGridData.length; dataIndex++ ) {
                        if ( ( self.gaApprovalsGridData[dataIndex].asmntOrder > Math.min( targetSequence, draggingSequence ) ) && ( self.gaApprovalsGridData[dataIndex].asmntOrder < Math.max( targetSequence, draggingSequence ) ) ) {
                            self.gaApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.gaApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.gaApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                    self.sortApprovals();
                }
            }
        } );
    }

    markNotAppli () {
        if ( this.selectedRowData.na != null ) {
            this.warningMessage = "This approval has already been marked.";
            angular.element( '#warningMessCaAppr' ).modal( 'show' );
        } else {
            this.infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData.presp + " ?";
            angular.element( '#infoMess' ).modal( 'show' );
        }
    }

    yesMarkNotAppli () {
        let params = {

            "casn":             this.gaRecord.casn,
            "gaType":           this.gaType.type,
            "businessUnit":     this.userData.businessUnit,
            "groupId":          this.selectedRowData.presp,
            "caWhoResp":        this.userData.loginId,
            "approvalStatus":   "N/A",
            "caApprPk":         this.selectedRowData.caApprPk,
            "asmntOrder":       this.selectedRowData.asmntOrder,
            "revision":         this.selectedRowData.revision,
            "isInsert":         false
        };
        this.markNotApplicable = this.gaApprovalsService.markNotApplicable( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
                } else {
                    this.gaData.gaResults = data.gaRecord;
                    this.setHeaderInfo( this.gaData.gaResults, this.parentScope );
                    this.$state.go( 'app.gaapprovals', {}, { "reload": 'app.gaapprovals' } );
                }
            } );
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
            thisScope.caSubscriptionCasn = rowData.casn;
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

    markAsApprove () {
        if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
            this.warningMessage = "This approval has already been marked.";
            angular.element( '#warningMessCaAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "CA"
            };
            this.validateApprovedGrp = this.gaApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessCaAppr' ).modal( 'show' );
                    } else {
                        if ( data.isValid == true ) {
                            this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
                            angular.element( '#markAsApproval' ).modal( 'show' );
                        } else {
                            angular.element( '#changeApprovalModel' ).modal( 'show' );
                        }
                    }
                } );
        }
    }

    changeAppr () {
        if ( !this.ApprUserName && !this.ApprPassword ) {
            angular.element( '#changeApprovalModel' ).modal( 'hide' );
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element( '#warningMessCaAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "CA"
            };
            this.validateApprovedGrp = this.gaApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        angular.element( '#changeApprovalModel' ).modal( 'hide' );
                        this.warningMessage = data.message;
                        angular.element( '#warningMessCaAppr' ).modal( 'show' );
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            angular.element( '#changeApprovalModel' ).modal( 'hide' );
                            this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
                            angular.element( '#markAsApproval' ).modal( 'show' );
                        } else {
                            this.apprModelClear();
                            angular.element( '#changeApprovalModel' ).modal( 'show' );
                        }
                    }
                } );
        }
    }

    apprModelClear () {
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    yesMarkAsApproved () {
        var dataGrid = getGridInstance( this.gaApprovalsGridContainer );
        let selectedRowData = dataGrid.getSelectedRowsData()[0];
        let params = {
            "casn":             this.gaRecord.casn,
            "gaType":           this.gaType.type,
            "businessUnit":     this.userData.businessUnit,
            "groupId":          selectedRowData.presp,
            "caWhoResp":        this.ApprUserName ? this.ApprUserName : this.userData.loginId,
            "approvalStatus":   "ACC",
            "caApprPk":         selectedRowData.caApprPk,
            "asmntOrder":       selectedRowData.asmntOrder,
            "revision":         selectedRowData.revision,
            "isInsert":         false
        };
        this.markNotApplicable = this.gaApprovalsService.markNotApplicable( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
                } else {
                    this.gaData.gaResults = data.gaRecord;
                    this.apprModelClear();
                    this.setHeaderInfo( this.gaData.gaResults, this.parentScope );
                    this.$state.go( 'app.gaapprovals', {}, { "reload": 'app.gaapprovals' } );
                }
            } );
    }

    loadCommentMemoText () {
        let descriptionMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.gaRecord.approvalMtsn ? this.gaRecord.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.gaApprovalsService.getMemoText( descriptionMemoReqDto )
            .then( data => {
                this.gaData.descriptionText = data.text;
            } );
    }

    addMemoText () {
        this.updatecommentsAttachSettings.attachmentGrp = this.gaRecord.attachGrpAppr;
        angular.element( '#approvalCommentsModel' ).modal( 'show' );
    }

    saveComments () {
        let coRecordParams = angular.copy( this.gaRecord );
        this.formatDatesDB ( coRecordParams );
        // coRecordParams.caDateReq = coRecordParams.caDateReq ? this.dateToFrmtDate( coRecordParams.caDateReq ) : null;
        // coRecordParams.dateResponseReceived = coRecordParams.dateResponseReceived ? this.dateToFrmtDate( coRecordParams.dateResponseReceived ) : null;
        // coRecordParams.caExtension = coRecordParams.caExtension ? this.dateToFrmtDate( coRecordParams.caExtension ) : null;
        let descriptionMemoReqDto = {
            "casn":                this.gaRecord.casn,
            "approvalDescription": this.gaData.descriptionText,
            "approvalMtsn":        this.gaRecord.approvalMtsn,
            "businessUnit":        this.userData.businessUnit,
            "gaRecord":            coRecordParams
        };
        this.gaApprovalsService.updateApprovalComment( descriptionMemoReqDto )
            .then( data => {
                this.domain.setCaRecord( data.gaRecord );
                angular.element( '#approvalCommentsModel' ).modal( 'hide' );
            } );
    }

    formatDatesDB ( gaRecord ) {
        if ( gaRecord ) {
            gaRecord.caActionBy = gaRecord.caActionBy ? this.dateToFrmtDate( gaRecord.caActionBy ) : null;
            gaRecord.caDateCreat = gaRecord.caDateCreat ? this.dateToFrmtDate( gaRecord.caDateCreat ) : null;
            gaRecord.caDateEff = gaRecord.caDateEff ? this.dateToFrmtDate( gaRecord.caDateEff ) : null;
            gaRecord.caDateReq = gaRecord.caDateReq ? this.dateToFrmtDate( gaRecord.caDateReq ) : null;
            gaRecord.caDAnswer = gaRecord.caDAnswer ? this.dateToFrmtDate( gaRecord.caDAnswer ) : null;
            gaRecord.caEffectivity = gaRecord.caEffectivity ? this.dateToFrmtDate( gaRecord.caEffectivity ) : null;
            gaRecord.caExtension = gaRecord.caExtension ? this.dateToFrmtDate( gaRecord.caExtension ) : null;
            gaRecord.caFlwActionDue = gaRecord.caFlwActionDue ? this.dateToFrmtDate( gaRecord.caFlwActionDue ) : null;
            gaRecord.caFlwDate = gaRecord.caFlwDate ? this.dateToFrmtDate ( gaRecord.caFlwDate ) : null;
            gaRecord.customerDueDate = gaRecord.customerDueDate ? this.dateToFrmtDate( gaRecord.customerDueDate ) : null;
            gaRecord.dateEffectVerified = gaRecord.dateEffectVerified ? this.dateToFrmtDate( gaRecord.dateEffectVerified ) : null;
            gaRecord.dateIdentified = gaRecord.dateIdentified ? this.dateToFrmtDate( gaRecord.dateIdentified ) : null;
            gaRecord.dateModified = gaRecord.dateModified ? this.dateToFrmtDate( gaRecord.dateModified ) : null;
            gaRecord.dateModified = gaRecord.dateModified ? this.dateToFrmtDate( gaRecord.dateModified ) : null;
            gaRecord.datePcaVerified = gaRecord.datePcaVerified ? this.dateToFrmtDate( gaRecord.datePcaVerified ) : null;
            gaRecord.dateResponseReceived = gaRecord.dateResponseReceived ? this.dateToFrmtDate( gaRecord.dateResponseReceived ) : null;
            gaRecord.dateSubmitToCust = gaRecord.dateSubmitToCust ? this.dateToFrmtDate( gaRecord.dateSubmitToCust ) : null;
            gaRecord.flwDateModified = gaRecord.flwDateModified ? this.dateToFrmtDate( gaRecord.flwDateModified ) : null;
        }
    }

    process () {
        let approvedList = [];
        for ( let i = 0; i < this.gaApprovalsGridData.length; i++ ) {
            approvedList.push( this.gaApprovalsGridData[i].datetimeAppr );
        }
        let count = 0;
        for ( let j = 0; j < approvedList.length; j++ ) {
            if ( approvedList[j] == null ) {
                count = count + 1;
            }
        }
        if ( count == 0 ) {
            this.processToWFL();
        }
    }

    processToWFL () {
        let params = {
            "nextState":                  'WFL',
            "currentState":               this.gaRecord.caStatus,
            "casn":                       this.gaRecord.casn,
            "gaType":                     this.gaType.type,
            "enableApprovalByLocateCode": this.gaType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.gaRecord.caLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "isCreateApprovalGroup":      false,
            "isInternalUser":             this.internalUser
        };
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMessCaAppr' ).modal( 'show' );
            } else {
                this.gaData.gaResults = data.gaRecord;

                if(parentScope.movetofollowuo){
                    //this.$state.go( 'app.correctiveaction.cafollowup', params );
                }
                this.setHeaderInfo( this.gaData.gaResults, this.parentScope );
            }
        } );
    }

    processCa ( params ) {
        return this.dataService.processCa( params ).then( result => result.data );
    }

    processNc ( params ) {
        return this.dataService.processNc( params ).then( result => result.data );
    }

    saveCommentAttachments ( attachmentGrp ) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.gaRecord.attachGrpAppr = attachmentGrp;
    }

    sortApprovals () {
        let self = this;
        let sortApprovalsReqDto = {
            "casn":         this.gaRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "caApprList":   this.gaApprovalsGridData
        };
        this.gaApprovalsService.sortApprovals( sortApprovalsReqDto )
            .then( () => {
                self.loadGAApprovalsGrid();
            } );
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.gaRecord && this.gaRecord.casn > 0 ) {
                    this.unlockGa( this.gaRecord.casn );
                    this.domain.setCaReturnState(null);
                }
                doLogout = false;
                break;
            case "tip:download":
                if ( this.commentsAttachSettings.viewingDoc || this.updatecommentsAttachSettings.viewingDoc ) {
                    this.commentsAttachSettings.viewingDoc = false;
                    this.updatecommentsAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                if ( this.gaRecord && this.gaRecord.casn > 0 ) {
                    this.unlockGa( this.gaRecord.casn );
                }

                doLogout = false;
                break;
        }
        return doLogout;
    }

    unlockGa ( casn, cleanup, hideLoadPanel ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       casn,
            "moduleCode":   "CA"
        };

        this.dataService.unlockCa( params, cleanup, hideLoadPanel );
        this.domain.setSelectedViewOnlyStatus( true );
        this.setReassignButton();
    }

    drilldownApprovedBy(index) {
        let datagrid = getGridInstance(this.gaApprovalsGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.approvedby, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessCaAppr' ).modal( 'show' );
    }
}

export default GaApprovalsController;
