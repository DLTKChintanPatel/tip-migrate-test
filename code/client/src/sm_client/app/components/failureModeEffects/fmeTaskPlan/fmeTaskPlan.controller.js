// LINT_TAG EA27DEE683713774D2F732A9010AB0394925BADFE6B4206E2E249330DBA5EB8
'use strict';
import $log from 'hlog';
import FailureModeEffectsController from '../failureModeEffects.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

import GridController from '../../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowsData, initGridStateStoring, getToolBarConfig, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridGetSelectedRowKeys } from '../../grid/grid.controller';
// import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openDetectionControlFindForm } from '../../common/detectionControlFindForm/detectionControlFindForm.controller';
import { openPreventionControlFindForm } from '../../common/preventionControlFindForm/preventionControlFindForm.controller';
import { openFailureModeFindForm } from '../../common/failureModeFindForm/failureModeFindForm.controller';
import { openLinkedCaCreationPrompt } from '../../common/linkedCaCreationPrompt/linkedCaCreationPrompt.controller';
import lodash from 'lodash';

class FmeTaskPlanController extends FailureModeEffectsController {
    constructor(dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, $compile, $filter, messageDialogBoxService, notificationService, fmeTaskPlanService) {
        super('fmeTaskPlan', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        this.filter = $filter;
        this.fmeTaskPlanService = fmeTaskPlanService;
        this.$compile = $compile;

        this.fmeTaskPlanGridContainer = this.enums.FME_TASK_PLAN_GRID_CONTAINER;
        this.fmeTaskPlanGridGenericName = this.enums.FME_TASK_PLAN_GRID_GENERIC_NAME;
        this.fmeTaskPlanRecordsForCaGridContainer = this.enums.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER;
        this.fmeTaskPlanRecordsForCaGridGenericName = this.enums.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME;

        // this.fmeTaskCodeGridContainer = this.enums.FME_TASK_CODE_GRID_CONTAINER;
        // this.taskPlanTemplateUpperGridContainer = this.enums.FME_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        // this.taskPlanTemplateLowerGridContainer = this.enums.FME_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;

        this.activate();

        $scope.$on( this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            if (this.isModified) {
                this.saveTaskPlans().then( () => {
                    this.isModified = false;
                    this.activate();
                });
            } else {
                this.activate();
            }
        } );

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (this.isModified) {
                event.preventDefault();
                this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.scope.$on('tip:logout', () => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    activate() {
        this.fmeRecord = this.domain.getFmeRecord();
        this.detectionControlList = [];
        this.preventionControlList = [];
        this.failureModeList = [];
        this.fmeTaskPlanRecordsForCaList = [];
        this.fmeTaskPlanGridData = [];
        this.originalFmeTaskPlanGridData = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.fmeRecord.fmeStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;
        this.enableFmeTaskPlanRecordsForCaOk = false;

        if (!this.isScreenViewOnly && this.domain.lockedSnInCurrentSession != this.fmeRecord.fmesn) {
            this.lockFme(this.fmeRecord.fmesn);
            this.subscribeFmeRecord();
        }

        if (this.domain.fmeData.fmeType.restrictTaskCompletion === 'T' && (this.userData.loginId !== this.fmeRecord.fmeWhoResp)) {
            this.isTaskPlanRestrictToClose = true;
        }

        // this.taskDescriptionComment = {
        //     "id":            "taTask",
        //     "isReadOnly":    this.isScreenViewOnly,
        //     "dataSource":    this,
        //     "bindValue":     "taskDescText",
        //     "ngChangeEvent": this.updateTaskDescriptionText
        // };

        // this.taskResultsComment = {
        //     "id":            "taFollow",
        //     "isReadOnly":    this.isScreenViewOnly,
        //     "dataSource":    this,
        //     "bindValue":     "taskResultsText",
        //     "ngChangeEvent": this.updateTaskResultsText
        // };

        this.selectedFmeTaskPlanRowIndex = -1;
        // this.indexNeedsToBeSelectedAfterUpdate = -1;
        // this.isTaskPlanGridCellUpdating = false;

        let promises = [
            this.getDetectionControlList(),
            this.getPreventionControlList(),
            this.getFailureModeList(),
            this.loadFmeTaskPlanGrid()
        ];

        this.$q.all(promises).then(() => {
            if (!this.fmeTaskPlanGridConfig) {
                this.fmeTaskPlanGridConfig = this.getFmeTaskPlanGridConfig(this);
            }
            if (!this.fmeTaskPlanRecordsForCaGridConfig) {
                this.fmeTaskPlanRecordsForCaGridConfig = this.getFmeTaskPlanRecordsForCaGridConfig(this);
            }
        });
    }

    getFmeTaskPlanGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.fmeTaskPlanService.getFmeTaskPlanGridColumns( self.vari[0], self, self.scope, self.$compile );
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        gridConfig.sorting =  {
            "mode": 'none'
        },
        gridConfig.allowColumnReordering = false;
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };
        gridConfig.height = 580;
        gridConfig.wordWrapOption = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            if (self.fmeTaskPlanGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && self.selectedFmeTaskPlanRowIndex < 1) {
                    self.selectedFmeTaskPlanRowIndex = 0;
                    e.component.selectRowsByIndexes(self.selectedFmeTaskPlanRowIndex);
                }
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == "dataRow") {
                let limitLengthFields = [
                    'item', 'functions', 'requirements', 'effects', 'action', 'causes'
                ];
                if (limitLengthFields.indexOf(e.dataField) != -1) {
                    e.editorOptions.maxLength = 255;
                }
                if (e.dataField == "severity") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.severity = args.value;
                        self.updateRpn(e.row.data);
                    };
                } else if (e.dataField == "occurrence") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.occurrence = args.value;
                        self.updateRpn(e.row.data);
                    };
                } else if (e.dataField == "detection") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.detection = args.value;
                        self.updateRpn(e.row.data);
                    };
                } else if (e.dataField == "reEvalSeverity") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.reEvalSeverity = args.value;
                        self.updateReEvalRpn(e.row.data);
                    };
                } else if (e.dataField == "reEvalOccurrence") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.reEvalOccurrence = args.value;
                        self.updateReEvalRpn(e.row.data);
                    };
                } else if (e.dataField == "reEvalDetection") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.reEvalDetection = args.value;
                        self.updateReEvalRpn(e.row.data);
                    };
                } else if (e.dataField == "dateActionDue") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.isScreenReadOnly() && e.row.data.dateActionDue && self.domain.getFmeType() && self.domain.getFmeType().reqTaskActionDueDate == 'T') {
                            if (!args.value) {
                                e.row.data.assignTo = null;
                                self.clearEscalation(e.row.data);
                            }
                        }
                        e.row.data.dateActionDue = args.value;
                    };
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            if ( e.data ) {
                // e.component.selectRows(e.key, false);
                let fmeType = this.domain.getFmeType();
                if (this.isTaskPlanningGridCellViewOnly(e.column.dataField, e.data, fmeType)) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowKeys.length > 0 ) {
                let currentRow = e.component.getRowIndexByKey(e.selectedRowKeys[0]);
                // console.log("Selection Changed: ", currentRow, self.selectedFmeTaskPlanRowIndex);
                if ( ( self.selectedFmeTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    self.selectedFmeTaskPlanRowIndex = currentRow;
                    if (self.isModified) {
                        self.isModified = false;
                        e.component.saveEditData().then( () => {
                            self.saveTaskPlans().then( () => {
                                // console.log("selecting from selectionChanged", self.selectedFmeTaskPlanRowIndex);
                                e.component.selectRowsByIndexes(currentRow);
                                // self.updateViews();
                            });
                        } );
                    } else {
                        // self.updateViews();
                    }
                }
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            // $log.info( 'onRowRemoved', e );
            gridSaveEditData( self.fmeTaskPlanGridContainer );
            self.isModified = true;
            self.saveTaskPlans( true );
        };

        gridConfig.onRowPrepared = ( e ) => {
            // $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }

            // e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key );
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes(e.rowIndex);
        };

        gridConfig.onRowUpdated = ( e ) =>{
            // $log.info( 'onRowUpdated', e );
            // let rowNeedsToBeUpdate = self.fmeTaskPlanGridData.find(taskPlan == e.data);
            // if (rowNeedsToBeUpdate) {
            //     lodash.merge(rowNeedsToBeUpdate, e.data);
            // }
            // if (self.indexNeedsToBeSelectedAfterUpdate != -1) {
            // console.log("selecting from Row Updated", self.selectedFmeTaskPlanRowIndex);
            // e.component.selectRowsByIndexes(self.indexNeedsToBeSelectedAfterUpdate);
            // }
            // self.indexNeedsToBeSelectedAfterUpdate = -1;
            // self.isTaskPlanGridCellUpdating = false;
        };
        gridConfig.onRowUpdating = ( e ) =>{
            // $log.info( 'onRowUpdating', e );
            self.isModified = true;
            // self.isTaskPlanGridCellUpdating = true;
            e.cancel = self.$q((resolve, reject) => {
                if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                    let params = {
                        "loginId":      e.newData.assignTo,
                        "businessUnit": self.userData.businessUnit
                    };
                    self.fmeTaskPlanService.validateAssignToData( params ).then( data =>{
                        if ( data.message ) {
                            if ( data.message.includes( "INVALID" ) ) {
                                e.component.cancelEditData();
                                self.showMessageBox(data.message ? data.message : 'ENTER_VALID_LOGINID', self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    this.timeout(() => {
                                        this.focusCellByTaskPlan("assignTo", e.key);
                                        reject(this.getVariMessage(data.message ? data.message : 'ENTER_VALID_LOGINID'));
                                    });
                                });
                            } else {
                                self.showMessageBox(data.message, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    reject(this.getVariMessage(data.message));
                                });
                            }
                        } else {
                            e.key.assignTo = e.newData.assignTo;
                            self.isModified = true;
                            resolve();
                        }
                    } );
                } else {
                    resolve();
                }
            });
        };
        // gridConfig.onRowUpdated(e => {
        //     this.saveTaskPlans();
        // });
        gridConfig.customizeColumns = (columns) => {
            // Do nothing on purpose; this is to override the default grid behavior which breaks bands.
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.fmeTaskPlanGridContainer, self.fmeTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.fmeTaskPlanGridContainer, self.fmeTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    isTaskPlanningGridCellViewOnly(dataField, data, fmeType) {
        let dateExtendedViewOnly = dataField == 'dateExtended' && !data.dateActionDue;
        let dateCompletedViewOnly = dataField == 'dateCompleted' && fmeType && fmeType.editTaskPlanDateComplete != 'T';
        let assignToViewOnly = dataField == 'assignTo' && !data.dateActionDue && fmeType && fmeType.reqTaskActionDueDate == 'T';
        return dateExtendedViewOnly || dateCompletedViewOnly || assignToViewOnly;
    }

    getFmeTaskPlanRecordsForCaGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.fmeTaskPlanService.getTaskPlanRecordsForCaColumns( self.vari[0] );
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
            "allowAdding":   false,
            "allowDeleting": false
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.height = 400;
        gridConfig.wordWrapOption = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
        };
        gridConfig.onSelectionChanged = (e) => {
            self.enableFmeTaskPlanRecordsForCaOk = e.selectedRowsData.length > 0;
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.fmeTaskPlanRecordsForCaGridContainer, self.fmeTaskPlanRecordsForCaGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.fmeTaskPlanRecordsForCaGridContainer, self.fmeTaskPlanRecordsForCaGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    // Open FME Task Plan records for CA selection modal
    openFmeTaskPlanRecordsForCaModal () {
        let dataGrid = getGridInstance(this.fmeTaskPlanGridContainer);
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then(() => {
                this.fmeTaskPlanRecordsForCaList = this.fmeTaskPlanGridData.filter(record => !record.dateCompleted && record.caRequired == 'T' && !record.canumber);
                if (this.fmeTaskPlanRecordsForCaList.length > 1) {
                    this.enableFmeTaskPlanRecordsForCaOk = true;
                    angular.element('#fmeTaskPlanRecordsForCa').modal('show');
                    getGridInstance(this.fmeTaskPlanRecordsForCaGridContainer).selectRows(this.fmeTaskPlanRecordsForCaList, false);
                } else if (this.fmeTaskPlanRecordsForCaList.length) {
                    this.createCa(this.fmeTaskPlanRecordsForCaList);
                } else {
                    this.showMessageBox('THERE_ARE_NO_TASK_PLAN_RECORDS_WHERE_CA_REQUIRED_IS_CHECKED_BUT_NO_CA_IS_REFERENCED', this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        });
    }

    selectTaskPlanRecordsForCa () {
        this.createCa(getGridInstance(this.fmeTaskPlanRecordsForCaGridContainer).getSelectedRowsData());
    }

    createLinkedCaCallback(caRecord, selectedLetters) {
        this.fmeTaskPlanRecordsForCaList.forEach(item => item.canumber = caRecord.canumber);
        this.saveTaskPlans().then(success => {
            if (success) {
                this.$state.go('app.correctiveaction.caidentification', { "casn": caRecord.casn, "caReturnState": this.$state.current.name });
            }
        });
    }

    createCa (rows) {
        let propertyMap = {
            "caPn":          "fmePn",
            "caPnRev":       "fmePnRev",
            "caSupplier":    "fmeSupplier",
            "siteCode":      "siteCode",
            "caContract":    "fmeContract",
            "caProject":     "fmeProject",
            "modLinkSn":     "fmesn",
            "caProgramCode": "fmeProgramcode",
            "caSummary":     "fmeSummary",
            "caSupPn":       "fmeSupPn",
            "mfgPartNumber": "mfgPartNumber",
        };
        let list = this.fmeTaskPlanRecordsForCaList.map(row => this.convertRowIntoLetter(row));
        let copiedRecord = angular.copy(this.fmeRecord);
        copiedRecord.fmeTaskPlanGridData = this.fmeTaskPlanGridData;
        copiedRecord.fmeTaskPlanRecordsForCaList = this.fmeTaskPlanRecordsForCaList;
        this.$q.all(list).then(lines => {
            let params = {
                "parentRecord":        copiedRecord,     //Object from where you want to copy data to CA identification
                "parentLines":         lines,       //Object(s) from where you want to copy data to CA Discrepancy
                "propertyMap":         propertyMap,      //Map which map properties of two module
                "currentModule":       'FME',           //Module in which you are currently in
                "letterFieldName":     'taskSequence',    //Filed name of letter eg: ncLetter, chLetter
                "allowLetterSelect":   true,     //If you want to create CA using multiple letter then true, else false
                "defaultLine":         null,     //allowLetterSelect is false than set the current line as default line
                "caDataField":         'fmenumber',       //casn or canumber in defaultLine/parentLines
                "moduleFk":            this.domain.getFmeType().fmeTypePk,
                "moduleRev":           this.domain.getFmeType().typeRev,
                "moduleName":          "FME",
                "moduleSn":            this.fmeRecord.fmesn,
                "screenName":          "fmeProcessing",
                "skipLetterSelection": true,
            };

            if (lines.length == 1) {
                params.allowLetterSelect = false;
                params.defaultLine = lines[0];
            }
            this.lockFme(this.fmeRecord.fmesn).then( data => {
                this.timeout(() => {
                    if (this.domain.lockedSnInCurrentSession == this.fmeRecord.fmesn && !this.domain.currentRecordLockedByOther) {
                        this.findFormLoaded.linkedCaCreation = true;
                        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
                            openLinkedCaCreationPrompt( this, params);
                        }, 0);
                    } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                        this.showMessageBox("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }, 0);
            });
        });
    }

    convertRowIntoLetter(row) {
        let lines = [
            `<b>${this.getVariMessage('ITEM')}</b>`,
            row.item && row.item.trim() ? row.item : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('FUNCTIONS')}</b>`,
            row.functions && row.functions.trim() ? row.functions : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('REQUIREMENTS')}</b>`,
            row.requirements && row.requirements.trim() ? row.requirements : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('FAILURE_MODE')}</b>`,
            row.failureMode && row.failureMode.trim() ? row.failureMode : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('EFFECTS')}</b>`,
            row.effects && row.effects.trim() ? row.effects : this.getVariMessage('NO_DATA'),
        ];
        let text = lines.join(`<br>${this.getVariMessage('DIVIDER')}<br>`);
        let params = {
            "module":       'FME',
            "businessUnit": row.businessUnit,
            "memoText":     text
        };
        return this.dataService.fmeSaveMemo(params).then(result => result.data).then(data => {
            return {
                "taskSequence":         row.taskSequence,
                "nclineMtsn":           data.mtsn,
                "businessUnit":         row.businessUnit,
                "defaultAttachmentGrp": 0
            };
        });
    }

    canCreateCa () {
        return !(this.isScreenViewOnly ||
                (this.domain.getFmeType() && this.domain.getFmeType().usingCaTrace != 'T') ||
                (this.domain.fmePwadmin && this.domain.fmePwadmin.allowCaDocumentCreation != 'T') ||
                (this.fmeRecord.fmeStatus != 'WP'));
    }

    // FME Task Plan Grid Section

    updateRpn (row) {
        let oldRpn = row.rpn;
        if (row.severity && row.occurrence && row.detection) {
            row.rpn = row.severity * row.occurrence * row.detection;
        } else {
            row.rpn = 0;
        }
        if (oldRpn != row.rpn && row.rpn > 0) {
            let fmeType = this.domain.getFmeType();
            if (fmeType && fmeType.usingCaTrace == 'T') {
                if (row.rpn >= fmeType.riskPriorityExtrThres) {
                    row.caRequired = fmeType.riskPriorityExtrCaReq;
                } else if (row.rpn >= fmeType.riskPriorityHighThres && row.rpn < fmeType.riskPriorityExtrThres) {
                    row.caRequired = fmeType.riskPriorityHighCaReq;
                } else if (row.rpn >= fmeType.riskPriorityMedThres && row.rpn < fmeType.riskPriorityHighThres) {
                    row.caRequired = fmeType.riskPriorityMedCaReq;
                } else {
                    row.caRequired = fmeType.riskPriorityLowCaReq;
                }
            }
        }
    }

    updateReEvalRpn(row) {
        if (row.reEvalSeverity && row.reEvalOccurrence && row.reEvalDetection) {
            row.reEvalRpn = row.reEvalSeverity * row.reEvalOccurrence * row.reEvalDetection;
        } else {
            row.reEvalRpn = 0;
        }
    }

    clickDelete() {
        this.showMessageBox('DO_YOU_WISH_TO_DELETE_THIS_TASK_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteTask();
            }
        });
    }

    deleteTask() {
        let dataGrid = getGridInstance(this.fmeTaskPlanGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex = this.fmeTaskPlanGridData.indexOf(row);
            this.fmeTaskPlanGridData.splice(selectedRowIndex, 1);
        });
        this.resequence();
        this.saveTaskPlans();
    }

    // clickResequence() {
    //     this.showMessageBox('YOU_ARE_ABOUT_TO_RESEQUENCE_TASK_PLAN_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(resp => {
    //         if (resp == this.enums.MESSAGE_DIALOG_BOX.YES) {
    //             this.resequence();
    //         }
    //     });
    // }

    resequence() {
        this.fmeTaskPlanGridData.sort((first, second) => {
            if (first.taskSequence < second.taskSequence) {
                return -1;
            } else if (first.taskSequence > second.taskSequence) {
                return 1;
            } else {
                return 0;
            }
        });
    }

    clickComplete() {
        let row = this.getSelectedRow();
        if (row) {
            let promise = this.$q.resolve(true);
            if (!row.dateCompleted) {
                promise = this.validateTaskPlan(row);
            }
            promise.then(success => {
                if (success) {
                    row.taskReopening = row.taskComplete;
                    row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
                    this.saveTaskPlans();
                }
            });
        }
    }

    findFailureMode(failureMode) {
        return this.failureModeList.find(item => item.failureMode == failureMode);
    }

    findDetectionControl(detectionControl) {
        return this.detectionControlList.find(item => item.detectionControl == detectionControl);
    }

    findPreventionControl(preventionControl) {
        return this.preventionControlList.find(item => item.preventionControl == preventionControl);
    }

    focusCellByTaskPlan(field, taskPlan) {
        let dataGrid = getGridInstance(this.fmeTaskPlanGridContainer);
        let rowIndex = dataGrid.getRowIndexByKey(taskPlan);
        if (rowIndex >= 0) {
            dataGrid.focus(dataGrid.getCellElement(rowIndex, field));
            dataGrid.editCell(rowIndex, field);
        }
    }

    validateFailureMode(taskPlan) {
        return this.$q((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.failureModeVal == 'V') {
                    let failureMode = this.findFailureMode(taskPlan.failureMode);
                    if (failureMode && failureMode.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_FAILURE_MODE_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                this.focusCellByTaskPlan("failureMode", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.failureModeVal == 'L') {
                    let failureMode = this.findFailureMode(taskPlan.failureMode);
                    if (failureMode && failureMode.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_FAILURE_MODE_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan("failureMode", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.failureModeVal == 'N') {
                    if (taskPlan.failureMode && taskPlan.failureMode != '') {
                        let failureMode = this.findFailureMode(taskPlan.failureMode);
                        if (failureMode && failureMode.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_FAILURE_MODE_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan("failureMode", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validateDetectionControl(taskPlan) {
        return this.$q((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.detectionControlVal == 'V') {
                    let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                    if (detectionControl && detectionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_DETECTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                this.focusCellByTaskPlan("detectionControl", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.detectionControlVal == 'L') {
                    let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                    if (detectionControl && detectionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_DETECTION_CONTROL_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan("detectionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.detectionControlVal == 'N') {
                    if (taskPlan.detectionControl && taskPlan.detectionControl != '') {
                        let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                        if (detectionControl && detectionControl.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_DETECTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan("detectionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validatePreventionControl(taskPlan) {
        return this.$q((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.preventionControlVal == 'V') {
                    let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                    if (preventionControl && preventionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_PREVENTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                this.focusCellByTaskPlan("preventionControl", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.preventionControlVal == 'L') {
                    let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                    if (preventionControl && preventionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_PREVENTION_CONTROL_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan("preventionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.preventionControlVal == 'N') {
                    if (taskPlan.preventionControl && taskPlan.preventionControl != '') {
                        let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                        if (preventionControl && preventionControl.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_PREVENTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan("preventionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validateCaRequired (taskPlan) {
        return this.$q((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (taskPlan.caRequired == 'T' && fmeType.usingCaTrace == 'T') {
                    if (!taskPlan.canumber) {
                        if (fmeType.alwTaskPlanCompleteWoCa == 'P') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (fmeType.alwTaskPlanCompleteWoCa == 'M') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
                            });
                        } else {
                            resolve(true);
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateCaClosed (taskPlan) {
        return this.$q((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (taskPlan.canumber) {
                    if (taskPlan.caStatus != 'CLS') {
                        if (fmeType.reqClsCaForTaskPlanComp == 'P') {
                            this.showMessageBox('CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (fmeType.reqClsCaForTaskPlanComp == 'M') {
                            this.showMessageBox('A_CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
                            });
                        } else {
                            resolve(true);
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateReEvalRpn (taskPlan) {
        return this.$q((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (taskPlan.reEvalRpn && taskPlan.reEvalRpn > fmeType.specifiedRpn && fmeType.specifiedRpn > 0) {
                    if (fmeType.limitTaskPlanComplete == 'P') {
                        this.showMessageBox('THE_RE_EVALUATION_RPN_VALUE_IS_GREATER_THAN_SPECIFIED_AND_THE_TASK_ROW_CANNOT_BE_COMPLETED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    } else if (fmeType.limitTaskPlanComplete == 'M') {
                        this.showMessageBox('THE_TASK_PLAN_ROW_RE_EVALUATION_RPN_IS_GREATER_THAN_SPECIFIED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
                        });
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateRestrictTaskComplete (taskPlan) {
        return this.$q((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.restrictTaskCompletion == 'T' && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, taskPlan.assignTo, this.enums.MODULE_NAME.FME)) {
                    this.showMessageBox('RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        resolve(false);
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateTaskPlan (taskPlan) {
        return this.$q((resolve, reject) => {
            this.validateRestrictTaskComplete(taskPlan).then(success => {
                if (success) {
                    this.validateFailureMode(taskPlan).then(success => {
                        if (success) {
                            this.validateDetectionControl(taskPlan).then(success => {
                                if (success) {
                                    this.validatePreventionControl(taskPlan).then(success => {
                                        if (success) {
                                            this.validateCaRequired(taskPlan).then(success => {
                                                if (success) {
                                                    this.validateCaClosed(taskPlan).then(success => {
                                                        if (success) {
                                                            this.validateReEvalRpn(taskPlan).then(success => {
                                                                resolve(success);
                                                            });
                                                        } else {
                                                            resolve(false);
                                                        }
                                                    });
                                                } else {
                                                    resolve(false);
                                                }
                                            });
                                        } else {
                                            resolve(false);
                                        }
                                    });
                                } else {
                                    resolve(false);
                                }
                            });
                        } else {
                            resolve(false);
                        }
                    });
                } else {
                    resolve(false);
                }
            });
        });
    }

    getAllDateFieldsOfFmeTaskPlan() {
        return [ 'dateCompleted', 'dateModified', 'dateActionDue', 'dateExtended', 'nextEscDate', 'lastEscDate' ];
    }

    // Format date fields in task plans for saving
    formatTaskPlanDatesToString (taskPlan) {
        if (taskPlan) {
            this.getAllDateFieldsOfFmeTaskPlan().forEach(dateField => {
                taskPlan[dateField] = taskPlan[dateField] ? this.dateToFrmtDateDetailedCorrectHours(taskPlan[dateField]) : null;
            });
        }
    }

    // Format date fields in task plans for UI
    formatTaskPlanStringToDate (taskPlan) {
        if (taskPlan) {
            this.getAllDateFieldsOfFmeTaskPlan().forEach(dateField => {
                taskPlan[dateField] = taskPlan[dateField] ? this.frmtDateToDate(taskPlan[dateField]) : null;
            });
        }
    }

    saveTaskPlans() {
        let request = {
            "fmesn":              this.fmeRecord.fmesn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.fmeRecord.businessUnit,
            "fmeTaskPlans":       angular.copy(this.fmeTaskPlanGridData)
        };

        request.fmeTaskPlans.forEach(taskPlan => this.formatTaskPlanDatesToString(taskPlan));

        return this.fmeTaskPlanService.saveFmeTaskPlans(request).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                this.isModified = false;
                this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...(data.fmeTaskPlanList ? data.fmeTaskPlanList : []));
                this.resequence();
                // this.resetTextRevisedFields();
                return true;
            }
        });
    }

    // Get Detection Control list
    getDetectionControlList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.fmeTaskPlanService.getDetectionControlList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.detectionControlList = data.detectionControlList ? data.detectionControlList : [];
            }
        });
    }

    // Get Prevention Control list
    getPreventionControlList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.fmeTaskPlanService.getPreventionControlList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.preventionControlList = data.preventionControlList ? data.preventionControlList : [];
            }
        });
    }

    // Get Failure Mode list
    getFailureModeList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.fmeTaskPlanService.getFailureModeList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.failureModeList = data.failureModeList ? data.failureModeList : [];
            }
        });
    }

    saveAndNavBack() {
        let dataGrid = getGridInstance(this.fmeTaskPlanGridContainer);
        dataGrid.saveEditData().then(() => {
            this.validateDateActionDue().then(success => {
                if (success) {
                    this.saveTaskPlans().then((data) => {
                        if (data) {
                            this.navBackToFmeProcessing();
                        }
                    });
                }
            });
        });
    }

    cancelAndNavBack() {
        this.isModified = false;
        this.fmeTaskPlanGridData.forEach(item => {
            let foundItem = this.originalFmeTaskPlanGridData.find(item1 => item1.fmeTaskPlanPk == item.fmeTaskPlanPk);
            if (foundItem) {
                foundItem.revision = item.revision;
            }
        });
        this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...angular.copy(this.originalFmeTaskPlanGridData));
        this.saveTaskPlans().then((data) => {
            this.navBackToFmeProcessing();
        });
    }

    getLastSequence() {
        let lastSequence = 0;
        this.fmeTaskPlanGridData.forEach(task => lastSequence = Math.max(task.taskSequence, lastSequence));
        return lastSequence;
    }

    insertTask() {
        let nullFields = [
            "dateCompleted", "completedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid",
            "item", "functions", "requirements", "failureMode", "severity", "causes", "preventionControl",
            "occurrence", "detectionControl", "detection", "canumber", "action", "reEvalSeverity",
            "reEvalOccurrence", "reEvalDetection", "klass"
        ];

        let taskObject = {
            "fmesn":        this.fmeRecord.fmesn,
            "businessUnit": this.userData.businessUnit,
            "rpn":          0,
            "reEvalRpn":    0,
            "whoModified":  this.userData.loginId,
            "taskSequence": this.getLastSequence() + 1,
            "taskComplete": "F",
            "existInDb":    "F",
            "occurrence":   0,
            "daysRequired": 0,
            "caRequired":   "F",
            "tpsn":         0,
            "revision":     0,
            "escsn":        1
        };

        nullFields.forEach(field => {
            taskObject[field] = null;
        });
        this.fmeTaskPlanGridData.push(taskObject);
        this.selectedFmeTaskPlanRowIndex = this.fmeTaskPlanGridData.length - 1;
        this.timeout(() => {
            getGridInstance(this.fmeTaskPlanGridContainer).selectRowsByIndexes(this.selectedFmeTaskPlanRowIndex);
        }, 100);

        // this.saveTaskPlans();
    }

    isEditCaRequiredAllowed () {
        return this.domain.fmePwadmin && this.domain.fmePwadmin.alwOverrideCaReq == 'T' && this.domain.fmePwadmin.allowCaDocumentCreation == 'T' &&
                (this.domain.getFmeType() && this.domain.getFmeType().usingCaTrace == 'T');
    }

    getRpnColor(rpn) {
        let fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.riskPriorityExtrThres && fmeType.riskPriorityHighThres && fmeType.riskPriorityMedThres
                && fmeType.riskPriorityExtrColor && fmeType.riskPriorityHighColor
                && fmeType.riskPriorityMedColor && fmeType.riskPriorityLowColor) {
            if (rpn >= fmeType.riskPriorityExtrThres) {
                return fmeType.riskPriorityExtrColor;
            } else if (rpn >= fmeType.riskPriorityHighThres && rpn < fmeType.riskPriorityExtrThres) {
                return fmeType.riskPriorityHighColor;
            } else if (rpn >= fmeType.riskPriorityMedThres && rpn < fmeType.riskPriorityHighThres) {
                return fmeType.riskPriorityMedColor;
            } else if (rpn < fmeType.riskPriorityMedThres) {
                return fmeType.riskPriorityLowColor;
            } else {
                return '#00ff00';
            }
        } else {
            return '#00ff00';
        }
    }

    findLastSequenceNumber() {
        let sequences = [];
        this.fmeTaskPlanGridData.forEach(element => {
            sequences.push(parseInt(element.taskSequence));
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow() {
        let row = gridGetSelectedRowsData(this.fmeTaskPlanGridContainer);
        return row;
    }

    navBackToFmeProcessing() {
        this.$state.go('app.failuremodeeffects.fmeprocessing');
    }

    loadFmeTaskPlanGrid () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "fmesn":        this.fmeRecord.fmesn
        };
        return this.fmeTaskPlanService.getFmeTaskPlanList(params).then(data => {
            $log.info( 'Received: ', data );
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let newFmeTaskPlanGridData = this.filter('orderBy')(data.fmeTaskPlanList ? data.fmeTaskPlanList : [], 'taskSequence');
                newFmeTaskPlanGridData.forEach(taskPlan => this.formatTaskPlanStringToDate(taskPlan));
                this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...newFmeTaskPlanGridData);
                this.originalFmeTaskPlanGridData.splice(0, this.originalFmeTaskPlanGridData.length, ...angular.copy(newFmeTaskPlanGridData));
                this.fmeTaskPlanGridData.forEach(row => this.updateRpn(row));
                this.fmeTaskPlanGridData.forEach(row => this.updateReEvalRpn(row));
            }
        });
    }

    openPersonApprovalGroupModal(index) {
        this.loginIdFindFormClickIndex = index;
        this.findFormLoaded.loginId = true;
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getFmeRecord().fmeSupplier, this.domain.getFmeRecord().siteCode, true, true, true);
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false, supplierRestObj);
        }, 0);
    }

    approvalGroupFindFormGridClickOK(rows) {
        this.isModified = true;
        angular.element('#findAssigneeModel').modal('hide');
        let datagrid = getGridInstance(this.fmeTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index = this.fmeTaskPlanGridData.findIndex(row => row.fmeTaskPlanPk === key.fmeTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.fmeTaskPlanGridData[index].assignTo = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.fmeTaskPlanGridData[index].assignTo = rows[0].loginId;
                }
            }
        }
    }

    openDetectionControlFindForm(rowIndex) {
        this.rowIndexForFindForm = rowIndex;
        this.findFormLoaded.detectionControlFindForm = true;
        this.timeout(() => {
            angular.element("#detectionControlQuery").modal('show');
            openDetectionControlFindForm(this);
        }, 0);
    }

    detectionControlFindFormGridClickOK(data) {
        angular.element("#detectionControlQuery").modal('hide');
        if (data && data.length > 0) {
            let rows = getGridInstance(this.fmeTaskPlanGridContainer).getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].data.detectionControl = data[0].detectionControl;
            }
        }
    }

    openPreventionControlFindForm(rowIndex) {
        this.rowIndexForFindForm = rowIndex;
        this.findFormLoaded.preventionControlFindForm = true;
        this.timeout(() => {
            angular.element("#preventionControlQuery").modal('show');
            openPreventionControlFindForm(this);
        }, 0);
    }

    preventionControlFindFormGridClickOK(data) {
        angular.element("#preventionControlQuery").modal('hide');
        if (data && data.length > 0) {
            let rows = getGridInstance(this.fmeTaskPlanGridContainer).getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].data.preventionControl = data[0].preventionControl;
            }
        }
    }

    openFailureModeFindForm(rowIndex) {
        this.rowIndexForFindForm = rowIndex;
        this.findFormLoaded.failureModeFindForm = true;
        this.timeout(() => {
            angular.element("#failureModeQuery").modal('show');
            openFailureModeFindForm(this);
        }, 0);
    }

    failureModeFindFormGridClickOK(data) {
        angular.element("#failureModeQuery").modal('hide');
        if (data && data.length > 0) {
            let rows = getGridInstance(this.fmeTaskPlanGridContainer).getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].data.failureMode = data[0].failureMode;
            }
        }
    }

    validateDateActionDue () {
        return this.$q((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType && fmeType.reqTaskActionDueDate == 'T') {
                let taskPlans = this.fmeTaskPlanGridData.filter(item => item.assignTo && !item.dateActionDue);
                if (taskPlans.length > 0) {
                    let itemString = taskPlans.map(item => item.item || `${item.taskSequence}`).join(', ');
                    this.messageDialogBoxService.show(this.getVariMessage('AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_ITEM').replace('%1%', itemString), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        resolve(false);
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateAssignTo(value, data, rowIndex, cellElement, self) {
        let fmeType = self.domain.getFmeType();
        if (fmeType && fmeType.reqTaskActionDueDate == 'T' && self.isNullOrEmpty(data.dateActionDue) && !self.isNullOrEmpty(value)) {
            self.showMessageBox('INVALID_DATE_ACTION_DUE', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    let dataGrid = getGridInstance(self.fmeTaskPlanGridContainer);
                    dataGrid.focus(cellElement);
                    dataGrid.editCell(rowIndex, "dateActionDue");
                }, 100);
            });
            return false;
        } else {
            return true;
        }
    }

    clearEscalation(taskPlan) {
        taskPlan.nextEscDate = null;
        taskPlan.lastEscLoginid = null;
        taskPlan.escsn = null;
        this.isModified = true;
    }
}

export default FmeTaskPlanController;
