// LINT_TAG AD5F6C9ACD837B69A34CA9828569ABBC3D0BCA2564F9300E64023998DBEFCACC
'use strict';
import $log from 'hlog';
import TmPersonnelToSkillRelController from '../tmPersonnelToSkillRelation.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, gridCellDoubleClick, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll, gridGetRowIndexByKey } from '../../../../grid/grid.controller';
import { openSkillLevelFindForm }  from '../../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class TmSkillRelationListController extends TmPersonnelToSkillRelController {
    constructor(tmSkillRelationListService, dataService, $state, tmpersonneltoskillrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService) {
        super('tmSkillRelationList', dataService, tmpersonneltoskillrelationdomain, tmSkillRelationListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = tmpersonneltoskillrelationdomain;
        this.tmSkillRelationListService = tmSkillRelationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$compile = $compile;

        this.findFormLoaded = {};
        this.tmSkillRelationListGridContainer = this.enums.TM_SKILL_RELATION_BY_PERSONNEL_GRID_CONTAINER;
        this.tmSkillRelationListGenericName = this.enums.TM_SKILL_RELATION_BY_PERSONNEL_GRID_GENERIC_NAME;
        this.tmSkillRelationListGridData = [];
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;

        this.tmTestResultListGridContainer = this.enums.TM_TEST_RESULT_GRID_CONTAINER;
        this.tmTestResultListGenericName = this.enums.TM_TEST_RESULT_GRID_GENERIC_NAME;
        this.tmTestResultGridData = [];

        this.tmEmpToSkillHistListGridContainer = this.enums.TM_EMP_TO_SKILL_HIST_GRID_CONTAINER;
        this.tmEmpToSkillHistListGenericName = this.enums.TM_EMP_TO_SKILL_HIST_GRID_GENERIC_NAME;
        this.tmEmpToSkillHistList = [];

        this.gridCanEdit = !this.isTmSkillRelationByPersonnelViewOnly();
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.testResultArray = [ "P", "F", "N" ];
        this.selectedSkillRowData = null;
        this.targetRow = null;
        this.refreshMapSource();

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSkillRelationList tip:logout");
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

        if ( this.vari ) {
            this.tmSkillRelationListGridConfig = this.listGetGridConfig( this );
            this.tmTestResultListGridConfig = this.testResultGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.tmSkillRelationListGridConfig = self.listGetGridConfig( self );
                self.tmTestResultListGridConfig = self.testResultGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.loadListData();
        });
        $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
            if (this.domain.dataChanged) {
                event.preventDefault();
                this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.initAttachmentBars();
        this.loadListData();
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.tmSkillRelationListGridData.slice(),
            "paginate": false
        });
    }

    initAttachmentBars () {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.isTmSkillRelationByPersonnelViewOnly(),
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

        this.commentAttachmentAuditSetting = {
            "isViewOnly":          true,
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.setupAttachBars( this.commentAttachmentAuditSetting );
        this.domain.allAttachmentBarSettings = [ this.commentAttachmentSetting ];
    }

    loadListData(selectedRelationIndex, newRecIndex) {
        if ( this.domain.selectedListRow && this.domain.selectedListRow.pisn > 0) {
            this.tmSkillRelationListGridData = [];
            this.selectedRelationIndex = selectedRelationIndex ? selectedRelationIndex : 0;
            this.newRecIndex = newRecIndex ? newRecIndex : 0;
            this.isGridDataModified = false;
            this.domain.dataChanged = false;
            let params = {
                "pisn":         this.domain.selectedListRow.pisn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.tmSkillRelationListService.getSkillLevelListByPersonnel(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#tmSkillRelationWarningModal").modal("show");
                } else {
                    this.tmSkillRelationListGridData = data.skillRealtionList ? data.skillRealtionList : [];
                    this.refreshMapSource();
                }
            });
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillRelationListService.getListGridColumns( this.vari[0], this.isTmSkillRelationByPersonnelViewOnly() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);

            var dataGrid = getGridInstance( self.tmSkillRelationListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
            }

            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            self.mapSource.filter(filter ? filter : null);
            self.mapSource.sort(sortOptions ? sortOptions : null);
            self.domain.tmSkillRelationListData = self.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = self;
            if (filter || sortOptions) {
                self.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.tmSkillRelationListData = items;
                        if (self_.newRecIndex == -1 && self_.domain.tmSkillRelationListData && self_.domain.tmSkillRelationListData.length > 0) {
                            self_.newRecIndex = 0;
                            e.component.selectRowsByIndexes(self_.newRecIndex);
                        }
                    });
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }

            $.each( columns, function ( index, col ) {
                if (col.dataField === 'skillLevel') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.skillLevel) {
                            container.append(`${options.data.skillLevel} `);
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
                                "value":     options.data.skillLevel,
                                "maxLength": 10,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.dataChanged();
                                    let params = {
                                        "skillLevel":   options.value,
                                        "businessUnit": self.userData.businessUnit
                                    };
                                    let index = options.rowIndex;
                                    self.dataService.findSkillLevelList(params).then(data =>{
                                        if (data.data.message) {
                                            self.warningMessage = data.data.message;
                                            angular.element('#tmSkillRelationWarningModal').modal('show');
                                        } else {
                                            if (data.data.skillLevelList && data.data.skillLevelList.length > 0) {
                                                let datagrid = getGridInstance(self.tmSkillRelationListGridContainer);
                                                self.gridDataKey = datagrid.getKeyByRowIndex(index);
                                                if (self.gridDataKey && !self.gridDataKey.gskillsToEmpPk) {
                                                    self.skillLevelFindFormGridClickOK(data.data.skillLevelList[0]);
                                                }
                                            }
                                        }
                                    });
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit) {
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
            // if ( e.dataField == 'skillLevel' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.maxLength = 40;
            //     self.columnValueChanged(e, "skillLevel");
            // }
            // else if ( e.dataField == 'skillReq' || e.dataField == 'dateSkillObtained' || e.dataField == 'dateSkillExpires' || e.dataField == 'dateExtended'
            //             || e.dataField == 'reasonModified' || e.dataField == 'courseOfStudy' || e.dataField == 'schoolName' ||  e.dataField == 'dateAttended'
            //                 ||  e.dataField == 'documentAchieved' ||  e.dataField == 'designationAchieved') {
            //     self.columnValueChanged(e, e.dataField);
            // }
            // }
        };
        // gridConfig.onEditingStart = (e) => {
        //     $log.info('onEditingStart', e);
        //     // let index = self.tmSkillRelationListGridData.indexOf(e.data);
        //     // if (index != self.selectedRelationIndex || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
        //     //     e.cancel = true;
        //     // }
        // };
        gridConfig.onRowUpdated = (e) =>{
            $log.info('onRowUpdated', e);
            e.data.isNewOrModified = true;
            self.dataChanged();
        };

        let superOnCellClick = gridConfig.onCellClick;
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (!self.domain.dataChanged) {
                e.component.selectRows(e.data, false);
                superOnCellClick(e);
                if (e.data) {
                    e.component.columnOption("origBusinessUnit", "allowEditing", false);
                    e.component.columnOption("skillDesc", "allowEditing", false);
                    e.component.columnOption("businessUnit", "allowEditing", false);
                    // e.component.columnOption("dateSkillObtained", "allowEditing",true);
                    // e.component.columnOption("dateSkillExpires", "allowEditing",true);
                    // e.component.columnOption("dateExtended", "allowEditing",true);
                    // e.component.columnOption("skillLevel", "allowEditing", true);
                    // e.component.columnOption("skillReq", "allowEditing", true);
                    // e.component.columnOption("reasonModified", "allowEditing", true);
                    // e.component.columnOption("courseOfStudy", "allowEditing", true);
                    // e.component.columnOption("schoolName", "allowEditing", true);
                    // e.component.columnOption("dateAttended", "allowEditing", true);
                    // e.component.columnOption("documentAchieved", "allowEditing", true);
                    // e.component.columnOption("designationAchieved", "allowEditing", true);
                    if (e.data.classesReq == "T" && this.domain.tmPwadmin.alwSkillValidationOverride == "T") {
                        e.component.columnOption("dateSkillObtained", "allowEditing", true);
                        e.component.columnOption("dateSkillExpires", "allowEditing", true);
                        e.component.columnOption("dateExtended", "allowEditing", true);
                    } else if (e.data.classesReq == "T") {
                        e.component.columnOption("dateSkillObtained", "allowEditing", false);
                        e.component.columnOption("dateSkillExpires", "allowEditing", false);
                        e.component.columnOption("dateExtended", "allowEditing", false);
                    }
                    if (e.data && e.data.businessUnit != self.userData.businessUnit ) {
                        e.component.columnOption("skillLevel", "allowEditing", false);
                        e.component.columnOption("skillReq", "allowEditing", false);
                        e.component.columnOption("dateSkillObtained", "allowEditing", false);
                        e.component.columnOption("dateSkillExpires", "allowEditing", false);
                        e.component.columnOption("dateExtended", "allowEditing", false);
                        e.component.columnOption("reasonModified", "allowEditing", false);
                        e.component.columnOption("courseOfStudy", "allowEditing", false);
                        e.component.columnOption("schoolName", "allowEditing", false);
                        e.component.columnOption("dateAttended", "allowEditing", false);
                        e.component.columnOption("documentAchieved", "allowEditing", false);
                        e.component.columnOption("designationAchieved", "allowEditing", false);
                    } else if (e.data && e.data.gskillsToEmpPk > 0) {
                        e.component.columnOption("skillLevel", "allowEditing", false);
                    } else if (e.data && e.data.GSkillsToEmpPk == 0) {
                        e.component.columnOption("skillLevel", "allowEditing", true);
                    }
                }

                self.newRecIndex = self.domain.tmSkillRelationListData ? self.domain.tmSkillRelationListData.indexOf(e.data) : self.tmSkillRelationListGridData.indexOf(e.data);
                self.selectedSkillRowData = e.data;
                e.component.selectRows(e.data, false);
            } else {
                if (e.data && self.tmSkillRelationListGridData.length > 0) {
                    self.selectedRelationIndex = self.domain.tmSkillRelationListData ? self.domain.tmSkillRelationListData.indexOf(e.data) : self.tmSkillRelationListGridData.indexOf(e.data);
                    self.newRecIndex = self.selectedRelationIndex;
                }
                e.component.selectRowsByIndexes(this.selectedRelationIndex);
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (!self.domain.dataChanged) {
                self.selectedSkillRowData = e.data;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // if (!this.domain.dataChanged) {
            // let promise = this.$q.resolve([]);
            // if (e.currentDeselectedRowKeys[0]) {
            //     this.targetRow = e.currentDeselectedRowKeys[0];
            //     promise = saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            //         this.targetRow = null;
            //     });
            // }
            // promise.then(() => {
            //     this.timeout(() => {
            let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
            if (data) {
                self.selectedRelationIndex = self.domain.tmSkillRelationListData ? self.domain.tmSkillRelationListData.indexOf(data) : self.tmSkillRelationListGridData.indexOf(data);
            } else {
                self.selectedRelationIndex = self.domain.tmSkillRelationListData ? self.domain.tmSkillRelationListData.length - 1 : self.tmSkillRelationListGridData.length - 1;
            }
            this.newRecIndex = this.selectedRelationIndex;
            this.selectedSkillRowData = data;
            this.loadSkillRelatedData();
            //     }, 0);
            // });
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.tmSkillRelationListGridContainer, self.tmSkillRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.tmSkillRelationListGridContainer, self.tmSkillRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton, gridConfig.columns );
        };
        return gridConfig;
    }

    dataChanged () {
        if ( !this.isTmSkillRelationByPersonnelViewOnly() ) {
            this.isGridDataModified = true;
            this.domain.dataChanged = true;
        }
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            self.dataChanged();
        };
    }

    addRowSkillRecord() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let row = {
                "GSkillsToEmpPk":      0,
                "gSkillsToEmpPk":      0,
                "skillLevel":          "",
                "skillDesc":           "",
                "loginid":             this.domain.selectedListRow.loginId,
                "businessUnit":        this.domain.selectedListRow.businessUnit,
                "origBusinessUnit":    "",
                "dateSkillObtained":   null,
                "dateSkillExpires":    null,
                "rStatus":             "A",
                "dateExtended":        null,
                "revision":            0,
                //"dateExtended":             null,
                "reasonModified":      "",
                "dateModified":        null,
                "whoModified":         "",
                "testScore":           "",
                "testResult":          "",
                "dateResult":          null,
                "skillRelMtsn":        0,
                "attachmentGrp":       0,
                "nextEscDate":         null,
                "lastEscLoginid":      "",
                "pisn":                this.domain.selectedListRow.pisn,
                "skillReq":            "F",
                "courseOfStudy":       "",
                "schoolName":          "",
                "dateAttended":        null,
                "documentAchieved":    "",
                "designationAchieved": "",
                "escsn":               0,
                "isNewOrModified":     true
            };
            this.timeout(() => {
                this.tmSkillRelationListGridData.push(row);
                this.domain.tmSkillRelationListData.push(row);
                this.refreshMapSource();
                this.selectedRelationIndex = this.tmSkillRelationListGridData.length - 1;
                this.newRecIndex = this.selectedRelationIndex;
                let dataGrid = getGridInstance(this.tmSkillRelationListGridContainer);
                dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
                this.dataChanged();
                this.disableSaveCancel = true;
            }, 0);
        });
    }

    deleteRowFromGrid( ) {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.timeout(() => {
                let dataGrid = getGridInstance( this.tmSkillRelationListGridContainer );
                let selectedRows = dataGrid.getSelectedRowsData();
                if ( selectedRows ) {
                    let rowKeys = dataGrid.getSelectedRowKeys();
                    let self = this;
                    angular.forEach( rowKeys, ( row ) => {
                        $log.info( 'clickDelete row', row );
                        self.tmSkillRelationListGridData = self.tmSkillRelationListGridData.filter(tmSkillRelationGridItem => !lodash.isEqual(tmSkillRelationGridItem, row));
                    } );
                    this.commentAttachmentSetting.attachmentGrp = 0;
                    this.refreshMapSource();
                    self.dataChanged();
                }
            }, 0);
        });
    }

    deleteWarn (container, deleteFunction) {
        let dataGrid = getGridInstance( container );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && selectedRows[0]) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.softWarningMessageClickYes = deleteFunction;
            this.softWarningMessageClickNo = null;
            angular.element("#tmSkillRelationListByPersonnelYesNoParentWarningModal").modal("show");
        }
    }

    openSkillLevelFindFormModal(index) {
        if (!this.isTmSkillRelationByPersonnelViewOnly()) {
            this.gridDataKey = undefined;
            if (this.selectedRelationIndex >= 0 && this.selectedRelationIndex < this.domain.tmSkillRelationListData.length) {
                this.gridDataKey = this.domain.tmSkillRelationListData[this.selectedRelationIndex];
            }
            if (this.gridDataKey && !this.gridDataKey.gskillsToEmpPk) {
                this.timeout(() => {
                    angular.element("#skillLevelQuery").modal("show");
                    openSkillLevelFindForm(this);
                }, 0);
            }
        }
    }

    skillLevelFindFormGridClickOK(selectedRowData) {
        angular.element("#skillLevelQuery").modal("hide");
        if (selectedRowData && selectedRowData.skillLevel) {
            if (!this.checkIfSameRecordExist(selectedRowData.skillLevel)) {
                this.gridDataKey.skillLevel = selectedRowData.skillLevel;
                this.gridDataKey.skillDesc = selectedRowData.skillDesc;
                this.gridDataKey.appliesToAm = selectedRowData.appliesToAm;
                this.gridDataKey.appliesToCa = selectedRowData.appliesToCa;
                this.gridDataKey.appliesToGt = selectedRowData.appliesToGt;
                this.gridDataKey.appliesToIp = selectedRowData.appliesToIp;
                this.gridDataKey.appliesToNc = selectedRowData.appliesToNc;
                this.gridDataKey.appliesToRi = selectedRowData.appliesToRi;
                this.gridDataKey.appliesToSN = selectedRowData.appliesToSn;
                this.gridDataKey.appliesToTm = selectedRowData.appliesToTm;
                this.gridDataKey.testingReq = selectedRowData.testingReq;
                this.gridDataKey.classesReq = selectedRowData.classesReq;
                this.gridDataKey.certificateReq = selectedRowData.certificateReq;
                this.gridDataKey.gradeReq = selectedRowData.gradeReq;
                this.gridDataKey.origBusinessUnit = selectedRowData.businessUnit;
                this.dataChanged();
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_SKILL_LEVEL_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", selectedRowData.skillLevel);
                angular.element("#tmSkillRelationWarningModal").modal("show");
            }
        }
    }

    checkIfSameRecordExist(valueToBeMatched) {
        for (let i = 0;i < this.tmSkillRelationListGridData.length;i++) {
            if (valueToBeMatched == this.tmSkillRelationListGridData[i].skillLevel) {
                return true;
            }
        }
        return false;
    }

    saveDataToDb() {
        if (this.validateSavingData()) {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                getGridInstance(this.tmSkillRelationListGridContainer).saveEditData().then(data => {
                    this.convertDate();
                    let params = {
                        "personnelToSkillRelList": this.tmSkillRelationListGridData,
                        "businessUnit":            this.userData.businessUnit,
                        "pisn":                    this.domain.selectedListRow.pisn
                    };
                    this.tmSkillRelationListService.saveUpdateDeletePersonnelToSkillRel(params).then(data =>{
                        if (data.message) {
                            if (data.message.includes("Skill Level:")) {
                                this.warningMessage = this.vari[0].PREREQ_SKILL_REQUIRED_OR_EXPIRED;
                                this.warningMessage = this.warningMessage + "\n" + data.message;
                            } else {
                                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            }
                            angular.element("#tmSkillRelationWarningModal").modal("show");
                        } else {
                            this.loadListData(this.selectedRelationIndex, this.newRecIndex);
                            this.tmSkillRelationListGridData.forEach( (element) => {
                                element.isNewOrModified = false;
                            });
                            this.disableSaveCancel = false;
                        }
                    });
                });
            });
        }
    }

    cancelChange() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.selectedRelationIndex = 0;
            this.disableSaveCancel = false;
            this.loadListData();
        });
    }

    loadSkillRelatedData() {
        this.loadTestGridData();
        this.commentAttachmentSetting.attachmentGrp = this.selectedSkillRowData ? this.selectedSkillRowData.attachmentGrp : 0;
        this.commentAttachmentSetting.businessUnit = this.selectedSkillRowData ? this.selectedSkillRowData.businessUnit : this.userData.businessUnit;
        if (this.domain.selectedListRow && this.selectedSkillRowData) {
            if (this.selectedSkillRowData.commentText && this.selectedSkillRowData.isCommentTextRevised == 'T') {
                // Do nothing
            } else if (this.selectedSkillRowData.skillRelMtsn > 0) {
                let memoRequestDto = {
                    "moduleType":   "TM",
                    "rStatus":      "A",
                    "mtsn":         this.selectedSkillRowData.skillRelMtsn,
                    "businessUnit": this.selectedSkillRowData.businessUnit
                };
                if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                    this.dataService.getMemo( memoRequestDto )
                        .then( data => {
                            this.commentsText = data.data.memoHtml;
                        } );
                } else {
                    this.commentsText = "";
                }
            } else {
                this.commentsText = "";
            }
        } else {
            this.commentsText = "";
        }
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        let row = this.selectedSkillRowData;
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row) {
            row.attachmentGrp = attachmentGrp;
            this.dataChanged();
        }
    }

    commentsChanged() {
        if (this.selectedSkillRowData) {
            this.selectedSkillRowData.isCommentTextRevised = "T";
            this.selectedSkillRowData.commentText = this.commentsText;
            this.dataChanged();
        }
    }

    // Test Result

    openTestResultModal() {
        this.currentDate = this.getCurrentDate();
        this.testModalRecord = {};
        this.testModalRecord.testScore = this.selectedSkillRowData.testScore;
        this.testModalRecord.newTestScore = null;
        this.testModalRecord.testResult = this.selectedSkillRowData.testResult;
        this.testModalRecord.newTestResult = "";
        this.testModalRecord.dateTested = this.dateToFrmtDateDetailed(this.selectedSkillRowData.dateTested);
        this.testModalRecord.newDateTested = null;
        angular.element("#testResultModal").modal("show");
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDateYyyyMmDd(currentDate);
        return currentDate;
    }

    testResultModalClickOk() {
        let dataGrid = getGridInstance(this.tmSkillRelationListGridContainer);
        // let selectedRow = dataGrid.getKeyByRowIndex(this.selectedRelationIndex);
        let selRowData = dataGrid.getSelectedRowsData();
        if (selRowData && selRowData.length > 0) {
            selRowData[0].testScore = this.testModalRecord.newTestScore;
            selRowData[0].testResult =  this.testModalRecord.newTestResult;
            selRowData[0].dateTested = this.testModalRecord.newDateTested;
            this.dataChanged();
        }
    }

    //validation
    validateSavingData() {
        let isValid = true;
        for (let i = 0;i < this.tmSkillRelationListGridData.length && isValid;i++) {
            if (this.tmSkillRelationListGridData[i].isNewOrModified) {
                this.tmSkillRelationListGridData[i].commentText = this.removeHeadAndBodyTagsFromHTML(this.tmSkillRelationListGridData[i].commentText);
                this.tmSkillRelationListGridData[i].skillReq = (this.tmSkillRelationListGridData[i].skillReq == true || this.tmSkillRelationListGridData[i].skillReq == "T") ? "T" : "F";
                if (!this.tmSkillRelationListGridData[i].skillLevel) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_SKILL_LEVEL;
                    angular.element("#tmSkillRelationWarningModal").modal("show");
                    isValid = false;
                } else if (!this.dateSkilledObtainedValidate(this.tmSkillRelationListGridData[i])) {
                    isValid = false;
                }
            }
        }
        return isValid;
    }

    dateSkilledObtainedValidate(record) {
        if (record.dateSkillObtained) {
            if (record.testingReq == 'T' && (record.testResult == 'F' || !record.dateTested)) {
                this.warningMessage = this.getVariMessage('SKILL_LEVEL_REQS_THAT_A_TEST_RESULT_OTHER_THAN_FAIL');
                this.warningMessage = this.warningMessage.replace("%1%", record.skillLevel);
                angular.element("#tmSkillRelationWarningModal").modal("show");
                return false;
            } else if (this.domain.tmPwadmin.alwSkillValidationOverride == "F" && record.gradeReq == 'T' && !record.testScore) {
                this.warningMessage = this.getVariMessage('SKILL_LEVEL_REQUIRES_TETS_SCORE');
                this.warningMessage = this.warningMessage.replace("%1%", record.skillLevel);
                angular.element("#tmSkillRelationWarningModal").modal("show");
                return false;
            } else if (this.domain.tmPwadmin.alwSkillValidationOverride == "F" && record.certificateReq == 'T' && !record.documentAchieved) {
                this.warningMessage = this.getVariMessage('SKILL_LEVEL_REQUIRES_CERTIFICATE');
                this.warningMessage = this.warningMessage.replace("%1%", record.skillLevel);
                angular.element("#tmSkillRelationWarningModal").modal("show");
                return false;
            }
        }
        return true;
    }

    // Mutiple Insert
    openSkillLevelFindFormMultiple() {
        if (!this.isTmSkillRelationByPersonnelViewOnly()) {
            angular.element("#skillLevelQuery").modal("show");
            openSkillLevelFindForm(this, null, true);
        }
    }

    skillLevelFindFormGridMutipleClickOK(selectedRowData) {
        angular.element("#skillLevelQuery").modal("hide");
        if (selectedRowData) {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.timeout(() => {
                    let isDuplicateFound = false;
                    for (let j = 0;j < selectedRowData.length && !isDuplicateFound;j++) {
                        if (!this.checkIfSameRecordExist(selectedRowData[j].skillLevel)) {
                            let row = {
                                "GSkillsToEmpPk":      0,
                                "gSkillsToEmpPk":      0,
                                "skillLevel":          selectedRowData[j].skillLevel,
                                "skillDesc":           selectedRowData[j].skillDesc,
                                "businessUnit":        this.domain.selectedListRow.businessUnit,
                                "origBusinessUnit":    selectedRowData[j].businessUnit,
                                "dateSkillObtained":   null,
                                "dateSkillExpires":    null,
                                "rStatus":             "A",
                                "dateExtended":        null,
                                "revision":            1,
                                //"dateExtended":             null,
                                "reasonModified":      "",
                                "dateModified":        null,
                                "whoModified":         "",
                                "testScore":           "",
                                "testResult":          "",
                                "dateResult":          null,
                                "skillRelMtsn":        0,
                                "attachmentGrp":       0,
                                "nextEscDate":         null,
                                "lastEscLoginid":      "",
                                "pisn":                this.domain.selectedListRow.pisn,
                                "skillReq":            "F",
                                "courseOfStudy":       "",
                                "schoolName":          "",
                                "dateAttended":        null,
                                "documentAchieved":    "",
                                "designationAchieved": "",
                                "escsn":               0,
                                "appliesToAm":         selectedRowData[j].appliesToAm,
                                "appliesToCa":         selectedRowData[j].appliesToCa,
                                "appliesToGt":         selectedRowData[j].appliesToGt,
                                "appliesToIp":         selectedRowData[j].appliesToIp,
                                "appliesToNc":         selectedRowData[j].appliesToNc,
                                "appliesToRi":         selectedRowData[j].appliesToRi,
                                "appliesToSn":         selectedRowData[j].appliesToSn,
                                "appliesToTm":         selectedRowData[j].appliesToTm,
                                "isNewOrModified":     true

                            };
                            this.tmSkillRelationListGridData.push(row);
                            this.dataChanged();
                        } else {
                            isDuplicateFound = true;
                            this.warningMessage = this.vari[0].DUPLICATE_SKILL_LEVEL_EXIST;
                            this.warningMessage = this.warningMessage.replace("%1%", selectedRowData[j].skillLevel);
                            angular.element("#tmSkillRelationWarningModal").modal("show");
                        }
                    }
                }, 0);
            });
        }
    }

    // test grid data
    testResultGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillRelationListService.getTestResultListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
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
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };

        gridConfig.stateStoring = initGridStateStoring( self, self.tmTestResultListGridContainer, self.tmTestResultListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.tmTestResultListGridContainer, self.tmTestResultListGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns );
        };
        return gridConfig;
    }

    loadTestGridData() {
        if (this.selectedSkillRowData && this.selectedSkillRowData.skillLevel) {
            let params = {
                "pisn":         this.domain.selectedListRow.pisn,
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "skillLevel":   this.selectedSkillRowData.skillLevel
            };
            this.tmSkillRelationListService.getSkillToEmpTestList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#tmSkillRelationWarningModal").modal("show");
                } else {
                    this.tmTestResultGridData = data.skillTestResultList ? data.skillTestResultList : [];
                }
            });
        }
    }

    // Audit Trail
    loadAuditTrailData() {
        this.commentsTextAudit = "";
        if (this.selectedSkillRowData) {
            let params = {
                "skillLevel":   this.selectedSkillRowData.skillLevel,
                "businessUnit": this.selectedSkillRowData.businessUnit,
                "pisn":         this.domain.selectedListRow.pisn,
            };
            this.tmSkillRelationListService.getTmEmptToSkillHistoryList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#tmSkillLevelParentWarningModal").modal("show");
                } else {
                    this.empToSkillHistoryListGridConfig = this.getEmpToSkillLevelHistoryListGridConfig(this);
                    this.tmEmpToSkillHistList = data.skillToEmployeeRelHistList;
                    angular.element("#empToSkillLevelAuditModal").modal("show");
                }
            });
        }
    }

    getEmpToSkillLevelHistoryListGridConfig (  ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillRelationListService.getListGridColumns( this.vari[0], true );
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
        gridConfig.height = 300;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getAuditCommentAndAttchmentGrp();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tmEmpToSkillHistListGridContainer, this.tmEmpToSkillHistListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tmEmpToSkillHistListGridContainer, this.tmEmpToSkillHistListGenericName, this.gridConfigList, this.vari[0], false, gridConfig.columns );
        };
        return gridConfig;
    }

    getAuditCommentAndAttchmentGrp() {
        let dataGrid = getGridInstance( this.tmEmpToSkillHistListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        this.commentsTextAudit = "";
        if (selectedRows && selectedRows[0]) {
            this.commentAttachmentAuditSetting.attachmentGrp = selectedRows[0].attachmentGrp;
            this.commentAttachmentAuditSetting.businessUnit = selectedRows[0].businessUnit;
            if (selectedRows[0].skillRelMtsn > 0) {
                let memoRequestDto = {
                    "moduleType":   "TM",
                    "rStatus":      "", //We use this to fetch the audit trail of comments. Hence do not ignore R_STATUS of I while fetching.
                    "mtsn":         selectedRows[0].skillRelMtsn,
                    "businessUnit": selectedRows[0].businessUnit
                };
                if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                    this.dataService.getMemo( memoRequestDto )
                        .then( data => {
                            this.commentsTextAudit = data.data.memoHtml;
                            // $("#commentsTextAudit").html(data.data.memoHtml);
                        } );
                } else {
                    this.commentsTextAudit = "";
                    // $("#commentsTextAudit").html("");
                }
            } else {
                this.commentsTextAudit = "";
                // $("#commentsTextAudit").html("");
            }
        }
    }

    getEditorConfigForComments() {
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
                    self.commentsChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isCommentsReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsText',
            "readOnly": 'vm.isCommentsReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isCommentsReadOnly() {
        let isReadOnly = true;
        if (this.selectedSkillRowData) {
            isReadOnly = this.isTmSkillRelationByPersonnelViewOnly() ;
        }
        return isReadOnly;
    }

    getEditorConfigForCommentsAudit() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsTextAudit',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getAllDateFieldsOfApqRecord() {
        return [ 'dateSkillObtained', 'dateSkillExpires', 'dateModified' ];
    }

    convertDate() {
        let allDateFields = this.getAllDateFieldsOfApqRecord();
        this.tmSkillRelationListGridData.forEach(tmSkill => {
            allDateFields.forEach(dateField => {
                tmSkill[dateField] = tmSkill[dateField] ? this.frmtDateDetailedToDate(tmSkill[dateField]) : null;
            });
        });
    }
}

export default TmSkillRelationListController;
