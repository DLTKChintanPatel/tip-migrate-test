// LINT_TAG C4C2C693702B591A60D5AEBCC21AFA91FB3EEDE9FD2A4D205F15AF80CBF456F3
'use strict';
import $log from 'hlog';
import TmSkillLevelController from '../tmSkillLevel.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetRowIndexByKey, gridDeleteRow } from '../../../../grid/grid.controller';
import { openSkillLevelFindForm }  from '../../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openTrainingTypeFindForm }  from '../../../../common/trainingTypeFindForm/trainingTypeFindForm.controller';
import { openSkillClassificationFindForm }  from '../../../../common/skillClassificationFindForm/skillClassificationFindForm.controller';
import { openCourseTemplateFindForm }  from '../../../../common/courseTemplateFindForm/courseTemplateFindForm.controller';
import lodash from 'lodash';

class TmSkillLevelTrainingController extends TmSkillLevelController {
    constructor(tmSkillLevelTrainingService, dataService, $state, tmskillleveldomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService) {
        super('tmSkillLevelTraining', dataService, tmskillleveldomain, tmSkillLevelTrainingService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = tmskillleveldomain;
        this.tmSkillLevelTrainingService = tmSkillLevelTrainingService;
        this.userData = this.dataService.getUser().getUserData();
        this.parentScope = $scope.$parent.$parent.vm;
        this.$compile = $compile;
        var self = this;
        this.findFormLoaded = {};

        this.gridCanEdit = !this.isTmSkillLevelViewOnly();

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSkillLevelTraining tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = this.dataService.returnLanguage();
        }, this);

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function (event, arg) {
            self.loadData();
            self.loadCommentData();
        }, this);

        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (!super.getGoingToState().includes("tmskillleveltraining") && !super.getGoingToState().includes("tmskillleveldetail") && !this.domain.saveDataDisable) {
                event.preventDefault();
                this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.initAttachmentBars();
        this.loadData();
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.isTmSkillLevelViewOnly(),
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.domain.allAttachmentBarSettings = [ this.commentAttachmentSetting ];
    }

    loadCommentData () {
        this.commentAttachmentSetting.attachmentGrp = this.domain.selectedListRow ? this.domain.selectedListRow.attachmentGrp2 : 0;
        this.commentAttachmentSetting.businessUnit = this.domain.selectedListRow ? this.domain.selectedListRow.businessUnit : this.userData.businessUnit;
        if (!this.isNullOrEmpty(this.domain.selectedListRow) && this.domain.selectedListRow.isTrainingTextRevised != "T" && this.domain.saveDataDisable) {
            if (this.domain.selectedListRow && this.domain.selectedListRow.skillTrainMtsn > 0) {
                let memoRequestDto = {
                    "moduleType":   "TM",
                    "rStatus":      "A",
                    "mtsn":         this.domain.selectedListRow.skillTrainMtsn,
                    "businessUnit": this.domain.selectedListRow.businessUnit
                };
                if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                    this.dataService.getMemo( memoRequestDto )
                        .then( data => {
                            this.trainingText = data.data.memoHtml;
                        } );
                } else {
                    this.trainingText  = "";
                }
            } else {
                this.trainingText = "";
            }
        } else {
            this.trainingText = lodash.get(this.domain.selectedListRow, "trainingText", "");
        }
    }

    trainingAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.attachmentGrp2 = attachmentGrp;
        this.domain.selectedListRow.isAttachment2Modified = "T";
        this.dataModified();
    }

    tariningChanged() {
        this.domain.selectedListRow.isTrainingTextRevised = "T";
        this.domain.selectedListRow.trainingText = this.trainingText;
        this.dataModified();
    }

    dataModified () {
        if (!this.isTmSkillLevelViewOnly() ) {
            this.domain.dataChanged = true;
            // this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            // this.domain.selectedListRow.isFirstReceiptModified = true;
        }
    }

    loadData() {
        this.trainingTypeCodeArray = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'M',
            "name": this.vari[0].MANDATORY
        }, {
            "id":   'O',
            "name": this.vari[0].OPTIONAL
        } ];

        this.durationTypeArray = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'H',
            "name": this.vari[0].HOURS
        }, {
            "id":   'D',
            "name": this.vari[0].DAYS
        }, {
            "id":   'W',
            "name": this.vari[0].WEEKS
        }, {
            "id":   'M',
            "name": this.vari[0].MONTHS
        }, {
            "id":   'Y',
            "name": this.vari[0].YEARS
        } ];

        this.requiredArray = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'T',
            "name": this.vari[0].TRUE
        }, {
            "id":   'F',
            "name": this.vari[0].FALSE
        } ];

        this.frequencyTypeArray = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'D',
            "name": this.vari[0].DAYS
        }, {
            "id":   'W',
            "name": this.vari[0].WEEKS
        }, {
            "id":   'M',
            "name": this.vari[0].MONTHS
        }, {
            "id":   'Y',
            "name": this.vari[0].YEARS
        } ];

        if (this.domain.selectedListRow) {
            this.dateModified = this.domain.selectedListRow.dateModified ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.dateModified) : null;
        }
        this.applicableProcListGridContainer = this.enums.TM_APPLICABLE_PROCEDURES_GRID_CONTAINER;
        this.applicableProcListGenericName = this.enums.TM_APPLICABLE_GRID_GENERIC_NAME;
        this.domain.applicableProcList = [];
        this.selectedRelationIndexForApplicableGrid = 0;
        this.newRecIndexForApplicableGrid = 0;
        this.domain.isGridDataModifiedApplicableGrid = false;

        this.preqSkillsReqListGridContainer = this.enums.PRE_REQ_SKILLS_LIST_GRID_CONTAINER;
        this.preqSkillsReqListGenericName = this.enums.PRE_REQ_SKILL_LIST_GENERIC_NAME;
        this.domain.preqSkillsReqList = [];
        this.selectedRelationIndexForPreReqGrid = 0;
        this.newRecIndexForPreReqGrid = 0;
        this.domain.isGridDataModifiedPreReqGrid = false;

        this.courseTempListGridContainer = this.enums.COUTRSE_TEMP_LIST_GRID_CONTAINER;
        this.courseTempListGenericName = this.enums.COURSE_TEMP_LIST_GENERIC_NAME;
        this.domain.courseTempList = [];
        this.selectedRelationIndexForCourseTempGrid = 0;
        this.newRecIndexForCourseTempGrid = 0;
        this.domain.isGridDataModifiedCourseTempGrid = false;

        this.applicableProcListGridConfig =  this.getApplicableProcGridConfig(this);
        this.preqSkillsReqListGridConfig =  this.getPreqSkillsReqGridConfig(this);
        this.courseTempListGridConfig = this.getCourseTempListGridConfig(this);
        this.loadCommentData();
        this.loadGridData();
    }

    loadGridData() {
        if (this.domain.selectedListRow) {
            let params = {
                "skillLevel":   this.domain.selectedListRow.skillLevel,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.tmSkillLevelTrainingService.getSkillTrainingGridData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#tmSkillLevelTrainingWarningModal").modal("show");
                } else {
                    this.domain.applicableProcList = data.tmSkillToProcList ? data.tmSkillToProcList : [];
                    this.domain.preqSkillsReqList = data.tmSkillToPrereqSkillList ? data.tmSkillToPrereqSkillList : [];
                    this.domain.courseTempList = data.tmSkillToCourseTemplateList ? data.tmSkillToCourseTemplateList : [];
                }
            });
        }
    }

    getApplicableProcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillLevelTrainingService.getApplicableColumnList( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( self.applicableProcListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndexForApplicableGrid) {
                self.selectedRelationIndexForApplicableGrid = 0;
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes(this.newRecIndexForApplicableGrid);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            if (e.parentType == 'dataRow' && e.dataField == 'appProcedure') {
                e.editorOptions.maxLength = 40;
                self.columnValueChangedForApplicableProc(e, "appProcedure");
            }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.domain.applicableProcList.indexOf(e.data);
            if (index != self.selectedRelationIndexForApplicableGrid || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("appProcedure", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("appProcedure", "allowEditing", true);
            }
            // if ( self.domain.isGridDataModifiedApplicableGrid == false) {
            self.newRecIndexForApplicableGrid = self.domain.applicableProcList.indexOf(e.data);
            e.component.selectRowsByIndexes(self.newRecIndexForApplicableGrid);
            // } else {
            //     e.cancel = true;
            // }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (self.domain.isGridDataModifiedApplicableGrid == false) {
            let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
            if (data) {
                self.selectedRelationIndexForApplicableGrid = self.domain.applicableProcList.indexOf(data);
            } else {
                self.selectedRelationIndexForApplicableGrid = self.domain.applicableProcList.length - 1;
            }
            // } else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndexForApplicableGrid);
            // }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
            // let defer = $.Deferred();
            // this.deleteRow( e.data, defer, e);
            // e.cancel = defer.promise();
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.applicableProcListGridContainer, self.applicableProcListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.applicableProcListGridContainer, self.applicableProcListGenericName, self.gridConfigList, self.vari[0], false );
        };
        return gridConfig;
    }

    addRowApplicableProc() {
        let row = {
            "tmSkillToProcPk": 0,
            "skillLevel":      this.domain.selectedListRow.skillLevel,
            "businessUnit":    this.domain.selectedListRow.businessUnit,
            "appProcedure":    "",
        };
        this.domain.applicableProcList.push(row);
        this.selectedRelationIndexForApplicableGrid = this.domain.applicableProcList.length - 1;
        this.newRecIndexForApplicableGrid = this.selectedRelationIndexForApplicableGrid;
        let dataGrid = getGridInstance(this.applicableProcListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndexForApplicableGrid);
        this.dataChangedInApplicableProcGrid();
    }

    deleteRowAppcProc( ) {
        let dataGrid = getGridInstance( this.applicableProcListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.applicableProcListGridContainer, row );
                self.domain.applicableProcList.splice(rIndex, 1 );
            } );
            self.dataChangedInApplicableProcGrid();
        }
    }

    dataChangedInApplicableProcGrid () {
        if ( !this.isTmSkillLevelViewOnly() ) {
            this.domain.isGridDataModifiedApplicableGrid = true;
            this.dataModified();
        }
    }

    columnValueChangedForApplicableProc(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            self.dataChangedInApplicableProcGrid();
        };
    }

    getPreqSkillsReqGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillLevelTrainingService.getPreqSkillGridColumnsList( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( self.preqSkillsReqListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndexForPreReqGrid) {
                self.selectedRelationIndexForPreReqGrid = 0;
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes(this.newRecIndexForPreReqGrid);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }

            $.each( columns, function ( index, col ) {
                if (col.dataField === 'prereqSkill') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.prereqSkill) {
                            container.append(`${options.data.prereqSkill} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.domain.selectedListRow.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSkillLevelFindFormModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.prereqSkill,
                                "maxLength": 40,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.dataChangedInPrereqSkillGrid();
                                }
                            });
                        if (self.domain.selectedListRow.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openSkillLevelFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            if ( e.parentType == 'dataRow' && e.dataField == 'prereqSkill' ) {
                e.editorElement.addClass( "uppercase" );
                e.editorOptions.maxLength = 40;
                self.columnValueChangedForPrereqSkill(e, "prereqSkill");
            }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.domain.preqSkillsReqList.indexOf(e.data);
            if (index != self.selectedRelationIndexForPreReqGrid || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("prereqSkill", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("prereqSkill", "allowEditing", true);
            }
            e.component.columnOption("origBusinessUnit", "allowEditing", false);
            e.component.columnOption("skillLevelDesc", "allowEditing", false);
            e.component.columnOption("businessUnit", "allowEditing", false);
            // if ( self.domain.isGridDataModifiedPreReqGrid == false) {
            self.newRecIndexForPreReqGrid = self.domain.preqSkillsReqList.indexOf(e.data);
            e.component.selectRowsByIndexes(self.newRecIndexForPreReqGrid);
            // } else {
            //     e.cancel = true;
            // }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (self.domain.isGridDataModifiedPreReqGrid == false) {
            let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
            if (data) {
                self.selectedRelationIndexForPreReqGrid = self.domain.preqSkillsReqList.indexOf(data);
            } else {
                self.selectedRelationIndexForPreReqGrid = self.domain.preqSkillsReqList.length - 1;
            }
            // } else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndexForPreReqGrid);
            // }
        };
        gridConfig.onRowUpdating = ( e ) => {
            $log.info( 'onRowUpdating', e );
            // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
            // let defer = $.Deferred();
            // this.deleteRow( e.data, defer, e);
            // e.cancel = defer.promise();
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.preqSkillsReqListGridContainer, self.preqSkillsReqListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.preqSkillsReqListGridContainer, self.preqSkillsReqListGenericName, self.gridConfigList, self.vari[0], false );
        };
        return gridConfig;
    }

    addRowPrereqSkill() {
        let row = {
            "tmSkillToPrereqSkillPk": 0,
            "skillLevel":             this.domain.selectedListRow.skillLevel,
            "businessUnit":           this.domain.selectedListRow.businessUnit,
            "prereqSkill":            "",
            "origBusinessUnit":       ""
        };
        this.domain.preqSkillsReqList.push(row);
        this.selectedRelationIndexForPreReqGrid = this.domain.preqSkillsReqList.length - 1;
        this.newRecIndexForPreReqGrid = this.selectedRelationIndexForPreReqGrid;
        let dataGrid = getGridInstance(this.preqSkillsReqListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndexForPreReqGrid);
        this.dataChangedInPrereqSkillGrid();
    }

    deleteRowPrereqSkill( ) {
        let dataGrid = getGridInstance( this.preqSkillsReqListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.preqSkillsReqListGridContainer, row );
                self.domain.preqSkillsReqList.splice(rIndex, 1 );
            } );
            self.dataChangedInPrereqSkillGrid();
        }
    }

    dataChangedInPrereqSkillGrid () {
        if ( !this.isTmSkillLevelViewOnly() ) {
            this.domain.isGridDataModifiedPreReqGrid = true;
            this.dataModified();
        }
    }

    columnValueChangedForPrereqSkill(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            self.dataChangedInPrereqSkillGrid();
        };
    }

    getCourseTempListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillLevelTrainingService.getCourseTempGridColumnsList( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( self.courseTempListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndexForCourseTempGrid) {
                self.selectedRelationIndexForCourseTempGrid = 0;
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes(this.newRecIndexForCourseTempGrid);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }

            $.each( columns, function ( index, col ) {
                if (col.dataField === 'courseId') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.courseId) {
                            container.append(`${options.data.courseId} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.domain.selectedListRow.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCourseTemplateFindFormModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.courseId,
                                "maxLength": 40,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.dataChangedInCourseTemplateGrid();
                                }
                            });
                        if (self.domain.selectedListRow.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCourseTemplateFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            // if ( e.dataField == 'courseId' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.maxLength = 40;
            //     self.columnValueChangedForCourseTemp(e, "courseId");
            // }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.domain.courseTempList.indexOf(e.data);
            if (index != self.selectedRelationIndexForCourseTempGrid || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("courseId", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("courseId", "allowEditing", true);
            }
            e.component.columnOption("businessUnit", "allowEditing", false);
            // if ( self.domain.isGridDataModifiedCourseTempGrid == false) {
            self.newRecIndexForCourseTempGrid = self.domain.courseTempList.indexOf(e.data);
            e.component.selectRowsByIndexes(self.newRecIndexForCourseTempGrid);
            // } else {
            //     e.cancel = true;
            // }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (self.domain.isGridDataModifiedCourseTempGrid == false) {
            let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
            if (data) {
                self.selectedRelationIndexForCourseTempGrid = self.domain.courseTempList.indexOf(data);
            } else {
                self.selectedRelationIndexForCourseTempGrid = self.domain.courseTempList.length - 1;
            }
            // } else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndexForCourseTempGrid);
            // }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
            // let defer = $.Deferred();
            // this.deleteRow( e.data, defer, e);
            // e.cancel = defer.promise();
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.courseTempListGridContainer, self.courseTempListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.courseTempListGridContainer, self.courseTempListGenericName, self.gridConfigList, self.vari[0], false );
        };
        return gridConfig;
    }

    addRowCourseTemp() {
        let row = {
            "tmSkillToCourseTemplPk": 0,
            "skillLevel":             this.domain.selectedListRow.skillLevel,
            "businessUnit":           this.domain.selectedListRow.businessUnit,
            "courseId":               ""
        };
        this.domain.courseTempList.push(row);
        this.selectedRelationIndexForCourseTempGrid = this.domain.courseTempList.length - 1;
        this.newRecIndexForCourseTempGrid = this.selectedRelationIndexForCourseTempGrid;
        let dataGrid = getGridInstance(this.courseTempListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndexForCourseTempGrid);
        this.dataChangedInCourseTemplateGrid();
    }

    deleteRowCourseTemp( ) {
        let dataGrid = getGridInstance( this.courseTempListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.courseTempListGridContainer, row );
                self.domain.courseTempList.splice(rIndex, 1 );
            } );
            self.dataChangedInCourseTemplateGrid();
        }
    }

    columnValueChangedForCourseTemp(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            self.dataChangedInCourseTemplateGrid();
        };
    }

    dataChangedInCourseTemplateGrid () {
        if ( !this.isTmSkillLevelViewOnly() ) {
            this.domain.isGridDataModifiedCourseTempGrid = true;
            this.dataModified();
        }
    }

    // Common delete call
    deleteWarn (container, deleteFunction) {
        let dataGrid = getGridInstance( container );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && selectedRows[0]) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.softWarningMessageClickYes = deleteFunction;
            this.softWarningMessageClickNo = null;
            angular.element("#tmSkillLevelTrainingYesNoParentWarningModal").modal("show");
        }
    }

    // Skill Level Find Form

    openSkillLevelFindFormModal(index) {
        if (!this.isTmSkillLevelViewOnly()) {
            let datagrid = getGridInstance(this.preqSkillsReqListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            this.findFormLoaded.tipskilllevelfindform = true;
            this.timeout(() => {
                angular.element("#skillLevelQuery").modal("show");
                openSkillLevelFindForm(this);
            }, 0);
        }
    }

    skillLevelFindFormGridClickOK(selectedRowData) {
        angular.element("#skillLevelQuery").modal("hide");
        if (selectedRowData && selectedRowData.skillLevel) {
            if (!this.checkIfSameRecordExist(selectedRowData.skillLevel, this.domain.preqSkillsReqList, "prereqSkill")) {
                this.gridDataKey.prereqSkill = selectedRowData.skillLevel;
                this.gridDataKey.skillLevelDesc = selectedRowData.skillDesc;
                this.gridDataKey.origBusinessUnit = selectedRowData.businessUnit;
                this.dataChangedInPrereqSkillGrid();
            } else {
                this.warningMessage = this.vari[0].PREREQ_SKILL_LEVEL_RECORD_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", selectedRowData.skillLevel);
                angular.element("#tmSkillLevelTrainingWarningModal").modal("show");
            }
        }
    }

    checkIfSameRecordExist(valueToBeMatched, dataSourceList, propertyValue) {
        for (let i = 0;i < dataSourceList.length;i++) {
            if (valueToBeMatched == dataSourceList[i][propertyValue]) {
                return true;
            }
        }
        return false;
    }

    openTrainingTypeModal() {
        if (!this.isTmSkillLevelViewOnly()) {
            this.findFormLoaded.tiptrainingtypefindform = true;
            this.timeout(() => {
                angular.element("#trainingTypeQuery").modal("show");
                openTrainingTypeFindForm(this, false);
            }, 0);
        }
    }

    trainingTypeFindFormGridClickOK(selectedRowData) {
        angular.element("#trainingTypeQuery").modal("hide");
        if (selectedRowData && selectedRowData.trainingType) {
            this.domain.selectedListRow.trainingType = selectedRowData.trainingType;
            this.dataModified();
        }
    }

    openSkillClassModal() {
        if (!this.isTmSkillLevelViewOnly()) {
            this.findFormLoaded.tipskillclassificationfindform = true;
            this.timeout(() => {
                angular.element("#skillClassificationQuery").modal("show");
                openSkillClassificationFindForm(this, false);
            }, 0);
        }
    }

    skillClassificationFindFormGridClickOK(selectedRowData) {
        angular.element("#skillClassificationQuery").modal("hide");
        if (selectedRowData && selectedRowData.skillClass) {
            this.domain.selectedListRow.skillClass = selectedRowData.skillClass;
            this.dataModified();
        }
    }

    openCourseTemplateFindFormModal(index) {
        if (!this.isTmSkillLevelViewOnly()) {
            let datagrid = getGridInstance(this.courseTempListGridContainer);
            this.gridDataKey2 = datagrid.getKeyByRowIndex(index);
            this.findFormLoaded.tipcourestemplatefindform = true;
            this.timeout(() => {
                angular.element("#courseTemplateQuery").modal("show");
                openCourseTemplateFindForm(this, false);
            }, 0);
        }
    }

    courseTemplateFindFormGridClickOK(selectedRowData) {
        angular.element("#courseTemplateQuery").modal("hide");
        if (selectedRowData && selectedRowData.courseId) {
            if (!this.checkIfSameRecordExist(selectedRowData.courseId, this.domain.courseTempList, "courseId")) {
                this.gridDataKey2.courseId = selectedRowData.courseId;
                this.gridDataKey2.courseDesc = selectedRowData.courseDesc;
                this.gridDataKey2.businessUnit = selectedRowData.businessUnit;
                this.dataChangedInCourseTemplateGrid();
            } else {
                this.warningMessage = this.vari[0].COURSE_TEMPLATE_RECORD_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", selectedRowData.courseId);
                angular.element("#tmSkillLevelTrainingWarningModal").modal("show");
            }
        }
    }

    openAuditTrail() {
        this.scope.$emit("OPEN_AUDIT_TRAIL");
    }

    getEditorConfigForTraining() {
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
                    self.tariningChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isTmSkillLevelViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.trainingText',
            "readOnly": 'vm.isTmSkillLevelViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default TmSkillLevelTrainingController;
