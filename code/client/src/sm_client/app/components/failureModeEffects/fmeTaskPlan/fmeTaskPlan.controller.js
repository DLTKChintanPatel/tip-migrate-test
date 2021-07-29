// LINT_TAG 9B105EFFCB5A4C8E516CB7A82DED01D424055E0FEDB6C8A32D22F98CCF8C5E85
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
        // this.fmeTaskCodeList = [];
        // this.taskPlanTemplateUpper = [];
        // this.taskPlanTemplateLower = [];
        this.detectionControlList = [];
        this.preventionControlList = [];
        this.failureModeList = [];
        this.fmeTaskPlanRecordsForCaList = [];
        this.fmeTaskPlanGridData = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.fmeRecord.fmeStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;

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
        this.indexNeedsToBeSelectedAfterUpdate = -1;
        this.isTaskPlanGridCellUpdating = false;

        let promises = [
            this.getDetectionControlList(),
            this.getPreventionControlList(),
            this.getFailureModeList(),
            this.loadFmeTaskPlanGrid()
        ];

        this.$q.all(promises).then(() => {
            if (!this.fmeTaskPlanGridConfig) {
                this.fmeTaskPlanGridConfig = this.getFmeTaskPlanGridConfig( this );
            }
            if (!this.fmeTaskPlanRecordsForCaGridConfig) {
                //this.fmeTaskPlanRecordsForCaGridConfig = this.getFmeTaskPlanRecordsForCaGridConfig(this);
            }
        });
    }

    getFmeTaskPlanGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.fmeTaskPlanService.getFmeTaskPlanGridColumns( self.vari[0], self, self.scope, self.$compile );
        gridConfig.editing = {
            "mode":        'cell',
            "allowAdding": false
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.sorting =  {
            "mode": 'none'
        },
        gridConfig.allowColumnReordering = false;
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };
        gridConfig.height = 400;
        gridConfig.wordWrapOption = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // $log.info( 'onContentReady' );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                self.selectedFmeTaskPlanRowIndex = self.selectedFmeTaskPlanRowIndex ? self.selectedFmeTaskPlanRowIndex : 0;
                // console.log("selecting from contentReady", self.selectedFmeTaskPlanRowIndex);
                e.component.selectRowsByIndexes(self.selectedFmeTaskPlanRowIndex);
                // self.updateViews();
            }
            // self.initDragging( e.element, self );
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
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            // $log.info( 'onEditingStart', e );
            let currentRow = gridGetRowIndexByKey( self.fmeTaskPlanGridContainer, e.key );
            // console.log("onEditingStart: ", currentRow, self.selectedFmeTaskPlanRowIndex);
            if ( self.selectedFmeTaskPlanRowIndex !== currentRow ) {
                if (self.isModified && self.isTaskPlanGridCellUpdating) {
                    // if a record modified and we select an editing cell then selection event was triggering before update completed
                    // as a result, grid is not being saved properly and populating with the previous data
                    // so we will select the row after update is successful
                    self.indexNeedsToBeSelectedAfterUpdate = currentRow;
                } else {
                    // console.log("selecting from Editing Start", currentRow);
                    e.component.selectRowsByIndexes(currentRow, false);
                }
            }

            if ( e.data ) {
                if (e.column.dataField == 'dateExtended' && !e.data.dateActionDue) {
                    // console.log("cancel edit ", e.data);
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowsData.length > 0 ) {
                let currentRow = gridGetRowIndexByKey( self.fmeTaskPlanGridContainer, e.selectedRowsData[0] );
                // console.log("Selection Changed: ", currentRow, self.selectedFmeTaskPlanRowIndex);
                if ( ( self.selectedFmeTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    self.selectedFmeTaskPlanRowIndex = currentRow;
                    if (self.isModified) {
                        self.isModified = false;
                        gridSaveEditData(self.fmeTaskPlanGridContainer).then( () => {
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
            if (e.data) {
                // $log.info( 'onCellClick', e );
                if (self.domain.fmeData.fmeType.editTaskPlanDateComplete == 'T') {
                    e.component.columnOption("dateCompleted", "allowEditing", true);
                } else {
                    e.component.columnOption("dateCompleted", "allowEditing", false);
                }
            }
        };

        gridConfig.onRowUpdated = ( e ) =>{
            // $log.info( 'onRowUpdated', e );
            // let rowNeedsToBeUpdate = self.fmeTaskPlanGridData.find(taskPlan == e.data);
            // if (rowNeedsToBeUpdate) {
            //     lodash.merge(rowNeedsToBeUpdate, e.data);
            // }
            if (self.indexNeedsToBeSelectedAfterUpdate != -1) {
                // console.log("selecting from Row Updated", self.selectedFmeTaskPlanRowIndex);
                e.component.selectRowsByIndexes(self.indexNeedsToBeSelectedAfterUpdate);
            }
            self.indexNeedsToBeSelectedAfterUpdate = -1;
            self.isTaskPlanGridCellUpdating = false;
        };
        gridConfig.onRowUpdating = ( e ) =>{
            // $log.info( 'onRowUpdating', e );
            self.isModified = true;
            self.isTaskPlanGridCellUpdating = true;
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
                                self.showMessageBox(data.message ? data.message : 'ENTER_VALID_LOGINID', self.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                            self.isTaskPlanGridCellUpdating = false;
                            reject();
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
        gridConfig.stateStoring = initGridStateStoring(self, self.fmeTaskPlanGridContainer, self.fmeTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.fmeTaskPlanGridContainer, self.fmeTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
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
        this.fmeTaskPlanRecordsForCaList = this.fmeTaskPlanGridData.filter(record => !record.dateCompleted && record.caRequired == 'T' && !record.canumber);
        if (this.fmeTaskPlanRecordsForCaList.length > 1) {
            this.enableFmeTaskPlanRecordsForCaOk = true;
            angular.element('#fmeTaskPlanRecordsForCa').modal('show');
            getGridInstance(this.fmeTaskPlanRecordsForCaGridContainer).selectRows(this.fmeTaskPlanRecordsForCaList, false);
        } else if (this.fmeTaskPlanRecordsForCaList.length) {
            this.continueCaCreation(this.fmeTaskPlanRecordsForCaList);
        } else {
            this.showMessageBox('THERE_ARE_NO_TASK_PLAN_RECORDS_WHERE_CA_REQUIRED_IS_CHECKED_BUT_NO_CA_IS_REFERENCED', this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    selectTaskPlanRecordsForCa () {
        this.continueCaCreation(getGridInstance(this.fmeTaskPlanRecordsForCaGridContainer).getSelectedRowsData());
    }

    continueCaCreation (rows) {

    }

    createLinkedCaCallback(caRecord, selectedLetters) {
        this.fmeTaskPlanRecordsForCaList.forEach(item.canumber = caRecord.canumber);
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
        this.$q.all(this.fmeTaskPlanRecordsForCaList.map(this.convertRowIntoLetter)).then(lines => {
            let params = {
                "parentRecord":        this.fmeRecord,     //Object from where you want to copy data to CA identification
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
                "skipLetterSelection": true
            };

            if (this.domain.ncData.nclines.length == 1) {
                params.allowLetterSelect = false;
                params.defaultLine = lines[0];
            }
            this.lockFme(this.fmeRecord.fmesn).then( data => {
                if (this.domain.lockedFmesn == this.fmeRecord.fmesn && !this.domain.lockedByOther) {
                    this.findFormLoaded.linkedCaCreation = true;
                    this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
                        openLinkedCaCreationPrompt( this, params);
                    }, 0);
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.showMessageBox("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        });
    }

    convertRowIntoLetter(row) {
        let lines = [
            `<b>${this.getVariMessage('ITEM')}</b>`,
            row.item,
            `<b>${this.getVariMessage('FUNCTIONS')}</b>`,
            row.functions,
            `<b>${this.getVariMessage('REQUIREMENTS')}</b>`,
            row.requirements,
            `<b>${this.getVariMessage('FAILURE_MODE')}</b>`,
            row.failureMode,
            `<b>${this.getVariMessage('EFFECTS')}</b>`,
            row.effects,
        ];
        let text = lines.join(`<br>${this.getVariMessage('DIVIDER')}<br>`);
        let params = {
            "module":       'FME',
            "businessUnit": row.businessUnit,
            "memoText":     text
        };
        return this.dataService.saveMemo(params).then(result => result.data).then(data => {
            return {
                "taskSequence":         row.taskSequence,
                "nclineMtsn":           data.mtsn,
                "businessUnit":         row.businessUnit,
                "defaultAttachmentGrp": 0
            };
        });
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
            if (fmeType) {
                if (row.rpn >= fmeType.riskPriorityExtrThres) {
                    row.caRequired = fmeType.riskPriorityExtrCaReq;
                } else if (row.rpn >= fmeType.riskPriorityHighThres && row.rpn < fmeType.riskPriorityExtrThres) {
                    row.caRequired = fmeType.riskPriorityHighCaReq;
                } else if (row.rpn >= fmeType.riskPriorityMedThres && row.rpn < fmeType.riskPriorityHighThres) {
                    row.caRequired = fmeType.riskPriorityMedCaReq;
                } else { // } else if (row.rpn < fmeType.riskPriorityMedThres) {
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
        this.showMessageBox('DELETING_TASK_PLAN_WILL_ALSO_DELETE_ASSOCIATED_RISK_ASSESSMENT_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteTasks();
            }
        });
    }

    deleteTasks() {
        let dataGrid = getGridInstance(this.fmeTaskPlanGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex = this.fmeTaskPlanGridData.indexOf(row);
            this.fmeTaskPlanGridData.splice(selectedRowIndex, 1);
        });
        this.resequence();
        // this.saveTaskPlans();
    }

    // clickResequence() {
    //     this.showMessageBox('YOU_ARE_ABOUT_TO_RESEQUENCE_TASK_PLAN_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(resp => {
    //         if (resp == this.enums.MESSAGE_DIALOG_BOX.YES) {
    //             this.resequence();
    //         }
    //     });
    // }

    resequence() {
        let unSortedList = angular.copy(this.fmeTaskPlanGridData);
        let sortedList = this.filter('orderBy')(unSortedList, 'taskSequence');
        for (let i = 0; i < sortedList.length; i++) {
            sortedList[i].taskSequence = i + 1;
        }
        this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...angular.copy(sortedList));
        this.saveTaskPlans();
    }

    clickComplete() {
        let row = this.getSelectedRow();
        if (row) {
            this.validateTaskPlan(row).this(success => {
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
                                this.focusCellByTaskPlan(field, "failureMode");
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
                                    this.focusCellByTaskPlan(field, "failureMode");
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.failureModeVal == 'N') {
                    if (taskPlan && taskPlan != '') {
                        let failureMode = this.findFailureMode(taskPlan.failureMode);
                        if (failureMode && failureMode.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_FAILURE_MODE_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan(field, "failureMode");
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
                                this.focusCellByTaskPlan(field, "detectionControl");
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
                                    this.focusCellByTaskPlan(field, "detectionControl");
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.detectionControlVal == 'N') {
                    if (taskPlan && taskPlan != '') {
                        let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                        if (detectionControl && detectionControl.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_DETECTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan(field, "detectionControl");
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
                                this.focusCellByTaskPlan(field, "preventionControl");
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
                                    this.focusCellByTaskPlan(field, "preventionControl");
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.preventionControlVal == 'N') {
                    if (taskPlan && taskPlan != '') {
                        let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                        if (preventionControl && preventionControl.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_PREVENTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    this.focusCellByTaskPlan(field, "preventionControl");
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
                if (taskPlan.caRequired == 'T') {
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
                    if (fmeType.specifiedRpn == 'P') {
                        this.showMessageBox('THE_RE_EVALUATION_RPN_VALUE_IS_GREATER_THAN_SPECIFIED_AND_THE_TASK_ROW_CANNOT_BE_COMPLETED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    } else if (fmeType.specifiedRpn == 'M') {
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

    validateTaskPlan (taskPlan) {
        return this.$q((resolve, reject) => {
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
        });
    }

    saveTaskPlans() {
        let request = {
            "fmesn":              this.fmeRecord.fmesn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.fmeRecord.businessUnit,
            "fmeTaskPlans":       this.fmeTaskPlanGridData,
        };

        return this.fmeTaskPlanService.saveFmeTaskPlans(request).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                this.isModified = false;
                this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...(data.fmeTaskPlanList ? data.fmeTaskPlanList : []));
                // this.resetTextRevisedFields();
                return true;
            }
        });
    }

    // Task Description Memo Section
    // getEditorConfigTaskDescription() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     editorConfig.onContentReady = (e) => {
    //         let instance = e.component;
    //         let quillInstane = instance.getQuillInstance();
    //         quillInstane.on('text-change', function (delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 self.updateTaskDescriptionText();
    //             }
    //         });
    //     };
    //     editorConfig.readOnly = 'vm.isScreenViewOnly';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.taskDescText',
    //         "readOnly": 'vm.isScreenViewOnly',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    // updateTaskDescriptionText() {
    //     let row = this.getSelectedRow();
    //     if (row != null) {
    //         this.isModified = true;
    //         row.isTaskPlanTextRevised = 'T';
    //         row.taskPlanText = this.taskDescText;
    //     }
    // }

    // // Task Results Memo Section
    // getEditorConfigForTaskResults() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     editorConfig.onContentReady = (e) => {
    //         let instance = e.component;
    //         let quillInstane = instance.getQuillInstance();
    //         quillInstane.on('text-change', function (delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 self.updateTaskResultsText();
    //             }
    //         });
    //     };
    //     editorConfig.readOnly = 'vm.isScreenViewOnly';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.taskResultsText',
    //         "readOnly": 'vm.isScreenViewOnly',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    // updateTaskResultsText(self) {
    //     let row = this.getSelectedRow();
    //     if (row != null) {
    //         this.isModified = true;
    //         row.isResultTextRevised = 'T';
    //         row.taskResultText = this.taskResultsText;
    //     }
    // }

    // // Attachment Bars Section
    // initAttachmentBars() {
    //     this.taskDescriptionAttachSettings = {
    //         "isViewOnly":          (this.isScreenViewOnly) ? true : false,
    //         "moduleType":          "FME",
    //         "canInsertAttachment": true,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false
    //     };

    //     this.taskResultsAttachSettings = {
    //         "isViewOnly":          (this.isScreenViewOnly) ? true : false,
    //         "moduleType":          "FME",
    //         "canInsertAttachment": true,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false
    //     };

    //     this.fmeTaskCodeAttachSettings = {
    //         "isViewOnly":          true,
    //         "moduleType":          "G",
    //         "canInsertAttachment": true,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false
    //     };

    //     this.fmeTaskTemplateAttachSettings = {
    //         "isViewOnly":          true,
    //         "moduleType":          "G",
    //         "canInsertAttachment": true,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false
    //     };

    //     this.setupAttachBars(this.taskDescriptionAttachSettings);
    //     this.setupAttachBars(this.taskResultsAttachSettings);
    //     this.setupAttachBars(this.fmeTaskCodeAttachSettings);
    //     this.setupAttachBars(this.fmeTaskTemplateAttachSettings);
    // }

    // saveTaskDescriptionAttachments(attachmentGrp) {
    //     let row = this.getSelectedRow();
    //     if (row != null) {
    //         this.isModified = true;
    //         row.attachGrpTaskPlan = attachmentGrp;
    //     }
    // }

    // saveTaskResultsAttachments(attachmentGrp) {
    //     let row = this.getSelectedRow();
    //     if (row != null) {
    //         this.isModified = true;
    //         row.attachGrpResult = attachmentGrp;
    //     }
    // }

    // openZoomMemoForm(element) {
    //     this.zoomElement = element;
    //     angular.element("#zoomMemo").modal("show");
    //     openZoomMemoForm(this);
    // }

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

    // openFmeTaskCodeGrid() {
    //     this.fmeTaskCodeGridData = angular.copy(this.fmeTaskCodeList);
    //     this.fmeTaskCodeGridConfig = this.getFmeTaskCodeGridConfig();
    //     angular.element('#FmeTaskCodeModal').modal('show');
    // }

    // getFmeTaskCodeGridConfig() {
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig.columns = this.fmeTaskPlanService.getFmeTaskCodeGridColumns(this.vari[0]);
    //     gridConfig.selection = {
    //         "mode":     "multiple",
    //         "pageSize": 5
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         superOnContentReady(e);
    //         let dataGrid = getGridInstance(this.fmeTaskCodeGridContainer);
    //         let keys = dataGrid.getSelectedRowKeys();
    //         if (keys.length == 0) {
    //             e.component.selectRowsByIndexes(0);
    //             let fmeTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
    //             this.fmeTaskCodeAttachSettings.attachmentGrp = fmeTaskCodeRowData.attachGrpTaskPlan;
    //         }
    //     };
    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             let fmeTaskCodeRowData = e.data;
    //             this.fmeTaskCodeAttachSettings.attachmentGrp = fmeTaskCodeRowData.attachGrpTaskPlan;
    //         }
    //     };

    //     gridConfig.onSelectionChanged = (e) => {
    //         this.loadFmeTaskCodeMemoText(e);
    //     };
    //     return gridConfig;
    // }

    // getEditorConfigTaskCodeText() {
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     editorConfig.readOnly = 'true';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.fmeTaskCodeText',
    //         "readOnly": 'true',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    saveAndNavBack() {
        let dataGrid = getGridInstance(this.fmeTaskPlanGridContainer);
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then((data) => {
                if (data) {
                    this.navBackToFmeProcessing();
                }
            });
        });
    }

    cancelAndNavBack() {
        this.isModified = false;
        this.navBackToFmeProcessing();
    }

    // loadFmeTaskCodeMemoText(e) {
    //     var self = this;
    //     e.currentSelectedRowKeys.forEach(function (rowData) {
    //         let fmeTaskCodeTextReqDto = {
    //             "moduleType":   "G",
    //             "rStatus":      "A",
    //             "mtsn":         rowData.taskPlanMtsn,
    //             "businessUnit": rowData.businessUnit
    //         };
    //         if (fmeTaskCodeTextReqDto.mtsn != null && fmeTaskCodeTextReqDto.mtsn != 0) {
    //             self.fmeTaskPlanService.getMemoText(fmeTaskCodeTextReqDto).then(data => {
    //                 self.fmeTaskCodeText = data.text;
    //             });
    //         } else {
    //             self.fmeTaskCodeText = '';
    //         }
    //     });
    // }

    // insertTaskByFmeTaskCode() {
    //     let dataGrid = getGridInstance(this.fmeTaskCodeGridContainer);
    //     let selectedRows = dataGrid.getSelectedRowsData(0);
    //     angular.element('#FmeTaskCodeModal').modal('hide');
    //     let lastSequence = this.findLastSequenceNumber();
    //     let row = this.getSelectedRow();
    //     if (row) {
    //         lastSequence = row.taskSequence;
    //         let offset = selectedRows.length;
    //         for (let dataIndex = 0; dataIndex < this.fmeTaskPlanGridData.length; dataIndex++) {
    //             if (this.fmeTaskPlanGridData[dataIndex].taskSequence > lastSequence) {
    //                 this.fmeTaskPlanGridData[dataIndex].taskSequence += offset;
    //             }
    //         }
    //     }
    //     this.insertTask(selectedRows, lastSequence);
    // }

    insertTask(selectedRows, lastSequence) {
        if (!selectedRows) {
            return;
        }

        let nullFields = [
            "dateCompleted", "completedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid",
            "item", "functions", "requirements", "failureMode", "severity", "causes", "preventionControl",
            "occurrence", "detectionControl", "detection", "canumber", "action", "reEvalSeverity",
            "reEvalOccurrence", "reEvalDetection", "klass"
        ];

        // let nullFields = [
        //     "parentTpsn", "dateCompleted", "completedBy", "dateInspected", "inspectedBy", "dateModified",
        //     "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid", "scheduledStartDate", "riskAssessmentLevel",
        //     "organization"
        // ];

        for (let i = 0; i < selectedRows.length; i++) {
            let taskObject = {
                "fmesn":        this.fmeRecord.fmesn,
                "businessUnit": this.userData.businessUnit,
                "rpn":          0,
                "reEvalRpn":    0,
                // "taskCode":              selectedRows[i].taskCode,
                // "taskDesc":              selectedRows[i].taskDesc,
                "whoModified":  this.userData.loginId,
                // "isHeader":              selectedRows[i].header,
                "taskSequence": ++lastSequence,
                // "taskPlanMtsn":          selectedRows[i].taskPlanMtsn,
                // "attachGrpTaskPlan":     selectedRows[i].attachGrpTaskPlan,
                // "isTaskPlanTextRevised": this.isNullOrEmpty(selectedRows[i].taskPlanMtsn) ? "F" : "T",
                // "taskPlanText":          null,
                // "resultMtsn":            0,
                // "attachGrpResult":       0,
                // "isResultTextRevised":   "F",
                // "inspectComplete":       "F",
                "taskComplete": "F",
                "existInDb":    "F",
                "occurrence":   0,
                "daysRequired": 0,
                // "predecessorId":         0,
                "caRequired":   "F",
                // "percentComplete":       0,
                // "effectiveness":         0,
                "tpsn":         0,
                "revision":     0,
                // "taskId":                1,
                "escsn":        1
            };

            nullFields.forEach(field => {
                taskObject[field] = null;
            });
            this.fmeTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans();
    }

    isEditCaRequiredAllowed () {
        return this.domain.fmePwadmin && this.domain.fmePwadmin.alwOverrideCaReq == 'T';
    }

    getRpnColor(rpn) {
        let fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.riskPriorityExtrThres && fmeType.riskPriorityHighThres
                && fmeType.riskPriorityMedThres && fmeType.riskPriorityLowThres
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

    // Task Plan Template Grid Section
    // openTaskPlanTemplateGrid() {
    //     this.taskPlanTemplateUpper = [];
    //     this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
    //     this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
    //     let params = {
    //         "RStatus":      "A",
    //         "appliesToFME": "T",
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     this.fmeTaskPlanService.getFmeTaskPlanTemplateList(params).then(data => {
    //         if (data.message) {
    //             this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             this.taskPlanTemplateUpper = data.taskPlanTemplates ? data.taskPlanTemplates : [];
    //             angular.element('#FmeTaskPlanTemplateModal').modal('show');
    //         }
    //     });
    // }

    // getTaskPlanTemplateUpperGridConfig() {
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig.columns = this.fmeTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             this.fmeTaskTemplateText = '';
    //             let rows = gridGetSelectedRowsDataAll(this.taskPlanTemplateUpperGridContainer);
    //             this.taskPlanTemplateLower = rows[0].fmeTaskPlanTemplateLower;
    //         }
    //     };
    //     gridConfig.paging = {
    //         "pageSize": 5
    //     };
    //     return gridConfig;
    // }

    // getTaskPlanTemplateLowerGridConfig() {
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig.columns = this.fmeTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
    //     gridConfig.paging = {
    //         "pageSize": 5
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         superOnContentReady(e);
    //         let dataGrid = getGridInstance(this.taskPlanTemplateLowerGridContainer);
    //         let keys = dataGrid.getSelectedRowKeys();
    //         if (keys.length == 0) {
    //             e.component.selectRowsByIndexes(0);
    //             let fmeTaskCodeRowData = e.component.getSelectedRowsData(0)[0];
    //             if (fmeTaskCodeRowData) {
    //                 this.fmeTaskTemplateAttachSettings.attachmentGrp = fmeTaskCodeRowData.attachGrpTaskPlan;
    //             }
    //         }
    //     };
    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             let fmeTaskCodeRowData = e.data;
    //             this.fmeTaskTemplateAttachSettings.attachmentGrp = fmeTaskCodeRowData.attachGrpTaskPlan;
    //         }
    //     };

    //     gridConfig.onSelectionChanged = (e) => {
    //         // this.loadFmeTaskTemplateMemoText(e);
    //     };
    //     return gridConfig;
    // }

    // loadFmeTaskTemplateMemoText(e) {
    //     var self = this;
    //     e.currentSelectedRowKeys.forEach(function (rowData) {
    //         let fmeTaskTemplateTextReqDto = {
    //             "moduleType":   "G",
    //             "rStatus":      "A",
    //             "mtsn":         rowData.taskPlanMtsn,
    //             "businessUnit": self.userData.businessUnit
    //         };
    //         if (fmeTaskTemplateTextReqDto.mtsn != null && fmeTaskTemplateTextReqDto.mtsn != 0) {
    //             self.fmeTaskPlanService.getMemoText(fmeTaskTemplateTextReqDto).then(data => {
    //                 self.fmeTaskTemplateText = data.text;
    //             });
    //         } else {
    //             self.fmeTaskTemplateText = '';
    //         }
    //     });
    // }

    // insertTaskUsingTemplate() {
    //     angular.element('#FmeTaskPlanTemplateModal').modal('hide');
    //     let lastSequence = this.findLastSequenceNumber();
    //     let selectedRowsCopy = angular.copy(this.taskPlanTemplateLower);
    //     selectedRowsCopy.sort((a, b)=>{
    //         return a.taskSequence - b.taskSequence;
    //     });
    //     this.insertTask(selectedRowsCopy, lastSequence);
    // }

    navBackToFmeProcessing() {
        this.$state.go('app.failuremodeeffects.fmeprocessing');
    }

    // initDragging ( $gridElement, self ) {
    //     $gridElement.find( '.myRow' ).draggable( {
    //         "cursor": "move",
    //         "helper": 'clone',
    //         "start":  function ( event, ui ) {
    //             var $originalRow = $( this ),
    //                 $clonedRow = ui.helper;
    //             var $originalRowCells = $originalRow.children(),
    //                 $clonedRowCells = $clonedRow.children();
    //             for ( var i = 0; i < $originalRowCells.length; i++ ) {
    //                 $( $clonedRowCells.get( i ) ).width( $( $originalRowCells.get( i ) ).width() );
    //             }
    //             $clonedRow
    //                 .width( $originalRow.width() )
    //                 .addClass( 'drag-helper' );
    //         }
    //     } );
    //     $gridElement.find( '.myRow' ).droppable( {
    //         "drop": function ( event, ui ) {
    //             let draggingRowKey = ui.draggable.data( "keyValue" );
    //             let targetRowKey = $( event.target ).data( "keyValue" );
    //             let draggingIndex = null;
    //             let targetIndex = null;
    //             draggingIndex = self.fmeTaskPlanGridData.indexOf( draggingRowKey );
    //             targetIndex = self.fmeTaskPlanGridData.indexOf( targetRowKey );
    //             // if (self.draggingAllowed(self, draggingIndex, targetIndex)) {
    //             let draggingSequence = null;
    //             let targetSequence = null;
    //             draggingSequence = draggingRowKey.taskSequence;
    //             targetSequence = targetRowKey.taskSequence;
    //             var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
    //             var moveTo = angular.copy( self.fmeTaskPlanGridData[targetIndex] );
    //             self.fmeTaskPlanGridData.forEach(row => {
    //                 if (row.taskSequence > Math.min(targetSequence, draggingSequence) && row.taskSequence < Math.max(targetSequence, draggingSequence)) {
    //                     row.taskSequence += draggingDirection;
    //                 }
    //             });
    //             self.fmeTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
    //             self.fmeTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
    //             $gridElement.dxDataGrid( "instance" ).refresh();
    //             $gridElement.dxDataGrid( "instance" ).repaint();
    //             // }
    //         }
    //     } );
    // }

    // draggingAllowed(self, draggingIndex, targetIndex) {
    //     let index;
    //     for (index = Math.min(draggingIndex, targetIndex); index <= Math.max(draggingIndex, targetIndex); index += 1) {
    //         if (self.fmeTaskPlanGridData[index].isHeader === "T") {
    //             return false;
    //         }
    //     }
    //     return true;
    // }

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
                this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...newFmeTaskPlanGridData);
                this.fmeTaskPlanGridData.forEach(this.updateRpn);
                this.fmeTaskPlanGridData.forEach(this.updateReEvalRpn);
            }
        });
    }

    openPersonApprovalGroupModal(index) {
        this.loginIdFindFormClickIndex = index;
        this.findFormLoaded.loginId = true;
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false);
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

    // openRiskAssessmentModal(rowIndex) {
    //     let dataGrid = getGridInstance(this.fmeTaskPlanGridContainer);
    //     let selectedRow = dataGrid.getKeyByRowIndex(rowIndex);
    //     this.occurrence = selectedRow.occurrence;
    //     this.effectiveness = selectedRow.effectiveness;
    //     this.organization = selectedRow.organization;
    //     this.riskAssessmentLevel = selectedRow.riskAssessmentLevel;
    //     this.riskDesc = selectedRow.riskDesc;
    //     this.riskMitigations = selectedRow.riskMitigations;
    //     this.riskModalModified = false;
    //     this.currentSelectedFmeTaskPlanRow = selectedRow;
    //     dataGrid.selectRowsByIndexes(rowIndex);
    //     angular.element('#riskAssessmentModal').modal('show');
    // }

    // calculateRiskNumber() {
    //     return (!this.occurrence || !this.organization || !this.effectiveness) ? 0 : this.occurrence * this.organization * this.effectiveness;
    // }

    // riskAssessmentModalClickOk() {
    //     let row = this.getSelectedRow();
    //     if (this.riskModalModified && row) {
    //         row.occurrence = this.occurrence;
    //         row.effectiveness = this.effectiveness;
    //         row.organization = this.organization;
    //         row.riskAssessmentLevel = this.riskAssessmentLevel;
    //         row.effectiveness = this.effectiveness;
    //         row.riskDesc = this.riskDesc;
    //         row.riskMitigations = this.riskMitigations;
    //         this.isModified = true;
    //     }
    //     angular.element('#riskAssessmentModal').modal('hide');
    // }

    // setRiskModalModified() {
    //     this.riskModalModified = true;
    // }

    // updateViews() {
    //     let row = this.getSelectedRow();
    //     if (row) {
    //         this.updateMemoText(row);
    //         this.taskDescriptionAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
    //         this.taskResultsAttachSettings.attachmentGrp = row.attachGrpResult;
    //     }
    // }

    // updateMemoText (row) {
    //     this.taskDescText = '';
    //     this.taskResultsText = '';
    //     this.getMemoText(row.taskPlanMtsn, false);
    //     this.getMemoText(row.resultMtsn, true);
    //     row.isTaskPlanTextRevised = 'F';
    //     row.isResultTextRevised = 'F';
    // }

    // getMemoText(mtsn, isResult) {
    //     let resultTextReqDto = {
    //         "moduleType":   "FME",
    //         "rStatus":      "A",
    //         "mtsn":         mtsn,
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     if ( resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0 ) {
    //         this.fmeTaskPlanService.getMemoText( resultTextReqDto )
    //             .then( data => {
    //                 if (isResult) {
    //                     this.taskResultsText = data.text;
    //                 } else {
    //                     this.taskDescText = data.text;
    //                 }
    //             });
    //     }
    // }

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
            let rows = getGridInstance(self.fmeTaskPlanGridContainer).getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].detectionControl = data[0].detectionControl;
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
            let rows = getGridInstance(self.fmeTaskPlanGridContainer).getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].preventionControl = data[0].preventionControl;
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
            let rows = getGridInstance(self.fmeTaskPlanGridContainer).getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].failureMode = data[0].failureMode;
            }
        }
    }

    // validateAndSetTaskCode(taskCode, rowIndex, cellElement, self) {
    //     let index = self.fmeTaskCodeList.findIndex(row => row.taskCode === taskCode);
    //     if (index > -1) {
    //         self.setTaskCodeData(self.fmeTaskCodeList[index], rowIndex);
    //     } else {
    //         self.messageDialogBoxService.show(self.getVariMessage("INVALID_TASK_CODE"), self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
    //             let dataGrid = getGridInstance(self.fmeTaskPlanGridContainer);
    //             dataGrid.focus(cellElement);
    //             dataGrid.editCell(rowIndex, "taskCode");
    //         });
    //     }
    // }

    // setTaskCodeData(taskCodeData, rowIndex) {
    //     let datagrid = getGridInstance(this.fmeTaskPlanGridContainer);
    //     let key = datagrid.getKeyByRowIndex(rowIndex);
    //     let index = this.fmeTaskPlanGridData.findIndex(row => row.fmeTaskPlanPk === key.fmeTaskPlanPk);
    //     if (index > -1) {
    //         this.fmeTaskPlanGridData[index].taskCode = taskCodeData.taskCode;
    //         this.fmeTaskPlanGridData[index].taskDesc = taskCodeData.taskDesc;
    //         this.fmeTaskPlanGridData[index].isHeader = taskCodeData.header;
    //         this.isModified = true;
    //     }
    // }

    // validateTaskSequence(value, rowIndex, cellElement, self) {
    //     if (self.isNullOrEmpty(value)) {
    //         self.showMessageBox("INVALID_TASK_SEQUENCE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
    //             this.timeout(() => {
    //                 let dataGrid = getGridInstance(self.fmeTaskPlanGridContainer);
    //                 dataGrid.focus(cellElement);
    //                 dataGrid.editCell(rowIndex, "taskSequence");
    //             }, 100);
    //         });
    //         return false;
    //     } else {
    //         return true;
    //     }
    // }

    validateDateActionDue(value, rowIndex, cellElement, self) {
        if (self.domain.getFmeType() && self.domain.getFmeType().reqTaskActionDueDate == 'T' && self.isNullOrEmpty(value)) {
            self.showMessageBox("INVALID_ACTION_DUE_DATE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    let dataGrid = getGridInstance(self.fmeTaskPlanGridContainer);
                    dataGrid.focus(cellElement);
                    dataGrid.editCell(rowIndex, "taskSequence");
                }, 100);
            });
            return false;
        } else {
            return true;
        }
    }

    validateAssignTo(value, data, rowIndex, cellElement, self) {
        if (self.isNullOrEmpty(data.dateActionDue) && !self.isNullOrEmpty(value)) {
            self.showMessageBox('INVALID_DATE_ACTION_DUE', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    let dataGrid = getGridInstance(self.fmeTaskPlanGridContainer);
                    dataGrid.focus(cellElement);
                    dataGrid.editCell(rowIndex, "assignTo");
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

    // openPresentationModal() {
    //     openFmeStatusPresentationModal(this.fmeTaskPlanGridData, this.fmeRecord);
    // }

    // resetTextRevisedFields() {
    //     this.fmeTaskPlanGridData.forEach(row => {
    //         row.isTaskPlanTextRevised = "F";
    //         row.isResultTextRevised = "F";
    //     });
    // }

    // isAssociatedTaskPlansOfHeaderCompleted(headerRow) {
    //     let isCompleted = true;
    //     let fmeTaskList = angular.copy(this.fmeTaskPlanGridData);
    //     fmeTaskList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1);
    //     let index = fmeTaskList.findIndex(item => (item.taskCode == headerRow.taskCode) && (item.taskSequence == headerRow.taskSequence));
    //     for (let i = index + 1; i < fmeTaskList.length; i++) {
    //         if (fmeTaskList[i].isHeader == 'T') {
    //             break;
    //         }
    //         if (fmeTaskList[i].taskComplete != 'T') {
    //             isCompleted = false;
    //             break;
    //         }
    //     }
    //     return isCompleted;
    // }
}

export default FmeTaskPlanController;
