// LINT_TAG 336DC2249B04274EF768BC03F08F6438C387DAFB2CA1E67126C5341228338773
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridSelectRows, initGridStateStoring, getToolBarConfig, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class CaTaskPlanController extends CorrectiveActionController {
    constructor ( caTaskPlanService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $compile, $location, $timeout, $filter, messageDialogBoxService, notificationService) {
        super( 'caTaskPlan', dataService, correctiveactiondomain, caTaskPlanService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService);
        this.fromState = $stateParams.fromState;
        this.state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.caTaskPlanService = caTaskPlanService;
        this.caTaskPlanGridContainer = 'caTaskPlanGridContainer';
        this.caCodesGridContainer = 'caCodesGridContainer';
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';
        this.caTaskPlanGridGenericName = 'cataskplan';
        this.filter = $filter;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gridCanEdit = !$stateParams.screenReadOnly;
        this.canCompleteReopen = true;
        this.canAddFollowupComments = true;
        this.currentLetter = $stateParams.currentLetter;
        this.isDataValid = false;
        this.isModified = false;
        this.$scope = $scope;
        this.$compile = $compile;
        this.domain.setProcessEnabled( false ); // cannot process from the Taskplan tab
        this.taskPlanAttachmentBarSettings = [];
        this.targetRow = null;
        this.screenReadOnly = $stateParams.screenReadOnly;
        $scope.$on( 'tip:logout', () => {
            $log.info( "caTaskPlan tip:logout" );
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

        this.activate();

        this.taskElement = {
            "id":            "taTask",
            "isReadOnly":    this.caRecord.caStatus !== 'WCA' || this.screenReadOnly,
            "dataSource":    this,
            "bindValue":     "taskPlanText",
            "ngChangeEvent": this.updateTaskPlanText
        };

        this.followElement = {
            "id":            "taFollow",
            "isReadOnly":    this.caRecord.caStatus !== 'WFL' || !this.canAddFollowupComments || this.screenReadOnly,
            "dataSource":    this,
            "bindValue":     "followupText",
            "ngChangeEvent": this.updateFollowupText
        };

        this.caTaskPlanSaved = false;
    }

    activate () {
        super.activate();
        this.caData = this.domain.getCaData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caData.caResults;
        this.letterList = [];
        if ( this.caData.caTypes.consolidateTaskPlan === 'T' && this.caRecord.caStatus === 'WCA' ) {
            for ( var i = 0; i < this.caData.calineD.length; i++ ) {
                this.letterList.push( {
                    "letter": this.caData.calineD[i].caLetter
                } );
            }
        }
        this.caTaskPlanGridConfig = this.getTaskPlanGridConfig( this );
        this.initAttachmentBars();
        this.loadTaskPlanGrid();
        if (!this.screenReadOnly) {
            this.applyEditCapabilities();
        }

        if (this.caRecord && this.caRecord.casn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.caRecord.casn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessCaTask').modal('show');
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            angular.element('#warningMessCaTask').modal('show');
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }
    }

    initAttachmentBars () {
        this.capaAttachSettings = {
            "isViewOnly":          (this.screenReadOnly || this.caRecord.caStatus !== 'WCA') ? true : false,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.followUpAttachSettings = {
            "isViewOnly":          (this.screenReadOnly || this.caRecord.caStatus !== 'WFL') ? true : false,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.capaAttachSettings );
        this.setupAttachBars( this.followUpAttachSettings );
        this.taskPlanAttachmentBarSettings = [ this.capaAttachSettings, this.followUpAttachSettings ];
    }

    getTaskPlanGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caTaskPlanService.getTaskPlanGridColumns( this.vari[0], self, self.$scope, self.$compile );
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowAdding':   false,
        };
        // if(this.caPwadmin.allowTaskPlanSequence === "T"){
        //     gridConfig.bindingOptions['editing.allowDeleting'] = 'vm.gridcanedit';
        // }
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 400;
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( self.caData.caTypes.consolidateTaskPlan === 'T' && self.caRecord.caStatus === 'WCA' ) {
                    if ( col.dataField === 'caLetter' ) {
                        col.lookup = {
                            "dataSource": function (options) {
                                var dataSourceConfiguration = {
                                    "store": self.letterList
                                };
                                return dataSourceConfiguration;
                            },
                            "valueExpr":   'letter',
                            "displayExpr": 'letter'
                        };
                    }
                }
                if ( col.dataField === 'correctOrPrevent' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'C', "value": 'C' },
                            { "key": 'P', "value": 'P' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            } );
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.caTaskPlanGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.caRowData = e.component.getSelectedRowsData( 0 )[0];
            }
            if ( this.caPwadmin.allowTaskPlanSequence === "T" ) {
                this.initDragging( e.element, this );
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' && e.dataField == 'assignTo' ) {
                e.editorOptions.maxLength = 8;
            }
        };
        gridConfig.onCellClick = ( e ) =>{
            $log.info( 'onCellClick ', e );
            if ( e.columnIndex != 0 ) { //Exclude multi select checkbox
                e.component.selectRows( e.key, false );
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let currentRow = gridGetRowIndexByKey( this.caTaskPlanGridContainer, e.key );
            if ( this.selectedRowIndex !== currentRow ) {
                gridSelectRows( this.caTaskPlanGridContainer, e.key, false );
            }

            if ( e.data ) {
                if ( e.data.daysRequired && ( e.data.daysRequired > 0 ) && ( e.column.dataField == 'dateActionDue' ) ) {
                    e.cancel = true;
                }
            }
            // if(this.caPwadmin.allowTaskPlanSequence === "F"){
            //     e.component.columnOption("taskSequence", "allowEditing", false);
            // }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowsData.length > 0 ) {
                let currentRow = gridGetRowIndexByKey( this.caTaskPlanGridContainer, e.selectedRowsData[0] );
                if ( ( this.selectedRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    gridSaveEditData( this.caTaskPlanGridContainer ).then( () => {
                        let promise = this.$q.resolve([]);
                        if (e.currentDeselectedRowKeys[0]) {
                            this.targetRow = e.currentDeselectedRowKeys[0];
                            if (this.targetRow) {
                                promise = saveAttachmentBars(this.taskPlanAttachmentBarSettings).then(() => {
                                    this.targetRow = null;
                                });
                            }
                        }
                        promise.then(() => {
                            if ( this.isModified ) {
                                this.saveTaskPlans(false, false, true).then( () => {
                                    this.updateViews();
                                } );
                            } else {
                                this.updateViews();
                            }
                        });
                    } );
                }
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
            gridSaveEditData( this.caTaskPlanGridContainer );
            this.isModified = true;
            this.saveTaskPlans( true );
        };
        gridConfig.forceIsoDateParsing = false;
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }
            e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key );
        };
        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
            if (this.domain.lockedSn != this.caRecord.casn) {
                super.lockCa(this.caRecord.casn);
            }
        };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            this.isModified = true;
            let d = $.Deferred();
            e.cancel = d.promise();
            if ( ( e.oldData.assignTo != e.newData.assignTo ) && e.newData.assignTo ) {
                let params = {
                    "loginId":      e.newData.assignTo,
                    "businessUnit": this.userData.businessUnit
                };
                this.caTaskPlanService.validateAssignToData( params ).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.vari[0][data.message] || this.vari[0].ENTER_VALID_LOGINID;
                            angular.element( '#warningMessCaTask' ).modal( 'show' );
                        }
                        d.reject();
                    } else {
                        e.key.assignTo = e.newData.assignTo;
                        this.isModified = true;
                        d.resolve();
                    }
                } );
            } else {
                d.resolve();
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.caTaskPlanGridContainer, self.caTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caTaskPlanGridContainer, self.caTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    loadTaskPlanGrid () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "casn":         this.caRecord.casn,
            "letter":       this.caData.caTypes.consolidateTaskPlan === 'T' ? null : ( this.currentLetter ? [ this.currentLetter ] : null ) //Don't send anything if tasks are consolidated into one letter
        };
        this.caTaskPlanGridData = this.caTaskPlanService.caTaskPlanGridData( params )
            .then( data => {
                $log.info( 'Received: ', data );
                let message = data.message;
                if ( message && messageType === 'ERROR' ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#warningMessCaTask' ).modal( 'show' );
                } else {
                    this.caTaskPlanGridData = data.caTaskPlans;
                    this.store = new DevExpress.data.ArrayStore( {
                        "key":  'taskSequence',
                        "data": this.caTaskPlanGridData
                    } );
                    this.resetRevisionFlag();
                    if ( message && messageType === 'INFO' ) {
                        this.warningMessage = this.vari[0][message];
                        angular.element( '#warningMessCaTask' ).modal( 'show' );
                    }
                }
            } );
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) {
        setTimeout(() => {
            this.screenReadOnly = true;
            this.gridCanEdit = false;
            this.capaAttachSettings.isViewOnly = true;
            this.followUpAttachSettings.isViewOnly = true;
        });
    }

    updateViews () {
        $log.info( "updateViews" );
        let row = this.getSelectedRow();
        if ( row ) {
            this.updateMemoText( row );
            this.capaAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
            this.followUpAttachSettings.attachmentGrp = row.attachGrpFollowup;
            this.selectedRowIndex = gridGetRowIndexByKey( this.caTaskPlanGridContainer, row );
        }
    }

    validateRequiredFields () {
        $log.info( "validateRequiredFields" );
        if ( !this.isDataValid ) {
            if ( !this.followElement.isReadOnly && this.caRecord.caStatus === 'WFL' && this.isNullOrEmpty( this.followupText ) && this.caData.caTypes.reqFollowupCommentTask != 'N' ) {
                if ( this.caData.caTypes.reqFollowupCommentTask === 'M' ) {
                    this.warningMessage = this.vari[0].YES_NO_VARIABLE;
                    this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0].FOLLOW_UP_COMMENTS );
                    angular.element( '#warningMessYesNoCaTask' ).modal( 'show' );
                }
                if ( this.caData.caTypes.reqFollowupCommentTask === 'P' ) {
                    this.warningMessage = this.vari[0].FOLLOW_UP_COMMENTS_REQUIRED;
                    angular.element( '#warningMessCaTask' ).modal( 'show' );
                }
            } else {
                this.isDataValid = true;
            }
        }

        return ( this.isDataValid );
    }

    clickWarningYes () {
        this.isDataValid = true;
        angular.element( '#warningMessYesNoCaTask' ).modal( 'hide' );
    }

    clickWarningNo () {
        angular.element( '#warningMessYesNoCaTask' ).modal( 'hide' );
    }

    saveAndNavBack () {
        /*if ( !this.isModified ) {
            this.changeStateOnSaveOrCancel();
        } else {*/
        if ( this.validateRequiredFields () ) {
            let dataGrid = getGridInstance( this.caTaskPlanGridContainer );
            dataGrid.saveEditData().then( () => {
                this.saveTaskPlans().then( () => {
                    if (!this.validFail) {
                        this.changeStateOnSaveOrCancel();
                    }
                } );
            } );
        }
        //}
    }

    cancelAndNavBack () {
        cancelAttachmentBars(this.taskPlanAttachmentBarSettings).then(() => {
            this.changeStateOnSaveOrCancel();
        });
    }

    changeStateOnSaveOrCancel () {
        if ( this.state.previousState.name == "app.correctiveaction.cacausecorrectiveaction" ) {
            this.$state.go( 'app.correctiveaction.cacausecorrectiveaction', { "caTaskPlanSaved": this.caTaskPlanSaved } );
        } else if ( this.state.previousState.name == "app.correctiveaction.cafollowup" ) {
            this.$state.go( 'app.correctiveaction.cafollowup', {} );
        }
    }

    updateMemoText ( rowData ) {
        $log.info( "updateMemoText" );
        if ( rowData ) {
            let taskPlanTextReqDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0 ) {
                this.caTaskPlanService.getMemoText( taskPlanTextReqDto )
                    .then( data => {
                        this.taskPlanText = data.text;
                    } );
            } else {
                this.taskPlanText = '';
            }

            let followupTextReqDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         rowData.followupMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( followupTextReqDto.mtsn != null && followupTextReqDto.mtsn != 0 ) {
                this.caTaskPlanService.getMemoText( followupTextReqDto )
                    .then( data => {
                        this.followupText = data.text;
                    } );
            } else {
                this.followupText = '';
            }

            let row = this.getSelectedRow();
            if ( row != null ) {
                row.isTaskPlanTextRevised = 'F';
                row.isTaskPlanTextRevised = 'F';
                // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
                // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
            }
        }
    }

    saveTaskPlans ( hideLoadPanel, cleanup, doNotSaveAttachmentBars = false ) {
        let deferred = this.$q.defer();
        deferred.resolve([]);
        this.validFail = false;
        $log.info( 'saveTaskPlans' );
        if ( this.isModified ) {
            for (let i = 0; i < this.caTaskPlanGridData.length; i++) {
                if (!this.isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && this.caData.caTypes.caTypeExt.reqTaskActionDueDate == "T"
                && this.isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue)) {
                    let message = this.getVariMessage("AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_TASK_CODE");
                    message = message.replace("%1%", this.caTaskPlanGridData[i].correctCode);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.validFail = true;
                    return deferred.promise;
                }
            }
            let promise = this.$q.resolve([]);
            if (!doNotSaveAttachmentBars) {
                promise = saveAttachmentBars(this.taskPlanAttachmentBarSettings);
            }
            return promise.then(() => {
                this.dateToString();
                this.fillMemoText();
                let request = {
                    "businessUnit": this.userData.businessUnit,
                    "casn":         this.caRecord.casn,
                    "loginId":      this.userData.loginId,
                    "escNotifyWfl": this.caData.caTypes.escNotifyWfl,
                    "caTaskPlans":  this.caTaskPlanGridData,
                    "letters":      this.caData.caTypes.consolidateTaskPlan === 'T' ? null : ( this.currentLetter ? [ this.currentLetter ] : null )
                };
                if ( cleanup ) {
                    super.saveAndCleanup( request, cleanup );
                } else {
                    return this.caTaskPlanService.saveTaskPlans( request, hideLoadPanel )
                        .then( data => {
                            $log.info( 'Received: ', data );
                            let message = data.message;
                            if ( message ) {
                                /*if ( message.indexOf( "exception" ) >= 0 ) {
                                    this.warningMessage = message;
                                } else {
                                    this.warningMessage = this.vari[0][message];
                                }*/
                                this.warningMessage = this.vari[0][message];
                                if (!this.warningMessage) {
                                    this.warningMessage = message;
                                }
                                angular.element( '#warningMessCaTask' ).modal( 'show' );
                            } else {
                                if ( data.caTaskPlans ) {
                                    this.caTaskPlanGridData = data.caTaskPlans;
                                } else {
                                    this.caTaskPlanGridData = [];
                                }

                                this.resetRevisionFlag();
                                let self = this;
                                setTimeout(() =>{
                                    self.updateViews();
                                    self.fillMemoText();
                                }, 400);
                                this.isModified = false;

                                this.caTaskPlanSaved = true;
                            }
                        } );
                }
            });
        } else {
            return deferred.promise;
        }
    }

    clickComplete () {
        let row = this.getSelectedRow();
        if (this.caData.caTypes.restrictTaskCompletion == 'T' && row && !row.dateVerified &&  !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, row.assignTo, this.enums.MODULE_NAME.CA )) {
            this.warningMessage = this.vari[0].RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID;
            angular.element( '#warningMessCaTask' ).modal( 'show' );
        } else if ( row ) {
            row.isTaskCompleting = !row.dateVerified ? true : false;
            row.isTaskReopening = row.dateVerified ? true : false;
            this.isModified = true;
            this.saveTaskPlans();
        }
    }

    dateToString () {
        /**Convert date object to string before saving */
        for ( var i = 0; i < this.caTaskPlanGridData.length; i++ ) {
            /**Check if object is date type
                 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                 * So we need to convert date yyyy/mm/dd strig into date object then convert that date object into mm/dd/yyyy string.
             */
            this.caTaskPlanGridData[i].dateExtended = this.caTaskPlanGridData[i].dateExtended instanceof Date ? this.dateToFrmtDate( this.caTaskPlanGridData[i].dateExtended ) : this.caTaskPlanGridData[i].dateExtended ? this.dateToFrmtDate( new Date( this.caTaskPlanGridData[i].dateExtended ) ) : null;
            this.caTaskPlanGridData[i].dateActionDue = this.caTaskPlanGridData[i].dateActionDue instanceof Date ? this.dateToFrmtDate( this.caTaskPlanGridData[i].dateActionDue ) : this.caTaskPlanGridData[i].dateActionDue ? this.dateToFrmtDate( new Date( this.caTaskPlanGridData[i].dateActionDue ) ) : null;
            this.caTaskPlanGridData[i].dateVerified = this.caTaskPlanGridData[i].dateVerified instanceof Date ? this.dateToFrmtDate( this.caTaskPlanGridData[i].dateVerified ) : this.caTaskPlanGridData[i].dateVerified ? this.dateToFrmtDate( new Date( this.caTaskPlanGridData[i].dateVerified ) ) : null;
        }
    }

    updateTaskPlanText (scope) {
        if (!scope) {
            scope = this;
        }
        if (scope.domain.lockedSn != scope.caRecord.casn) {
            scope.lockCa(scope.caRecord.casn);
        }
        $log.info( 'updateTaskPlanText ' );
        let row = scope.getSelectedRow();
        if ( row != null ) {
            scope.isModified = true;
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = scope.taskPlanText;
        }
    }

    updateFollowupText (scope) {
        if (!scope) {
            scope = this;
        }
        if (scope.domain.lockedSn != scope.caRecord.casn) {
            scope.lockCa(scope.caRecord.casn);
        }
        $log.info( 'updateFollowupText ' );
        let row = scope.getSelectedRow();
        if ( row != null ) {
            scope.isModified = true;
            row.isFollowupTextRevised = 'T';
            row.followupText = scope.followupText;
        }
    }

    fillMemoText () {
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.taskPlanText = this.taskPlanText;
            row.followupText = this.followupText;
        }
    }

    resetRevisionFlag () {
        for ( var i = 0; this.caTaskPlanGridData && i < this.caTaskPlanGridData.length; i++ ) {
            this.caTaskPlanGridData[i].isTaskPlanTextRevised = 'F';
            this.caTaskPlanGridData[i].isFollowupTextRevised = 'F';
        }
    }

    saveCapaAttachments ( attachmentGrp ) {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if ( row != null ) {
            this.isModified = true;
            row.attachGrpTaskPlan = attachmentGrp;
        }
    }

    saveFollowUpAttachments ( attachmentGrp ) {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if ( row != null ) {
            this.isModified = true;
            row.attachGrpFollowup = attachmentGrp;
        }
    }

    getSelectedRow () {
        let rows = gridGetSelectedRowsDataAll( this.caTaskPlanGridContainer );
        return rows[0];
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
                draggingIndex = self.caTaskPlanGridData.indexOf( draggingRowKey );
                targetIndex = self.caTaskPlanGridData.indexOf( targetRowKey );
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.taskSequence;
                targetSequence = targetRowKey.taskSequence;
                var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                var moveTo = angular.copy( self.caTaskPlanGridData[targetIndex] );
                for ( var dataIndex = 0; dataIndex < self.caTaskPlanGridData.length; dataIndex++ ) {
                    if ( ( self.caTaskPlanGridData[dataIndex].taskSequence > Math.min( targetSequence, draggingSequence ) ) && ( self.caTaskPlanGridData[dataIndex].taskSequence < Math.max( targetSequence, draggingSequence ) ) ) {
                        self.caTaskPlanGridData[dataIndex].taskSequence += draggingDirection;
                    }
                }
                self.caTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
                self.caTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
                $gridElement.dxDataGrid( "instance" ).refresh();
                $gridElement.dxDataGrid( "instance" ).repaint();
            }
        } );
    }

    applyEditCapabilities () {
        if ( this.caPwadmin.allowTaskPlanWca === 'F' && this.caRecord.caStatus === 'WCA' ) {
            this.canCompleteReopen = false;
            this.canAddFollowupComments = false;
            this.followUpAttachSettings.isViewOnly = true;
        }
        if ( this.caPwadmin.alwEditTaskPlanFlw === "F" && this.caRecord.caStatus === "WFL" ) {
            this.gridCanEdit = false;
        }
        if (this.caRecord.caStatus === "WA" ) { // Badri sent email to fix in NC and CA on WA status
            this.canCompleteReopen = false;
            this.canAddFollowupComments = false;
            this.followUpAttachSettings.isViewOnly = true;
            this.gridCanEdit = false;
        }

        // if (this.gridCanEdit) {
        //     //Lock the record
        //     if (this.domain.lockedSn != this.caRecord.casn) {
        //         super.lockCa(this.caRecord.casn);
        //     }
        // }
    }

    deleteTasks () {
        let dataGrid = getGridInstance( this.caTaskPlanGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        for ( var dataIndex = 0; dataIndex < selectedRows.length; dataIndex++ ) {
            let selectedRowIndex = this.caTaskPlanGridData.indexOf( selectedRows[dataIndex] );
            this.caTaskPlanGridData.splice( selectedRowIndex, 1 );
        }
        this.isModified = true;
        this.saveTaskPlans();
    }

    insertTaskByCaCodes () {
        $log.info( 'insertTask' );
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
        let dataGrid = getGridInstance( this.caCodesGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        angular.element( '#CategoryCodeSelect' ).modal( 'hide' );
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if ( row ) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for ( var dataIndex = 0; dataIndex < this.caTaskPlanGridData.length; dataIndex++ ) {
                if ( ( this.caTaskPlanGridData[dataIndex].taskSequence > lastSequence ) ) {
                    this.caTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        this.insertTask( selectedRows, lastSequence );
    }

    insertTasksUsingTemplate () {
        $log.info( 'insertTask' );
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
        angular.element( '#TaskPlanTemplateSelect' ).modal( 'hide' );
        let lastSequence = this.findLastSequenceNumber();
        let selectedRowsCopy = angular.copy(this.taskPlanTemplateLower);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTask ( selectedRows, lastSequence ) {
        if ( !selectedRows ) {
            return;
        }

        for ( var i = 0; i < selectedRows.length; i++ ) {
            let taskObject = {
                "index":                 0,
                "tpsn":                  0,
                "parentTpsn":            0,
                "casn":                  this.caRecord.casn,
                "caLetter":              this.currentLetter ? this.currentLetter : 'A',
                "businessUnit":          this.userData.businessUnit,
                "correctCode":           selectedRows[i].correctCode,
                "correctLongDesc":       selectedRows[i].correctLongDesc,
                "taskPlanMtsn":          0,
                "attachGrpTaskPlan":     selectedRows[i].attachGrpTaskPlan,
                "isTaskPlanTextRevised": selectedRows[i].caTaskCodeText ? "T" : "F",
                "correctOrPrevent":      "C",
                "assignTo":              null,
                "daysRequired":          0,
                "dateActionDue":         null,
                "dateExtended":          null,
                "extendedBy":            null,
                "dateVerified":          null,
                "verifiedBy":            null,
                "nextEscDate":           null,
                "lastEscLoginid":        null,
                "revision":              1,
                "whoModified":           this.userData.loginId,
                "dateModified":          null,
                "taskId":                1,
                "predecessorId":         0,
                "caLetterOrd":           null,
                "followupMtsn":          0,
                "attachGrpFollowup":     0,
                "isFollowupTextRevised": "F",
                "escsn":                 1,
                "taskSequence":          ++lastSequence,
                "followupText":          null,
                "taskPlanText":          selectedRows[i].caTaskCodeText
            };
            this.caTaskPlanGridData.push( taskObject );
        }
        this.isModified = true;
        this.saveTaskPlans( true );
        this.isModified = false;
    }

    updateAttachmentAndMemoText( selectedRows, lastSequence ) {
        var promiseList = [];
        let self = this;
        selectedRows.forEach( function ( rowData ) {
            if (rowData.attachGrpTaskPlan) {
                var copyAttachmentsDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'CA';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'CA';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = self.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = self.dataService.copyAttachments( copyAttachmentsDTO )
                    .then( result => {
                        rowData.attachGrpTaskPlan = result.data;
                    } );
                promiseList.push(promise);
            }
        } );
        selectedRows.forEach( function ( rowData ) {
            if (rowData.taskPlanMtsn) {
                let caTaskCodeTextReqDto = {
                    "moduleType":   "CA",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if ( caTaskCodeTextReqDto.mtsn != null && caTaskCodeTextReqDto.mtsn != 0 ) {
                    let promise = self.caTaskPlanService.getMemoText( caTaskCodeTextReqDto )
                        .then( data => {
                            rowData.caTaskCodeText = data.text;
                        } );
                    promiseList.push(promise);
                } else {
                    rowData.caTaskCodeText = '';
                }
            }
        } );
        Promise.all( promiseList ).then( function () {
            self.insertTask( selectedRows, lastSequence );
        } );
    }

    openCorrectiveActionCodeGrid () {
        this.caCodesGridConfig = this.getCaCodesGridConfig();
        this.caCodesGridData = angular.copy(this.caData.caCode);
        this.caCodesGridData = this.caCodesGridData.filter(e => e.correctCode != "");
        angular.element( '#CategoryCodeSelect' ).modal( 'show' );
    }

    getCaCodesGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caTaskPlanService.getCaCodesGridColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.selection = {
            "mode": "multiple"
        };
        return gridConfig;
    }

    findLastSequenceNumber () {
        let sequences = [];
        for ( var i = 0; i < this.caTaskPlanGridData.length; i++ ) {
            sequences.push( parseInt( this.caTaskPlanGridData[i].taskSequence ) );
        }
        if ( sequences.length > 0 ) {
            return Math.max.apply( null, sequences );
        } else {
            return 0;
        }
    }

    openTaskPlanTemplatesGrid () {
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            "caType":       this.caRecord.caType,
            "businessUnit": this.userData.businessUnit
        };
        this.taskPlanTemplates = this.caTaskPlanService.getTaskPlanTemplate( request )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.taskPlanTemplates = data.taskPlanTemplates;
                }
            } );
        angular.element( '#TaskPlanTemplateSelect' ).modal( 'show' );
    }

    getTaskPlanTemplateUpperGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caTaskPlanService.getTaskPlanGridTemplateUpperColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = gridGetSelectedRowsDataAll( this.taskPlanTemplateUpperGridContainer );
                this.taskPlanTemplateLower = rows[0].taskPlanTemplateLower;
            }
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caTaskPlanService.getTaskPlanGridTemplateLowerColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

    resequence () {
        let unSortedList = angular.copy( this.caTaskPlanGridData );
        let sortedList = this.filter( 'orderBy' )( unSortedList, 'taskSequence' );
        for ( var i = 0; i < sortedList.length; i++ ) {
            sortedList[i].taskSequence = i + 1;
        }
        this.caTaskPlanGridData = angular.copy( sortedList );
        this.isModified = true;
        this.saveTaskPlans();
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if (this.caRecord && this.caRecord.casn > 0 ) {
                    super.unlockCa( this.caRecord.casn );
                }
                if (this.caRecord) {
                    this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                }
                // this.domain.setCaReturnState(null);
                this.domain.clearPreviousStateData();
                doLogout = false;
                break;
            case "tip:download":
                if ( this.capaAttachSettings.viewingDoc || this.followUpAttachSettings.viewingDoc ) {
                    this.capaAttachSettings.viewingDoc = false;
                    this.followUpAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    if ( this.isModified ) {
                        this.saveTaskPlans( true, true ).then( () => {
                            super.unlockCa( this.caRecord.casn );
                            if (this.caRecord) {
                                this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                            }
                        } );
                    } else {
                        super.unlockCa( this.caRecord.casn );
                        if (this.caRecord) {
                            this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                        }
                    }
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    drilldownAssignedTo(index) {
        let datagrid = getGridInstance(this.caTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.assignTo, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownCompletedBy(index) {
        let datagrid = getGridInstance(this.caTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.verifiedBy, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    openPersonApprovalGroupModal(index) {
        this.loginIdFindFormClickIndex = index;
        this.findFormLoaded.loginId = true;
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getCaRecord().caSupplier, this.domain.getCaRecord().siteCode, true, true, true);
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false, supplierRestObj);
        }, 0);
    }

    approvalGroupFindFormGridClickOK(selectedRow) {
        let index = this.loginIdFindFormClickIndex;
        this.isModified = true;
        angular.element('#findAssigneeModel').modal('hide');
        let datagrid = getGridInstance(this.caTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (selectedRow && selectedRow[0]) {
            datagrid.byKey(key).then(data => {
                if (selectedRow[0].apprGrp || selectedRow[0].description) {
                    data.assignTo = selectedRow[0].apprGrp;
                } else if (selectedRow[0].loginId) {
                    data.assignTo = selectedRow[0].loginId;
                }
                if (this.domain.lockedSn != this.caRecord.casn) {
                    super.lockCa(this.caRecord.casn);
                }
            });
        }
    }

    getEditorConfigForCaDesc() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTaskPlanText();
                }
            });
        };
        editorConfig.readOnly = 'vm.caRecord.caStatus !== "WCA" || vm.screenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.taskPlanText',
            "readOnly": 'vm.caRecord.caStatus !== "WCA" || vm.screenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForFollowupComments() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateFollowupText();
                }
            });
        };
        if (!this.followElement.isReadOnly && this.caRecord.caStatus === 'WFL' && this.caData.caTypes.reqFollowupCommentTask === 'P') {
            editorConfig.elementAttr = {
                "class": "required-field"
            };
        }
        editorConfig.readOnly = 'vm.caRecord.caStatus !== "WFL" || !vm.canAddFollowupComments || vm.screenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.followupText',
            "readOnly": 'vm.caRecord.caStatus !== "WFL" || !vm.canAddFollowupComments || vm.screenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openLoginIdFindFormModal(index) {
        this.loginIdFindFormClickIndex = index;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false, false);
    }

    loginIdFindFormGridClickOK(selectedRow) {
        angular.element('#loginIdQuery').modal('hide');
        let dataGrid = getGridInstance(this.caTaskPlanGridContainer);
        let key = dataGrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (selectedRow && selectedRow[0]) {
            this.isModified = true;
            dataGrid.byKey(key).then(data => {
                data.verifiedBy = selectedRow[0].loginId;
                if (this.domain.lockedSn != this.caRecord.casn) {
                    super.lockCa(this.caRecord.casn);
                }
            });
        }
    }
}

export default CaTaskPlanController;
