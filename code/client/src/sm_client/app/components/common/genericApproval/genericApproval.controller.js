// LINT_TAG 5572045CFB3B2F92344D08139D60C8441C515745FEFFCE1B84EB09A4C1278912
'use strict';
import $log from 'hlog';
import GridController from '../../../components/grid/grid.controller';
import { getGridInstance } from '../../../components/grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import ComponentController from '../../../components/components.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class GaApprovalsController extends ComponentController {
    constructor (dataService, gaApprovalsService, $state, $stateParams, $q, $scope, $compile, $location) {
        super( 'gaApprovals', dataService, $state, $q, $scope);
        this.vari = this.dataService.returnLanguage();
        this.dataService = dataService;
        this.parentVm = $scope.$parent.vm;
        this.stateName = $state.current.name;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.$scope = $scope;
        this.$compile = $compile;
        this.gaApprovalsService = gaApprovalsService;
        this.gaApprovalsGridContainer = 'gaApprovalsGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        // this.parentVm.domain.setProcessEnabled(false);
        // this.setIsStatusViewOnly(false);

        // this.defaultContacts = [];
        this.gaApprovalsgridCanEdit = false;

        if ( this.parentVm.vari[0] ) {
            this.gaApprovalsGridConfig = this.getApprovalsGridConfig( this.parentVm.vari[0] );
            this.vari[0] = this.parentVm.vari[0];
        } else {
            let self = this;
            this.parentVm.vari = this.dataService.returnLanguage();
            this.vari = this.parentVm.vari;
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.gaApprovalsGridConfig = self.getApprovalsGridConfig( self.vari[0] );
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

        // //JPC 8/11/16 ID#33210 We need to listen to beforeunload and unload events for Proficy.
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
        this.caData = this.parentVm.domain.getCaData();

        //getMdPwadmin()
        this.caPwadmin = this.parentVm.domain.getCaPwadmin();
        this.caRecord = this.caData.caResults;
        this.caData.descriptionText = "";
        this.curruntRevision = "";
        // this.caType = this.caData.caTypes ? this.caData.caTypes : this.parentVm.domain.getCaType();
        if ( this.caRecord ) {
            // alert('LOAD_GA_APPROVALS_GRID');
            this.loadGAApprovalsGrid();
            //this.commentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
        }
        this.addApprovalGrp = false;
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            // this.applyMenuItemAccess();
            this.loadCommentMemoText();
            // this.lockCa( this.caRecord.casn );
        }
    }

    // lockCa ( casn ) {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit,
    //         "loginId":      this.userData.loginId,
    //         "lockSN":       casn,
    //     };

    //     this.dataService.lockCa( params ).then ( () => {
    //         this.parentVm.domain.setSelectedViewOnlyStatus( false );
    //         this.setReassignButton();
    //     } );
    // }

    // setReassignButton () {
    //     this.parentVm.domain.setReassignEnabled(
    //         this.parentVm.domain.userHasEditAccess &&
    //         this.Scope.name.indexOf( 'calist' ) == -1 &&
    //         this.parentVm.domain.getCaRecord() &&
    //         (!this.parentVm.domain.getCaRecord().isCaViewOnly || this.parentVm.domain.getCaRecord().isCaViewOnly == false ) &&
    //         this.parentVm.domain.getCaRecord().caStatus != 'CLS' );
    // }

    // applyMenuItemAccess () {
    //     this.parentVm.domain.userHasEditAccess = false;
    //     if ( this.getUserCanViewPage( this, this.userData.menuAccessMap.PStsApprovals336, this.userData.menuAccessMap.CAtsApprovals336 ) ) {
    //         if ( this.getUserHasEditAccess( this, this.userData.menuAccessMap.PStsApprovals336, this.userData.menuAccessMap.CAtsApprovals336 ) ) {
    //             this.setIsStatusViewOnly( false );
    //             this.parentVm.domain.userHasEditAccess = true;
    //         } else {
    //             this.setIsStatusViewOnly( true );
    //         }
    //     } else {
    //         this.setIsStatusViewOnly( true );
    //         this.warningMessage = this.vari[0].NOT_AUTHORIZED_GA_WA;
    //         this.$state.go( 'error', { "data": this.warningMessage } );
    //     }
    // }

    // getUserCanViewPage ( thisScope, portalTab, normalTab ) {
    //     if ( thisScope.userData.restrictSupplier ) {
    //         return ( !thisScope.objectIsEmpty( portalTab ) && portalTab.accessType != 'N' );
    //     } else {
    //         return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
    //     }
    // }

    // getUserHasEditAccess ( thisScope, portalTab, normalTab ) {
    //     if ( thisScope.userData.restrictSupplier ) {
    //         return ( !thisScope.objectIsEmpty( portalTab ) && portalTab.accessType == 'E' );
    //     } else {
    //         return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType == 'E' );
    //     }
    // }

    loadGAApprovalsGrid () {
        let param = {
            "casn":         1, //this.caData.caResults.casn,
            "businessUnit": "DEM"//this.userData.businessUnit,
        };
        this.gaApprovalsGridData = this.gaApprovalsService.getGAApprovalsData( param )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.gaApprovalsGridData = data.approvalsResponseDTO;
                }
            } );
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

    // setIsStatusViewOnly ( disabled ) {
    //     this.isStatusViewOnly = disabled;
    // }

    getApprovalsGridConfig ( vari ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getApprovalsGridColumns( vari, this.$scope, this.$compile );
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
            //// UNCOMMENT THIS
            // if ( ( this.gaPwadmin.alwApprGroupAdd == "T" ) && ( !this.caData.recordAlreadyLocked ) ) {
            //     this.initDragging( e.element, this );
            // }
            if ( this.gaApprovalsGridData ) {
                if ( this.gaApprovalsGridData.length > 0 /*&& this.caRecord.caStatus == "WA"*/ ) {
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
        return gridConfig;
    }

    getApprovalsGridColumns(lang, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'presp',
                "caption":   lang.RESPONSIBLE_APPRO
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "caption":   lang.TRANSACT_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.TRANSACTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "caption":   lang.APPROVAL_STATUS
            }

        ];
        return columns;
    }

    addRequirement () {
        this.addApprovalGrp = true;
        openPersonApprovalGroupModal( this, "CA_APPROVALS" );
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

            "casn":           this.caRecord.casn,
            "caType":         this.caType.type,
            "businessUnit":   this.userData.businessUnit,
            "groupId":        this.selectedRowData.presp,
            "caWhoResp":      this.userData.loginId,
            "approvalStatus": "N/A",
            "caApprPk":       this.selectedRowData.caApprPk,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "revision":       this.selectedRowData.revision,
            "isInsert":       false
        };
        this.markNotApplicable = this.gaApprovalsService.markNotApplicable( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
                } else {
                    this.caData.caResults = data.caRecord;
                    this.setHeaderInfo( this.caData.caResults, this.parentScope );
                    // this.$state.go( 'app.gaapprovals', {}, { "reload": 'app.gaapprovals' } );
                }
            } );
    }

    // setHeaderInfo ( rowData, thisScope ) {
    //     if ( rowData ) {
    //         thisScope.revision = rowData.revision;
    //         thisScope.gaStatus = rowData.gaStatus;
    //         thisScope.whoModified = rowData.whoModified;
    //         thisScope.dateModified = rowData.dateModified;
    //         thisScope.gaWhoResp = rowData.gaWhoResp;
    //         thisScope.caSupplier = rowData.caSupplier;
    //         thisScope.siteCode = rowData.siteCode;
    //         thisScope.businessUnit = rowData.businessUnit;
    //         thisScope.modLinkFrom = rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn( rowData.modLinkSn ) : "";
    //         thisScope.canumber = rowData.canumber;
    //         thisScope.casn = rowData.casn;
    //         thisScope.caSubscriptionCasn = rowData.casn;
    //     }
    // }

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

    //TO DO: EDIT THE FUNCTION TO WORK PROPERLY
    markAsReject () {
        if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
            this.warningMessage = "This approval has already been marked.";
            angular.element( '#warningMessCaAppr' ).modal( 'show' );
        } else {
            console.log(this.userData.loginid);
            console.log(this.userData.loginId);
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
                            this.markAsRejectedMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
                            angular.element( '#markAsReject' ).modal( 'show' );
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
            "casn":           this.caRecord.casn,
            "caType":         this.caType.type,
            "businessUnit":   this.userData.businessUnit,
            "groupId":        selectedRowData.presp,
            "caWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
            "approvalStatus": "ACC",
            "caApprPk":       selectedRowData.caApprPk,
            "asmntOrder":     selectedRowData.asmntOrder,
            "revision":       selectedRowData.revision,
            "isInsert":       false
        };
        this.markNotApplicable = this.gaApprovalsService.markNotApplicable( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
                } else {
                    this.caData.caResults = data.caRecord;
                    this.apprModelClear();
                    this.setHeaderInfo( this.caData.caResults, this.parentScope );
                    this.$state.go( 'app.gaapprovals', {}, { "reload": 'app.gaapprovals' } );
                }
            } );
    }

    yesMarkAsRejected () {
        var dataGrid = getGridInstance( this.gaApprovalsGridContainer );
        let selectedRowData = dataGrid.getSelectedRowsData()[0];
        let params = {
            "casn":           this.caRecord.casn,
            "caType":         this.caType.type,
            "businessUnit":   this.userData.businessUnit,
            "groupId":        selectedRowData.presp,
            "caWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
            "approvalStatus": "ACC",
            "caApprPk":       selectedRowData.caApprPk,
            "asmntOrder":     selectedRowData.asmntOrder,
            "revision":       selectedRowData.revision,
            "isInsert":       false
        };
        this.markNotApplicable = this.gaApprovalsService.markNotApplicable( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
                } else {
                    this.caData.caResults = data.caRecord;
                    this.apprModelClear();
                    this.setHeaderInfo( this.caData.caResults, this.parentScope );
                    this.$state.go( 'app.gaapprovals', {}, { "reload": 'app.gaapprovals' } );
                }
            } );
    }

    loadCommentMemoText () {
        let descriptionMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caRecord.approvalMtsn ? this.caRecord.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.gaApprovalsService.getMemoText( descriptionMemoReqDto )
            .then( data => {
                this.caData.descriptionText = data.text;
            } );
    }

    addMemoText () {
        // this.updatecommentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
        angular.element( '#approvalCommentsModel' ).modal( 'show' );
    }

    saveComments () {
        let coRecordParams = angular.copy( this.caRecord );
        this.formatDatesDB ( coRecordParams );

        let descriptionMemoReqDto = {
            "casn":                1, //this.caRecord.casn,
            "approvalDescription": this.caData.descriptionText,
            "approvalMtsn":        this.caRecord.approvalMtsn,
            "businessUnit":        this.userData.businessUnit,
            "caRecord":            coRecordParams
        };
        this.gaApprovalsService.updateApprovalComment( descriptionMemoReqDto )
            .then( data => {
                this.domain.setCaRecord( data.caRecord );
                angular.element( '#approvalCommentsModel' ).modal( 'hide' );
            } );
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
            "currentState":               this.caRecord.gaStatus,
            "casn":                       this.caRecord.casn,
            "caType":                     this.caType.type,
            "enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.caRecord.caLocation,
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
                this.caData.caResults = data.caRecord;

                if (parentScope.movetofollowuo) {
                    //this.$state.go( 'app.correctiveaction.cafollowup', params );
                }
                this.setHeaderInfo( this.caData.caResults, this.parentScope );
            }
        } );
    }

    processCa ( params ) {
        return this.dataService.processCa( params ).then( result => result.data );
    }

    saveCommentAttachments ( attachmentGrp ) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.caRecord.attachGrpAppr = attachmentGrp;
    }

    sortApprovals () {
        let self = this;
        let sortApprovalsReqDto = {
            "casn":         this.caRecord.casn,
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
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.caRecord && this.caRecord.casn > 0 ) {
                    this.unlockCa( this.caRecord.casn );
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
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    this.unlockGa( this.caRecord.casn );
                }

                doLogout = false;
                break;
        }
        return doLogout;
    }

    // unlockCa ( casn, cleanup, hideLoadPanel ) {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit,
    //         "loginId":      this.userData.loginId,
    //         "lockSN":       casn,
    //         "moduleCode":   "CA"
    //     };

    //     this.dataService.unlockCa( params, cleanup, hideLoadPanel );
    //     this.domain.setSelectedViewOnlyStatus( true );
    //     this.setReassignButton();
    // }
}

export default GaApprovalsController;
