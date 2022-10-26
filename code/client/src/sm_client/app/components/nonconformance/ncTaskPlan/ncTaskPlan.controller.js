// LINT_TAG 536874EF9C991D0076CFAB6B7C7D175F9E4A6BFAA1189DFE223B3DFD57F1B22
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridSaveEditData, initGridStateStoring, getToolBarConfig, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import {
    openPersonApprovalGroupModal
} from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class NcTaskPlanController extends NonconformanceController {
    constructor ( ncTaskPlanService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $filter, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain ) {
        super( 'ncTaskPlan', dataService, nonconformancedomain, ncTaskPlanService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain );

        this.fromState = $stateParams.fromState;
        this.ncTaskPlanService = ncTaskPlanService;
        this.ncTaskPlanGridContainer = 'ncTaskPlanGridContainer';
        this.ncTaskPlanGridGenericName = 'nctaskplan';
        this.ncTaskCodesGridContainer = 'ncTaskCodesGridContainer';
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';
        this.filter = $filter;
        this.parentScope = $scope.$parent.$parent.vm;
        this.canCompleteReopen = true;
        this.ncDomainData = this.domain.getNcData();
        this.userData = this.dataService.getUser().getUserData();
        this.recordIsViewOnly = $stateParams.recordIsViewOnly != null ? $stateParams.recordIsViewOnly : true;//fromState Params
        if (this.recordIsViewOnly == false && (this.ncDomainData.ncRecord.ncStatus == 'CLS' ||  this.ncDomainData.ncRecord.ncStatus == 'VD' || this.ncDomainData.ncRecord.ncStatus == 'WA' )) { // Badri sent email to fix in NC and CA on WA status
            this.recordIsViewOnly = true;
        }
        this.gridCanEdit = !this.recordIsViewOnly;
        this.isRowUpdated = false;
        this.currentRowIsReadOnly = false;
        this.selectTask = false;
        this.edited = false;
        this.addDeleteDisable = false;
        this.reSeqDisable = false;
        this.instructionReadOnly = true;
        this.resultReadOnly = true;
        // this.canAddFollowupComments = true;
        this.currentLetter = $stateParams.currentLetter;
        this.lineNumber = $stateParams.lineNumber;
        this.currentNumber = $stateParams.currentNumber;
        this.currentDisp = $stateParams.currentDisp;
        this.performActionBasedOnSetup = false;
        this.oldRow = null;
        this.taskPlanAttachmentBarSettings = [];
        let self = this;
        if ( this.vari ) {
            this.activate( self );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.activate( self );
            } );
        }

        this.taskElement = {
            "id":            "taTask",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "taskPlanText",
            "ngChangeEvent": this.updateTaskPlanText
        };

        this.resultElement = {
            "id":            "taResult",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "resultsText",
            "ngChangeEvent": this.updateResultText
        };

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncTaskPlan tip:logout" );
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

        $scope.$on( 'NC_RECORD_CHANGED', () => {
            self.cancelAndNavBack();
        } );
    }

    activate () {
        super.activate();
        this.ncDomainData = this.domain.getNcData();
        this.ncPwadmin = this.ncDomainData.ncPwadminObject;
        this.ncType = this.ncDomainData.ncTypeObject;
        //TEST DATA
        // this.ncType.consolidateTaskPlan = 'T';
        // this.ncPwadmin.allowMarkTaskComplete = 'T';
        // this.ncPwadmin.allowMarkInspectComplete = 'F';
        // this.ncPwadmin.allowRemoveTaskComplete = 'T';
        // this.ncPwadmin.allowTaskEditOutOfSeq = 'F'
        //TEST DATA
        this.ncRecord = this.ncDomainData.ncRecord;
        if ( !this.gridCanEdit || this.ncRecord.ncStatus == 'WCA' || this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' || this.ncPwadmin.allowTaskPlanSequence == "F" ) {
            this.addDeleteDisable = true;
        }
        if ( this.ncPwadmin.allowTaskPlanSequence == "F" || this.recordIsViewOnly) {
            this.reSeqDisable = true;
        }
        this.letterList = [];
        for ( var i = 0; i < this.ncDomainData.nclines.length; i++ ) {
            this.letterList.push( {
                "letter": this.ncDomainData.nclines[i].ncLetter
            } );
        }
        this.ncTaskPlanGridConfig = this.getTaskPlanGridConfig( this );
        this.initAttachmentBars();
        this.loadTaskPlanGrid();
        this.applyEditCapabilities();
        // if (this.gridCanEdit) {
        //     //Lock the record
        //     if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
        //         super.lockNc(this.ncRecord.ncsn);
        //     }
        // }
        if (this.ncRecord && this.ncRecord.ncsn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.ncRecord.ncsn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessNcTask').modal('show');
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            angular.element('#warningMessNcTask').modal('show');
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }
    }

    initAttachmentBars () {
        this.dispoTaskInsAttachSettings = {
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
        this.resultsAttachSettings = {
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
        this.ncTaskPlanCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.ncTaskTemplateCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.dispoTaskInsAttachSettings );
        this.setupAttachBars( this.resultsAttachSettings );
        this.setupAttachBars( this.ncTaskPlanCodeAttachSettings );
        this.setupAttachBars( this.ncTaskTemplateCodeAttachSettings );
        this.taskPlanAttachmentBarSettings = [ this.dispoTaskInsAttachSettings, this.resultsAttachSettings ];
    }

    getTaskPlanGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTaskPlanService.getTaskPlanGridColumns( this.vari[0], self);
        gridConfig.editing = {
            "mode": 'cell',
            // "allowUpdating": self.gridCanEdit,
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowAdding':   false,
        };
        // if(this.caPwadmin.allowTaskPlanSequence === "T"){
        //     gridConfig.bindingOptions['editing.allowDeleting'] = 'vm.gridcanedit';
        // }
        // gridConfig['scrolling'] = {
        //     mode: 'virtual',
        //     showScrollbar: 'always'
        // }
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.keyExpr = 'tpsn';
        gridConfig.onCellClick = ( clickedCell ) =>{
            $log.info( 'onCellClick ', clickedCell );
            if ( clickedCell.columnIndex != 0 ) { //Exclude multi select checkbox
                clickedCell.component.selectRows( clickedCell.key, false );
                this.selectTask = true;
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            var self1 = this;
            $.each(columns, function (index, col) {
                if (self1.ncType.consolidateTaskPlan == 'T') {
                    if (col.dataField === 'ncLetter') {
                        col.lookup = {
                            "dataSource": function (options) {
                                var dataSourceConfiguration = {
                                    "store": self1.letterList
                                };
                                return dataSourceConfiguration;
                            },
                            "valueExpr":   'letter',
                            "displayExpr": 'letter'
                        };
                    }
                }
                if (col.dataField === 'assignTo') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.assignTo) {
                            container.append(`${options.data.assignTo} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.isEditable == true && self.ncPwadmin.allowEditAssignedTo == "T" && this.gridCanEdit) {
                            container.append(self1.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" style="padding-top: 8px" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})"></i>`)(self1.ncscope));
                        }
                        if (options.data.assignTo) {
                            container.append(self1.$compile(`<i class="glyphicon glyphicon-info-sign pull-right" style="right: 5px" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)(self1.ncscope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        if (options.data.isEditable == false) {
                            options.isEditing = false;
                        } else {
                            $('<div class="col-sm-8">')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":          options.data.assignTo,
                                    "maxLength":      8,
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value);
                                    }
                                });
                            let template = "";
                            template += `<div class="col-sm-4"><i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})">`;
                            template += `</i></div>`;
                            // template += `<div class="col-sm-4"><i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            //     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                            // template += `</i></div>`;
                            cellElement.append(self1.$compile(template)(self1.ncscope));
                        }
                    };
                }
            });
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( this.ncTaskPlanGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 || (keys.length == 1 && keys[0] == 0)) {
                e.component.selectRowsByIndexes( 0 );
                // this.ncRowData = e.component.getSelectedRowsData(0)[0];
            }
            // e.component.selectRowsByIndexes(0);
            // this.updateViews();
            if ( this.ncPwadmin.allowTaskPlanSequence == "T" && !this.recordIsViewOnly) {
                this.initDragging( e.element, this );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows( e.key, true );
            }

            /*
                if(e.isSelected && !this.isRecordViewOnly && this.lookUpUIElementById){
                    this.lookUpUIElementById[2].isReadOnly = false;
                    this.resultAttachSettings.isViewOnly = false;
                }*/
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );

            this.instructionReadOnly = this.disableTextArea(true);
            this.resultReadOnly = this.disableTextArea(false);
            let promise = this.$q.resolve([]);

            if ( e.currentDeselectedRowKeys[0] ) {
                let selectedRow = self.ncTaskPlanGridData.find(x => (x.tpsn == e.currentDeselectedRowKeys[0]));
                if ( selectedRow ) {
                    this.oldRow = selectedRow;
                    promise = saveAttachmentBars(this.taskPlanAttachmentBarSettings).then(() => {
                        this.oldRow = null;
                        if (selectedRow.isResultTextRevised == "T" || selectedRow.isTaskPlanTextRevised == "T" || this.isRowUpdated || this.edited) {
                            return this.saveTaskPlans( true );
                        } else {
                            return this.$q.resolve([]);
                        }
                    });
                }
            }

            promise.then(() => {
                this.timeout(() => {
                    this.updateViews();
                    let clickedRow = e.selectedRowsData[0];
                    let hasSkillz = clickedRow && !clickedRow.skillLevel;
                    if ( clickedRow && clickedRow.skillLevel ) {
                        if ( this.skillLevels.indexOf( clickedRow.skillLevel ) >= 0 ) {
                            hasSkillz = true;
                        }
                    }
                    if ( hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '2' ) {
                        $log.info( 'user has appropriate skill level' );
                    } else if ( ( !hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL' ) || ( !hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '0' ) ) {
                        if ( this.selectTask ) { //mob 4/5/16 # 32249: Only show the message on row select in the grid and not during initial page load (constructor).
                            // $log.info('user does not have appropriate skill level', [clickedRow.skillLevel, this.skillLevels]);
                            this.warningMessage = `This ${clickedRow.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`;
                            angular.element( '#warningMessNcTask' ).modal( 'show' );
                        }
                    }
                }, 0);
            });
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
            gridSaveEditData( this.ncTaskPlanGridContainer );
            this.saveTaskPlans( true );
        };
        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
            // let dataGrid = getGridInstance( this.ncTaskPlanGridContainer );
            // dataGrid.saveEditData().then( () => {
            //     this.saveTaskPlans( true, false, false, false, this.skipDateActionDueValidation );
            // } );
            // this.isRowUpdated = true;
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
                this.edited = true;
            }
        };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            let d = $.Deferred();
            e.cancel = d.promise();
            // let dueDateUpdated = false;
            // if ( !e.oldData.dateActionDue && !e.newData.dateActionDue ) {
            //     dueDateUpdated = true;
            // }
            if ( ( e.oldData.assignTo != e.newData.assignTo ) && e.newData.assignTo ) {
                let params = {
                    "loginId":      e.newData.assignTo,
                    "businessUnit": this.userData.businessUnit
                };

                this.ncTaskPlanService.validateAssignToDataForNc( params ).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.vari[0][data.message] || this.vari[0].ENTER_VALID_LOGINID;
                            angular.element( '#warningMessNcTask' ).modal( 'show' );
                            d.reject();
                        }
                    } else {
                        this.skipDateActionDueValidation = true;
                        d.resolve();
                        // e.key.assignTo = e.newData.assignTo;
                    }
                } );
            } else {
                d.resolve();
            }

            // if(this.ncType.reqTaskActionDueDate == 'T'){
            //     if((e.oldData.assignTo != e.newData.assignTo) && e.newData.assignTo && dueDateUpdated){
            //         this.warningMessage = this.vari[0].ENTER_ACTION_DUE_DATE;
            //         angular.element('#warningMess').modal('show');
            //         e.component.cancelEditData();
            //     }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' && e.dataField == 'assignTo' ) {
            //     e.editorOptions.maxLength = 8;
            // }
            if (e.parentType == 'dataRow' && e.row ) {
                if (e.row.data && e.row.data.isEditable == false) {
                    e.editorOptions.readOnly = true;
                }
            }
        };
        gridConfig.onEditingStart = ( e ) =>{
            $log.info( 'onEditingStart', e );
            // let currentRow = gridGetRowIndexByKey(this.ncTaskPlanGridContainer, e.key);
            // if(this.selectedRowIndex !== currentRow){
            // gridSelectRows(this.ncTaskPlanGridContainer, e.key, false);
            // }
            //e.cancel = true;
            let editAccess = true;
            let clickedRow = e.data;
            let hasSkillz = clickedRow && !clickedRow.skillLevel;
            if ( clickedRow && clickedRow.skillLevel ) {
                if ( this.skillLevels.indexOf( clickedRow.skillLevel ) >= 0 ) {
                    hasSkillz = true;
                }
            }
            if ( this.ncPwadmin.allowTaskPlanWoSkill == '2' ) {
                $log.info( 'user has appropriate skill level' );
            } else if ( ( !hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL' ) || ( !hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '0' ) ) {
                editAccess = false;
            }

            let isEditable = true;
            if ( e.data.isEditable == false ) {
                isEditable = false;
            }

            if ( editAccess ) {
                if ( ( this.ncRecord.ncStatus == 'WCA' || this.ncRecord.ncStatus == 'WPD' || this.ncRecord.ncStatus == 'WD' || this.ncRecord.ncStatus == 'WCL' ) && !this.recordIsViewOnly && isEditable ) {
                    if ( e.column.dataField === 'inspectComplete' && e.data.inspectCompleteIsEditable ) {
                        $log.info( ' Before inspectComplete', e.data.inspectComplete );
                        if ( this.ncPwadmin.allowMarkInspectComplete == 'F' && this.ncPwadmin.allowRemoveTaskComplete == 'F' ) {
                            e.cancel = true;
                        } else if ( this.ncPwadmin.allowMarkInspectComplete == 'T' && this.ncPwadmin.allowRemoveTaskComplete == 'T' ) {
                            if ( ( this.ncType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.ncType.restrictTaskComplete == 'F' ) {
                                e.cancel = false;
                            } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
                                e.cancel = true;
                            }
                        } else if ( this.ncPwadmin.allowMarkInspectComplete == 'T' && this.ncPwadmin.allowRemoveTaskComplete == 'F' ) {
                            if ( e.data.inspectComplete == false || e.data.inspectComplete == 'F' ) {
                                if ( ( this.ncType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.ncType.restrictTaskComplete == 'F' ) {
                                    e.cancel = false;
                                } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
                                    e.cancel = true;
                                }
                            } else {
                                e.cancel = true;
                            }
                        } else if ( this.ncPwadmin.allowMarkInspectComplete == 'F' && this.ncPwadmin.allowRemoveTaskComplete == 'T' ) {
                            if ( e.data.inspectComplete == true || e.data.inspectComplete == 'T' ) {
                                if ( ( this.ncType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) == this.userData.loginId || !e.data.assignTo ) ) || this.ncType.restrictTaskComplete == 'F' ) {
                                    e.cancel = false;
                                } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
                                    e.cancel = true;
                                }
                            } else {
                                e.cancel = true;
                            }
                        }

                        $log.info( 'inspectComplete', e.data.inspectComplete );
                    } else if ( e.column.dataField === 'taskComplete' && e.data.taskCompleteIsEditable ) {
                        $log.info( ' Before taskComplete', e.data.taskComplete );
                        if ( this.ncPwadmin.allowMarkTaskComplete == 'F' && this.ncPwadmin.allowRemoveTaskComplete == 'F' ) {
                            e.cancel = true;
                        } else if ( this.ncPwadmin.allowMarkTaskComplete == 'T' && this.ncPwadmin.allowRemoveTaskComplete == 'T' ) {
                            if ( ( this.ncType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.ncType.restrictTaskComplete == 'F' ) {
                                e.cancel = false;
                            } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
                                e.cancel = true;
                            }
                        } else if ( this.ncPwadmin.allowMarkTaskComplete == 'T' && this.ncPwadmin.allowRemoveTaskComplete == 'F' ) {
                            if ( e.data.taskComplete == false || e.data.taskComplete == 'F' ) {
                                if ( ( this.ncType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.ncType.restrictTaskComplete == 'F' ) {
                                    e.cancel = false;
                                } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
                                    e.cancel = true;
                                }
                            } else {
                                e.cancel = true;
                            }
                        } else if ( this.ncPwadmin.allowMarkTaskComplete == 'F' && this.ncPwadmin.allowRemoveTaskComplete == 'T' ) {
                            if ( e.data.taskComplete == true || e.data.taskComplete == 'T' ) {
                                if ( ( this.ncType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.ncType.restrictTaskComplete == 'F' ) {
                                    e.cancel = false;
                                } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
                                    e.cancel = true;
                                }
                            } else {
                                e.cancel = true;
                            }
                        }
                        $log.info( 'taskComplete', e.data.taskComplete );
                    } else if ( e.column.dataField === 'ncLetter' ) {
                        e.cancel = (this.ncType.consolidateTaskPlan != 'T') || !( this.ncRecord.ncStatus != 'WCL' || this.ncPwadmin.allowEditKeyTaskData != 'T' );
                    } else if ( e.column.dataField === 'dateActionDue' || e.column.dataField === 'dateExtended' ) {
                        e.cancel = !( this.ncRecord.ncStatus != 'WCL' || this.ncPwadmin.allowEditKeyTaskData != 'T' );
                    } else if ( e.column.dataField === 'assignTo' ) {
                        e.cancel = !( this.ncRecord.ncStatus != 'WCL' || this.ncPwadmin.allowEditKeyTaskData != 'T' );
                    } else if (( this.ncRecord.ncStatus != 'WCL' || ( self.ncPwadmin.allowEditDescTaskPlanTemp == 'T' ))) {
                        e.cancel = false;
                    }
                }
            } else {
                e.cancel = true;
            }
        };
        gridConfig.onCellPrepared = ( e ) =>{
            if ( e.rowType == "data" ) {
                if ( e.column.dataField === 'inspectComplete' ) {
                    if ( e.data.taskPlanType.toLowerCase() == "i" || e.data.taskPlanType.toLowerCase() == "b" ) {
                        if ( e.data.inspectCompleteIsEditable ) {
                            e.cellElement.addClass( 'ge-blue-background' );
                        }
                    } else {
                        e.cellElement.empty();
                    }
                }
                if ( e.column.dataField === 'taskComplete' ) {
                    if ( e.data.taskPlanType.toLowerCase() == "t" || e.data.taskPlanType.toLowerCase() == "b" ) {
                        if ( e.data.taskCompleteIsEditable ) {
                            e.cellElement.addClass( 'ge-blue-background' );
                        }
                    } else {
                        e.cellElement.empty();
                    }
                }
            }
        };
        gridConfig.forceIsoDateParsing = false;
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }
            e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.data );
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.ncTaskPlanGridContainer, self.ncTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.ncTaskPlanGridContainer, self.ncTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    loadTaskPlanGrid () {
        let ncLettersList;
        let lineNumbers;
        if ( this.ncType.consolidateTaskPlan == 'T' ) {
            ncLettersList = null;
            lineNumbers = null;
        } else if ( this.ncType.applyTaskPlanToEntireNc == 'T' ) {
            if ( this.ncRecord.ncStatus == 'NEW' || this.ncRecord.ncStatus == 'WPD' || this.ncRecord.ncStatus == 'SPR' || ( this.ncType.activateDis == 'F' && ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' ) ) ) {
                ncLettersList = [ this.currentLetter, this.ncDomainData.nclines[0].ncLetter ],
                lineNumbers = [ this.lineNumber, 1 ];
            } else if ( this.ncRecord.ncStatus == 'WD' || ( this.ncType.activateDis == 'T' && ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' ) ) ) {
                ncLettersList = [ this.currentLetter, this.ncDomainData.nclinesD[0].ncLetter ];
                lineNumbers = [ this.lineNumber, this.ncDomainData.nclinesD[0].lineNumber ];
            }
        } else {
            ncLettersList = [ this.currentLetter ];
            lineNumbers = [ this.lineNumber ];
        }
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit,
            "loginId":            this.userData.loginId,
            "ncsn":               this.ncRecord.ncsn,
            "lineNumber":         lineNumbers,
            "fromSQM":            "SQM",
            "ncStatus":           this.ncRecord.ncStatus,
            "ncPwadmin":          this.ncPwadmin,
            "ncLetterList":       ncLettersList //Don't send anything if tasks are consolidated into one letter
        };
        this.ncTaskPlanGridData = this.ncTaskPlanService.ncTaskPlanGridData( params )
            .then( data => {
                $log.info( 'Received: ', data );
                let message = data.message;
                if ( message && messageType === 'ERROR' ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#warningMessNcTask' ).modal( 'show' );
                } else {
                    // convert to Boolean from String
                    this.ncTaskPlanGridData = this.decideRowEditOrNot( data.taskPlanData );
                    this.skillLevels = data.skillLevels;
                    this.store = new DevExpress.data.ArrayStore( {
                        "key":  'taskSequence',
                        "data": this.ncTaskPlanGridData
                    } );
                    this.resetRevisionFlag();
                    // if(message && messageType === 'INFO'){
                    //     this.warningMessage = this.vari[0][message];
                    //     angular.element('#warningMess').modal('show');
                    // }
                    this.updateViews();
                    this.drawRedAstrisk();
                }
            } );
    }

    drawRedAstrisk () {

    }

    updateViews () {
        let row = this.getSelectedRow();
        if ( row ) {
            this.updateMemoText( row );
            this.dispoTaskInsAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
            this.resultsAttachSettings.attachmentGrp = row.attachGrpResult;
            this.selectedRowIndex = gridGetRowIndexByKey( this.ncTaskPlanGridContainer, row.tpsn );
        }
        if ( this.isNullOrEmpty( this.ncTaskPlanGridData ) ) {
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
        }
    }

    saveAndNavBack ( continueWithoutResultComment, continueWithoutAssignTo ) {
        if (!this.recordIsViewOnly) {
            // if (this.fromState == "app.nonconformance.ncclosure") {
            //     this.performActionBasedOnSetup = true;
            // }
            this.performActionBasedOnSetup = true;
            let dataGrid = getGridInstance( this.ncTaskPlanGridContainer );
            dataGrid.saveEditData().then( () => {
                this.saveTaskPlans( false, false, continueWithoutResultComment, continueWithoutAssignTo, true ).then( () => {
                    if ( this.validFail == false ) {
                        if ( this.ncRecord.ncStatus == 'CLS' ) {
                            let params = {
                                "ncsn":     this.ncRecord.ncsn,
                                "ncNumber": this.ncRecord.ncnumber
                            };
                            this.ncTaskPlanService.getNcData( params ).then( result =>{
                                this.domain.setNcData( result );
                                this.updateWithNcRecord(result.ncRecord);
                                // this.$state.go('app.nonconformance.ncclosure');
                                let params = {
                                    "currentNumber": this.currentNumber
                                };
                                super.navigateToPage( 'ncclosure', params );
                            } );
                        } else {
                            angular.element( '#warningMessNcTask' ).modal( 'hide' );
                            if (this.fromState == "app.nonconformance.ncclosure") {
                                let params = {
                                    "currentNumber":     this.currentNumber,
                                    "validationMessage": this.validationMessage ? this.validationMessage : null
                                };
                                this.$state.go( this.fromState, params );
                            } else {
                                let params = {
                                    "currentNumber": this.currentNumber,
                                };
                                this.$state.go( this.fromState, params );
                            }
                        }
                    }
                } );
            } );
        } else {
            this.$state.go( this.fromState );
        }
    }

    cancelAndNavBack () {
        cancelAttachmentBars(this.taskPlanAttachmentBarSettings).then(() => {
            angular.element( '#warningMessNcTask' ).modal( 'hide' );
            this.$state.go( this.fromState );
        });
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) {
        setTimeout(() => {
            this.recordIsViewOnly = true;
            this.addDeleteDisable = true;
            this.gridCanEdit = false;
            this.instructionReadOnly = true;
            this.resultReadOnly = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
        });
    }

    updateMemoText ( rowData ) {
        if ( !(rowData.isTaskPlanTextRevised == 'T') ) {
            let taskPlanTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.taskPlanMtsnInProgress = rowData.taskPlanMtsn;
            if ( taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0 ) {
                this.ncTaskPlanService.getMemoText( taskPlanTextReqDto )
                    .then( data => {
                        if (this.taskPlanMtsnInProgress == rowData.taskPlanMtsn) {//Update only if that was last requested
                            this.taskPlanText = data.text;
                        }
                    } );
            } else {
                this.taskPlanText = '';
            }
        } else {
            this.taskPlanText = rowData.taskPlanText;
        }
        if (!(rowData.isResultTextRevised == 'T')) {
            let resultTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.resultMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.resultMtsnInProgress = rowData.resultMtsn;
            if ( resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0 ) {
                this.ncTaskPlanService.getMemoText( resultTextReqDto )
                    .then( data => {
                        if (this.resultMtsnInProgress == rowData.resultMtsn) {//Update only if that was last requested
                            this.resultsText = data.text;
                        }
                    } );
            } else {
                this.resultsText = '';
            }
        } else {
            this.resultsText = rowData.resultsText;
        }

        // let row = this.getSelectedRow();
        // if(row != null){
        //     row.isTaskPlanTextRevised = 'F';
        //     row.isResultTextRevised = 'F';
        //     // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
        //     // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
    }

    saveTaskPlans ( hideLoadPanel, cleanup, continueWithoutResultComment, continueWithoutAssignTo, doNavBack, skipDateActionDueValidation ) {
        let self = this;
        this.validFail = false;
        this.doNavBack = doNavBack ? true : false;
        let deferred = this.$q.defer();
        deferred.resolve([]);
        for ( let i = 0;i < this.ncTaskPlanGridData.length;i++ ) {
            if ( this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T' ) {
                this.ncTaskPlanGridData[i].taskComplete = 'T';
                this.ncTaskPlanGridData[i].isTaskCompleting = true;
            } else {
                this.ncTaskPlanGridData[i].taskComplete = 'F';
                this.ncTaskPlanGridData[i].dateCompleted = null;
                this.ncTaskPlanGridData[i].isTaskCompleting = false;
                if ( this.ncTaskPlanGridData[i].dateCompleted ) {
                    this.ncTaskPlanGridData[i].isTaskReopening = true;
                }
            }
            if ( this.ncTaskPlanGridData[i].inspectComplete == true || this.ncTaskPlanGridData[i].inspectComplete == 'T' ) {
                this.ncTaskPlanGridData[i].inspectComplete = 'T';
            } else {
                this.ncTaskPlanGridData[i].inspectComplete = 'F';
                this.ncTaskPlanGridData[i].dateInspected = null;
            }
            if ( !continueWithoutAssignTo && !this.ncTaskPlanGridData[i].assignTo && this.ncType.reqAssignBeforeComplete != "N" ) {
                if ( ( this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T' ) ) {
                    if ( this.ncType.reqAssignBeforeComplete == "M" && !continueWithoutAssignTo ) {
                        this.warningMessage = this.vari[0].TASKS_NOT_ASSIGNED_TO_WARN;
                        angular.element( '#warnOnEmptyAssignedTo' ).modal( 'show' );
                        setTimeout(function() {
                            self.ncscope.$apply();
                        });
                        this.validFail = true;
                        this.continueWithoutResultComment = continueWithoutResultComment;
                        return deferred.promise;
                    } else if ( this.ncType.reqAssignBeforeComplete == "P" ) {
                        this.warningMessage = this.vari[0].PLEASE_ASSIGN_THE_BEFORE_COMPLETING;
                        angular.element( '#warningMessNcTask' ).modal( 'show' );
                        setTimeout(function() {
                            self.ncscope.$apply();
                        });
                        this.validFail = true;
                        this.ncTaskPlanGridData[i].taskComplete = 'F';
                        this.ncTaskPlanGridData[i].isTaskCompleting = false;
                        return deferred.promise;
                    }
                }
            }
            if ( !continueWithoutResultComment && ( this.isNulllOrEmpty( this.ncTaskPlanGridData[i].resultMtsn ) && this.isNulllOrEmpty( this.ncTaskPlanGridData[i].resultsText ) ) && this.ncType.mustEnterTaskResults != "N" ) {
                if ( ( this.ncTaskPlanGridData[i].inspectComplete == true || this.ncTaskPlanGridData[i].inspectComplete == 'T' ) || ( this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T' ) ) {
                    if ( this.ncType.mustEnterTaskResults == "M" && !continueWithoutResultComment ) {
                        this.warningMessage = this.vari[0].RESULT_COMMENT_BLANK;
                        angular.element( '#warnOnEmptyComment' ).modal( 'show' );
                        setTimeout(function() {
                            self.ncscope.$apply();
                        });
                        this.validFail = true;
                        this.continueWithoutAssignTo = continueWithoutAssignTo;
                        return deferred.promise;
                    } else if ( this.ncType.mustEnterTaskResults == "P" ) {
                        this.warningMessage = this.vari[0].ENTER_TASK_CODE + " " + this.ncTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + this.ncTaskPlanGridData[i].taskSequence;
                        angular.element( '#warningMessNcTask' ).modal( 'show' );
                        setTimeout(function() {
                            self.ncscope.$apply();
                        });
                        this.validFail = true;
                        this.ncTaskPlanGridData[i].taskComplete = 'F';
                        this.ncTaskPlanGridData[i].isTaskCompleting = false;
                        return deferred.promise;
                    }
                }
            }
            if ( this.ncType.reqTaskActionDueDate == 'T' && this.ncTaskPlanGridData[i].assignTo && !this.ncTaskPlanGridData[i].dateActionDue && !skipDateActionDueValidation) {
                this.warningMessage = this.vari[0].DATE_ACTION_DUE_REQ + " " + this.ncTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + " " + this.ncTaskPlanGridData[i].taskSequence;
                angular.element( '#warningMessNcTask' ).modal( 'show' );
                setTimeout(function() {
                    self.ncscope.$apply();
                });
                this.validFail = true;
                if (this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T') {
                    this.ncTaskPlanGridData[i].taskComplete = 'F';
                    this.ncTaskPlanGridData[i].isTaskCompleting = false;
                }
                return deferred.promise;
            }
            if ( this.ncTaskPlanGridData[i].dateExtended && this.ncTaskPlanGridData[i].dateActionDue ) {
                let dateExtended = this.frmtDateToDate( angular.copy( this.ncTaskPlanGridData[i].dateExtended ) );
                let dateActionDue = this.frmtDateToDate( angular.copy( this.ncTaskPlanGridData[i].dateActionDue ) );
                if ( dateExtended < dateActionDue ) {
                    this.warningMessage = this.vari[0].DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE + " " + this.ncTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + " " + this.ncTaskPlanGridData[i].taskSequence;
                    angular.element( '#warningMessNcTask' ).modal( 'show' );
                    setTimeout(function() {
                        self.ncscope.$apply();
                    });
                    this.validFail = true;
                    return deferred.promise;
                }
            }
            /**Check if object is date type
                 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                * So we need to convert date yyyy/mm/dd string into date object then convert that date object into mm/dd/yyyy string.
                */
            this.ncTaskPlanGridData[i].dateExtended = this.ncTaskPlanGridData[i].dateExtended instanceof Date ? this.dateToFrmtDate( this.ncTaskPlanGridData[i].dateExtended ) : this.ncTaskPlanGridData[i].dateExtended ? this.dateToFrmtDate( new Date( this.ncTaskPlanGridData[i].dateExtended ) ) : null;
            this.ncTaskPlanGridData[i].dateActionDue = this.ncTaskPlanGridData[i].dateActionDue instanceof Date ? this.dateToFrmtDate( this.ncTaskPlanGridData[i].dateActionDue ) : this.ncTaskPlanGridData[i].dateActionDue ? this.dateToFrmtDate( new Date( this.ncTaskPlanGridData[i].dateActionDue ) ) : null;
        }
        let ncLettersList;
        let lineNumbers;
        if ( this.ncType.consolidateTaskPlan == 'T' ) {
            ncLettersList = null;
            lineNumbers = null;
        } else if ( this.ncType.applyTaskPlanToEntireNc == 'T' ) {
            if ( this.ncRecord.ncStatus == 'NEW' || this.ncRecord.ncStatus == 'WPD' || this.ncRecord.ncStatus == 'SPR' || ( this.ncType.activateDis == 'F' && ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' ) ) ) {
                ncLettersList = [ this.currentLetter, this.ncDomainData.nclines[0].ncLetter ],
                lineNumbers = [ this.lineNumber, 1 ];
            } else if ( this.ncRecord.ncStatus == 'WD' || ( this.ncType.activateDis == 'T' && ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' ) ) ) {
                ncLettersList = [ this.currentLetter, this.ncDomainData.nclinesD[0].ncLetter ];
                lineNumbers = [ this.lineNumber, this.ncDomainData.nclinesD[0].lineNumber ];
            }
        } else {
            ncLettersList = [ this.currentLetter ];
            lineNumbers = [ this.lineNumber ];
        }

        return saveAttachmentBars(this.taskPlanAttachmentBarSettings).then(() => {
            $log.info( 'saveTaskPlans' );
            let request = {
                "businessUnit":              this.userData.businessUnit,
                "ncsn":                      this.ncRecord.ncsn,
                "loginId":                   this.userData.loginId,
                "ncTaskPlans":               this.ncTaskPlanGridData,
                "ncStatus":                  this.ncRecord.ncStatus,
                "ncPwadmin":                 this.ncPwadmin,
                "letters":                   ncLettersList,
                "lineNumbers":               lineNumbers,
                "performActionBasedOnSetup": this.performActionBasedOnSetup
            };
            if ( cleanup ) {
                $log.info( 'cleanup' );
                super.saveAndCleanup( request, cleanup );
            } else {
                return this.ncTaskPlanService.saveNcTaskPlans( request, hideLoadPanel )
                    .then( data => {
                        $log.info( 'Received saveNcTaskPlans: ', data );
                        let message = data.message;
                        this.skipDateActionDueValidation = false;
                        if ( message && message != "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                            if ( message.indexOf( "exception" ) >= 0 ) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.vari[0][message];
                            }
                            angular.element( '#warningMessNcTask' ).modal( 'show' );
                        } else {
                            this.ncRecord = data.ncRecord;
                            this.ncDomainData.ncRecord = data.ncRecord;
                            this.domain.setNcData( this.ncDomainData );
                            this.updateWithNcRecord(this.ncRecord);
                            if ( this.ncRecord.ncStatus == 'CLS' ) {
                                this.recordIsViewOnly = true;
                                this.addDeleteDisable = true;
                                this.reSeqDisable = true;
                                super.setHeaderInfo( this.ncRecord, this.parentScope );
                            }
                            this.ncTaskPlanGridData = this.decideRowEditOrNot( data.ncTaskPlans );
                            this.resetRevisionFlag();
                            this.updateViews();
                            this.fillMemoText();
                            this.isRowUpdated = false;
                            if ( message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                                this.validationMessage = message;
                            }
                        }
                    } );
            }
        });
    }

    decideRowEditOrNot ( nctaskPlans ) {
        if ( this.ncPwadmin.allowTaskEditOutOfSeq == 'F' && nctaskPlans ) {
            this.sortTaskPlansBySequence( nctaskPlans );
            let priorTasksCompleted = true; //First task always will be editable
            for ( let i = 0; i < nctaskPlans.length; i++ ) {
                //Pwadmin parameter will take precedence over preventPriorTaskEditSeq parameter of task code
                if ( nctaskPlans[i].preventPriorTaskEditSeq == 'B' || ( nctaskPlans[i].preventPriorTaskEditSeq == 'D' && this.ncRecord.ncStatus == 'WD' ) || ( nctaskPlans[i].preventPriorTaskEditSeq == 'W' && this.ncRecord.ncStatus == 'WCL' ) ) {
                    if ( priorTasksCompleted ) {
                        nctaskPlans[i].isEditable = true;
                    } else {
                        nctaskPlans[i].isEditable = false;
                    }
                } else {
                    nctaskPlans[i].isEditable = true;
                }

                priorTasksCompleted = false; //Prepare for next iteration
                if ( nctaskPlans[i].taskPlanType.toLowerCase() == 'b' && nctaskPlans[i].taskComplete == 'T' && nctaskPlans[i].inspectComplete == 'T' ) {
                    priorTasksCompleted = true;
                } else if ( nctaskPlans[i].taskPlanType.toLowerCase() == 't' && nctaskPlans[i].taskComplete == 'T' ) {
                    priorTasksCompleted = true;
                } else if ( nctaskPlans[i].taskPlanType.toLowerCase() == 'i' && nctaskPlans[i].inspectComplete == 'T' ) {
                    priorTasksCompleted = true;
                }
            }
        }
        return nctaskPlans;
    }

    sortTaskPlansBySequence ( nctaskPlans ) {
        nctaskPlans.sort( function ( a, b ) {
            if ( a.taskSequence < b.taskSequence ) {
                return -1;
            }
            if ( a.taskSequence > b.taskSequence ) {
                return 1;
            }
            return 0;
        } );
    }

    // clickComplete() {
    //     let row = this.getSelectedRow();
    //     row.isTaskCompleting = !row.dateVerified? true : false;
    //     row.isTaskReopening = row.dateVerified? true : false;
    //     this.saveTaskPlans();
    // }

    isNulllOrEmpty ( obj ) {
        if ( obj == null || obj == 0 || !obj || obj.length == 0 ) {
            return true;
        } else {
            return false;
        }
    }

    resequence () {
        this.saveTaskPlans().then( () =>{
            let unSortedList = angular.copy( this.ncTaskPlanGridData );
            let sortedList = this.filter( 'orderBy' )( unSortedList, 'taskSequence' );
            for ( var i = 0; i < sortedList.length; i++ ) {
                sortedList[i].taskSequence = i + 1;
            }
            this.ncTaskPlanGridData = angular.copy( sortedList );
            this.saveTaskPlans();
        } );
    }

    updateTaskPlanText (scope) {
        if (!scope) {
            scope = this;
        }
        if (scope.domain.lockedNcsn != scope.ncRecord.ncsn) {
            scope.lockNc(scope.ncRecord.ncsn);
        }
        $log.info( 'updateTaskPlanText ' );
        let row = scope.getSelectedRow();
        if ( row != null ) {
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = angular.copy(scope.taskPlanText);
            if (this.bindValue && this.bindValue == "taskPlanText") {
                row.taskPlanText = angular.copy(this.textValue);
            }
        }
    }

    updateResultText (scope) {
        if (!scope) {
            scope = this;
        }
        if (scope.domain.lockedNcsn != scope.ncRecord.ncsn) {
            scope.lockNc(scope.ncRecord.ncsn);
        }
        $log.info( 'updateResultText ' );
        let row = scope.getSelectedRow();
        if ( row != null ) {
            row.isResultTextRevised = 'T';
            row.resultsText = angular.copy(scope.resultsText);
            if (this.bindValue && this.bindValue == "resultsText") {
                row.taskPlanText = angular.copy(this.textValue);
            }
        }
    }

    fillMemoText () {
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.taskPlanText = this.taskPlanText;
            row.resultsText = this.resultsText;
        }
    }

    resetRevisionFlag () {
        for ( var i = 0; this.ncTaskPlanGridData && i < this.ncTaskPlanGridData.length; i++ ) {
            this.ncTaskPlanGridData[i].isTaskPlanTextRevised = 'F';
            this.ncTaskPlanGridData[i].isResultTextRevised = 'F';
        }
    }

    saveTaskPlanAttachments ( attachmentGrp ) {
        let row = this.getSelectedRow();
        if (this.oldRow) {
            row = this.oldRow;
        }
        if ( row != null ) {
            if (attachmentGrp != row.attachGrpTaskPlan) {
                row.attachGrpTaskPlan = attachmentGrp;
                this.isRowUpdated = true;
                // this.saveTaskPlans( true ).then(() => {
                //     this.isRowUpdated = false;
                // });
            }
        }
    }

    saveResultAttachments ( attachmentGrp ) {
        let row = this.getSelectedRow();
        if (this.oldRow) {
            row = this.oldRow;
        }
        if ( row != null ) {
            if (attachmentGrp != row.attachGrpResult) {
                row.attachGrpResult = attachmentGrp;
                this.isRowUpdated = true;
                // this.saveTaskPlans( true ).then(() => {
                //     this.isRowUpdated = false;
                // });
            }
        }
    }

    getSelectedRow () {
        if ( getGridInstance( this.ncTaskPlanGridContainer ) ) {
            let rows = gridGetSelectedRowsDataAll( this.ncTaskPlanGridContainer );
            return rows[0];
        } else {
            return null;
        }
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
                    $( $clonedRowCells.get ( i ) ).width ( $( $originalRowCells.get ( i ) ).width() );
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
                draggingIndex = self.ncTaskPlanGridData.indexOf( draggingRowKey );
                targetIndex = self.ncTaskPlanGridData.indexOf( targetRowKey );
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.taskSequence;
                targetSequence = targetRowKey.taskSequence;
                var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                var moveTo = angular.copy( self.ncTaskPlanGridData[targetIndex] );
                for ( var dataIndex = 0; dataIndex < self.ncTaskPlanGridData.length; dataIndex++ ) {
                    if ( ( self.ncTaskPlanGridData[dataIndex].taskSequence > Math.min( targetSequence, draggingSequence ) ) && ( self.ncTaskPlanGridData[dataIndex].taskSequence < Math.max( targetSequence, draggingSequence ) ) ) {
                        self.ncTaskPlanGridData[dataIndex].taskSequence += draggingDirection;
                    }
                }
                self.ncTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
                self.ncTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
                $gridElement.dxDataGrid( "instance" ).refresh();
                $gridElement.dxDataGrid( "instance" ).repaint();
            }
        } );
    }

    applyEditCapabilities () {
        if ( this.ncRecord.ncStatus === 'WCA' ) {
            this.canCompleteReopen = false;
            this.canAddResultsComments = false;
            this.resultsAttachSettings.isViewOnly = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
        }
    }

    deleteTasks () {
        let dataGrid = getGridInstance( this.ncTaskPlanGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        for ( let dataIndex = 0; dataIndex < selectedRows.length; dataIndex++ ) {
            let selectedRowIndex = this.ncTaskPlanGridData.indexOf( selectedRows[dataIndex] );
            this.ncTaskPlanGridData.splice( selectedRowIndex, 1 );
        }
        for (let i = 0; i < this.ncTaskPlanGridData.length; i++) {
            this.ncTaskPlanGridData[i].taskSequence = i + 1;
        }
        this.saveTaskPlans( true );
    }

    insertTaskByNcTaskCodes () {
        $log.info( 'insertTask' );
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
        let dataGrid = getGridInstance( this.ncTaskCodesGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        // angular.element('#CategoryCodeSelect').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if ( row ) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for ( let dataIndex = 0; dataIndex < this.ncTaskPlanGridData.length; dataIndex++ ) {
                if ( ( this.ncTaskPlanGridData[dataIndex].taskSequence > lastSequence ) ) {
                    this.ncTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        let selectedRowsCopy = angular.copy(selectedRows);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTasksUsingTemplate () {
        $log.info( 'insertTask Template' );
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
        angular.element( '#taskPlanTemplateSelect' ).modal( 'hide' );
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
                "index":                   0,
                "assignTo":                selectedRows[i].assignTo ? selectedRows[i].assignTo : null,
                "attachGrpTaskPlan":       selectedRows[i].attachGrpTaskPlan,
                "attachGrpResult":         0,
                "businessUnit":            this.userData.businessUnit,
                "completedBy":             null,
                "dateActionDue":           null,
                "dateCompleted":           null,
                "dateExtended":            null,
                "dateInspected":           null,
                "dateModified":            null,
                "escsn":                   null,
                "extendedBy":              null,
                "inspectedBy":             null,
                "inspectComplete":         "F",
                "inspectCompleteBool":     false,
                "isResultTextRevised":     "F",
                "isTaskPlanTextRevised":   selectedRows[i].ncTaskCodeText ? "T" : "F",
                "lastEscLoginid":          null,
                "lineNumber":              this.lineNumber ? this.lineNumber : 1,
                "ncsn":                    this.ncRecord.ncsn,
                "ncLetter":                this.currentLetter ? this.currentLetter : 'A',
                "ncLetterOrd":             0,
                "nextEscDate":             null,
                "parentTpsn":              0,
                "predecessorId":           0,
                "resultMtsn":              0,
                "revision":                1,
                "skillLevel":              selectedRows[i].skillLevel,
                "taskCode":                selectedRows[i].taskCode,
                "taskComplete":            "F",
                "taskCompleteBool":        false,
                "taskDesc":                selectedRows[i].taskDesc,
                "taskId":                  1,
                "taskPlanMtsn":            0,
                "taskSequence":            ++lastSequence,
                "tpsn":                    0,
                "whoModified":             this.userData.loginId,
                "resultsText":             '',
                "taskPlanText":            selectedRows[i].ncTaskCodeText,
                "taskPlanType":            selectedRows[i].taskPlanType,
                "isEditable":              true,
                "preventPriorTaskEditSeq": selectedRows[i].preventPriorTaskEditSeq
            };
            this.ncTaskPlanGridData.push( taskObject );
        }
        this.saveTaskPlans( false );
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
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'NC';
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
                let ncTaskCodeTextReqDto = {
                    "moduleType":   "NC",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if ( ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0 ) {
                    let promise = self.ncTaskPlanService.getMemoText( ncTaskCodeTextReqDto )
                        .then( data => {
                            rowData.ncTaskCodeText = data.text;
                        } );
                    promiseList.push(promise);
                } else {
                    rowData.ncTaskCodeText = '';
                }
            }
        } );
        Promise.all( promiseList ).then( function () {
            self.insertTask( selectedRows, lastSequence );
        } );
    }

    openNcTaskCodeGrid () {
        this.ncTaskCodesGridData = this.ncDomainData.ncTaskCodeList;
        this.ncTaskCodesGridConfig = this.getNcTaskCodesGridConfig();
        angular.element( '#NcTaskCodeSelect' ).modal( 'show' );
    }

    getNcTaskCodesGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTaskPlanService.getNcTaskCodesGridColumns( this.vari[0] );
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.ncTaskCodesGridContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let ncTaskCodeRowData = e.component.getSelectedRowsData( 0 )[0];
                $log.info( 'onContentRead getNcTaskCodesGridConfig', ncTaskCodeRowData );
                this.ncTaskPlanCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let ncTaskCodeRowData = e.data;
                this.ncTaskPlanCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.loadNcTaskCodeMemoText( e );
        };
        return gridConfig;
    }

    loadNcTaskCodeMemoText ( e ) {
        var self = this;
        e.currentSelectedRowKeys.forEach( function ( rowData ) {
            let ncTaskCodeTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if ( ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0 ) {
                self.ncTaskPlanService.getMemoText( ncTaskCodeTextReqDto )
                    .then( data => {
                        // rowData.ncTaskCodeText = data.text;
                        self.ncTaskCodeText = data.text;
                    } );
            } else {
                self.ncTaskCodeText = '';
                // rowData.ncTaskCodeText = '';
            }
        } );
    }

    findLastSequenceNumber () {
        let sequences = [];
        for ( var i = 0; i < this.ncTaskPlanGridData.length; i++ ) {
            sequences.push( parseInt( this.ncTaskPlanGridData[i].taskSequence ) );
        }
        if ( sequences.length > 0 ) {
            return Math.max.apply( null, sequences );
        } else {
            return 0;
        }
    }

    openTaskPlanTemplatesGrid () {
        this.taskPlanTemplates = [];
        this.taskPlanTemplateLower = [];
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  this.currentDisp,
            "businessUnit": this.userData.businessUnit
        };
        this.taskPlanTemplates = this.ncTaskPlanService.getTaskPlanTemplate( request )
            .then( data => {
                $log.info( 'Received: taskPlanTemplates', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.taskPlanTemplates = data.taskPlanTemplates;
                }
            } );
        angular.element( '#taskPlanTemplateSelect' ).modal( 'show' );
    }

    getTaskPlanTemplateUpperGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTaskPlanService.getTaskPlanGridTemplateUpperColumns( this.vari[0] );
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = gridGetSelectedRowsDataAll( this.taskPlanTemplateUpperGridContainer );
                this.taskPlanTemplateLower = rows[0].ncTaskPlanTemplateLower;
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTaskPlanService.getTaskPlanGridTemplateLowerColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.taskPlanTemplateLowerGridContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let ncTaskCodeRowData = e.component.getSelectedRowsData( 0 )[0];
                $log.info( 'onContentRead Template', ncTaskCodeRowData );
                if ( ncTaskCodeRowData ) {
                    this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let ncTaskCodeRowData = e.data;
                this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged Template', e );
            this.loadNcTaskTemplateCodeMemoText( e );
        };

        return gridConfig;
    }

    loadNcTaskTemplateCodeMemoText ( e ) {
        var self = this;
        e.currentSelectedRowKeys.forEach( function ( rowData ) {
            let ncTaskTemplateCodeTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": self.userData.businessUnit
            };
            if ( ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0 ) {
                self.ncTaskPlanService.getMemoText( ncTaskTemplateCodeTextReqDto )
                    .then( data => {
                        rowData.ncTaskCodeText = data.text;
                        self.ncTaskTemplateCodeText = data.text;
                    } );
            } else {
                self.ncTaskTemplateCodeText = '';
                rowData.ncTaskCodeText = '';
            }
        } );
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                let isFromSfeIp = this.domain.previousState && this.domain.previousState.url == "/sfeipinspectresult";
                if (((!super.getGoingToState().includes("app.nonconformance") && !super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance"))
                        || super.getGoingToState().includes("app.nonconformance.nclist") || super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                    && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                    this.domain.stateToReturn = null;
                    this.domain.previousState = null;
                }
                if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if ( this.edited ) {
                        this.saveTaskPlans( true, false, true, true );
                    }
                }
                this.domain.lockedByOther = false;
                if (this.ncRecord) {
                    this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            }
            case "tip:download":
                if ( this.dispoTaskInsAttachSettings.viewingDoc || this.resultsAttachSettings.viewingDoc ) {
                    this.dispoTaskInsAttachSettings.viewingDoc = false;
                    this.resultsAttachSettings.viewingDoc = false;
                    doLogout = true;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    if ( this.edited ) {
                        this.saveTaskPlans( true, true );
                    }
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        this.zoomElement.isReadOnly = element == this.taskElemeent ? this.instructionReadOnly : this.resultReadOnly;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
    openLoginIdFindForm (rowIndex) {
        this.domain.findFormLoaded.loginId = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let datagrid = getGridInstance( this.ncTaskPlanGridContainer );
            let tpsn = datagrid.getKeyByRowIndex(rowIndex);
            this.gridKey = this.ncTaskPlanGridData.find(x => (x.tpsn == tpsn));
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK (rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.gridKey && rows && rows.length > 0) {
            this.gridKey.assignTo = rows[0].loginId;
        }
    }

    disableTextArea(isInstruction) {
        let canEditInstruction = !this.recordIsViewOnly && ( this.ncRecord.ncStatus != 'WCL' || ( this.ncPwadmin.allowEditKeyTaskData == 'F' && this.ncRecord.ncStatus == 'WCL' ));
        let isDisabled = ((isInstruction && !canEditInstruction) || this.recordIsViewOnly);
        this.dispoTaskInsAttachSettings.isViewOnly = !canEditInstruction;
        this.resultsAttachSettings.isViewOnly = this.recordIsViewOnly;
        let datagrid = getGridInstance( this.ncTaskPlanGridContainer );
        if (datagrid) {
            let keys = datagrid.getSelectedRowKeys();
            if (keys.length == 0) {
                isDisabled = true;
                this.dispoTaskInsAttachSettings.isViewOnly = true;
                this.resultsAttachSettings.isViewOnly = true;
            } else if (keys.length > 1) {
                isDisabled = true;
                this.dispoTaskInsAttachSettings.isViewOnly = true;
                this.resultsAttachSettings.isViewOnly = true;
            } else if (keys.length == 1) {
                //Skill Validation if user does not have skill always return true and lock text area.
                let clickedRow = datagrid.getSelectedRowsData().length == 1 ? datagrid.getSelectedRowsData()[0] : null;
                let hasSkillz = clickedRow && !clickedRow.skillLevel;
                if ( clickedRow && clickedRow.skillLevel ) {
                    if ( this.skillLevels.indexOf( clickedRow.skillLevel ) >= 0 ) {
                        hasSkillz = true;
                    }
                }
                if ( ( !hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL' ) || ( !hasSkillz && this.ncPwadmin.allowTaskPlanWoSkill == '0' ) ) {
                    this.dispoTaskInsAttachSettings.isViewOnly = true;
                    this.resultsAttachSettings.isViewOnly = true;
                    return true;
                }
                isDisabled = keys[0].taskComplete == "T" ? true : isDisabled;
                if (isInstruction) {
                    this.dispoTaskInsAttachSettings.isViewOnly = isDisabled;
                } else {
                    this.resultsAttachSettings.isViewOnly = isDisabled;
                }
            }
        } else {
            isDisabled = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
        }

        return isDisabled;
    }

    getEditorConfigForTaskPlan() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    this.edited = true;
                    self.updateTaskPlanText();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value":    'vm.taskPlanText',
            "readOnly": 'vm.instructionReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForResultText() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    this.edited = true;
                    self.updateResultText();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value":    'vm.resultsText',
            "readOnly": 'vm.resultReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForTaskCodeSelect() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.ncTaskCodeText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForTemplateSelect() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.ncTaskTemplateCodeText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openPersonApprovalGroupModal(rowIndex) {
        if (this.ncRecord.ncStatus != 'WCL' || this.ncPwadmin.allowEditKeyTaskData != 'T') {
            this.domain.findFormLoaded.loginId = true;
            let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getNcData().ncSupplier, this.domain.getNcData().siteCode, true, true, true);
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                let datagrid = getGridInstance( this.ncTaskPlanGridContainer );
                let tpsn = datagrid.getKeyByRowIndex(rowIndex);
                this.gridKey = this.ncTaskPlanGridData.find(x => (x.tpsn == tpsn));
                openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false, supplierRestObj);
            }, 0);
        }
    }

    approvalGroupFindFormGridClickOK(selectedRow) {
        angular.element('#findAssigneeModel').modal('hide');
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.gridKey.assignTo = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.gridKey.assignTo = selectedRow[0].loginId;
            }
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        }
    }

    drilldownAssignedTo(index) {
        let datagrid = getGridInstance(this.ncTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.assignTo, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }
}

export default NcTaskPlanController;
