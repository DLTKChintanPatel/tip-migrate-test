// LINT_TAG BF34F3DCDB3BB0F94DEB229BABE655D78CA564832A8CBC4EDDBB52209655FEA7
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, initGridStateStoring, getToolBarConfig } from '../../../grid/grid.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openDmTaskCodeFindForm } from '../../../common/dmTaskCodeFindForm/dmTaskCodeFindForm.controller';

class DmTaskPlanController extends dmProcessController {
    constructor ( dmTaskPlanService, dmProcessService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $location, $filter, $compile, $timeout, messageDialogBoxService, $http, notificationService ) {
        super('dmTaskPlan', dmProcessService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService);
        this.dmscope = $scope;
        this.fromState = $state.previousState.name;
        this.dmTaskPlanService = dmTaskPlanService;
        this.dmProcessService = dmProcessService;
        this.dmTaskPlanGridContainer = 'dmTaskPlanGridContainer';
        this.dmTaskCodesGridContainer = 'dmTaskCodesGridContainer';
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';
        this.dmTaskPlanGridGenericName = 'dmtaskplan';
        this.filter = $filter;
        this.parentScope = $scope.$parent.$parent.vm;
        this.canCompleteReopen = true;
        this.userData = this.dataService.getUser().getUserData();
        this.recordIsViewOnly = $stateParams.recordIsViewOnly != null ? $stateParams.recordIsViewOnly : true;//fromState Params
        this.gridCanEdit = !this.recordIsViewOnly;
        this.isRowUpdated = false;
        this.currentRowIsReadOnly = false;
        this.selectTask = false;
        this.addDeleteDisable = false;
        this.reSeqDisable = false;
        // this.canAddFollowupComments = true;
        this.currentLetter = $stateParams.currentLetter;
        this.lineNumber = $stateParams.lineNumber;
        this.dmRecordLocked = false;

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
            "ngChangeEvent": "updateTaskPlanText"
        };

        this.taskResultElement = {
            "id":            "taResult",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "resultsText",
            "ngChangeEvent": "updateResultText"
        };

        $scope.$on( 'tip:logout', () => {
            $log.info( "dmTaskPlan tip:logout" );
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
        this.dmData = this.domain.dmData;
        this.dmPwadmin = this.domain.getPwadmin();
        this.dmType = this.domain.dmType;
        this.domain.dmData.dmRecord = this.dmData.dmRecord;
        this.dmTaskPlanService.getDmTaskCodeList({
            "RStatus":      "A",
            "appliesToDM":  "T",
            "businessUnit": this.userData.businessUnit
        }).then(data => {
            this.dmTaskCodeList = data.dmTaskCodeList;
        });
        if (this.domain.dmData.dmRecord) {
            if (!this.gridCanEdit || this.domain.dmData.dmRecord.dmStatus == 'REL' || this.dmPwadmin.allowTaskPlanSequence == "F" || this.domain.screenViewOnly) {
                this.addDeleteDisable = true;
            }
            if (this.dmPwadmin.allowTaskPlanSequence == "F") {
                this.reSeqDisable = true;
            }
            this.dmTaskPlanGridConfig = this.getTaskPlanGridConfig(this);
            this.initAttachmentBars();
            this.loadTaskPlanGrid();
            this.applyEditCapabilities();
            if (this.domain.dmData.dmRecord.dmsn && this.gridCanEdit) {
                if (this.gridCanEdit) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessDmTask').modal('show');
                            } else if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                angular.element('#warningMessDmTask').modal('show');
                                this.gridCanEdit = false;
                                this.recordIsViewOnly = true;
                                this.addDeleteDisable = true;
                                this.reSeqDisable = true;
                            } else {
                                // super.lockDm(this.domain.dmData.dmRecord.dmsn);
                                if (this.notificationService) {
                                    this.notificationService.subscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
            }
        }
    }

    initAttachmentBars () {
        this.dispoTaskInsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.taskResultsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.dmTaskPlanCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.dmTaskTemplateCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.dispoTaskInsAttachSettings );
        this.setupAttachBars( this.taskResultsAttachSettings );
        this.setupAttachBars( this.dmTaskPlanCodeAttachSettings );
        this.setupAttachBars( this.dmTaskTemplateCodeAttachSettings );
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) {
        setTimeout(() => {
            this.addDeleteDisable = true;
            this.gridCanEdit = false;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.taskResultsAttachSettings.isViewOnly = true;
        });
    }

    getTaskPlanGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmTaskPlanService.getTaskPlanGridColumns( this.vari[0], self);
        gridConfig.editing = {
            "mode": 'cell'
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
        gridConfig.onCellClick = ( clickedCell ) =>{
            $log.info( 'onCellClick ', clickedCell );
            if ( clickedCell.columnIndex != 0 ) { //Exclude multi select checkbox
                clickedCell.component.selectRows( clickedCell.key, false );
                this.selectTask = true;
            }

            if (clickedCell.rowType == 'data' && clickedCell.column.dataField == 'assignTo') {
                clickedCell.component.columnOption("assignTo", "allowEditing", clickedCell.data.header == 'F');
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            var self1 = self;
            $.each(columns, function (index, col) {
                if (self1.dmType.consolidateTaskPlan == 'T') {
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
                if (col.dataField === 'taskCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.taskCode) {
                            container.append(`${options.data.taskCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDmTaskCodeFindForm(${options.rowIndex})"></i>`)(self.dmscope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.taskCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value.toUpperCase());
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                        style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = ""vm.openDmTaskCodeFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.dmscope));
                    };
                }
                if (col.dataField === 'assignTo') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.assignTo) {
                            container.append(`${options.data.assignTo} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self1.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})"></i>`)(self1.dmscope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.assignTo,
                                "maxLength":      8,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click="vm.openPersonApprovalGroupModal(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.dmscope));
                    };
                }
            });
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( this.dmTaskPlanGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                // this.dmRowData = e.component.getSelectedRowsData(0)[0];
            }
            // e.component.selectRowsByIndexes(0);
            this.updateViews();
            //if ( this.dmPwadmin.allowTaskPlanSequence == "T" ) {
            this.initDragging( e.element, this );
            //}
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows( e.key, true );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );

            if ( e.currentDeselectedRowKeys[0] ) {
                if ( e.currentDeselectedRowKeys[0].isTaskResultTextRevised == "T" || e.currentDeselectedRowKeys[0].isTaskPlanTextRevised == "T" ) {
                    this.saveTaskPlans( true );
                }
            }

            this.updateViews();
            let clickedRow = e.selectedRowsData[0];
            // let hasSkillz = clickedRow && !clickedRow.skillLevel;
            // if ( clickedRow && clickedRow.skillLevel ) {
            //     if ( this.skillLevels.indexOf( clickedRow.skillLevel ) >= 0 ) {
            //         hasSkillz = true;
            //     }
            // }
            // if ( hasSkillz && this.dmPwadmin.allowTaskPlanWoSkill == '2' ) {
            //     $log.info( 'user has appropriate skill level' );
            // } else if ( ( !hasSkillz && this.dmPwadmin.allowTaskPlanWoSkill == '1' && this.domain.dmData.dmRecord.dmStatus == 'WR' ) || ( !hasSkillz && this.dmPwadmin.allowTaskPlanWoSkill == '0' ) ) {
            //     if ( this.selectTask ) { //mob 4/5/16 # 32249: Only show the message on row select in the grid and not during initial page load (constructor).
            //         // $log.info('user does not have appropriate skill level', [clickedRow.skillLevel, this.skillLevels]);
            //         this.warningMessage = `This ${clickedRow.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`;
            //         angular.element( '#warningMessDmTask' ).modal( 'show' );
            //     }
            // }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
            gridSaveEditData( this.dmTaskPlanGridContainer );
            this.saveTaskPlans( true );
        };
        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
            let dataGrid = getGridInstance( this.dmTaskPlanGridContainer );
            dataGrid.saveEditData().then( () => {
                this.saveTaskPlans( true );
            } );
            super.lockDm(this.domain.dmData.dmRecord.dmsn);
            // this.isRowUpdated = true;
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

                this.dmTaskPlanService.validateAssignToDataForDm( params ).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.vari[0][data.message] || this.vari[0].ENTER_VALID_LOGINID;
                            angular.element( '#warningMessDmTask' ).modal( 'show' );
                            d.reject();
                        }
                    } else {
                        d.resolve();
                        e.key.assignTo = e.newData.assignTo;
                    }
                } );
            } else {
                d.resolve();
            }

            // if(this.dmType.reqTaskActionDueDate == 'T'){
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
        };
        gridConfig.onEditingStart = ( e ) =>{
            $log.info( 'onEditingStart', e );
            // let currentRow = gridGetRowIndexByKey(this.dmTaskPlanGridContainer, e.key);
            // if(this.selectedRowIndex !== currentRow){
            // gridSelectRows(this.dmTaskPlanGridContainer, e.key, false);
            // }
            //e.cancel = true;
            let editAccess = true;
            let clickedRow = e.data;
            // let hasSkillz = clickedRow && !clickedRow.skillLevel;
            // if ( clickedRow && clickedRow.skillLevel ) {
            //     if ( this.skillLevels.indexOf( clickedRow.skillLevel ) >= 0 ) {
            //         hasSkillz = true;
            //     }
            // }
            // if ( this.dmPwadmin.allowTaskPlanWoSkill == '2' ) {
            //     $log.info( 'user has appropriate skill level' );
            // } else if ( ( !hasSkillz && this.dmPwadmin.allowTaskPlanWoSkill == '1' && this.domain.dmData.dmRecord.dmStatus == 'WR' ) || ( !hasSkillz && this.dmPwadmin.allowTaskPlanWoSkill == '0' ) ) {
            //     editAccess = false;
            // }

            let isEditable = true;
            if ( e.data.isEditable == false ) {
                isEditable = false;
            }

            // if ( editAccess ) {
            //     if ( ( this.domain.dmData.dmRecord.dmStatus == 'WA' || this.domain.dmData.dmRecord.dmStatus == 'WR' ) && !this.recordIsViewOnly && isEditable ) {
            //         if ( e.column.dataField === 'inspectComplete' && e.data.inspectCompleteIsEditable ) {
            //             $log.info( ' Before inspectComplete', e.data.inspectComplete );
            //             if ( this.dmPwadmin.allowMarkInspectComplete == 'F' && this.dmPwadmin.allowRemoveTaskComplete == 'F' ) {
            //                 e.cancel = true;
            //             } else if ( this.dmPwadmin.allowMarkInspectComplete == 'T' && this.dmPwadmin.allowRemoveTaskComplete == 'T' ) {
            //                 if ( ( this.dmType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.dmType.restrictTaskComplete == 'F' ) {
            //                     e.cancel = false;
            //                 } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
            //                     e.cancel = true;
            //                 }
            //             } else if ( this.dmPwadmin.allowMarkInspectComplete == 'T' && this.dmPwadmin.allowRemoveTaskComplete == 'F' ) {
            //                 if ( e.data.inspectComplete == false || e.data.inspectComplete == 'F' ) {
            //                     if ( ( this.dmType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.dmType.restrictTaskComplete == 'F' ) {
            //                         e.cancel = false;
            //                     } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
            //                         e.cancel = true;
            //                     }
            //                 } else {
            //                     e.cancel = true;
            //                 }
            //             } else if ( this.dmPwadmin.allowMarkInspectComplete == 'F' && this.dmPwadmin.allowRemoveTaskComplete == 'T' ) {
            //                 if ( e.data.inspectComplete == true || e.data.inspectComplete == 'T' ) {
            //                     if ( ( this.dmType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) == this.userData.loginId || !e.data.assignTo ) ) || this.dmType.restrictTaskComplete == 'F' ) {
            //                         e.cancel = false;
            //                     } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
            //                         e.cancel = true;
            //                     }
            //                 } else {
            //                     e.cancel = true;
            //                 }
            //             }

            //             $log.info( 'inspectComplete', e.data.inspectComplete );
            //         } else if ( e.column.dataField === 'taskComplete' && e.data.taskCompleteIsEditable ) {
            //             $log.info( ' Before taskComplete', e.data.taskComplete );
            //             if ( this.dmPwadmin.allowMarkTaskComplete == 'F' && this.dmPwadmin.allowRemoveTaskComplete == 'F' ) {
            //                 e.cancel = true;
            //             } else if ( this.dmPwadmin.allowMarkTaskComplete == 'T' && this.dmPwadmin.allowRemoveTaskComplete == 'T' ) {
            //                 if ( ( this.dmType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.dmType.restrictTaskComplete == 'F' ) {
            //                     e.cancel = false;
            //                 } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
            //                     e.cancel = true;
            //                 }
            //             } else if ( this.dmPwadmin.allowMarkTaskComplete == 'T' && this.dmPwadmin.allowRemoveTaskComplete == 'F' ) {
            //                 if ( e.data.taskComplete == false || e.data.taskComplete == 'F' ) {
            //                     if ( ( this.dmType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.dmType.restrictTaskComplete == 'F' ) {
            //                         e.cancel = false;
            //                     } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
            //                         e.cancel = true;
            //                     }
            //                 } else {
            //                     e.cancel = true;
            //                 }
            //             } else if ( this.dmPwadmin.allowMarkTaskComplete == 'F' && this.dmPwadmin.allowRemoveTaskComplete == 'T' ) {
            //                 if ( e.data.taskComplete == true || e.data.taskComplete == 'T' ) {
            //                     if ( ( this.dmType.restrictTaskComplete == 'T' && ( this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) || !e.data.assignTo ) ) || this.dmType.restrictTaskComplete == 'F' ) {
            //                         e.cancel = false;
            //                     } else if ( !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, e.data.assignTo, this.enums.MODULE_NAME.NC ) && e.data.assignTo ) {
            //                         e.cancel = true;
            //                     }
            //                 } else {
            //                     e.cancel = true;
            //                 }
            //             }
            //             $log.info( 'taskComplete', e.data.taskComplete );
            //         } else if ( e.column.dataField === 'ncLetter' && this.dmType.consolidateTaskPlan == 'T' && ( this.domain.dmData.dmRecord.dmStatus != 'WR' || ( this.dmPwadmin.allowEditKeyTaskData == 'T' && this.domain.dmData.dmRecord.dmStatus == 'WR' ) ) ) {
            //             e.cancel = false;
            //         } else if ( e.column.dataField === 'dateActionDue' || e.column.dataField === 'dateExtended' && ( this.domain.dmData.dmRecord.dmStatus != 'WR' || ( this.dmPwadmin.allowEditKeyTaskData == 'T' && this.domain.dmData.dmRecord.dmStatus == 'WR' ) ) ) {
            //             e.cancel = false;
            //         } else if ( e.column.dataField === 'assignTo' && ( this.domain.dmData.dmRecord.dmStatus != 'WR' || ( this.dmPwadmin.allowEditKeyTaskData == 'T' && this.domain.dmData.dmRecord.dmStatus == 'WR' ) ) ) {
            //             e.cancel = false;
            //         }
            //         else if (( this.domain.dmData.dmRecord.dmStatus != 'WR' || ( self.dmPwadmin.allowEditDescTaskPlanTemp == 'T' ))) {
            //             e.cancel = false;
            //         }
            //     }
            // }
        };
        gridConfig.onCellPrepared = ( e ) =>{
            if ( e.rowType == "data" ) {
                // if ( e.column.dataField === 'inspectComplete' ) {
                //     if ( e.data.taskPlanType.toLowerCase() == "i" || e.data.taskPlanType.toLowerCase() == "b" ) {
                //         if ( e.data.inspectCompleteIsEditable ) {
                //             e.cellElement.addClass( 'ge-blue-background' );
                //         }
                //     } else {
                //         e.cellElement.empty();
                //     }
                // }
                // if ( e.column.dataField === 'taskComplete' ) {
                //     if ( e.data.taskPlanType.toLowerCase() == "t" || e.data.taskPlanType.toLowerCase() == "b" ) {
                //         if ( e.data.taskCompleteIsEditable ) {
                //             e.cellElement.addClass( 'ge-blue-background' );
                //         }
                //     } else {
                //         e.cellElement.empty();
                //     }
                // }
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
        gridConfig.stateStoring = initGridStateStoring(self, self.dmTaskPlanGridContainer, self.dmTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dmTaskPlanGridContainer, self.dmTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    loadTaskPlanGrid () {
        if (!this.domain.dmData || !this.domain.dmData.dmRecord) {
            return;
        }
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit,
            "loginId":            this.userData.loginId,
            "sn":                 this.domain.dmData.dmRecord.dmsn,
            "moduleType":         'DM'
        };
        this.dmTaskPlanGridData = this.dmTaskPlanService.getGTaskPlanGridData( params )
            .then( data => {
                $log.info( 'Received: ', data );
                let message = data.message;
                if ( message && messageType === 'ERROR' ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#warningMessDmTask' ).modal( 'show' );
                } else {
                    // convert to Boolean from String
                    this.dmTaskPlanGridData = this.decideRowEditOrNot( data.taskPlanData );
                    this.skillLevels = data.skillLevels;
                    this.store = new DevExpress.data.ArrayStore( {
                        "key":  'taskSequence',
                        "data": this.dmTaskPlanGridData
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
            this.taskResultsAttachSettings.attachmentGrp = row.attachGrpTaskResult;
            this.selectedRowIndex = gridGetRowIndexByKey( this.dmTaskPlanGridContainer, row );
        }
        if ( this.isNulllOrEmpty( this.dmTaskPlanGridData ) ) {
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.taskResultsAttachSettings.isViewOnly = true;
        }
    }

    saveAndNavBack ( continueWithoutResultComment ) {
        if (!this.domain.dmData || !this.domain.dmData.dmRecord) {
            this.$state.go( this.fromState );
        }
        let dataGrid = getGridInstance( this.dmTaskPlanGridContainer );
        dataGrid.saveEditData().then( () => {
            this.saveTaskPlans( false, false, continueWithoutResultComment, true ).then( () => {
                if ( this.validFail == false ) {
                    if ( this.domain.dmData.dmRecord.dmStatus == 'REL' ) {
                        let request = {
                            "dmsn":         rowData.dmsn,
                            "rowBu":        rowData.businessUnit,
                            "businessUnit": self.userData.businessUnit,
                        };
                        this.dataService.getDmRecord(request)
                            .then(data => {
                                if (!data.data.message || data.data.messageType === 'INFO') {
                                    self.domain.setDmData(data.data);
                                    // this.updateWithDmRecord(result.dmRecord);;
                                    super.navigateToPage('dmrelease');
                                }
                            });
                    } else {
                        angular.element( '#warningMessDmTask' ).modal( 'hide' );
                        this.$state.go( this.fromState );
                    }
                }
            } );
        } );
    }

    cancelAndNavBack () {
        angular.element( '#warningMessDmTask' ).modal( 'hide' );
        this.$state.go( this.fromState );
    }

    getEditorConfigTPTextConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTaskPlanText();
                }
            });
        };
        editorConfig.readOnly = 'vm.disableTextArea()';
        editorConfig.bindingOptions = {
            "value":    'vm.taskPlanText',
            "readOnly": 'vm.disableTextArea()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigTCTextConfig() {
        //let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        /*editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTaskPlanText();
                }
            });
        };*/
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.dmTaskCodeText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigTPRTextConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateResultText();
                }
            });
        };
        editorConfig.readOnly = 'vm.disableTextArea()';
        editorConfig.bindingOptions = {
            "value":    'vm.resultsText',
            "readOnly": 'vm.disableTextArea()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateMemoText ( rowData ) {
        let taskPlanTextReqDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.taskPlanMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0 ) {
            this.dmTaskPlanService.getMemoText( taskPlanTextReqDto )
                .then( data => {
                    this.taskPlanText = data.text;
                } );
        } else {
            this.taskPlanText = '';
        }

        let resultTextReqDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.taskResultMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0 ) {
            this.dmTaskPlanService.getMemoText( resultTextReqDto )
                .then( data => {
                    this.resultsText = data.text;
                } );
        } else {
            this.resultsText = '';
        }

        // let row = this.getSelectedRow();
        // if(row != null){
        //     row.isTaskPlanTextRevised = 'F';
        //     row.isResultTextRevised = 'F';
        //     // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
        //     // this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
    }

    saveTaskPlans ( hideLoadPanel, cleanup, continueWithoutResultComment, doNavBack ) {
        this.validFail = false;
        this.doNavBack = doNavBack ? true : false;

        if (!this.domain.dmData || !this.domain.dmData.dmRecord) {
            return this.validFail;
        }
        for ( let i = 0;i < this.dmTaskPlanGridData.length;i++ ) {
            // if ( !continueWithoutResultComment && ( this.isNulllOrEmpty( this.dmTaskPlanGridData[i].taskResultMtsn ) && this.isNulllOrEmpty( this.dmTaskPlanGridData[i].resultsText ) ) && this.dmType.mustEnterTaskResults != "N" ) {
            //     if ( ( this.dmTaskPlanGridData[i].inspectComplete == true || this.dmTaskPlanGridData[i].inspectComplete == 'T' ) || ( this.dmTaskPlanGridData[i].taskComplete == true || this.dmTaskPlanGridData[i].taskComplete == 'T' ) ) {
            //         if ( this.dmType.mustEnterTaskResults == "M" && !continueWithoutResultComment ) {
            //             this.warningMessage = this.vari[0].RESULT_COMMENT_BLANK;
            //             angular.element( '#warnOnEmptyComment' ).modal( 'show' );
            //             this.validFail = true;
            //             return;
            //         } else if ( this.dmType.mustEnterTaskResults == "P" ) {
            //             this.warningMessage = this.vari[0].ENTER_TASK_CODE + " " + this.dmTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + this.dmTaskPlanGridData[i].taskSequence;
            //             angular.element( '#warningMessDmTask' ).modal( 'show' );
            //             this.validFail = true;
            //             return;
            //         }
            //     }
            // }
            // if ( this.dmType.reqTaskActionDueDate == 'T' && this.dmTaskPlanGridData[i].assignTo && !this.dmTaskPlanGridData[i].dateActionDue ) {
            //     this.warningMessage = this.vari[0].DATE_ACTION_DUE_REQ + " " + this.dmTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + " " + this.dmTaskPlanGridData[i].taskSequence;
            //     angular.element( '#warningMessDmTask' ).modal( 'show' );
            //     this.validFail = true;
            //     return this.validFail;
            // }
            // if ( this.dmTaskPlanGridData[i].dateExtended && this.dmTaskPlanGridData[i].dateActionDue ) {
            //     let dateExtended = this.frmtDateToDate( angular.copy( this.dmTaskPlanGridData[i].dateExtended ) );
            //     let dateActionDue = this.frmtDateToDate( angular.copy( this.dmTaskPlanGridData[i].dateActionDue ) );
            //     if ( dateExtended < dateActionDue ) {
            //         this.warningMessage = this.vari[0].DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE + " " + this.dmTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + " " + this.dmTaskPlanGridData[i].taskSequence;
            //         angular.element( '#warningMessDmTask' ).modal( 'show' );
            //         this.validFail = true;
            //         return this.validFail;
            //     }
            // }
            /**Check if object is date type
                 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                * So we need to convert date yyyy/mm/dd string into date object then convert that date object into mm/dd/yyyy string.
                */
            // this.dmTaskPlanGridData[i].dateExtended = this.dmTaskPlanGridData[i].dateExtended instanceof Date ? this.dateToFrmtDate( this.dmTaskPlanGridData[i].dateExtended ) : this.dmTaskPlanGridData[i].dateExtended ? this.dateToFrmtDate( new Date( this.dmTaskPlanGridData[i].dateExtended ) ) : null;
            // this.dmTaskPlanGridData[i].dateActionDue = this.dmTaskPlanGridData[i].dateActionDue instanceof Date ? this.dateToFrmtDate( this.dmTaskPlanGridData[i].dateActionDue ) : this.dmTaskPlanGridData[i].dateActionDue ? this.dateToFrmtDate( new Date( this.dmTaskPlanGridData[i].dateActionDue ) ) : null;
        }
        // let dmLettersList;
        // let lineNumbers;
        // if ( this.dmType.consolidateTaskPlan == 'T' ) {
        //     dmLettersList = null;
        //     lineNumbers = null;
        // } else if ( this.dmType.applyTaskPlanToEntireDm == 'T' ) {
        //     if ( this.domain.dmData.dmRecord.dmStatus == 'NEW' || this.domain.dmData.dmRecord.dmStatus == 'WPD' || this.domain.dmData.dmRecord.dmStatus == 'SPR' || ( this.dmType.activateDis == 'F' && ( this.domain.dmData.dmRecord.dmStatus == 'WR' || this.domain.dmData.dmRecord.dmStatus == 'REL' ) ) ) {
        //         dmLettersList = [ this.currentLetter, this.dmData.dmlines[0].dmLetter ],
        //         lineNumbers = [ this.lineNumber, 1 ];
        //     } else if ( this.domain.dmData.dmRecord.dmStatus == 'WD' || ( this.dmType.activateDis == 'T' && ( this.domain.dmData.dmRecord.dmStatus == 'WR' || this.domain.dmData.dmRecord.dmStatus == 'REL' ) ) ) {
        //         dmLettersList = [ this.currentLetter, this.dmData.dmlinesD[0].dmLetter ];
        //         lineNumbers = [ this.lineNumber, this.dmData.dmlinesD[0].lineNumber ];
        //     }
        // } else {
        //     dmLettersList = [ this.currentLetter ];
        //     lineNumbers = [ this.lineNumber ];
        // }

        $log.info( 'saveTaskPlans' );
        this.dmTaskPlanGridData.forEach(row => {
            row.dateActionDue = this.dateToFrmtDateDetailed(row.dateActionDue);
            row.dateExtended = this.dateToFrmtDateDetailed(row.dateExtended);
        });
        let request = {
            "businessUnit": this.userData.businessUnit,
            "sn":           this.domain.dmData.dmRecord.dmsn,
            "moduleType":   'DM',
            "loginId":      this.userData.loginId,
            "gTaskPlans":   this.dmTaskPlanGridData,
        };
        if ( cleanup ) {
            $log.info( 'cleanup' );
            super.saveAndCleanup( request, cleanup );
        } else {
            return this.dmTaskPlanService.saveGTaskPlans( request, hideLoadPanel )
                .then( data => {
                    $log.info( 'Received saveDmTaskPlans: ', data );
                    let message = data.message;
                    if ( message ) {
                        if ( message.indexOf( "exception" ) >= 0 ) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element( '#warningMessDmTask' ).modal( 'show' );
                    } else {
                        if ( this.domain.dmData.dmRecord.dmStatus == 'REL' ) {
                            this.recordIsViewOnly = true;
                            this.addDeleteDisable = true;
                            this.reSeqDisable = true;
                        }
                        this.dmTaskPlanGridData = this.decideRowEditOrNot( data.gtaskPlans );
                        this.resetRevisionFlag();
                        this.updateViews();
                        this.fillMemoText();
                    }
                } );
        }
    }

    decideRowEditOrNot ( dmTaskPlans ) {
        if ( this.dmPwadmin.allowTaskEditOutOfSeq == 'F' && dmTaskPlans ) {
            this.sortTaskPlansBySequence( dmTaskPlans );
            let priorTasksCompleted = true; //First task always will be editable
            for ( let i = 0; i < dmTaskPlans.length; i++ ) {
                //Pwadmin parameter will take precedence over preventPriorTaskEditSeq parameter of task code
                if ( dmTaskPlans[i].preventPriorTaskEditSeq == 'B' || ( dmTaskPlans[i].preventPriorTaskEditSeq == 'D' && this.domain.dmData.dmRecord.dmStatus == 'WD' ) || ( dmTaskPlans[i].preventPriorTaskEditSeq == 'W' && this.domain.dmData.dmRecord.dmStatus == 'WR' ) ) {
                    if ( priorTasksCompleted ) {
                        dmTaskPlans[i].isEditable = true;
                    } else {
                        dmTaskPlans[i].isEditable = false;
                    }
                } else {
                    dmTaskPlans[i].isEditable = true;
                }

                priorTasksCompleted = false; //Prepare for next iteration
                if ( dmTaskPlans[i].taskPlanType.toLowerCase() == 'b' && dmTaskPlans[i].taskComplete == 'T' && dmTaskPlans[i].inspectComplete == 'T' ) {
                    priorTasksCompleted = true;
                } else if ( dmTaskPlans[i].taskPlanType.toLowerCase() == 't' && dmTaskPlans[i].taskComplete == 'T' ) {
                    priorTasksCompleted = true;
                } else if ( dmTaskPlans[i].taskPlanType.toLowerCase() == 'i' && dmTaskPlans[i].inspectComplete == 'T' ) {
                    priorTasksCompleted = true;
                }
            }
        }
        return dmTaskPlans;
    }

    sortTaskPlansBySequence ( dmTaskPlans ) {
        dmTaskPlans.sort( function ( a, b ) {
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
            let unSortedList = angular.copy( this.dmTaskPlanGridData );
            let sortedList = this.filter( 'orderBy' )( unSortedList, 'taskSequence' );
            for ( var i = 0; i < sortedList.length; i++ ) {
                sortedList[i].taskSequence = i + 1;
            }
            this.dmTaskPlanGridData = angular.copy( sortedList );
            this.saveTaskPlans();
        } );
    }

    /*dateToString () {
        /**Convert date object to string before saving /
        for ( var i = 0; i < this.dmTaskPlanGridData.length; i++ ) {
        }
    }*/

    updateTaskPlanText () {
        if (!this.dmRecordLocked) {
            super.lockDm(this.domain.dmData.dmRecord.dmsn);
            this.dmRecordLocked = true;
        }
        $log.info( 'updateTaskPlanText ' );
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = angular.copy(this.taskPlanText);
        }
    }

    updateResultText () {
        if (!this.dmRecordLocked) {
            super.lockDm(this.domain.dmData.dmRecord.dmsn);
            this.dmRecordLocked = true;
        }
        $log.info( 'updateResultText ' );
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.isTaskResultTextRevised = 'T';
            row.resultsText = angular.copy(this.resultsText);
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
        for ( var i = 0; this.dmTaskPlanGridData && i < this.dmTaskPlanGridData.length; i++ ) {
            this.dmTaskPlanGridData[i].isTaskPlanTextRevised = 'F';
            this.dmTaskPlanGridData[i].isTaskResultTextRevised = 'F';
        }
    }

    saveTaskPlanAttachments ( attachmentGrp ) {
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.attachGrpTaskPlan = attachmentGrp;
            this.isRowUpdated = true;
            this.saveTaskPlans( true );
            this.isRowUpdated = false;
        }
    }

    saveResultAttachments ( attachmentGrp ) {
        let row = this.getSelectedRow();
        if ( row != null ) {
            row.attachGrpTaskResult = attachmentGrp;
            this.isRowUpdated = true;
            this.saveTaskPlans( true );
            this.isRowUpdated = false;
        }
    }

    getSelectedRow () {
        if ( getGridInstance( this.dmTaskPlanGridContainer ) ) {
            let rows = gridGetSelectedRowsDataAll( this.dmTaskPlanGridContainer );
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
                draggingIndex = self.dmTaskPlanGridData.indexOf( draggingRowKey );
                targetIndex = self.dmTaskPlanGridData.indexOf( targetRowKey );
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.taskSequence;
                targetSequence = targetRowKey.taskSequence;
                var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                var moveTo = angular.copy( self.dmTaskPlanGridData[targetIndex] );
                for ( var dataIndex = 0; dataIndex < self.dmTaskPlanGridData.length; dataIndex++ ) {
                    if ( ( self.dmTaskPlanGridData[dataIndex].taskSequence > Math.min( targetSequence, draggingSequence ) ) && ( self.dmTaskPlanGridData[dataIndex].taskSequence < Math.max( targetSequence, draggingSequence ) ) ) {
                        self.dmTaskPlanGridData[dataIndex].taskSequence += draggingDirection;
                    }
                }
                self.dmTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
                self.dmTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
                $gridElement.dxDataGrid( "instance" ).refresh();
                $gridElement.dxDataGrid( "instance" ).repaint();
            }
        } );
    }

    applyEditCapabilities () {
        // if ( this.domain.dmData.dmRecord.dmStatus === 'WCA' ) {
        //     this.canCompleteReopen = false;
        //     this.canAddResultsComments = false;
        //     this.taskResultsAttachSettings.isViewOnly = true;
        //     this.dispoTaskInsAttachSettings.isViewOnly = true;
        // }
    }

    deleteTasks () {
        let dataGrid = getGridInstance( this.dmTaskPlanGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        for ( let dataIndex = 0; dataIndex < selectedRows.length; dataIndex++ ) {
            let selectedRowIndex = this.dmTaskPlanGridData.indexOf( selectedRows[dataIndex] );
            this.dmTaskPlanGridData.splice( selectedRowIndex, 1 );
        }
        this.saveTaskPlans( true );
    }

    completeOrReopenTasks () {
        if (!this.domain.dmData || !this.domain.dmData.dmRecord ||  !this.dmTaskPlanGridContainer) {
            return false;
        }
        let dataGrid = getGridInstance( this.dmTaskPlanGridContainer );
        if (dataGrid) {
            let selectedRows = dataGrid.getSelectedRowsData( 0 );
            let selectedRowsCopy = angular.copy(selectedRows);

            if (selectedRowsCopy.length > 0) {
                let request = {
                    "businessUnit": this.userData.businessUnit,
                    "sn":           this.domain.dmData.dmRecord.dmsn,
                    "moduleType":   'DM',
                    "loginId":      this.userData.loginId,
                    "gTaskPlans":   selectedRowsCopy
                };

                return this.dmTaskPlanService.completeOrReopenTasks( request )
                    .then( data => {
                        let message = data.message;
                        if ( message ) {
                            if ( message.indexOf( "exception" ) >= 0 ) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.vari[0][message];
                            }
                            angular.element( '#warningMessDmTask' ).modal( 'show' );
                        } else {
                            if ( this.domain.dmData.dmRecord.dmStatus == 'REL' ) {
                                this.recordIsViewOnly = true;
                                this.addDeleteDisable = true;
                                this.reSeqDisable = true;
                            }
                            this.dmTaskPlanGridData = this.decideRowEditOrNot( data.gtaskPlans );
                            this.resetRevisionFlag();
                            this.updateViews();
                            this.fillMemoText();
                        }
                    } );
            }
        }
    }

    insertTaskByDmTaskCodes () {
        $log.info( 'insertTask' );
        super.lockDm(this.domain.dmData.dmRecord.dmsn);
        let dataGrid = getGridInstance( this.dmTaskCodesGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        // angular.element('#CategoryCodeSelect').modal('hide');
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if ( row ) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for ( let dataIndex = 0; dataIndex < this.dmTaskPlanGridData.length; dataIndex++ ) {
                if ( ( this.dmTaskPlanGridData[dataIndex].taskSequence > lastSequence ) ) {
                    this.dmTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        let selectedRowsCopy = angular.copy(selectedRows);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTasksUsingTemplate () {
        $log.info( 'insertTask Template' );
        super.lockDm(this.domain.dmData.dmRecord.dmsn);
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
                "assignTo":                null,
                "attachGrpTaskPlan":       selectedRows[i].attachGrpTaskPlan,
                //"attachGrpResult":       0,
                "businessUnit":            this.userData.businessUnit,
                "dateActionDue":           null,
                "dateExtended":            null,
                "dateModified":            null,
                "escsn":                   null,
                "extendedBy":              null,
                "isTaskResultTextRevised": "F",
                "isTaskPlanTextRevised":   selectedRows[i].dmTaskCodeText ? "T" : "F",
                "lastEscLoginid":          null,
                "sn":                      this.domain.dmData.dmRecord.dmsn,
                "moduleType":              "DM",
                "nextEscDate":             null,
                "parentTpsn":              0,
                "predecessorId":           0,
                "taskResultMtsn":          0,
                "revision":                1,
                "taskCode":                selectedRows[i].taskCode,
                "taskDesc":                selectedRows[i].taskDesc,
                "taskId":                  1,
                "taskPlanMtsn":            0,
                "taskSequence":            ++lastSequence,
                "tpsn":                    0,
                "whoModified":             this.userData.loginId,
                "resultsText":             '',
                "taskPlanText":            selectedRows[i].dmTaskCodeText ? selectedRows[i].dmTaskCodeText : null,
                "taskPlanType":            selectedRows[i].taskPlanType ? selectedRows[i].taskPlanType : null,
                "header":                  selectedRows[i].header ? selectedRows[i].header : 'F',
                //"isEditable":            true
            };
            this.dmTaskPlanGridData.push( taskObject );
        }
        this.saveTaskPlans( true );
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
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'G';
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
                let dmTaskCodeTextReqDto = {
                    "moduleType":   "G",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if ( dmTaskCodeTextReqDto.mtsn != null && dmTaskCodeTextReqDto.mtsn != 0 ) {
                    let promise = self.dmTaskPlanService.getMemoText( dmTaskCodeTextReqDto )
                        .then( data => {
                            rowData.dmTaskCodeText = data.text;
                        } );
                    promiseList.push(promise);
                } else {
                    rowData.dmTaskCodeText = '';
                }
            }
        } );
        Promise.all( promiseList ).then( function () {
            self.insertTask( selectedRows, lastSequence );
        } );
    }

    openDmTaskCodeGrid () {
        this.dmTaskCodesGridData = this.dmTaskCodeList;
        this.dmTaskCodesGridConfig = this.getDmTaskCodesGridConfig();
        angular.element( '#DmTaskCodeSelect' ).modal( 'show' );
    }

    getDmTaskCodesGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmTaskPlanService.getDmTaskCodesGridColumns( this.vari[0] );
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.dmTaskCodesGridContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let dmTaskCodeRowData = e.component.getSelectedRowsData( 0 )[0];
                $log.info( 'onContentRead getDmTaskCodesGridConfig', dmTaskCodeRowData );
                this.dmTaskPlanCodeAttachSettings.attachmentGrp = dmTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let dmTaskCodeRowData = e.data;
                this.dmTaskPlanCodeAttachSettings.attachmentGrp = dmTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.loadDmTaskCodeMemoText( e );
        };
        return gridConfig;
    }

    loadDmTaskCodeMemoText ( e ) {
        var self = this;
        e.currentSelectedRowKeys.forEach( function ( rowData ) {
            let dmTaskCodeTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if ( dmTaskCodeTextReqDto.mtsn != null && dmTaskCodeTextReqDto.mtsn != 0 ) {
                self.dmTaskPlanService.getMemoText( dmTaskCodeTextReqDto )
                    .then( data => {
                        // rowData.dmTaskCodeText = data.text;
                        self.dmTaskCodeText = data.text;
                    } );
            } else {
                self.dmTaskCodeText = '';
                // rowData.dmTaskCodeText = '';
            }
        } );
    }

    findLastSequenceNumber () {
        let sequences = [];
        let lastSequenceNumber = 0;
        if ( this.dmTaskPlanGridData) {
            for ( var i = 0; i < this.dmTaskPlanGridData.length; i++ ) {
                sequences.push( parseInt( this.dmTaskPlanGridData[i].taskSequence ) );
            }
            if ( sequences.length > 0 ) {
                lastSequenceNumber = Math.max.apply( null, sequences );
            }
        }
        return lastSequenceNumber;
    }

    openTaskPlanTemplatesGrid () {
        this.taskPlanTemplates = [];
        this.taskPlanTemplateLower = [];
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            "appliesToDM":  "T",
            "businessUnit": this.userData.businessUnit
        };
        this.taskPlanTemplates = this.dmTaskPlanService.getTaskPlanTemplate( request )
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
        gridConfig.columns = this.dmTaskPlanService.getTaskPlanGridTemplateUpperColumns( this.vari[0] );
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            let rows = gridGetSelectedRowsDataAll( this.taskPlanTemplateUpperGridContainer );
            this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmTaskPlanService.getTaskPlanGridTemplateLowerColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.taskPlanTemplateLowerGridContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let dmTaskCodeRowData = e.component.getSelectedRowsData( 0 )[0];
                $log.info( 'onContentRead Template', dmTaskCodeRowData );
                if ( dmTaskCodeRowData ) {
                    this.dmTaskTemplateCodeAttachSettings.attachmentGrp = dmTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let dmTaskCodeRowData = e.data;
                this.dmTaskTemplateCodeAttachSettings.attachmentGrp = dmTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged Template', e );
            this.loadDmTaskTemplateCodeMemoText( e );
        };

        return gridConfig;
    }

    loadDmTaskTemplateCodeMemoText ( e ) {
        var self = this;
        e.currentSelectedRowKeys.forEach( function ( rowData ) {
            let dmTaskTemplateCodeTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": self.userData.businessUnit
            };
            if ( dmTaskTemplateCodeTextReqDto.mtsn != null && dmTaskTemplateCodeTextReqDto.mtsn != 0 ) {
                self.dmTaskPlanService.getMemoText( dmTaskTemplateCodeTextReqDto )
                    .then( data => {
                        rowData.dmTaskCodeText = data.text;
                        self.dmTaskTemplateCodeText = data.text;
                    } );
            } else {
                self.dmTaskTemplateCodeText = '';
                rowData.dmTaskCodeText = '';
            }
        } );
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if ( this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn ) {
                    this.unlockDocument();
                    this.dmRecordLocked = false;
                }
                this.domain.lockedByOther = false;
                if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn > 0 && this.notificationService) {
                    this.notificationService.unsubscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                this.dmRecordLocked = false;
                if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn > 0 && this.notificationService) {
                    this.notificationService.unsubscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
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

    openPersonApprovalGroupModal(rowIndex) {
        this.domain.findFormLoaded.tipreassigneefindform = true;
        let datagrid = getGridInstance( this.dmTaskPlanGridContainer );
        this.gridKey = datagrid.getKeyByRowIndex(rowIndex);
        let supplier = null;
        let siteCode = null;
        if (this.domain.dmData && this.domain.dmData.suppliers && this.domain.dmData.suppliers.length > 0) {
            supplier =  this.domain.dmData.suppliers[0].supplier;
            siteCode =  this.domain.dmData.suppliers[0].siteCode;
        }
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, supplier, siteCode, true, true, true);
        this.timeout(() => {
            openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false, supplierRestObj);
        }, 0);
    }

    approvalGroupFindFormGridClickOK(selectedRow) {
        angular.element('#findAssigneeModel').modal('hide');
        if (selectedRow && selectedRow[0] && this.gridKey) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.gridKey.assignTo = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.gridKey.assignTo = selectedRow[0].loginId;
            }
            super.lockDm(this.domain.dmData.dmRecord.dmsn);
        }
    }

    disableTextArea() {
        let isDisabled = false;
        this.dispoTaskInsAttachSettings.isViewOnly = false;
        this.taskResultsAttachSettings.isViewOnly = false;
        if (this.domain.dmData.dmRecord.dmStatus == 'REL' || !this.gridCanEdit) {
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.taskResultsAttachSettings.isViewOnly = true;
            return true;
        }
        let datagrid = getGridInstance( this.dmTaskPlanGridContainer );
        if (datagrid) {
            let keys = datagrid.getSelectedRowKeys();
            if (keys.length == 0) {
                isDisabled = true;
                this.dispoTaskInsAttachSettings.isViewOnly = true;
                this.taskResultsAttachSettings.isViewOnly = true;
            } else if (keys.length > 1) {
                isDisabled = true;
                this.dispoTaskInsAttachSettings.isViewOnly = true;
                this.taskResultsAttachSettings.isViewOnly = true;
            }
        } else {
            isDisabled = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.taskResultsAttachSettings.isViewOnly = true;
        }

        return isDisabled;
    }

    openDmTaskCodeFindForm(rowIndex) {
        let datagrid = getGridInstance( this.dmTaskPlanGridContainer );
        this.gridKey = datagrid.getKeyByRowIndex(rowIndex);
        angular.element("#dmTaskCodeQuery").modal('show');
        openDmTaskCodeFindForm(this, false, "DM");
    }

    dmTaskCodeFindFormGridClickOK(data) {
        angular.element("#dmTaskCodeQuery").modal('hide');
        if (data && data.length > 0) {
            this.gridKey.taskCode = data[0].taskCode;
            this.gridKey.taskDesc = data[0].taskDesc;
            this.gridKey.header = data[0].header;
        }
    }
}

export default DmTaskPlanController;
