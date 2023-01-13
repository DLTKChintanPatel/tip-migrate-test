// LINT_TAG CEE3442ED669E85E6CA540428652AA2357991EE7D4A095F03C0EA0BAD4F142E3
'use strict';
import $log from 'hlog';
import RiskManagementController from '../riskManagement.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

import GridController from '../../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowsData, initGridStateStoring, getToolBarConfig, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridGetSelectedRowKeys } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openDetectionControlFindForm } from '../../common/detectionControlFindForm/detectionControlFindForm.controller';
import { openPreventionControlFindForm } from '../../common/preventionControlFindForm/preventionControlFindForm.controller';
import { openFailureModeFindForm } from '../../common/failureModeFindForm/failureModeFindForm.controller';
import { openLinkedCaCreationPrompt } from '../../common/linkedCaCreationPrompt/linkedCaCreationPrompt.controller';
import lodash from 'lodash';

class RskTaskPlanController extends RiskManagementController {
    constructor(dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, $compile, $filter, messageDialogBoxService, notificationService, rskTaskPlanService) {
        super('rskTaskPlan', dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        this.filter = $filter;
        this.rskTaskPlanService = rskTaskPlanService;
        this.$compile = $compile;

        this.rskTaskPlanGridContainer = this.enums.RSK_TASK_PLAN_GRID_CONTAINER;
        this.rskTaskPlanGridGenericName = this.enums.RSK_TASK_PLAN_GRID_GENERIC_NAME;
        this.rskTaskPlanRecordsForCaGridContainer = this.enums.RSK_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER;
        this.rskTaskPlanRecordsForCaGridGenericName = this.enums.RSK_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME;

        // this.rskTaskCodeGridContainer = this.enums.RSK_TASK_CODE_GRID_CONTAINER;
        // this.taskPlanTemplateUpperGridContainer = this.enums.RSK_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        // this.taskPlanTemplateLowerGridContainer = this.enums.RSK_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;

        this.forceLoadRskTaskRelatedMemo = false;

        this.activate();

        $scope.$on( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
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

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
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
        this.rskRecord = this.domain.getRskRecord();
        this.detectionControlList = [];
        this.preventionControlList = [];
        this.failureModeList = [];
        this.rskTaskPlanRecordsForCaList = [];
        this.rskTaskPlanGridData = [];
        this.originalRskTaskPlanGridData = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.rskRecord.rskStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;
        this.enableRskTaskPlanRecordsForCaOk = false;
        this.assignToField = "assignTo";

        if (!this.isScreenViewOnly && this.domain.lockedSnInCurrentSession != this.rskRecord.rsksn) {
            this.lockRsk(this.rskRecord.rsksn);
            this.subscribeRskRecord();
        }

        if (this.domain.rskData.rskType.restrictTaskCompletion === 'T' && (this.userData.loginId !== this.rskRecord.rskWhoResp)) {
            this.isTaskPlanRestrictToClose = true;
        }

        this.taskDescriptionComment = {
            "id":            "taTask",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this,
            "bindValue":     "taskDescText",
            "ngChangeEvent": this.updateTaskDescriptionText
        };

        // this.taskResultsComment = {
        //     "id":            "taFollow",
        //     "isReadOnly":    this.isScreenViewOnly,
        //     "dataSource":    this,
        //     "bindValue":     "taskResultsText",
        //     "ngChangeEvent": this.updateTaskResultsText
        // };

        this.selectedRskTaskPlanRowIndex = -1;
        // this.indexNeedsToBeSelectedAfterUpdate = -1;
        // this.isTaskPlanGridCellUpdating = false;

        this.loadRskTaskPlanGrid().then(() => {
            if (!this.rskTaskPlanGridConfig) {
                this.rskTaskPlanGridConfig = this.getRskTaskPlanGridConfig(this);
            }
            if (!this.rskTaskPlanRecordsForCaGridConfig) {
                this.rskTaskPlanRecordsForCaGridConfig = this.getRskTaskPlanRecordsForCaGridConfig(this);
            }
        });
    }

    getRskTaskPlanGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.rskTaskPlanService.getRskTaskPlanGridColumns( self.vari[0], self, self.scope, self.$compile );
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
            if (self.rskTaskPlanGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0) {
                    self.selectedRskTaskPlanRowIndex = self.selectedRskTaskPlanRowIndex ? self.selectedRskTaskPlanRowIndex : 0;
                    if (self.selectedRskTaskPlanRowIndex >= 0)
                        e.component.selectRowsByIndexes(self.selectedRskTaskPlanRowIndex);
                    else if (self.rskTaskPlanGridData && self.rskTaskPlanGridData.length > 0) {
                        self.selectedRskTaskPlanRowIndex = 0;
                        e.component.selectRowsByIndexes(0);
                    }
                    self.updateViews();
                } else if (self.rskTaskPlanGridData) {
                    let index = this.rskTaskPlanGridData.findIndex(row => row.rskTaskPlanPk === keys[0].rskTaskPlanPk);
                    if (index >= 0) {
                        self.selectedRskTaskPlanRowIndex = index;
                        e.component.selectRowsByIndexes(index);
                        if (self.forceLoadRskTaskRelatedMemo) {
                            self.updateViews();
                            self.forceLoadRskTaskRelatedMemo = false;
                        }
                    }
                }
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == "dataRow") {
                if (e.dataField == "risk") {
                    e.editorOptions.maxLength = 30;
                }
                if (e.dataField == "ptAreasOfImp") {
                    e.editorOptions.maxLength = 50;
                }
                if (e.dataField == "action") {
                    e.editorOptions.maxLength = 255;
                }

                if (e.dataField == "severity") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.severity = args.value;
                        self.updateRiskRatio(e.row.data);
                    };
                } else if (e.dataField == "likelihood") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.likelihood = args.value;
                        self.updateRiskRatio(e.row.data);
                    };
                } else if (e.dataField == "reEvalSeverity") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.reEvalSeverity = args.value;
                        self.updateReEvalRiskRatio(e.row.data);
                    };
                } else if (e.dataField == "reEvalLikelihood") {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.reEvalLikelihood = args.value;
                        self.updateReEvalRiskRatio(e.row.data);
                    };
                }
            }
        };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );

            if ( e.data ) {
                // e.component.selectRows(e.key, false);
                if (e.column.dataField == 'dateExtended' && !e.data.dateActionDue) {
                    e.cancel = true;
                }
                let rskType = this.domain.getRskType();
                if (e.column.dataField == 'dateCompleted' && rskType && rskType.editTaskPlanDateComplete != 'T') {
                    e.cancel = true;
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowKeys.length > 0 ) {
                let currentRow = e.component.getRowIndexByKey(e.selectedRowKeys[0]);
                if ( ( self.selectedRskTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    self.selectedRskTaskPlanRowIndex = currentRow;
                    if (self.isModified) {
                        self.isModified = false;
                        e.component.saveEditData().then(() => {
                            self.saveTaskPlans().then((success) => {
                                if (success) {
                                    e.component.selectRowsByIndexes(currentRow);
                                }
                            });
                        } );
                    }
                    self.updateViews();
                }
            }
        };

        gridConfig.onRowRemoved = ( e ) => {
            // $log.info( 'onRowRemoved', e );
            gridSaveEditData( self.rskTaskPlanGridContainer );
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

        gridConfig.customizeColumns = (columns) => {
            for (let i = 0;i < columns.length;i++) {
                columns[i].visibleIndex = i;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.rskTaskPlanGridContainer, self.rskTaskPlanGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.rskTaskPlanGridContainer, self.rskTaskPlanGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    setScreenViewOnly () {
        this.gridCanEdit = false;
        this.isScreenViewOnly = true;
    }

    validateAndSetLoginIdData(loginId, rowIndex, cellElement, field, self) {
        if (!this.isNullOrEmpty(loginId)) {
            let params = {
                "loginId":      loginId,
                "businessUnit": self.userData.businessUnit
            };
            self.rskTaskPlanService.validateAssignToData( params ).then( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        let msgKey = field == "assignTo" ?
                            "ENTER_VALID_LOGINID_OR_APPROVAL_GROUP" :
                            "THE_LOGIN_ID_OR_APPROVAL_GROUP_ENTERED_IS_NOT_VALID";
                        self.showMessageBox(msgKey, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            self.focusCellByTaskPlan(field, null, rowIndex, cellElement);
                        });
                    } else {
                        self.showMessageBox(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    self.setOwnerOrAssignToData(loginId, field, rowIndex, self);
                }
            } );
        } else {
            self.setOwnerOrAssignToData(loginId, field, rowIndex, self);
        }
    }

    setOwnerOrAssignToData(loginId, field, rowIndex, self) {
        let datagrid = getGridInstance(this.rskTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(rowIndex);
        let index = this.rskTaskPlanGridData.findIndex(row => row.rskTaskPlanPk === key.rskTaskPlanPk);
        if (index > -1) {
            self.rskTaskPlanGridData[index][field] = loginId;
            self.isModified = true;
        }
    }

    drillDownInfoForAssignTo(index, dataField) {
        let datagrid = getGridInstance(this.rskTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            this.findFormLoaded.infoDrillDown = true;
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data[dataField], this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    getRskTaskPlanRecordsForCaGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.rskTaskPlanService.getTaskPlanRecordsForCaColumns( self.vari[0], self );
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
            self.enableRskTaskPlanRecordsForCaOk = e.selectedRowsData.length > 0;
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.rskTaskPlanRecordsForCaGridContainer, self.rskTaskPlanRecordsForCaGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.rskTaskPlanRecordsForCaGridContainer, self.rskTaskPlanRecordsForCaGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    mapSeverityToValue (severity) {
        let rskType = this.domain.getRskType();
        if (rskType) {
            switch (severity) {
                case 'Acceptable':
                    return rskType.riskEvalAcceptable;
                case 'Tolerable':
                    return rskType.riskEvalTolerable;
                case 'Undesirable':
                    return rskType.riskEvalUndesirable;
                case 'Intolerable':
                    return rskType.riskEvalIntolerable;
                default:
                    return null;
            }
        } else {
            return null;
        }
    }

    mapLikelihoodToValue (likelihood) {
        let rskType = this.domain.getRskType();
        if (rskType) {
            switch (likelihood) {
                case 'Rare':
                    return rskType.riskEvalRare;
                case 'Improbable':
                    return rskType.riskEvalImprobable;
                case 'Possible':
                    return rskType.riskEvalPossible;
                case 'Probable':
                    return rskType.riskEvalProbable;
                default:
                    return null;
            }
        } else {
            return null;
        }
    }

    calculateRiskRatio (severity, likelihood) {
        let severityValue = this.mapSeverityToValue(severity);
        let likelihoodValue = this.mapLikelihoodToValue(likelihood);
        return severityValue != null && likelihoodValue != null ? severityValue * likelihoodValue : null;
    }

    getRiskImpactLabel (riskRatio) {
        let rskType = this.domain.getRskType();
        if (rskType) {
            if (riskRatio < rskType.riskPriorityMedThres) {
                return this.getVariMessage('RISK_IMPACT_LOW');
            } else if (riskRatio >= rskType.riskPriorityMedThres && riskRatio < rskType.riskPriorityHighThres) {
                return this.getVariMessage('RISK_IMPACT_MEDIUM');
            } else if (riskRatio >= rskType.riskPriorityHighThres && riskRatio < rskType.riskPriorityExtrThres) {
                return this.getVariMessage('RISK_IMPACT_HIGH');
            } else if (riskRatio >= rskType.riskPriorityExtrThres) {
                return this.getVariMessage('RISK_IMPACT_EXTREME');
            } else {
                return null;
            }
        } else {
            return null;
        }
    }

    mapRiskRatiosToRiskImpact (rows) {
        return this.getRiskImpactLabel(Math.max(...rows.map(row => row.riskRatio)));
    }

    updateRiskRatio (row) {
        let oldRiskRatio = row.riskRatio;
        row.riskRatio = this.calculateRiskRatio(row.severity, row.likelihood);
        row.riskImpact = row.severity != null && row.likelihood != null ? this.getRiskImpactLabel(row.riskRatio) : null;
        if (oldRiskRatio != row.riskRatio && row.riskRatio > 0) {
            let rskType = this.domain.getRskType();
            if (row.riskRatio >= rskType.riskPriorityExtrThres) {
                if (rskType && rskType.usingCaTrace == 'T') {
                    row.caRequired = rskType.riskPriorityExtrCaReq;
                }
                row.reEvalRequired = rskType.riskPriorityExtrReEvalReq;
            } else if (row.riskRatio >= rskType.riskPriorityHighThres && row.riskRatio < rskType.riskPriorityExtrThres) {
                if (rskType && rskType.usingCaTrace == 'T') {
                    row.caRequired = rskType.riskPriorityHighCaReq;
                }
                row.reEvalRequired = rskType.riskPriorityHighReEvalReq;
            } else if (row.riskRatio >= rskType.riskPriorityMedThres && row.riskRatio < rskType.riskPriorityHighThres) {
                if (rskType && rskType.usingCaTrace == 'T') {
                    row.caRequired = rskType.riskPriorityMedCaReq;
                }
                row.reEvalRequired = rskType.riskPriorityMedReEvalReq;
            } else {
                if (rskType && rskType.usingCaTrace == 'T') {
                    row.caRequired = rskType.riskPriorityLowCaReq;
                }
            }
        }
    }

    updateReEvalRiskRatio (row) {
        row.reEvalRiskRatio = this.calculateRiskRatio(row.reEvalSeverity, row.reEvalLikelihood);
        row.reEvalRiskImpact = row.reEvalSeverity != null && row.reEvalLikelihood != null ? this.getRiskImpactLabel(row.reEvalRiskRatio) : null;
    }

    // Open RSK Task Plan records for CA selection modal
    openRskTaskPlanRecordsForCaModal () {
        let dataGrid = getGridInstance(this.rskTaskPlanGridContainer);
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then(() => {
                this.rskTaskPlanRecordsForCaList = this.rskTaskPlanGridData.filter(record => !record.dateCompleted && record.caRequired == 'T' && !record.caNumber);
                if (this.rskTaskPlanRecordsForCaList.length > 1) {
                    this.enableRskTaskPlanRecordsForCaOk = true;
                    angular.element('#rskTaskPlanRecordsForCa').modal('show');
                    getGridInstance(this.rskTaskPlanRecordsForCaGridContainer).selectRows(this.rskTaskPlanRecordsForCaList, false);
                } else if (this.rskTaskPlanRecordsForCaList.length) {
                    this.createCa(this.rskTaskPlanRecordsForCaList);
                } else {
                    this.showMessageBox('THERE_ARE_NO_TASK_PLAN_RECORDS_WHERE_CA_REQUIRED_IS_CHECKED_BUT_NO_CA_IS_REFERENCED', this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        });
    }

    selectTaskPlanRecordsForCa () {
        this.createCa(getGridInstance(this.rskTaskPlanRecordsForCaGridContainer).getSelectedRowsData());
    }

    createLinkedCaCallback(caRecord, selectedLetters) {
        this.rskTaskPlanRecordsForCaList.forEach(item => item.caNumber = caRecord.caNumber);
        this.saveTaskPlans().then(success => {
            if (success) {
                this.$state.go('app.correctiveaction.caidentification', { "casn": caRecord.casn, "caReturnState": this.$state.current.name });
            }
        });
    }

    createCa (rows) {
        let propertyMap = {
            "caPn":          "rskPn",
            "caPnRev":       "rskPnRev",
            "caSupplier":    "rskSupplier",
            "siteCode":      "siteCode",
            "caContract":    "rskContract",
            "caProject":     "rskProject",
            "modLinkSn":     "rsksn",
            "caProgramCode": "rskProgramcode",
            "caSummary":     "rskSummary",
            "caSupPn":       "rskSupPn",
            "mfgPartNumber": "mfgPartNumber",
        };
        let list = this.rskTaskPlanRecordsForCaList.map(row => this.convertRowIntoLetter(row));
        let copiedRecord = angular.copy(this.rskRecord);
        copiedRecord.maxRiskImpact = this.mapRiskRatiosToRiskImpact(this.rskTaskPlanRecordsForCaList);
        copiedRecord.rskTaskPlanGridData = this.rskTaskPlanGridData;
        copiedRecord.rskTaskPlanRecordsForCaList = this.rskTaskPlanRecordsForCaList;
        this.$q.all(list).then(lines => {
            let params = {
                "parentRecord":        copiedRecord,     //Object from where you want to copy data to CA identification
                "parentLines":         lines,       //Object(s) from where you want to copy data to CA Discrepancy
                "propertyMap":         propertyMap,      //Map which map properties of two module
                "currentModule":       'RSK',           //Module in which you are currently in
                "letterFieldName":     'taskSequence',    //Filed name of letter eg: ncLetter, chLetter
                "allowLetterSelect":   true,     //If you want to create CA using multiple letter then true, else false
                "defaultLine":         null,     //allowLetterSelect is false than set the current line as default line
                "caDataField":         'rsknumber',       //casn or caNumber in defaultLine/parentLines
                "moduleFk":            this.domain.getRskType().rskTypePk,
                "moduleRev":           this.domain.getRskType().typeRev,
                "moduleName":          "RSK",
                "moduleSn":            this.rskRecord.rsksn,
                "screenName":          "rskProcessing",
                "skipLetterSelection": true,
            };

            if (lines.length == 1) {
                params.allowLetterSelect = false;
                params.defaultLine = lines[0];
            }
            this.lockRsk(this.rskRecord.rsksn).then( data => {
                this.timeout(() => {
                    if (this.domain.lockedSnInCurrentSession == this.rskRecord.rsksn && !this.domain.currentRecordLockedByOther) {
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
            `<b>${this.getVariMessage('RISK')}</b>`,
            row.risk && row.risk.trim() ? row.risk : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('POTENTIAL_AREA_OF_IMPACT')}</b>`,
            row.ptAreasOfImp && row.ptAreasOfImp.trim() ? row.ptAreasOfImp : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('SEVERITY')}</b>`,
            row.severity && row.severity.trim() ? row.severity : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('LIKELIHOOD')}</b>`,
            row.likelihood && row.likelihood.trim() ? row.likelihood : this.getVariMessage('NO_DATA'),
        ];
        let text = lines.join(`<br>${this.getVariMessage('DIVIDER')}<br>`);
        let params = {
            "module":       'RSK',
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
                (this.domain.getRskType() && this.domain.getRskType().usingCaTrace != 'T') ||
                (this.domain.rskPwadmin && this.domain.rskPwadmin.allowCaDocumentCreation != 'T') ||
                (this.rskRecord.rskStatus != 'WP'));
    }

    clickDelete() {
        this.showMessageBox('DO_YOU_WISH_TO_DELETE_THIS_TASK_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteTask();
            }
        });
    }

    deleteTask() {
        let dataGrid = getGridInstance(this.rskTaskPlanGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex = this.rskTaskPlanGridData.indexOf(row);
            this.rskTaskPlanGridData.splice(selectedRowIndex, 1);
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
        this.rskTaskPlanGridData.sort((first, second) => {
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
        gridSaveEditData(this.rskTaskPlanGridContainer).then(() => {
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
        });
    }

    focusCellByTaskPlan(field, taskPlan, rowIndex, cellElement) {
        let dataGrid = getGridInstance(this.rskTaskPlanGridContainer);
        if (!rowIndex) {
            rowIndex = dataGrid.getRowIndexByKey(taskPlan);
        }
        if (!cellElement) {
            cellElement = dataGrid.getCellElement(rowIndex, field);
        }
        if (rowIndex >= 0) {
            dataGrid.focus(cellElement);
            dataGrid.editCell(rowIndex, field);
            dataGrid.selectRowsByIndexes(rowIndex);
        }
    }

    validateCaRequired (taskPlan) {
        return this.$q((resolve, reject) => {
            let rskType = this.domain.getRskType();
            if (rskType) {
                if (taskPlan.caRequired == 'T' && rskType.usingCaTrace == 'T') {
                    if (!taskPlan.caNumber) {
                        if (rskType.alwTaskPlanCompleteWoCa == 'P') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (rskType.alwTaskPlanCompleteWoCa == 'M') {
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
            let rskType = this.domain.getRskType();
            if (rskType) {
                if (taskPlan.caNumber) {
                    if (taskPlan.caStatus != 'CLS') {
                        if (rskType.reqClsCaForTaskPlanComp == 'P') {
                            this.showMessageBox('CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (rskType.reqClsCaForTaskPlanComp == 'M') {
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
            let rskType = this.domain.getRskType();
            if (rskType) {
                if (taskPlan.reEvalRiskRatio && rskType.riskPrioritySpecRatio && taskPlan.reEvalRiskRatio > rskType.riskPrioritySpecRatio && rskType.riskPrioritySpecRatio > 0) {
                    if (rskType.limitTaskPlanComplete == 'P') {
                        this.showMessageBox('THE_RE_EVALUATION_RISK_RATIO_VALUE_IS_GREATER_THAN_SPECIFIED_AND_THE_TASK_ROW_CANNOT_BE_COMPLETED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    } else if (rskType.limitTaskPlanComplete == 'M') {
                        this.showMessageBox('THE_TASK_PLAN_ROW_RE_EVALUATION_RISK_RATIO_IS_GREATER_THAN_SPECIFIED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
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
            let rskType = this.domain.getRskType();
            if (rskType) {
                if (rskType.restrictTaskCompletion == 'T' && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, taskPlan.assignTo, this.enums.MODULE_NAME.RSK)) {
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
            if (!this.validateTaskPlanNonEmptyFields(taskPlan)) {
                return resolve(false);
            }

            this.validateRestrictTaskComplete(taskPlan).then(success => {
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
        });
    }

    validateTaskPlanNonEmptyFields (taskPlan) {
        let fieldName = null;
        let msgKey = null;

        let fieldMap = [
            {
                "fieldName": "risk",
                "msgKey":    "ENTER_RISK_VALUE"
            },
            {
                "fieldName": "ptAreasOfImp",
                "msgKey":    "ENTER_POTENTIAL_AREA_OF_IMPACT"
            },
            {
                "fieldName": "severity",
                "msgKey":    "ENTER_SEVERITY_VALUE"
            },
            {
                "fieldName": "likelihood",
                "msgKey":    "ENTER_LIKELIHOOD_VALUE"
            },

        ];

        fieldMap.forEach(item => {
            if (this.isNullOrEmptyString(taskPlan[item.fieldName]) && !fieldName) {
                fieldName = item.fieldName;
                msgKey = item.msgKey;
            }
        });

        if (!this.isNullOrEmptyString(fieldName)) {
            this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusCellByTaskPlan(fieldName, taskPlan);
            });
            return false;
        }

        if (taskPlan.reEvalRequired === 'T') {
            let warningMessage = this.vari[0].A_RE_EVALUATION_RISK_RATIO_IS_REQUIRED;
            let focusField;
            if (this.isNullOrEmptyString(taskPlan.reEvalSeverity)) {
                focusField = "reEvalSeverity";
            } else if (this.isNullOrEmptyString(taskPlan.reEvalLikelihood)) {
                focusField = "reEvalLikelihood";
            }

            if (focusField &&  focusField.length > 0) {
                this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.focusCellByTaskPlan(focusField, taskPlan);
                });
                return false;
            }
        }

        return true;
    }

    saveTaskPlans() {
        return this.validateDateActionDue().then(success => {
            if (success) {
                let request = {
                    "rsksn":              this.rskRecord.rsksn,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "recordBusinessUnit": this.rskRecord.businessUnit,
                    "rskTaskPlans":       this.rskTaskPlanGridData,
                };

                return this.rskTaskPlanService.saveRskTaskPlans(request).then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    } else {
                        this.forceLoadRskTaskRelatedMemo = true;
                        this.isModified = false;
                        this.rskTaskPlanGridData.splice(0, this.rskTaskPlanGridData.length,
                            ...(data.rskTaskPlanList ? data.rskTaskPlanList : []));
                        this.resequence();
                        this.rskTaskPlanGridData.forEach(row => row.isTaskPlanTextRevised = "F");
                        return true;
                    }
                });
            } else {
                return false;
            }
        });
    }

    saveAndNavBack() {
        let dataGrid = getGridInstance(this.rskTaskPlanGridContainer);
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then((data) => {
                if (data) {
                    this.navBackToRskProcessing();
                }
            });
        });
    }

    cancelAndNavBack() {
        this.isModified = false;
        this.rskTaskPlanGridData.forEach(item => {
            let foundItem = this.originalRskTaskPlanGridData.find(item1 => item1.rskTaskPlanPk == item.rskTaskPlanPk);
            if (foundItem) {
                foundItem.revision = item.revision;
                foundItem.taskPlanMtsnToDelete = foundItem.taskPlanMtsn != item.taskPlanMtsn ? item.taskPlanMtsn : null;
            }
        });
        this.rskTaskPlanGridData.splice(0, this.rskTaskPlanGridData.length, ...angular.copy(this.originalRskTaskPlanGridData));
        this.saveTaskPlans().then((data) => {
            this.rskTaskPlanGridData.forEach(row => row.taskPlanMtsnToDelete = null);
            this.navBackToRskProcessing();
        });
    }

    getLastSequence() {
        let lastSequence = 0;
        this.rskTaskPlanGridData.forEach(task => lastSequence = Math.max(task.taskSequence, lastSequence));
        return lastSequence;
    }

    insertTask() {
        let nullFields = [
            "dateCompleted", "completedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid",
            "risk", "ptAreasOfImp", "severity", "likelihood", "riskImpact",
            "owner", "action", "caNumber", "reEvalSeverity", "reEvalLikelihood", "reEvalRiskImpact"
        ];

        let taskObject = {
            "rsksn":                 this.rskRecord.rsksn,
            "businessUnit":          this.userData.businessUnit,
            "riskRatio":             null,
            "reEvalRiskRatio":       null,
            "whoModified":           this.userData.loginId,
            "taskSequence":          this.getLastSequence() + 1,
            "taskComplete":          "F",
            "existInDb":             "F",
            "occurrence":            0,
            "daysRequired":          0,
            "caRequired":            "F",
            "reEvalRequired":        "F",
            "tpsn":                  0,
            "revision":              0,
            "escsn":                 1,
            "taskPlanMtsn":          null,
            "taskPlanText":          null,
            "isTaskPlanTextRevised": "F",
            "taskPlanMtsnToDelete":  null
        };

        nullFields.forEach(field => {
            taskObject[field] = null;
        });
        this.rskTaskPlanGridData.push(taskObject);
        this.selectedRskTaskPlanRowIndex = this.rskTaskPlanGridData.length - 1;
        this.timeout(() => {
            getGridInstance(this.rskTaskPlanGridContainer).selectRowsByIndexes(this.selectedRskTaskPlanRowIndex);
        }, 100);

        // this.saveTaskPlans();
    }

    isEditCaRequiredAllowed () {
        return this.domain.rskPwadmin && this.domain.rskPwadmin.alwOverrideCaReq == 'T' && this.domain.rskPwadmin.allowCaDocumentCreation == 'T' &&
                (this.domain.getRskType() && this.domain.getRskType().usingCaTrace == 'T');
    }

    findLastSequenceNumber() {
        let sequences = [];
        this.rskTaskPlanGridData.forEach(element => {
            sequences.push(parseInt(element.taskSequence));
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow() {
        let row = gridGetSelectedRowsData(this.rskTaskPlanGridContainer);
        return row;
    }

    navBackToRskProcessing() {
        this.$state.go('app.riskmanagement.rskprocessing');
    }

    loadRskTaskPlanGrid () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rsksn":        this.rskRecord.rsksn
        };
        return this.rskTaskPlanService.getRskTaskPlanList(params).then(data => {
            $log.info( 'Received: ', data );
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let newRskTaskPlanGridData = this.filter('orderBy')(data.rskTaskPlanList ? data.rskTaskPlanList : [], 'taskSequence');
                this.rskTaskPlanGridData.splice(0, this.rskTaskPlanGridData.length, ...newRskTaskPlanGridData);
                this.originalRskTaskPlanGridData.splice(0, this.originalRskTaskPlanGridData.length, ...angular.copy(newRskTaskPlanGridData));
                this.rskTaskPlanGridData.forEach(row => row.isTaskPlanTextRevised = "F");
                this.rskTaskPlanGridData.forEach(row => this.updateRiskRatio(row));
                this.rskTaskPlanGridData.forEach(row => this.updateReEvalRiskRatio(row));
            }
        });
    }

    openPersonApprovalGroupModal(index, field) {
        this.loginIdFindFormClickIndex = index;
        this.findFormLoaded.loginId = true;
        this.assignToField = field;
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getRskRecord().rskSupplier, this.domain.getRskRecord().siteCode, true, true, true);
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false, supplierRestObj);
        }, 0);
    }

    approvalGroupFindFormGridClickOK(rows) {
        this.isModified = true;
        angular.element('#findAssigneeModel').modal('hide');
        let datagrid = getGridInstance(this.rskTaskPlanGridContainer);
        let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index = this.rskTaskPlanGridData.findIndex(row => row.rskTaskPlanPk === key.rskTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.rskTaskPlanGridData[index][this.assignToField] = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.rskTaskPlanGridData[index][this.assignToField] = rows[0].loginId;
                }
            }
        }
    }

    validateDateActionDue () {
        return this.$q((resolve, reject) => {
            let rskType = this.domain.getRskType();
            if (rskType && rskType.reqTaskActionDueDate == 'T') {
                let taskPlans = this.rskTaskPlanGridData.filter(item => item.assignTo && !item.dateActionDue);
                if (taskPlans.length > 0) {
                    let riskString = taskPlans.map(item => item.risk || `${item.taskSequence}`).join(', ');
                    this.messageDialogBoxService.show(this.getVariMessage('AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_ITEM').replace('%1%', riskString), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.focusCellByTaskPlan("dateActionDue", taskPlans[0]);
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

    getRiskRatioColor(riskRatio) {
        let rskType = this.domain.rskData.rskType;
        if (rskType && rskType.riskPriorityExtrThres && rskType.riskPriorityHighThres && rskType.riskPriorityMedThres
                && rskType.riskPriorityExtrColor && rskType.riskPriorityHighColor
                && rskType.riskPriorityMedColor && rskType.riskPriorityLowColor) {
            if (riskRatio >= rskType.riskPriorityExtrThres) {
                return rskType.riskPriorityExtrColor;
            } else if (riskRatio >= rskType.riskPriorityHighThres && riskRatio < rskType.riskPriorityExtrThres) {
                return rskType.riskPriorityHighColor;
            } else if (riskRatio >= rskType.riskPriorityMedThres && riskRatio < rskType.riskPriorityHighThres) {
                return rskType.riskPriorityMedColor;
            } else if (riskRatio < rskType.riskPriorityMedThres) {
                return rskType.riskPriorityLowColor;
            } else {
                return '#00ff00';
            }
        } else {
            return '#00ff00';
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    // Risk Comments Memo Section
    getEditorConfigTaskDescription() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTaskDescriptionText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.taskDescText',
            "readOnly": 'vm.isScreenViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateTaskDescriptionText(self) {
        if (!self) {
            self = this;
        }
        let row = self.getSelectedRow();
        if (row != null) {
            self.isModified = true;
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = self.taskDescText;
            if (self.bindValue && self.bindValue == "taskDescText") {
                row.taskPlanText = angular.copy(self.textValue);
            }
            if (self.domain.lockedSnInCurrentSession != self.rskRecord.rsksn) {
                self.lockrsk(self.rskRecord.rsksn);
            }
        }
    }

    updateViews() {
        let row = this.getSelectedRow();
        if (row) {
            let index = this.rskTaskPlanGridData.findIndex(element => element.rskTaskPlanPk === row.rskTaskPlanPk);
            if (index >= 0) {
                this.updateMemoText(row);
                return;
            }
        }
        this.taskDescText = '';
    }

    updateMemoText (row) {
        this.taskDescText = '';
        this.getMemoText(row.taskPlanMtsn);
        row.isTaskPlanTextRevised = 'F';
    }

    getMemoText(mtsn) {
        let resultTextReqDto = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0 ) {
            this.rskTaskPlanService.getMemoText( resultTextReqDto )
                .then( data => {
                    this.taskDescText = data.text;
                });
        }
    }
}

export default RskTaskPlanController;
