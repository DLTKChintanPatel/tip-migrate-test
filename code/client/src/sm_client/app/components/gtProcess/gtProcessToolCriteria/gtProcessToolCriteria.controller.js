// LINT_TAG 8EAEF6DA6EE25D178211340DFA7CB6ED47ABAD52021AD02C7098AEDDC80D26FF
'use strict';
import $log from 'hlog';
import moment from 'moment';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';
import { checkSkillValidation } from '../../common/skillValidation/skillValidation.controller';
import { openSkillLevelOverride } from '../../common/skillLevelOverride/skillLevelOverride.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import GridController, { getGridInstance, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
import GtProcessController from '../gtProcess.controller';
import lodash from 'lodash';

class GtProcessToolCriteriaController extends GtProcessController {
    constructor ( gtProcessToolCriteriaService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, $compile, notificationService) {
        super("gtProcessToolCriteria", dataService, gtprocessdomain, gtProcessToolCriteriaService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.$compile = $compile;
        this.scope = $scope;
        this.timeout = $timeout;

        this.gtProcessToolCriteriaService = gtProcessToolCriteriaService;
        this.gtToolCriteriaGridContainer = this.enums.GT_TOOL_CRITERIA_GRID_CONTAINER;
        this.gtToolCriteriaGenericName = this.enums.GT_TOOL_CRITERIA_GENERIC_NAME;
        this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage = this.transparentImage;
        this.futureRowIndex = null;
        this.gtToolUsageGridContainer = 'gtProcessToolGridContainer';
        this.gtCriteriaGridContainer = 'gtCriteriaGridContainer';
        this.gtToolListingGridContainer = this.enums.GT_REQUIRED_TOOL_LISTING_GRID_CONTAINER;
        this.reqToolListingData = [];
        this.toolNumEntry = { "toolNum": "", "toolNumDesc": "", "toolBeingValidated": false }; //Tool entered on record tools dialog
        this.criteriaToolUsageData = []; //Dataset used by the record tools grid.
        this.$state = $state;
        this.gtCritToolData = angular.copy(this.domain.gtToolUsageData);
        this.validationData = null;
        this.validationMap = new Map();
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSkillLevelValueSn = null;
        this.findFormLoaded = {};

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processToolCriteria tip:logout", event );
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
        $scope.$on( 'SAVE_DATA', function () {
            self.saveCritRows();
        } );
        $scope.$on( 'CANCEL_DATA', function () {
            self.domain.resetToolCriteria();
            self.gtToolCriteriaGridData = self.domain.toolCriteria ? self.domain.toolCriteria : [];
            self.loadInspectionData();
            if (self.domain.gtSelectRow && self.domain.gtSelectRow.gtsn > 0) {
                self.unlockRecord(self.domain.gtSelectRow.gtsn);
            }
        } );

        $scope.$on( 'GT_PROCESS_CHANGED', function () {
            self.domain.resetToolCriteria();
            self.$state.go(self.$state.current, {}, { "reload": self.$state.current });
        } );

        this.activateCal(this);
        this.loadFindings();
        this.loadActionCodes();
    }

    hasCurrentSkillValidationPassed () {
        return this.selectedCriteria && !this.screenViewOnly && this.hasValidationPassed(this.selectedCriteria.critCode, this.selectedCriteria.gtCalResultPk);
    }

    checkSkillValidation(params) {
        if ((!this.validatingSkillLevel || params.value != this.validatingSkillLevelValue || params.valueSn != this.validatingSkillLevelValueSn) && !this.hasTriedValidation(this.validationData.critCode, this.validationData.gtCalResultPk)) {
            this.validatingSkillLevel = true;
            this.validatingSkillLevelValue = params.value;
            this.validatingSkillLevelValueSn = params.valueSn;
            this.findFormLoaded.skillValidation = true;
            this.timeout(() => {
                checkSkillValidation(this, params);
            }, 0);
        }
    }

    hasTriedValidation (critCode, gtCalResultPk) {
        return this.validationMap.has(`${critCode}:${gtCalResultPk}`);
    }

    hasValidationPassed (critCode, gtCalResultPk) {
        let entry = this.validationMap.get(`${critCode}:${gtCalResultPk}`);
        if (entry) {
            return entry.validated;
        } else {
            return false;
        }
    }

    hasValidationFailed (critCode, gtCalResultPk) {
        let entry = this.validationMap.get(`${critCode}:${gtCalResultPk}`);
        if (entry) {
            return !entry.validated;
        } else {
            return false;
        }
    }

    activateCal(self) {
        $( "#gtInspectionImageDiv" ).draggable( {
            "handle": 'img',
        } );
        self.getSkillLevelsForLoggedInUser().then(() => {
            self.attachmentBarSetup();
            self.setScreenAccess(self);
        });
    }

    getSkillLevelsForLoggedInUser() {
        this.loggedInUserSkillLevels = [];
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getSkillLevelListByLoginId(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.data.skillLevelsByLoginId && data.data.skillLevelsByLoginId.length > 0) {
                this.loggedInUserSkillLevels = data.data.skillLevelsByLoginId.map(record => record.skillLevel);
            }
        });
    }

    setScreenAccess(self) {
        self.screenViewOnly = false;
        if ( self.domain.gtSelectRow && self.domain.gtSelectRow.inspStatus != "S") {
            if (self.domain.gtSelectRow.inspStatus == "C") {
                if ((self.userData.gtData.gtPwadmin.editClosedCal === "T" || self.userData.gtData.gtPwadmin.insertCriteria === "T") && self.domain.processChoice == "C") {
                    self.screenViewOnly = false;
                } else if (self.userData.gtData.gtPwadmin.allowEditClosedPm === "T" && self.domain.processChoice == "P") {
                    self.screenViewOnly = false;
                } else {
                    self.screenViewOnly = true;
                }
            } else {
                self.screenViewOnly = true;
            }
        }
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            if (!this.screenViewOnly) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.gtSelectRow.gtsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            angular.element('#gToolCriteriatWarn').modal('show');
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Set screen view only
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                angular.element('#gToolCriteriatWarn').modal('show');
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.gtSelectRow);
                        }
                    }
                });
            }
        }
        if (!this.screenViewOnly) {
            this.screenViewOnly = this.domain.viewOnlyUser;
        }

        if (this.resultRemarksAttachSettings) {
            this.resultRemarksAttachSettings.isViewOnly = this.screenViewOnly;
        }
        $('#resultRemarks').attr('contenteditable', !this.screenViewOnly);
        this.gtToolCriteriaGridConfig = this.getGridConfig(this.vari[0]);
        this.gtToolCriteriagridCanEdit = !this.screenViewOnly;
    }

    setScreenViewOnly() {
        this.screenViewOnly = true;
        this.resultRemarksAttachSettings.readOnly = true;
        let datagrid = getGridInstance(this.gtToolCriteriaGridContainer);
        datagrid.option("editing.allowUpdating", false);
    }

    getGridConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtToolCriteriaColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenViewOnly,
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
        };
        gridConfig.sorting = {
            "mode": 'none'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
            this.gridInstance = getGridInstance( this.gtToolCriteriaGridContainer );
            if (this.gtToolCriteriaGridData && this.gtToolCriteriaGridData.length > 0) {
                //var keys = this.gridInstance.getSelectedRowKeys();
                if ( !this.selectedCriteria || !this.selectedRowIndex ) {
                    this.selectedCriteria = this.gtToolCriteriaGridData[0];
                    e.component.selectRowsByIndexes( 0 );
                    this.selectedRowIndex = 0;
                    if (this.selectedCriteria && this.isEligibleForSkillLevelValidation()) {
                        let params = {
                            "value":       this.selectedCriteria.critCode,
                            "valueSn":     this.selectedCriteria.gtCalResultPk,
                            "valueType":   "gtCriteria",
                            "modLinkFrom": "GT_CAL_RESULT",
                            "module":      "GT"
                        };
                        this.validationData = this.selectedCriteria;
                        this.checkSkillValidation(params);
                    }
                } else {
                    this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                    e.component.selectRowsByIndexes( this.selectedRowIndex );
                }
                this.loadInspectionData();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0 && this.selectedCriteria && (e.selectedRowsData[0].critCode != this.selectedCriteria.critCode || this.selectedCriteria.critType != e.selectedRowsData[0].critType)) {
                if (this.domain.recordEdited) {
                    this.futureRowIndex = this.gtToolCriteriaGridData.indexOf( e.selectedRowsData[0] );
                    if (this.checkPassFail() && this.checkResultText()) {
                        this.saveCritRows().then( () => {
                            this.selectedCriteria = angular.copy(this.gtToolCriteriaGridData[this.futureRowIndex]);
                            this.selectedRowIndex = angular.copy(this.futureRowIndex);
                            this.futureRowIndex = null;
                            this.loadInspectionData();
                            if (this.selectedCriteria && this.isEligibleForSkillLevelValidation()) {
                                let params = {
                                    "value":       this.selectedCriteria.critCode,
                                    "valueSn":     this.selectedCriteria.gtCalResultPk,
                                    "valueType":   "gtCriteria",
                                    "modLinkFrom": "GT_CAL_RESULT",
                                    "module":      "GT"
                                };
                                this.validationData = this.selectedCriteria;
                                this.checkSkillValidation(params);
                            }
                        });
                    } else {
                        e.component.selectRowsByIndexes( this.selectedRowIndex );
                    }
                } else {
                    this.selectedCriteria = e.selectedRowsData[0];
                    this.selectedRowIndex = this.gtToolCriteriaGridData.indexOf( this.selectedCriteria );
                    this.loadInspectionData();
                    if (this.selectedCriteria && this.isEligibleForSkillLevelValidation()) {
                        let params = {
                            "value":       this.selectedCriteria.critCode,
                            "valueSn":     this.selectedCriteria.gtCalResultPk,
                            "valueType":   "gtCriteria",
                            "modLinkFrom": "GT_CAL_RESULT",
                            "module":      "GT"
                        };
                        this.validationData = this.selectedCriteria;
                        this.checkSkillValidation(params);
                    }
                }
            } else {
                if (this.futureRowIndex == null) {
                    if (e.selectedRowsData.length > 0) {
                        this.selectedCriteria = e.selectedRowsData[0];
                    }
                    this.selectedRowIndex = this.gtToolCriteriaGridData.indexOf( this.selectedCriteria );
                    this.loadInspectionData();
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let currentRow = this.gtToolCriteriaGridData.indexOf( e.data );
                e.component.selectRowsByIndexes( currentRow );
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'attribute' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'PASS', "value": 'PASS' },
                            { "key": 'FAIL', "value": 'FAIL' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'passFail' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'P', "value": 'P' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if (col.dataField === 'operationStatus') {
                    let operationStatusList = angular.copy(self.domain.operationStatusList);
                    // operationStatusList.push({ "statusCode": '' });
                    col.lookup = {
                        "dataSource":  operationStatusList,
                        "valueExpr":   'statusCode',
                        "displayExpr": 'statusCode'
                    };
                }
                if (col.dataField === 'findingCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            let dataSourceConfiguration = {
                                "store": self.findingList ? self.findingList : []
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'findingCode',
                        "displayExpr": 'findingCode'
                    };
                }
                if (col.dataField === 'actionCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            let dataSourceConfiguration = {
                                "store": self.actionList ? self.actionList : []
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'actionCode',
                        "displayExpr": 'actionCode'
                    };
                }
            } );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if (!this.isNullOrEmpty(e.data.skillLevel)) {
                //user with matching skill level can only update the criteria
                e.cancel = !(self.loggedInUserSkillLevels && self.loggedInUserSkillLevels.length > 0
                    && self.loggedInUserSkillLevels.includes(e.data.skillLevel));
            }
            if ( e.column.dataField == "measure" ) {
                if ( e.data.measurementType === 'A' ) {
                    e.cancel = true;
                }
            }

            if ( e.column.dataField == "attribute" ) {
                if ( e.data.measurementType === 'V' ) {
                    e.cancel = true;
                }
            }
            let currentRow = this.gtToolCriteriaGridData.indexOf( e.data );
            e.component.selectRowsByIndexes( currentRow );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == 'dataRow') {
                $log.info( 'onEditorPreparing', e );
                if (e.row && this.hasValidationFailed(e.row.data.critCode, e.row.data.gtCalResultPk)) {
                    // e.editorOptions.disabled = true;
                    e.cancel = true;
                } else {
                    if (e.dataField == "attribute" || e.dataField == "operationStatus") {
                        e.editorOptions.onFocusIn = function (e1) {
                            if (!(e1.component.option("opened")) && !self.hasValidationFailed(e.row.data.critCode, e.row.data.gtCalResultPk)) {
                                if (e1.component.open) {
                                    e1.component.open();
                                }
                                if (!self.hasTriedValidation(e.row.data.critCode, e.row.data.gtCalResultPk) && self.isEligibleForSkillLevelValidation()) {
                                    let params = {
                                        "value":       e.row.data.critCode,
                                        "valueSn":     e.row.data.gtCalResultPk,
                                        "valueType":   "gtCriteria",
                                        "modLinkFrom": "GT_CAL_RESULT",
                                        "module":      "GT"
                                    };
                                    self.validationData = e.row.data;
                                    self.checkSkillValidation(params);
                                }
                            }
                        };
                    } else if (e.dataField == "measure") {
                        e.editorOptions.onKeyDown = (args) => {
                            if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                                let measureValue = args.event.target.value;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                                e.setValue(measureValue);
                                e.component.saveEditData().done(() => {
                                    let index = e.component.getRowIndexByKey(e.row.key);
                                    self.onMeasurementChange(e.row.key, measureValue);
                                    if (args.event.keyCode == 38) {
                                        e.component.cancelEditData();
                                        index--;
                                    } else if (args.event.keyCode == 40 || args.event.keyCode == 13) {
                                        e.component.cancelEditData();
                                        index++;
                                    }
                                    if (index >= 0 && index < e.component.totalCount()) {
                                        this.timeout(() => {
                                            e.component.beginUpdate();
                                            e.component.selectRowsByIndexes([ index ]);
                                            $log.info('Cell Component', e.component.getCellElement(index, e.dataField));
                                            e.component.focus(e.component.getCellElement(index, e.dataField));
                                            e.component.editCell(index, e.dataField);
                                            e.component.endUpdate();
                                        }, 0);
                                    }
                                });
                                args.event.preventDefault();
                                args.event.stopPropagation();
                            }
                        };
                    } else if (e.dataField === 'actionCode') {
                        let selectedFinding = self.findingList.filter( item => {
                            return item.findingCode === self.selectedCriteria.findingCode;
                        });
                        e.editorOptions.dataSource = {
                            "store":  self.actionList,
                            "filter": e.row.data.findingCode ? (selectedFinding[0].isReplacementFinding === "T" ?
                                [ [ "isReplacementAction", "=", "T" ] ] : null) : (e.row.data.findingCode === "" ?
                                [ [ "isReplacementAction", "<>", "F" ], "and", [ "isReplacementAction", "<>", "T" ] ] :
                                [ [ "isReplacementAction", "=", "F" ], "and", [ "isReplacementAction", "=", "T" ] ])
                        };
                    }
                    e.editorOptions.onValueChanged = function (args) {
                        if (self.hasValidationPassed(e.row.data.critCode, e.row.data.gtCalResultPk)) {
                            if (e.dataField == "passFail") {
                                $log.info('onValueChanged', args);
                                e.row.data.passFail = args.value;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                                self.processMatchCrit(e.row.data);
                            }
                            if (e.dataField == "piece") {
                                $log.info('onValueChanged', args);
                                e.row.data.piece = args.value;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                            }
                            if (e.dataField == "beforeCal") {
                                $log.info('onValueChanged', args);
                                e.row.data.beforeCal = args.value;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                                self.processMatchCrit(e.row.data);
                            }
                            if (e.dataField == "afterCal") {
                                $log.info('onValueChanged', args);
                                e.row.data.afterCal = args.value;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                                self.processMatchCrit(e.row.data);
                            }
                            if (e.dataField == "operationStatus") {
                                $log.info('onValueChanged', args);
                                e.row.data.operationStatus = args.value;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                                self.processMatchCrit(e.row.data);
                            }
                            if (e.dataField == "measure") {
                                $log.info('onValueChanged', args);
                                self.onMeasurementChange(e.row.data, args.value);
                            }
                            if (e.dataField == "attribute") {
                                $log.info('onValueChanged', args);
                                e.row.data.attribute = args.value;
                                if (e.row.data.attribute) {
                                    if (e.row.data.attribute == "PASS") {
                                        e.row.data.passFail = 'P';
                                    } else {
                                        e.row.data.passFail = 'F';
                                    }
                                }
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                            }
                            if (e.dataField == "actionCode") {
                                $log.info('onValueChanged', args);
                                e.row.data.actionCode = args.value;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                            }
                            if (e.dataField == "findingCode") {
                                $log.info('onValueChanged', args);
                                e.row.data.findingCode = args.value;
                                e.row.data.actionCode = null;
                                e.row.data.isEdited = true;
                                self.setHasChanged();
                            }
                        } else {
                            if (!self.hasTriedValidation(e.row.data.critCode, e.row.data.gtCalResultPk) && self.isEligibleForSkillLevelValidation()) {
                                let params = {
                                    "value":       e.row.data.critCode,
                                    "valueSn":     e.row.data.gtCalResultPk,
                                    "valueType":   "gtCriteria",
                                    "modLinkFrom": "GT_CAL_RESULT",
                                    "module":      "GT"
                                };
                                self.validationData = e.row.data;
                                self.checkSkillValidation(params);
                            }
                        }
                    };
                }
                if (e.parentType == 'dataRow' && e.dataField == 'actionCode') {
                    e.editorOptions.maxLength = 20;
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gtToolCriteriaGridContainer, self.gtToolCriteriaGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gtToolCriteriaGridContainer, self.gtToolCriteriaGenericName, self.gtToolCriteriaGridConfig, self.vari[0]);
        };
        return gridConfig;
    }

    onMeasurementChange(rowData, newMeaurementValue) {
        let self = this;
        rowData.measure = parseFloat(newMeaurementValue);
        if (isNaN(rowData.measure)) {
            rowData.measure = null;
        }
        if ((rowData.specMin || rowData.specMin === 0) && (rowData.specMax || rowData.specMax === 0)) {
            if (rowData.measure || rowData.measure === 0) {
                if ((rowData.measure >= rowData.specMin) && (rowData.measure <= rowData.specMax)) {
                    rowData.passFail = 'P';
                } else {
                    rowData.passFail = 'F';
                }
            } else {
                rowData.passFail = '';
            }
        } else {
            //Per Jim Criteria with Target only(without min and max) always PASS
            if (rowData.target && rowData.measure) {
                rowData.passFail = 'P';
            }
        }
        rowData.isEdited = true;
        self.setHasChanged();
    }

    getRequiredGtToolListingGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getRequiredGtToolGridColumns( self.vari[0] );
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'req_satisfied') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.req_satisfied) {
                            container.append(self.$compile(`<i class="glyphicon glyphicon-ok
                         noMargin " style="color:green"></i>`)(self.scope));
                        } else {
                            container.append(self.$compile(`<i class=" glyphicon glyphicon-remove
                            noMargin " style="color:red"></i>`)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.height = 300;
        return gridConfig;
    }

    getRequiredGtToolGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'req_satisfied',
                "caption":   lang.REQ_SATISFIED
            } ];
        return columns;
    }

    expandGtInspectGrid() {
        this.showInspectionText = false;
        getGridInstance(this.gtToolCriteriaGridContainer).option('height', 750);
    }

    shrinkGtInspectGrid() {
        this.showInspectionText = true;
        getGridInstance(this.gtToolCriteriaGridContainer).option('height', 500);
    }

    attachmentBarSetup () {
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "helpdoc_key":         "INSTRUCTIONS"
        };
        this.resultRemarksAttachSettings = {
            "isViewOnly":          this.domain.viewOnlyUser,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "helpdoc_key":         "RESULTS"
        };
        this.instructionEditAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.resultRemarksAttachSettings );
        this.setupAttachBars( this.instructionEditAttachSettings );
        this.domain.allAttachmentBarSettings = [ this.resultRemarksAttachSettings ];
    }

    checkPassFail() {
        if (this.selectedCriteria && this.selectedCriteria.passFailRequired === "T" && (this.selectedCriteria.passFail == null || this.selectedCriteria.passFail == "") && this.domain.recordEdited ) {
            this.warningMessage = this.vari[0].PASS_FAIL_VALUE_NEEDED_ON_CRIT;
            angular.element('#gToolCriteriatWarn').modal('show');
            return false;
        } else {
            return true;
        }
    }

    checkResultText() {
        if (this.selectedCriteria && this.domain.gtType.reqResultText === "M" && (this.selectedCriteria.resultText == null ||  this.selectedCriteria.resultText == "") && this.domain.recordEdited) {
            this.warningMessage = this.vari[0].RESULT_TEXT_HAS_NOT_BEEN_ENTERED_WARN;
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedCriteria.critCode);
            let warningMessage = this.warningMessage;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.saveCritRows().then( () => {
                            this.selectedCriteria = angular.copy(this.gtToolCriteriaGridData[this.futureRowIndex]);
                            this.selectedRowIndex = angular.copy(this.futureRowIndex);
                            this.futureRowIndex = null;
                            this.loadInspectionData();
                        });
                    }
                });
            return false;
        } else if (this.domain.gtType.reqResultText === "P" && (this.selectedCriteria.resultText == null ||  this.selectedCriteria.resultText == "") && this.domain.recordEdited) {
            this.warningMessage = this.vari[0].RESULT_TEXT_HAS_NOT_BEEN_ENTERED_PRVT;
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedCriteria.critCode);
            angular.element('#gToolCriteriatWarn').modal('show');
            return false;
        } else {
            return true;
        }
    }

    processMatchCrit ( rowData ) {
        var critList = this.gtToolCriteriaGridData.filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSn === rowData.critSn ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.passFail = rowData.passFail;
            e.beforeCal = rowData.beforeCal;
            e.afterCal = rowData.afterCal;
            e.operationStatus = rowData.operationStatus;
        } );
    }

    loadInspectionData () {
        if (this.selectedCriteria) {
            this.zoom = 1;
            this.resultRemarksAttachSettings.attachmentGrp = this.selectedCriteria.resultAttachmentGrp;
            this.instructionAttachSettings.attachmentGrp = this.selectedCriteria.instAttachmentGrp;
            if ( this.selectedCriteria.attachment != null ) {
                this.inspectionImage = this.selectedCriteria.attachment;
            } else {
                this.inspectionImage = this.transparentImage;
            }
        }
    }

    openStandardRemarks () {
        angular.element( '#memoTextQuery' ).modal( 'show' );
        openMemoTextFindForm( this, "appliesToGtCriteria" );
    }

    memoTextFindFormGridClickOK ( data ) {
        angular.element( "#memoTextQuery" ).modal( "hide" );

        if ( this.gtToolCriteriaGridData[this.selectedRowIndex].resultText ) {
            this.gtToolCriteriaGridData[this.selectedRowIndex].resultText = data + "\n" + this.gtToolCriteriaGridData[this.selectedRowIndex].resultText;
        } else {
            this.gtToolCriteriaGridData[this.selectedRowIndex].resultText = data;
        }
        this.changedMemotext();
    }

    processResultsRemarks ( rowData ) {
        rowData.isResultTextRevised = true;
        //set text to all other criteria lines?  Work around for master/detail issue.
        var critList = this.gtToolCriteriaGridData.filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSn === rowData.critSn ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.resultText = rowData.resultText;
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        } );
    }

    setHasChanged() {
        this.domain.recordEdited = true;
        //Lock the record
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn && this.domain.lockedSn != this.domain.gtSelectRow.gtsn) {
            super.lockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    createTimeStamp () {
        $log.info( 'createTimeStamp()' );
        let currentTime = moment().format( "MMM DD, YYYY" ) + " at " + moment().format( "h:mm:ss A" );

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        var input = document.getElementById( "resultContainer" );

        if ( input == undefined ) {
            return;
        }
        var scrollPos = input.scrollTop;
        var pos = 0; // holds current cursor position
        var browser = ( ( input.selectionStart || input.selectionStart == "0" ) ?
            "ff" : ( document.selection ? "ie" : false ) );
        if ( browser == "ie" ) { // pre IE9
            input.focus();
            var range = document.selection.createRange();
            range.moveStart( "character", -input.value.length );
            pos = range.text.length;
        } else {
            pos = input.selectionStart;
        }

        // if the text in this.resultRemarks does not have a line break
        // at the end, put one there.
        let remarks = this.gtToolCriteriaGridData[this.selectedRowIndex].resultText;
        if ( remarks && remarks.indexOf( "\n" ) < remarks.length - 1 ) {
            remarks = remarks + "\n";
            if ( pos != 0 ) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        var front = remarks ? remarks.substring( 0, pos ) : ''; // text before the cursor (plus \n)
        var back = remarks ? remarks.substring( pos, remarks.length ) : ''; // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        if ( browser == "ie" ) { // pre IE9
            input.focus();
            range = document.selection.createRange();
            range.moveStart( "character", -input.value.length );
            range.moveStart( "character", pos );
            range.moveEnd( "character", 0 );
            range.select();
        } else {
            // put cursor at next position after time stamp
            input.selectionStart = pos + 1;
            input.selectionEnd = pos + 1;
            input.focus();
        }
        input.scrollTop = scrollPos;
        $log.info( angular.element( input ).val() );
        this.gtToolCriteriaGridData[this.selectedRowIndex].resultText = input.value || '';
        this.gtToolCriteriaGridData[this.selectedRowIndex].isResultTextRevised = true;
        this.gtToolCriteriaGridData[this.selectedRowIndex].isEdited = true;
        this.processResultsRemarks( this.gtToolCriteriaGridData[this.selectedRowIndex]);
        this.setHasChanged();
    }

    changedMemotext () {
        this.setHasChanged();
        this.processResultsRemarks( this.gtToolCriteriaGridData[this.selectedRowIndex] );
        this.gtToolCriteriaGridData[this.selectedRowIndex].isResultTextRevised = true;
        this.gtToolCriteriaGridData[this.selectedRowIndex].isEdited = true;
        this.processResultsRemarks( this.gtToolCriteriaGridData[this.selectedRowIndex] );
    }

    saveResultRemarksAttachments ( attachmentGrp ) {
        this.setHasChanged();
        this.gtToolCriteriaGridData[this.selectedRowIndex].resultAttachmentGrp = attachmentGrp;
        this.gtToolCriteriaGridData[this.selectedRowIndex].isEdited = true;
        this.processResultsAttachment( this.gtToolCriteriaGridData[this.selectedRowIndex] );
    }

    processResultsAttachment(rowData) {
        var critList = this.gtToolCriteriaGridData.filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSn === rowData.critSn ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        } );
    }

    manageRows() {
        angular.element( '#gtToolCriteriaManageRows' ).modal( 'show' );
    }

    addMeasurement() {
        //copy the values from the current row.
        $log.info( "Insert row.  Previous row is:", this.selectedCriteria );

        var newRow = angular.merge( {}, this.gtToolCriteriaGridData[this.selectedRowIndex] ); //SHALLOW COPY the row.
        this.appendMeasurement( newRow, this.selectedRowIndex );
        newRow.isNewMeasurement = true;
        // ToDo save method
        this.saveCritRows().then( ()=> {
            this.selectedRowIndex++;
            this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
            let dataGrid = getGridInstance( this.gtToolCriteriaGridContainer );
            dataGrid.selectRows(this.selectedCriteria, false );
        });
    }

    appendMeasurement ( newRow, rowIndex ) {
        newRow.numResultSn = 0; // this will be added at the server
        newRow.attribute = "";
        newRow.measure = null;
        newRow.passQty = 0;
        newRow.failQty = 0;
        newRow.serialNumber = null;
        newRow.piece = null;

        this.gtToolCriteriaGridData.splice( rowIndex + 1, 0, newRow );
        this.recalculateRowOrder();
    }

    deleteMeasurement() {
        //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.

        let numRows = this.getMeasurementQtyRows( this.selectedCriteria ).numRows;
        let measurementRows = 0;
        this.gtToolCriteriaGridData.forEach( c =>{
            if ( ( c.critCode === this.selectedCriteria.critCode ) && ( c.critSn === this.selectedCriteria.critSn ) && ( c.critType === this.selectedCriteria.critType ) ) {
                measurementRows++;
            }
        } );
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if ( measurementRows > numRows  || this.selectedCriteria.critType == 'I' || this.selectedCriteria.critType == 'X' ) { //Allow delete if inserted or blank criteria
            let deleteRequest = {};
            if (this.selectedCriteria.critType == 'I' || this.selectedCriteria.critType == 'X') {
                deleteRequest = {
                    "deleteCriteria": true,
                    "businessUnit":   this.selectedCriteria.businessUnit,
                    "gtsn":           this.selectedCriteria.gtsn,
                    "critCode":       this.selectedCriteria.critCode,
                    "critType":       this.selectedCriteria.critType,
                    "critSn":         this.selectedCriteria.critSn
                };
            } else {
                deleteRequest = {
                    "deleteCriteria": false,
                    "numResultSn":    this.selectedCriteria.numResultSn,
                    "businessUnit":   this.selectedCriteria.businessUnit,
                    "gtsn":           this.selectedCriteria.gtsn,
                };
            }
            this.dataService.gtProcessDeleteCritRow( deleteRequest ).then( data =>{
                data = data.data;
                this.domain.setToolCriteria(data.toolCriteria);
                // let deleteRequest = {
                this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                this.selectedRowIndex--;
                this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                let dataGrid = getGridInstance( this.gtToolCriteriaGridContainer );
                dataGrid.selectRows(this.selectedCriteria, false );
            });
        } else {
            this.warningMessage = this.vari[0].ROW_CAN_NOT_BE_DELETED;
            angular.element('#gToolCriteriatWarn').modal('show');
        }
    }

    getMeasurementQtyRows ( criteria ) {
        let preLoad = "";
        if ( criteria.preloadQtyType ) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = 1;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch ( preLoad ) {
            case "1":
                numRows = 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
                $log.warn( "Unknown preloadQtyType value when evaluating deletion of measurement row." );
        }
        if ( numRows < 1 ) {
            numRows = 1;
        }
        let response = {
            "numRows":      numRows,
            "rowsPerPiece": rpp //For looping, to count pieces.
        };
        return response;
    }

    recalculateRowOrder () {
        for ( let i = 0; i < this.gtToolCriteriaGridData.length; i++ ) {
            this.gtToolCriteriaGridData[i].rowOrder = i + 1;
        }
    }

    saveCritRows ( ) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let saveToolCriteriaRowRequestDTO = {
                "assetNumber":  this.domain.gtSelectRow.toolNum,
                "businessUnit": this.domain.gtSelectRow.businessUnit,
                "isInit":       false,
                "toolCriteria": [],
            };
            let findingPopulatedWithoutAction = false;
            for (var i = 0; i < this.gtToolCriteriaGridData.length; i++) {
                var saveChecks = {
                    "isNewCriteriaRow":    false,
                    "isNewMeasurement":    false,
                    "isResultTextRevised": false
                };
                if ( !this.gtToolCriteriaGridData[i].isNewCriteriaRow ) {
                    this.gtToolCriteriaGridData[i].isNewCriteriaRow = false;
                }
                if ( !this.gtToolCriteriaGridData[i].isNewMeasurement ) {
                    this.gtToolCriteriaGridData[i].isNewMeasurement = false;
                }
                if ( !this.gtToolCriteriaGridData[i].isResultTextRevised ) {
                    this.gtToolCriteriaGridData[i].isResultTextRevised = false;
                }

                if (this.gtToolCriteriaGridData[i].findingCode && this.gtToolCriteriaGridData[i].findingCode !== "" &&
                    !this.gtToolCriteriaGridData[i].actionCode) {
                    findingPopulatedWithoutAction = true;
                    break;
                }

                this.processResultsRemarks( this.gtToolCriteriaGridData[i] );

                this.gtToolCriteriaGridData[i] = angular.merge( {}, saveChecks, this.gtToolCriteriaGridData[i] ); //set some defaults.
                $log.info( "rowData: ", this.gtToolCriteriaGridData[i] );
                saveToolCriteriaRowRequestDTO.toolCriteria.push( this.gtToolCriteriaGridData[i] );
            }
            $log.info( 'saveToolCriteriaRowRequestDTO', saveToolCriteriaRowRequestDTO );
            if (findingPopulatedWithoutAction) {
                let message = this.vari[0].PLEASE_ENTER_ACTION;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return this.dataService.saveUpdateGtProcess( saveToolCriteriaRowRequestDTO ).then( data =>{
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#gToolCriteriatWarn').modal('show');
                    } else {
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                        if (!this.selectedRowIndex) {
                            this.selectedRowIndex = 0;
                        }
                        this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                        this.domain.recordEdited = false;
                        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                            super.unlockRecord(this.domain.gtSelectRow.gtsn);
                        }
                    }
                } );
            }
        });
    }

    gtRecordToolsClick () {
        this.getGtRecordToolsGridSettings();
        this.gtToolCriteriaGridConfigForTool = this.getGridCriteriaModalConfig(this.vari[0]);
        this.gtRequiredToolListingGridConfiguration = this.getRequiredGtToolListingGridConfig(this);
        getGridInstance(this.gtCriteriaGridContainer).refresh();
        getGridInstance(this.gtToolUsageGridContainer).refresh();
        getGridInstance(this.gtToolListingGridContainer).refresh();
        //JPC 8/18/16 ID#31946
        //Filter by current criteria.
        // let rows = getGridInstance( this.gtCriteriaGridContainer ).getSelectedRowsData();
        // let currRow = rows[0];
        // this.criteriaToolUsageData = this.gtCritToolData.filter( row => {
        //     return ( row.critCode === currRow.critCode ) && ( row.critSn === currRow.critSN ) && ( row.critType === currRow.critType );
        // } );
        // $log.info( "criteriaToolUsageData", this.criteriaToolUsageData );
        //modal is already launched by button click.
    }

    loadRequiredToolsGrid() {
        let toolCrit = this.selectedGtToolCriteria;
        this.reqToolListingData = this.domain.gtCritRequiredTools.filter(row => {
            return (row.critCode === toolCrit.critCode) && (row.critSn === toolCrit.critSn)
                && (row.critRev === toolCrit.critRev) && (row.businessUnit === toolCrit.businessUnit);
        });
        this.reqToolSatisfied();
    }

    reqToolSatisfied() {
        this.normalizeAllReqAsset();
        if (this.criteriaToolUsageData.length > 0 && this.reqToolListingData.length > 0) {
            this.compareToolNumAndAssetNum();
        }
    }

    normalizeAllReqAsset() {
        this.reqToolListingData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum() {
        for (let item of this.criteriaToolUsageData) {
            let flag = false;
            for (let item2 of this.reqToolListingData) {
                if (item.toolNum == item2.assetName && (!item2.assetType || item2.assetType === 'N') && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element) {
        for (let item of this.reqToolListingData) {
            if (element.toolFamily != null && element.toolFamily == item.assetName && item.assetType === 'F' && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    getGtRecordToolsGridSettings () {
        this.gtToolUsageGridConfiguration = this.getGtToolUsageGridConfig( this.vari[0] );
        //mwi 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
        //focus on the window is shown instead of using auto focus in the html
        $( '#ipRecordTools' ).on( 'shown.bs.modal', function () {
            $( '#txtToolNumber' ).focus();
        } );
        //mwi 4/15/2016 #31946 - if we are in the tool number text box, we want to tab (keyCode 9) and enter (keyCode 13)
        //keys to process the tool number entered in the text box
        $( document ).delegate( '#txtToolNumber', 'keydown', ( e ) => {
            var keyCode = e.keyCode || e.which;
            if ( keyCode == 9 || keyCode == 13 ) {
                e.preventDefault(); //stops the tab key from moving to the next field
                // if(!this.recordIsViewOnly){
                this.addTool();
                // }
            }
        } );
    }

    getGtToolUsageGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtToolUsageColumns( lang, this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        // let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            this.gridInstance = getGridInstance( this.gtToolUsageGridContainer );
            var keys = this.gridInstance.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    getGridCriteriaModalConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessToolCriteriaService.getGtCriteriaColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.columnAutoWidth = true;
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.height = 300,
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            this.gridInstance = getGridInstance( this.gtToolCriteriaGridContainer );
            if (this.gtToolCriteriaGridData && this.gtToolCriteriaGridData.length > 0) {
                //var keys = this.gridInstance.getSelectedRowKeys();
                if ( !this.selectedGtToolCriteria || !this.selectedGtToolRowIndex ) {
                    this.selectedGtToolCriteria = this.gtToolCriteriaGridData[0];
                    e.component.selectRowsByIndexes( 0 );
                    this.selectedGtToolRowIndex = 0;
                } else {
                    this.selectedGtToolCriteria = this.gtToolCriteriaGridData[this.selectedGtToolRowIndex];
                    e.component.selectRowsByIndexes( this.selectedGtToolRowIndex );
                }
                this.getGtCritToolData();
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info( 'onSelectionChanged', e );
            this.selectedGtCrits = e.selectedRowsData;
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedGtToolCriteria = e.data;
                this.selectedGtToolRowIndex = e.dataIndex;
                this.getGtCritToolData();
            }
        };
        return gridConfig;
    }

    skillValidationDone(validation, overrideComments, attachmentGrp, whoApproved) {
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSKillLevelValueSn = null;
        this.validatedCriteria = validation;
        let key = `${this.validationData.critCode}:${this.validationData.gtCalResultPk}`;
        let mapEntry = {
            "critCode":      this.validationData.critCode,
            "gtCalResultPk": this.validationData.gtCalResultPk,
            "validated":     this.validatedCriteria
        };
        this.validationMap.set(key, mapEntry);
        if (validation) {
            getGridInstance(this.gtToolCriteriaGridContainer).selectRows([ this.validationData ], false);
            this.validationData.hasBeenOverridden = this.validationData.skillLevel ? (whoApproved ? true : false) : false;   //Set to true only if criteria require skill level
            if (this.validationData.hasBeenOverridden) {
                this.validationData.overrideComments = overrideComments;
                this.validationData.overrideAttachmentGrp = attachmentGrp;
                this.validationData.whoApprovedOverride =  whoApproved;
            }
        }
    }

    getGtCritToolData() {
        this.criteriaToolUsageData = this.domain.gtToolUsageData.filter(toolUsage => {
            return (toolUsage.critCode === this.selectedGtToolCriteria.critCode)
            // && (toolUsage.critSn === this.selectedGtToolCriteria.critSn)
                && (toolUsage.critType === this.selectedGtToolCriteria.critType);
        });
        this.loadRequiredToolsGrid();
    }

    addTool () { //Validate entered Tool Number and save.
        if ( this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated ) {
            this.toolNumEntry.toolNum = lodash.toUpper( this.toolNumEntry.toolNum );
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry () {
        //Check for duplicate entry for this criteria.
        this.toolNumEntry.toolBeingValidated = true;
        // let rows = angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        // this.currentCriteriaRow = rows[0];
        for (let criteria of this.selectedGtCrits) {
            this.gtProcessToolCriteriaService.validateToolNumber( this.$q, this.toolNumEntry.toolNum, criteria, this.gtCritToolData, null, this.domain.gtType.gageValidate ).then( validation => {
                this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
                $( '#txtToolNumber' ).focus();
                this.focusId = "txtToolNumber";
                if ( !validation.validated ) {
                    this.toolNumEntry.toolBeingValidated = false;
                    // this.warningMessage = validation.message;
                    this.warningMessage = this.getVariMessage(validation.message).replace('%1%', this.vari[0].TOOL_NUMBER + " " + this.toolNumEntry.toolNum);
                    if ( validation.askToContinue ) {
                        this.modalYesEvent = this.saveToolNumEntered;
                        // angular.element( '#warningMessYesNo' ).modal( 'show' );
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
                            if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.saveToolNumEntered();
                            }
                            $( '#txtToolNumber' ).focus();
                        });
                    } else {
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        // angular.element( '#ipInspectInspectWarn' ).modal( 'show' );
                        this.toolNumEntry.toolNum = "";
                        this.toolNumEntry.toolNumDesc = "";
                    }
                } else {
                    this.saveToolNumEntered();
                }
            } );
        }
    }

    saveToolNumEntered () {
        for (let criteria of this.selectedGtCrits) {
            this.gtProcessToolCriteriaService.saveToolNumEntered( this.toolNumEntry, criteria, this.selectedGtToolCriteria.gtsn, this.selectedGtToolCriteria.businessUnit, this.userData.loginId, this.gtCritToolData, this.criteriaToolUsageData ).then( res  => {
                // this.gtCritToolData.push( res );
                // this.criteriaToolUsageData.push(res);
                this.domain.gtToolUsageData = angular.copy(this.gtCritToolData);
                let dataGrid = getGridInstance( this.gtToolUsageGridContainer );
                dataGrid.refresh();
                this.toolNumEntry.toolBeingValidated = false;
                $( '#txtToolNumber' ).focus();
                this.reqToolSatisfied();
            } );
        }
        this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }

    deleteToolNumEntered () {
        let dataGrid = getGridInstance( this.gtToolUsageGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        let toolRow = rows[0];
        if (toolRow) {
            for (let criteria of this.selectedGtCrits) {
                this.gtProcessToolCriteriaService.saveToolNumEntered( this.toolNumEntry, criteria, this.selectedGtToolCriteria.gtsn, this.selectedGtToolCriteria.businessUnit, this.userData.loginId, this.gtCritToolData, this.criteriaToolUsageData, true, toolRow.usageSn ).then( res  => {
                    let deletedRow = this.criteriaToolUsageData.filter(row => row.toolNum == toolRow.toolNum);
                    if (deletedRow.length > 0) {
                        this.criteriaToolUsageData.splice(this.criteriaToolUsageData.indexOf(deletedRow[0]), 1);
                        dataGrid.refresh();
                    }
                    let deletedRowInCritToolData = this.gtCritToolData.filter(row => row.toolNum == toolRow.toolNum);
                    if (deletedRowInCritToolData.length > 0) {
                        this.gtCritToolData.splice(this.gtCritToolData.indexOf(deletedRowInCritToolData[0]), 1);
                    }
                    this.domain.gtToolUsageData = angular.copy(this.gtCritToolData);
                    this.reqToolSatisfied();
                } );
            }
        }
    }

    clickHideWarningYesNo () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        this.toolNumEntry.toolNum = "";
        this.toolNumEntry.toolNumDesc = "";
        this.doFocus();
    }

    modalContinueClickYes () {
        angular.element( '#warningMessYesNo' ).modal( 'hide' );
        this.modalYesEvent();
        this.modalYesEvent = null;
        this.doFocus();
    }
    openInsertCriteria () {
        this.insertCriteriaObj = [];
        this.updateBlankCriteria = false;
        this.instructionsEditMemo = this.gtToolCriteriaGridData[this.selectedRowIndex] ? angular.copy(this.gtToolCriteriaGridData[this.selectedRowIndex].instructionText) : "";
        this.instructionEditAttachSettings.attachmentGrp = this.selectedCriteria ? angular.copy(this.selectedCriteria.instAttachmentGrp) : 0;
        angular.element( "#gtInsertCriteria" ).modal( "show" );
    }

    insertCriteriaType ( common ) {
        this.insertCriteriaObj = [];
        this.updateBlankCriteria = false;
        if ( common == true ) {
            this.insertCriteriaObj.insertCommon = true;
        } else {
            this.insertCriteriaObj.insertBlank = true;
        }
    }

    deleteCriteria () {
        let params = {
            "deleteCriteria": true,
            "businessUnit":   this.selectedCriteria.businessUnit,
            "gtsn":           this.selectedCriteria.gtsn,
            "critCode":       this.selectedCriteria.critCode,
            "critType":       this.selectedCriteria.critType,
            "critSn":         this.selectedCriteria.critSn
        };
        this.dataService.gtProcessDeleteCritRow( params ).then( data =>{
            data = data.data;
            this.domain.setToolCriteria(data.toolCriteria);
            //this.domain.toolCriteria = data.toolCriteria;
            this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
            if (this.selectedRowIndex > 0) {
                this.selectedRowIndex--;
            }
            this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
            let dataGrid = getGridInstance( this.gtToolCriteriaGridContainer );
            dataGrid.selectRows(this.selectedCriteria, false );
        });
    }

    editCriteria ( description ) {
        this.insertCriteriaObj = [];
        this.updateBlankCriteria = false;
        if ( description == true ) {
            this.insertCriteriaObj.editBlank = true;
        } else {
            this.insertCriteriaObj.editInstructions = true;
        }
    }

    findFormCommonCrit () {
        this.findFormLoaded.commonCriteriaFindForm = true;
        this.timeout(() => {
            angular.element( '#commonCriteriaQuery' ).modal( 'show' );
            openCommonCriteriaFindForm( this, "GT" );
        }, 0);
    }

    commonCriteriaFindFormGridClickOK ( rowData ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        this.insertCriteriaObj.commonCriteria = rowData[0].critCode;
    }

    insertCriteriaDone () {
        saveAttachmentBars([ this.instructionEditAttachSettings ]).then(() => {
            if ( this.insertCriteriaObj.commonCriteria) {
                let params = {
                    "critCode":         this.insertCriteriaObj.commonCriteria,
                    "isNewCriteriaRow": true,
                    "gtsn":             this.domain.gtSelectRow.gtsn,
                    "businessUnit":     this.userData.businessUnit,
                    "critType":         "I",
                };
                let insert = {
                    "isInit":       false,
                    "assetNumber":  this.domain.gtSelectRow.toolNum,
                    "toolCriteria": [],
                    "businessUnit": this.domain.gtSelectRow.businessUnit,
                };

                insert.toolCriteria.push(params);

                this.dataService.saveUpdateGtProcess( insert ).then( data =>{
                    data = data.data;
                    if ( data.message ) {
                        this.domain.ipInspectMessage = data.message;
                        angular.element( "#gToolCriteriatWarn" ).modal( "show" );
                    } else {
                        //let toolCriteria = this.removeDuplicateCriteria(data.toolCriteria);
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                        if (!this.selectedRowIndex) {
                            this.selectedRowIndex = 0;
                        }
                        this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                    }
                } );
            } else if ( this.insertCriteriaObj.insertBlank ) {
                angular.element( "#gtInsertCriteria" ).modal( "hide" );
                //save blank criteria
                let blankCriteria = {
                    "critCode":         this.selectedCriteria.critCode,
                    "critDesc":         this.insertCriteriaObj.blankCriteria,
                    "isNewCriteriaRow": true,
                    "gtsn":             this.domain.gtSelectRow.gtsn,
                    "businessUnit":     this.userData.businessUnit,
                    "critType":         "X",
                    "measurementType":  this.selectedCriteria.measurementType,
                };
                let insert = {
                    "isInit":       false,
                    "assetNumber":  this.domain.gtSelectRow.toolNum,
                    "toolCriteria": [],
                    "businessUnit": this.domain.gtSelectRow.businessUnit,
                };
                insert.toolCriteria.push(blankCriteria);
                this.dataService.saveUpdateGtProcess( insert ).then( data =>{
                    data = data.data;
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( "#gToolCriteriatWarn" ).modal( "show" );
                    } else {
                        // let toolCriteria = this.removeDuplicateCriteria(data.toolCriteria);
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                        this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                    }
                } );
            } else if ( this.insertCriteriaObj.editBlank ) {
                angular.element( "#gtInsertCriteria" ).modal( "hide" );
                this.gtToolCriteriaGridData[this.selectedRowIndex].critDesc = this.insertCriteriaObj.blankDescription;
                this.gtToolCriteriaGridData[this.selectedRowIndex].isEdited = true;
                this.InstructionEditUpdate( this.gtToolCriteriaGridData[this.selectedRowIndex] );
                let insert = {
                    "isInit":       false,
                    "assetNumber":  this.domain.gtSelectRow.toolNum,
                    "toolCriteria": this.gtToolCriteriaGridData,
                    "businessUnit": this.domain.gtSelectRow.businessUnit,
                };
                this.dataService.saveUpdateGtProcess( insert ).then( data =>{
                    data = data.data;
                    if ( data.message ) {
                        this.domain.ipInspectMessage = data.message;
                        angular.element( "#gToolCriteriatWarn" ).modal( "show" );
                    } else {
                        // let toolCriteria = this.removeDuplicateCriteria(data.toolCriteria);
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                        this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                    }
                } );
            } else if ( this.insertCriteriaObj.editInstructions ) {
                angular.element( "#gtInsertCriteria" ).modal( "hide" );
                this.gtToolCriteriaGridData[this.selectedRowIndex].instAttachmentGrp = this.insertCriteriaObj.attachmentGroup;
                if (this.insertCriteriaObj.isInstTextRevised) {
                    this.gtToolCriteriaGridData[this.selectedRowIndex].instructionText = this.instructionsEditMemo;
                    this.gtToolCriteriaGridData[this.selectedRowIndex].isInstTextRevised = true;
                }
                this.gtToolCriteriaGridData[this.selectedRowIndex].isEdited = true;
                this.InstructionEditUpdate( this.gtToolCriteriaGridData[this.selectedRowIndex] );
                let insert = {
                    "isInit":       false,
                    "assetNumber":  this.domain.gtSelectRow.toolNum,
                    "toolCriteria": this.gtToolCriteriaGridData,
                    "businessUnit": this.domain.gtSelectRow.businessUnit,
                };
                this.dataService.saveUpdateGtProcess( insert ).then( data =>{
                    data = data.data;
                    if ( data.message ) {
                        this.domain.ipInspectMessage = data.message;
                        angular.element( "#gToolCriteriatWarn" ).modal( "show" );
                    } else {
                        // let toolCriteria = this.removeDuplicateCriteria(data.toolCriteria);
                        this.domain.setToolCriteria(data.toolCriteria);
                        //this.domain.toolCriteria = data.toolCriteria;
                        this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                        this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
                    }
                } );
            }
        });
    }

    insertCriteriaCancel () {
        cancelAttachmentBars([ this.instructionEditAttachSettings ]);
    }

    changedInstText() {
        this.updateBlankCriteria = true;
        this.insertCriteriaObj.isInstTextRevised = true;
    }

    saveInstructionEditAttachSettings(attachmentGrp) {
        this.updateBlankCriteria = true;
        this.insertCriteriaObj.attachmentGroup = attachmentGrp;
    }

    InstructionEditUpdate(rowData) {
        var critList = this.gtToolCriteriaGridData.filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSn === rowData.critSn ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.instAttachmentGrp = rowData.instAttachmentGrp;
            e.instructionText = rowData.instructionText;
            e.critDesc = rowData.critDesc;
        } );
    }

    insertBlankCrit() {
        angular.element( "#gtInsertCriteria" ).modal( "hide" );
        //save blank criteria
        let blankCriteria = {
            "critCode":         this.selectedCriteria.critCode,
            "isNewCriteriaRow": true,
            "gtsn":             this.domain.gtSelectRow.gtsn,
            "businessUnit":     this.userData.businessUnit,
            "critType":         "X",
            "measurementType":  this.selectedCriteria.measurementType,
        };
        let insert = {
            "isInit":       false,
            "assetNumber":  this.domain.gtSelectRow.toolNum,
            "toolCriteria": [],
            "businessUnit": this.domain.gtSelectRow.businessUnit,
        };
        insert.toolCriteria.push(blankCriteria);
        this.dataService.saveUpdateGtProcess( insert ).then( data =>{
            data = data.data;
            if ( data.message ) {
                this.domain.ipInspectMessage = data.message;
                angular.element( "#gToolCriteriatWarn" ).modal( "show" );
            } else {
                this.domain.setToolCriteria(data.toolCriteria);
                //this.domain.toolCriteria = data.toolCriteria;
                this.gtToolCriteriaGridData = this.domain.toolCriteria ? this.domain.toolCriteria : [];
                this.selectedCriteria = this.gtToolCriteriaGridData[this.selectedRowIndex];
            }
        } );
    }

    zoomIn () {
        this.zoom++;
        $( '#gtImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#gtImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                $log.info( "cleanup event: ", event );
                let goingTo = super.getGoingToState();
                $log.info( "goingtostate=", goingTo );
                if ( event ) {
                    if (this.domain.recordEdited) {
                        event.preventDefault();
                        doLogout = false;
                        this.messageDialogBoxService.show("WARN_ON_NAVIGATION", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.domain.recordEdited = false;
                                this.$state.go(goingTo, {});
                                if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                                    super.unlockRecord(this.domain.gtSelectRow.gtsn);
                                }
                                this.domain.lockedByOther = false;
                                this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow.gtsn + this.userData.businessUnit, this);
                                if (!super.getGoingToState().includes("app.gtprocess")) {
                                    this.clearStatusList();
                                }
                            }
                        });
                        break;
                    } else {
                        if (!super.getGoingToState().includes("app.gtprocess")) {
                            this.clearStatusList();
                        }
                    }
                }
                super.cleanup();
                if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow.gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow.gtsn + this.userData.businessUnit, this);
                }
                this.domain.lockedByOther = false;
                doLogout = false;
                break;
            }
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow.gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow.gtsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openAssetNumberFindFormModal() {
        this.findFormLoaded.assetNumberFindForm = true;
        this.timeout(() => {
            angular.element('#assetNumberQuery').modal('show');
            openAssetNumberFindForm(this, false);
        }, 0);
    }

    assetNumberFindFormGridClickOK(dataList, multiSelect) {
        angular.element('#assetNumberQuery').modal('hide');
        if (multiSelect && dataList && dataList.length > 0) {
            for (let i = 0;i < dataList.length;i++) {
                let existingTools = this.criteriaToolUsageData ? this.criteriaToolUsageData.map(row => row.toolNum) : [];
                if (existingTools.includes(dataList[i].toolNum)) {
                    this.warningMessage = this.vari[0].DUPLICATE_TOOL_NUMBER_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", dataList[i].toolNum);
                    angular.element("#gToolCriteriatWarn").modal("show");
                    break;
                }
            }
        } else if (!multiSelect && dataList) {
            let existingTools = this.criteriaToolUsageData ? this.criteriaToolUsageData.map(row => row.toolNum) : [];
            if (existingTools.includes(dataList[0].toolNum)) {
                this.warningMessage = this.vari[0].DUPLICATE_TOOL_NUMBER_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", dataList[0].toolNum);
                angular.element("#gToolCriteriatWarn").modal("show");
                return;
            }
            //this.gridKey.toolNum = dataList[0].toolNum;
            this.toolNumEntry.toolNum = dataList[0].toolNum;
        }
    }

    getEditorConfigForIns() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.selectedCriteria.instructionText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForRes() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.changedMemotext();
                }
            });
        };
        editorConfig.readOnly = '!vm.hasCurrentSkillValidationPassed()';
        editorConfig.bindingOptions = {
            "value":    'vm.selectedCriteria.resultText',
            "readOnly": '!vm.hasCurrentSkillValidationPassed()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openSkillLevelOverride() {
        if (this.selectedCriteria) {
            this.findFormLoaded.skillLevelOverrideModal = true;
            this.timeout(() => {
                openSkillLevelOverride(this, 'GT_CAL_RESULT', 'GT', this.selectedCriteria.gtCalResultPk);
            }, 0);
        }
    }

    removeDuplicateCriteria(toolCriteriaFromDb) {
        //remove duplicate blank criteria
        //As two blank criteria can only be differentiated by criteria desc and GT_NUM_RESULT table
        //in database does not have CRIT_DESC, therefore joining GT_CAL_RESULT with GT_NUM_RESULT can return duplicate records
        let toolCriteria = [];
        if (toolCriteriaFromDb && toolCriteriaFromDb.length  > 0) {
            toolCriteriaFromDb.forEach(crit => {
                let alreadyEnteredCrit = toolCriteria.find(row => row.gtsn == crit.gtsn && row.critCode == crit.critCode
                    && row.businessUnit == crit.businessUnit && row.rstatus == crit.rstatus
                    && row.critType == crit.critType && row.critDesc == crit.critDesc && row.critSn == crit.critSn);
                if (this.isNullOrEmpty(alreadyEnteredCrit)) {
                    toolCriteria.push(crit);
                }
            });
        }
        return toolCriteria;
    }

    isEligibleForSkillLevelValidation() {
        return this.domain.gtSelectRow.inspStatus != 'C' || this.userData.gtData.gtPwadmin.editClosedCal == "T" || this.userData.gtData.gtPwadmin.insertCriteria == "T";
    }

    loadActionCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.gtProcessToolCriteriaService.listActionCodes(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.actionList = data.actionCodeList;
                this.actionList.push("");
                this.actionList.sort();
            }
        });
    }

    loadFindings() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.gtProcessToolCriteriaService.listFindingCodes(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.findingList = data.findingCodeList;
                this.findingList.push("");
                this.findingList.sort();
            }
        });
    }
}

export default GtProcessToolCriteriaController;

