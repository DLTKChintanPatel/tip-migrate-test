// LINT_TAG D5D66046868359FFA46135F5835A1359457FACC3E5C78ABA93006FD5A459CE49
'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridSaveEditData, gridDoubleClick } from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openStandardTextFindForm } from '../../common/standardTextFindForm/standardTextFindForm.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import lodash from 'lodash';
//import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';

class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $compile, $timeout, amTypeDomain, messageDialogBoxService, notificationService) {
        super('auditResult', dataService, auditprocessdomain, auditResultService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.name = 'auditResult';
        this.gridContainer = this.enums.AUDIT_RESULT_GRID_CONTAINER;
        this.generatingCaSelectListGridContainer = 'generatingCaSelectListGridContainer';
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.auditResultGenericName = this.enums.AUDIT_RESULT_GRID_GENERIC_NAME;
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditResultService = auditResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.fromState = this.$state.previousState.url;
        $log.info("auditResult fromState:", this.fromState);
        this.auditCriteriaGridData = [];
        this.auditToCaListGridData = [];
        this.params = this.domain.getAuditIdentificationParams();

        if (!this.domain.isAuditReadOnly) {
            this.domain.isAuditReadOnly = ((this.params && this.params.isAuditViewOnly) ? true : false);
        } else if (this.params) {
            this.params.isAuditViewOnly = true;
        }
        this.hasRequiredSkill = true;
        this.state = $state;
        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.domain.defaultContacts = [];
        this.unsavedDataIsOk = false;
        this.dataChanged = false;
        this.$scope = $scope;
        this.$compile = $compile;
        this.uiDataSource = {};
        this.isFromAmUIConfig = false;
        this.isAuditApprReq = "F";
        if (this.$state.current.name.includes('amtypeuiconfig')) {
            //this.domain.clear();
            this.isFromAmUIConfig = true;
            this.domain.isFromUIConfiguration = true;
            this.amTypeDomain = amTypeDomain;
            this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
            this.uiDataSource = this.amTypeDomain.currentSelectedRecord;
            this.isAuditApprReq = this.domain.getAmType().reqApprovalBeforeComplete;
            this.loadUILayout(this.domain.getAmType().auditTypeCode, this.domain.getAmType().typeRev);
            this.setLanguageFromUiConfiguration();
        }

        var self = this;

        this.loadDataBasedOnPreviousState();
        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);
            });
        }

        if ( this.fromState && !this.fromState.startsWith("/audit") ) {
            this.setHeaderInfo(this.domain.getSelectedListRow(), this.parentScope);
        }

        this.gridCanEdit = this.params.isAuditViewOnly ? false : true;
        this.isRecordViewOnly = this.params.isAuditViewOnly ? true : false;

        this.instructionText = "Describe Instruction";
        this.placeholderText = "Placeholder Text";

        this.internalUser = (this.userData.restrictSupplier == null ? true : false);

        this.resultAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.auditorsRemarksAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "AM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.initUISortingOptions();

        //If auditTypeCode is present in parameter that means, User is in UI config mode so we do not need to load data
        if (!this.params.auditTypeCode) {
            this.offlineStatus(this.params);
            this.loadCriteria(this.params);
        } else {
            this.loadUILayout(this.params.auditTypeCode, this.params.typeRev);
        }
        this.selRowKey = null;
        this.selRowData = null;

        $scope.$on('tip:logout', (event) => {
            $log.info("auditresult tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        $scope.$on('AM_RECORD_SAVE', function(event, arg) {
            self.saveAudit();
        });

        $scope.$on('AM_COMPLETE', () => {
            self.complete();
        });

        $scope.$on('AM_RECORD_CHANGED', function(event, arg) {
            self.params = self.domain.getAuditIdentificationParams();
            delete self.selRowKey;
            delete self.selRowData;
            self.loadCriteria(self.params);
        });

        $scope.$on('AM_RELOAD', function(event, arg) {
            self.loadCriteria(self.params);
        });

        $scope.$on('AM_REASSIGN', () => {
            self.reassignAmPrompt();
        });

        $scope.$on('AM_GENERATE_CA', () => {
            self.generateCA();
        });

        $scope.$on('AM_OFFLINE_AUDIT', () => {
            self.offlineAudit();
        });

        $scope.$on('SAVE_CONFIGURATION', () => {
            self.domain.setAmType(self.amTypeDomain.currentSelectedRecord);
            self.saveConfiguration();
        });

        $scope.$on('AM_TYPE_RECORD_CHANGED', () =>{
            // self.reflectChangesInAmTypeRecord();
        });

        $scope.$on('AM_TYPE_RECORD_CHANGED_CHILD', () =>{
            self.$state.go( this.stateName, {}, { "reload": this.stateName } );
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordChanged) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        $scope.$on('AM_SHOW_HISTORY_CHANGED', () =>{
            self.reflectChangesInAmTypeRecord();
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("parentId", displayAdminPane);
    }

    reflectChangesInAmTypeRecord() {
        this.domain.setAmType(this.amTypeDomain.currentSelectedRecord);
        this.uiDataSource = this.amTypeDomain.currentSelectedRecord;
        this.initUISortingOptions();
        this.loadUILayout(this.domain.getAmType().auditTypeCode, this.domain.getAmType().typeRev);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "amTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    setAttachmentBars() {
        $log.info('setAttachmentBars');
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.auditorsRemarksAttachSettings);
    }

    loadDataBasedOnPreviousState() {
        if (this.state.previousState.name == "app.auditprocess.auditresult") {
            console.log("AmIdentification params from CA Info:", this.stateParams);
            this.domain.setAuditIdentificationParams(this.stateParams.amIdentificationPrams);
        }
    }

    activate(self) {
        super.activate();
        self.isFirstLoad = true;
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableObptions = {
            "connectWith": '#parentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        function (e, ui) {
                var logEntry = self.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
                self.updateAmType(self);
            }
        };
        this.sortableObptions2 = {
            "connectWith": '#parentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        function (e, ui) {
                var logEntry2 = self.criteriaSectionElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry2);
                self.updateAmType(self);
            }
        };
        this.sortableObptions3 = {
            "connectWith": '#parentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        function (e, ui) {
                var logEntry3 = self.resultSectionElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry3);
                self.updateAmType(self);
            }
        };

        if (!this.userData.isWebAdmin || !this.domain.isFromUIConfiguration || (this.amTypeDomain && this.amTypeDomain.isScreenReadOnly)) {
            this.sortableObptions = {
                "disabled": true
            };
            this.sortableObptions2 = {
                "disabled": true
            };
            this.sortableObptions3 = {
                "disabled": true
            };
        }
    }

    setGridConfigForCriteriaGrid() {
        let self1 = this;
        this.gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        this.gridConfig.columns = this.auditResultService.getAuditResultGridColumns(this.vari[0], this.$scope, this.$compile, this);
        this.gridConfig.columnAutoWidth = true;
        this.gridConfig.wordWrapEnabled = true;
        this.gridConfig.export = {
            "enabled": true
        };
        this.gridConfig.scrolling = {
            "mode": 'infinite'
        };
        this.gridConfig.editing = {
            "mode": 'cell'
        };
        this.gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        };
        // this.gridConfig.sorting = {
        //     "mode": 'none'
        // };
        let superCustomizeColumns = this.gridConfig.customizeColumns;
        this.gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'amResult.pfCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self1.auditCriteriaAndDetails.passFailCodesListDTO
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'pfCode',
                        "displayExpr": 'pfCode'
                    };
                }
                if (col.dataField === 'amResult.operationStatus') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self1.auditCriteriaAndDetails.gOperationStatusList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'statusCode',
                        "displayExpr": 'statusCode'
                    };
                }
                if (col.dataField === 'amResult.caNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.amResult.caNumber) {
                            container.append(`${options.data.amResult.caNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.amResult.caNumber && options.data.amResult.caNumber != null && options.data.amResult.caNumber != undefined) {
                            container.append(self1.$compile(`<i class="glyphicon glyphicon-info-sign pull-right" style="padding-right: 15px" ng-click="vm.goToCA(${options.rowIndex})"></i>`)(self1.$scope));
                            //container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridCategoryCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.amResult.caNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                }
                            });
                        if (options.data.amResult.caNumber && options.data.amResult.caNumber != null && options.data.amResult.caNumber != undefined) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.goToCA(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self1.$compile(template)(self1.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self1.vari[0].ENTER_VALID_CA_NUMBER
                        },
                    ];
                }
            });
        };
        let superOnContentReady = this.gridConfig.onContentReady;
        this.gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            //superOnContentReady(e);
            superOnContentReady(e, true);
            this.gridInstance = e.component;
            if ((!this.selRowKey || (this.selRowKey && !this.selRowData.amResult))  && this.auditCriteriaGridData && this.auditCriteriaGridData.length > 0) {
                //e.component.selectRowsByIndexes( 0 );
                this.gridInstance.selectRowsByIndexes(0);
                // self1.changeRow(e.component.getSelectedRowsData( 0 )[0], e.component);
            } else {
                var selectedRowKeys = e.component.getSelectedRowKeys();
                if (selectedRowKeys.length < 1) {
                    e.component.selectRowsByIndexes(e.component.getRowIndexByKey(this.selRowKey));
                }
            }
            /* var selectedRowKeys = e.component.getSelectedRowKeys();
             if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                     e.component.selectRowsByIndexes(0);
                     selectedRowKeys = e.component.getSelectedRowKeys();
             }
             if(selectedRowKeys != undefined && selectedRowKeys.length !== 0) {
                      $log.info('selected row data', e.component.getSelectedRowsData()[0]);
                      e.component.editRow(e.component.getRowIndexByKey(selectedRowKeys[0])); //test

             }*/
        };
        this.gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            let cont = true;
            let dataGrid = e.component;
            if (!this.objectIsEmpty(this.selRowData) && this.selRowData.amResult) {
                if (e.selectedRowsData.length > 0 && e.selectedRowsData[0] && e.selectedRowsData[0].amResult.amResultPk != this.selRowData.amResult.amResultPk) {
                    let deferred = gridSaveEditData(this.gridContainer);
                    deferred.done(function (result) {
                        self1.saveCriteriaRow(self1.selRowData.amResult, self1.selRowData.amResult, self1.selRowKey).then(() => {
                            self1.changeRow(e.selectedRowKeys[0], dataGrid);
                        });
                    });
                }
            } else {
                if (cont) {
                    this.changeRow(e.selectedRowKeys[0], dataGrid);
                }
            }
        };
        this.gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType == 'data') {
                e.component.selectRows(e.key, true);
            }
            /*e.component.editRow(e.rowIndex);
            if(e.isSelected && !this.isRecordViewOnly && this.lookUpUIElementById){
                this.lookUpUIElementById["resultText"].isReadOnly = false;
                this.resultAttachSettings.isViewOnly = false;
            }*/
        };

        this.gridConfig.onCellClick = (e) =>{
            $log.info('onCellClick ', e);
            if ( e.data && e.rowType == 'data') {
                this.selectedRows = e.key;
                e.component.selectRows(e.key, false);
            }
        };

        this.gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            //Need to check this.selectedRows == e.data because onEditingStart start called every row if boolean column exist in grid
            if (this.gridInstance && (this.selectedRows == e.data)) {
                let rowData = e.data;
                this.hasRequiredSkill = true;
                if (rowData.amResult.skillLevel) {
                    var hasSkill = this.auditCriteriaAndDetails.employeeSkills.some(skill => {
                        return skill === rowData.amResult.skillLevel;
                    });
                    if (!hasSkill) {
                        if ( !self1.isFirstLoad ) {
                            let tmsg = self1.vari[0].NO_REQUIRED_SKILL;
                            self1.warningMessage = tmsg.replace("%1%", rowData.amResult.skillLevel);
                            angular.element('#warningMessAm').modal('show');
                        }
                        self1.hasRequiredSkill = false;
                        e.cancel = true;
                    }
                }
                self1.isFirstLoad = false;
            } else {
                //If we don't cancel this editing and if we click on any boolean cell, then onCellClick won't called.
                //Hence selected row data would be different then actual selected data in grid
                if (e.column && e.column.dataField == 'amResult.caRequired') {
                    e.cancel = true;
                }
            }
        };
        this.gridConfig.onRowUpdated = (e) => {
            $log.info('onRowUpdated', e);
            //this.saveCriteriaRow(e.data.amResult, e.key.amResult, e.key);
            self1.isFirstLoad = false;
        };
        this.gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.isEditing && e.isSelected && this.lookUpUIElementById) {
                this.lookUpUIElementById["resultText"].isReadOnly = this.domain.isAuditReadOnly;
                this.resultAttachSettings.isViewOnly = this.domain.isAuditReadOnly;
            } else {
                if (this.lookUpUIElementById) {
                    this.lookUpUIElementById["resultText"].isReadOnly = this.domain.isAuditReadOnly;
                    this.resultAttachSettings.isViewOnly = this.domain.isAuditReadOnly;
                }
            }
        };

        this.gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = function (args) {
                    self1.recChanged();
                    if ( e.dataField == "amResult.score" ) {
                        $log.info( 'onValueChanged', args );
                        if (args.value !== null && args.value !== undefined) {
                            let cell = e.component.getCellElement(e.row.rowIndex, 'amResult.score');
                            if (e.row.data.maxScore !== null && e.row.data.maxScore !== undefined && args.value > e.row.data.maxScore) {
                                self1.messageDialogBoxService.show(self1.getVariMessage('THE_ENTERED_SCORE_IS_TOO_LARGE'), self1.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    e.component.focus(cell);
                                    e.component.editCell(cell);
                                });
                            } else if (e.row.data.minScore !== null && e.row.data.minScore !== undefined && args.value < e.row.data.minScore) {
                                self1.messageDialogBoxService.show(self1.getVariMessage('THE_ENTERED_SCORE_IS_TOO_SMALL'), self1.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    e.component.focus(cell);
                                    e.component.editCell(cell);
                                });
                            } else {
                                e.row.data.amResult.score = args.value;
                            }
                        } else {
                            e.row.data.amResult.score = null;
                        }
                    }
                    // if ( e.dataField == "weightedScore" ) {
                    //     $log.info( 'onValueChanged', args );
                    //     e.row.data.weightedScore = args.value;
                    // }
                    if ( e.dataField == "amResult.pfCode" ) {
                        $log.info( 'onValueChanged', args );
                        e.row.data.amResult.pfCode = args.value;
                    }
                    if ( e.dataField == "amResult.caRequired" ) {
                        $log.info( 'onValueChanged', args );
                        e.row.data.amResult.caRequired = args.value;
                    }
                    if ( e.dataField == "amResult.operationStatus" ) {
                        $log.info( 'onValueChanged', args );
                        e.row.data.amResult.operationStatus = args.value;
                    }
                    if ( e.dataField == "amResult.operationStatus" ) {
                        $log.info( 'onValueChanged', args );
                        e.row.data.amResult.operationStatus = args.value;
                    }
                    //this.selectedRows = e.key;
                    e.component.selectRows(e.row.data, false);
                };
            }
        };
        this.gridConfig.paging = { "pageSize": 8 };
        this.gridConfig.stateStoring = initGridStateStoring(this, this.gridContainer, this.auditResultGenericName);
        this.gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.gridContainer, this.auditResultGenericName, this.gridConfigList, this.vari[0]);
    }

    setAuditToCaListGrid() {
        this.auditToCaListGridContainer = this.enums.AUDIT_TO_CA_LIST_GRID_CONTAINER;
        this.auditToCaListGeneraicName = this.enums.AUDIT_TO_CA_LIST_GRID_GENERIC_NAME;
        this.gridConfigForAuditToCaList = new GridController().getGridDefaultConfig();
        this.gridConfigForAuditToCaList.columns = this.auditResultService.getAuditToCaListGridColumns(this.vari[0], this.$scope, this.$compile);
        this.gridConfigForAuditToCaList.stateStoring = initGridStateStoring(this, this.auditToCaListGridContainer, this.auditToCaListGeneraicName);
        this.gridConfigForAuditToCaList.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.auditToCaListGridContainer, this.auditToCaListGeneraicName, this.gridConfigForAuditToCaList, this.vari[0]);
        this.gridConfigForAuditToCaList.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rowData = e.data;
                if (gridDoubleClick(e)) {
                    let params = {
                        "casn":                   rowData.casn,
                        "amIdentificationParams": this.params
                    };
                    this.$state.go('app.correctiveaction.caidentification', params);
                }
            }
        };

        this.auditToCaListGridData = this.auditCriteriaAndDetails.caRecordsList;
    }

    goToCA(index) {
        if (this.auditCriteriaGridData[index] && this.auditCriteriaGridData[index].amResult.caNumber && this.auditToCaListGridData.length > 0) {
            for (var i = 0; i < this.auditToCaListGridData.length;i++) {
                if (this.auditCriteriaGridData[index].amResult.caNumber == this.auditToCaListGridData[i].canumber) {
                    let params = {
                        "casn":                   this.auditToCaListGridData[i].casn,
                        "amIdentificationParams": this.params
                    };
                    this.$state.go('app.correctiveaction.caidentification', params);
                }
            }
        }
    }

    changeRow(rowData, gridInstance) {
        this.selRowKey = rowData;
        this.selRowData = rowData;
        this.updateCriteriaSection(rowData);
        //gridInstance.editRow(gridInstance.getRowIndexByKey(rowData));
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];

        this.criteriaSectionElements = [
            {
                "id":                     "instructionText",
                "elementType":            "attachmentbarWithTextarea",
                "displayLabelID":         "INSTRUCTION",
                "isVisible":              true,
                "isReadOnly":             true,
                "dataSourceName":         "uiDataSource",
                "bindValue":              "instructionText",
                "attachmentSettingsName": "instructionAttachSettings",
                "zoomMemoEventName":      "openZoomMemoForm",
                "helpdoc_key":            "INSTRUCTIONS"
            }, {
                "id":                      "resultText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "RESULT",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "uiDataSource",
                "bindValue":               "resultText",
                "attachmentSettingsName":  "resultAttachSettings",
                "attachmentSaveEventName": "saveResultAttachments",
                "ngChangeEventName":       "recChanged",
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "RESULTS"
            }, {
                "id":             "revision",
                "elementType":    "input",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "uiDataSource",
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            }, {
                "id":             "revisionDate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "uiDataSource",
                "bindValue":      "revisionDate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            }
        ];

        this.resultSectionElements = [
            {
                "id":                      "auditorsRemarks",
                "elementType":             "attachmentbarWithTextareaAndButton",
                "displayLabelID":          "AUDITORS_REMARKS",
                "displayButtonID":         "STANDARD_TEXT",
                "ngClickEventName":        "insertMemoText",
                "isVisible":               true,
                "dataSourceName":          "uiDataSource",
                "bindValue":               "auditorsRemarks",
                "attachmentSettingsName":  "auditorsRemarksAttachSettings",
                "attachmentSaveEventName": "saveAuditorRemarksAttachments",
                "ngChangeEventName":       "recChanged",
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }, {
                "id":                "passFail",
                "elementType":       "dropdown",
                "displayLabelID":    "PASS_OR_FAIL",
                "isVisible":         true,
                // "isReadOnly":        true,
                "dataSourceName":    "uiDataSource",
                "bindValue":         "passFail",
                "dropdownselection": "fracasIdentifierList",
                "ngChangeEventName": "recChanged",
                "helpdoc_key":       "PASS_OR_FAIL_CODE"
            }, {
                "id":                "dateAuditCompleted",
                "elementType":       "datetime",
                "displayLabelID":    "DATE_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        this.domain.amType.alwDateCompleteEdit == "T" ? false : true,
                "dataSourceName":    "uiDataSource",
                "bindValue":         "dateAuditCompleted",
                "ngChangeEventName": "recChanged",
                "helpdoc_key":       "DATE_COMPLETED"
            }, {
                "id":                      "revisedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "uiDataSource",
                "bindValue":               "revisedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": 'drilldownStandaloneRevisedBy',
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            }, {
                "id":                      "completedByName",
                "elementType":             "input",
                "displayLabelID":          "COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "uiDataSource",
                "bindValue":               "completedByName",
                "isDrilldown":             false,
                "drilldownClickEventName": 'drilldownCompletedBy',
                "helpdoc_key":             "COMPLETED_BY"
            },
            {
                "id":                "dateStarted",
                "elementType":       "datetime",
                "displayLabelID":    "DATE_STARTED",
                "isVisible":         true,
                "isReadOnly":        this.domain.amType.alwDateInspEdit == "T" ? false : true,
                "dataSourceName":    "uiDataSource",
                "bindValue":         "dateStarted",
                "ngChangeEventName": "recChanged",
                "helpdoc_key":       "DATE_STARTED"
            },
            {
                "id":                      "auditPerformedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "PERFORMED_BY",
                "isVisible":               true,
                // "isReadOnly":              true,
                "dataSourceName":          "uiDataSource",
                "bindValue":               "auditPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": 'drilldownStandalonePerfromedBy',
                "ngChangeEventName":       "recChanged",
                "helpdoc_key":             "PERFORMED_BY"
            },
        ];

        if (this.isFromAmUIConfig && this.amTypeDomain) {
            [ ...this.criteriaSectionElements,
                ...this.resultSectionElements
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "amTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
        this.totalPossibleScoreElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_POSSIBLE_SCORE");
        this.totalScoreElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_SCORE");
        this.totalPossibleWeightedScoreElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_POSSIBLE_WEIGHTED_SCORE");
        this.totalWeightedScoreElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_WEIGHTED_SCORE");
        this.percentQuantityPassedElement = this.createTipUiElementForNonUiConfigLabel("PERCENT_QUANTITY_PASSED");
        this.percentOfWeightedScoreElement = this.createTipUiElementForNonUiConfigLabel("PERCENT_OF_WEIGHTED_SCORE");
        this.totalPassedElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_PASSED");
        this.totalFailedElement = this.createTipUiElementForNonUiConfigLabel("TOTAL_FAILED");
        this.auditApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("AUDIT_APPROVED");
        this.whoApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("APPROVED_BY");
        this.dateApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("DATE_APPROVED");
    }

    createTipUiElementForNonUiConfigLabel(displayLabelID) {
        let element =  {
            displayLabelID
        };
        if (this.isFromAmUIConfig && this.amTypeDomain) {
            element.localizationService = this.amTypeDomain.localizationService;
            element.labelEditEnabled = this.userData.isWebAdmin;
        }
        return element;
    }

    drilldownStandaloneRevisedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.uiDataSource.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownStandalonePerfromedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.uiDataSource.auditPerformedBy, this.vari[0].PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownCompletedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.uiDataSource.completedByName, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    saveCriteriaRow(modifiedData, rowData, key) {
        let result = true;
        this.checkForCaRequired();
        //If user do not have required skill to pass/fail criteria then allow row change without saving
        if (!this.domain.isAuditReadOnly  && this.hasRequiredSkill) {
            let params = {
                "amsn":                rowData.amsn,
                "critSn":              rowData.critSn,
                "critCode":            rowData.critCode,
                "critType":            rowData.critType,
                "passFailCode":        modifiedData.pfCode ? modifiedData.pfCode : rowData.pfCode,
                "score":               rowData.score,
                "operationStatus":     modifiedData.operationStatus ? modifiedData.operationStatus : rowData.operationStatus,
                "caRequired":          rowData.caRequired,
                "caNumber":            rowData.caNumber,
                "resultMtsn":          rowData.resultMtsn,
                "resultMemoText":      this.resultText == this.uiDataSource.resultText ? null : this.uiDataSource.resultText,
                "resultAttachmentGrp": this.uiDataSource.attachmentUpdated ? this.resultAttachSettings.attachmentGrp : rowData.resultAttachmentGrp,
                "businessUnit":        rowData.businessUnit
            };
            this.rowDataToSave = params; //Need to access params from html as vm.rowDataToSave
            this.updatedRow = key;
            result = this.validateRowSave(modifiedData, rowData, key, params);
        } else {
            return this.$q.resolve([]);
        }
        return result;
    }

    validateRowSave(modifiedData, rowData, key, rowDataToSave) {
        if (this.domain.recordChanged) {
            return this.doSave(rowDataToSave, key, true);
        } else {
            return this.$q.resolve([]);
        }
        // let contin = true;
        // let contin = false;
        // if (this.getAuditCriteriaPassFailData(rowData.critCode) == 'T' && this.auditCriteriaAndDetails.auditSettings.requestPassFail == 'P') {
        //     if (rowData.pfCode) {
        //         this.doSave(rowDataToSave, key, true);
        //         contin = true;
        //     } else {
        //         this.warningMessage = this.vari[0].PASS_FAIL_IS_REQUIRED;
        //         angular.element('#warningMessAm').modal('show');
        //         let gridInstance = getGridInstance(this.gridContainer);
        //         gridInstance.selectRowsByIndexes([ gridInstance.getRowIndexByKey(key) ]);
        //     }
        // } else if (this.getAuditCriteriaPassFailData(rowData.critCode) == 'T' && this.auditCriteriaAndDetails.auditSettings.requestPassFail == 'M') {
        //     if (rowData.pfCode) {
        //         this.doSave(rowDataToSave, key, true);
        //         contin = true;
        //     } else {
        //         this.warningMessage = this.vari[0].PASS_FAIL_IS_REQUIRED_CONTINUE;
        //         this.clickNo = () => {
        //             this.passFailWarnNo();
        //         };
        //         this.clickYes = () => {
        //             this.passFailWarnYes();
        //         };
        //         angular.element('#OKCancelWarn').modal('show');
        //     }
        // } else { //If 'N';
        //     this.doSave(rowDataToSave, key, true);
        //     contin = true;
        // }
        // return contin;
    }

    canGoSupplier() {
        let result = true;
        if (this.domain.getAmPwadmin().allowViewSupplierStatus != 'T' && this.domain.getAmPwadmin().allowEditSupplierStatus != 'T' ) {
            result = false;
        }
        if ( !this.domain.getSelectedListRow() || !this.domain.getSelectedListRow().supplier ) {
            result = false;
        }
        if ( this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && (!this.domain.getSelectedListRow() || !this.domain.getSelectedListRow().siteCode) ) {
            result = false;
        }
        return result;
    }

    gotoSupplierStatus() {
        let params = {};
        params.supplier = this.domain.getSelectedListRow().supplier;
        params.siteCode = this.domain.getSelectedListRow().siteCode ? this.domain.getSelectedListRow().siteCode : this.userData.businessUnitObj.defaultSiteCode;
        params.amsn = this.domain.getSelectedListRow().amsn;
        params.readOnly = this.domain.getAmPwadmin().allowEditSupplierStatus != 'T' || this.domain.getSelectedListRow().auditStatus == 'C' || false;
        params.returnDest = "app.auditprocess.auditresult";

        this.$state.go('app.suppliermaster.smstatusupdate', { "params": params });
    }

    passFailWarnNo() {
        let gridInstance = getGridInstance(this.gridContainer);
        gridInstance.selectRowsByIndexes([ gridInstance.getRowIndexByKey(this.updatedRow) ]);
    }

    passFailWarnYes() {
        this.doSave(this.rowDataToSave, this.updatedRow);
        let gridInstance = getGridInstance(this.gridContainer);
        this.changeRow(gridGetSelectedRowKeys(this.gridContainer)[0], gridInstance);
    }

    doSave(rowDataToSave, key, hideLoadPanel) {
        this.clearRecordChanged();

        let params1 = {
            "amRecord":                angular.copy(this.domain.amRecord),
            "isAuditCreating":         false,
            "isAuditUpdating":         true,
            "userAcceptedAllWarnings": true
        };
        params1.amRecord.attachmentGrp = this.auditorsRemarksAttachSettings.attachmentGrp || 0;
        params1.amRecord.isAuditRemarkTextRevised = "F";
        if (this.uiDataSource.dateAuditCompleted) {
            params1.amRecord.dateCompleted = this.frmtDateDetailedToDate(this.uiDataSource.dateAuditCompleted, true);
        }
        if (this.uiDataSource.dateStarted) {
            params1.amRecord.dateStarted = this.frmtDateDetailedToDate(this.uiDataSource.dateStarted, true);
        }
        if (this.auditorsRemarksText != this.uiDataSource.auditorsRemarks) {
            params1.amRecord.auditRemarksText = this.uiDataSource.auditorsRemarks;
            params1.amRecord.isAuditRemarkTextRevised = "T";
        }
        this.updateAmRecordOnSave(params1.amRecord);
        return this.dataService.createOrUpdateAudit(params1).then(response1 => {
            let data1 = response1.data;
            if (data1.message) {
                this.warningMessage = this.getVariMessage(data1.message);
                angular.element('#warningMessAm').modal('show');
            }
            this.domain.amRecord = data1.auditIdentificationData.amRecord;
            this.auditCriteriaAndDetails.auditRecord = this.domain.amRecord;
            this.domain.selectedListRow = this.domain.amRecord;
            this.setHeaderInfo(this.domain.amRecord, this.parentScope);
            this.saveCustomElementsData();
            this.updateResultSection(this.domain.amRecord);
            return this.saveCriteriaRowData(rowDataToSave, hideLoadPanel, key);
        });
    }

    saveCriteriaRowData(rowDataToSave, hideLoadPanel, key) {
        return this.auditResultService.saveCriteriaRow(rowDataToSave, hideLoadPanel)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMessAm').modal('show');
                } else {
                    if (data.isSuccess) {
                        angular.merge(key.amResult, data.amResult);
                        key.amResult.isTextRevised = 'F';
                        this.dataChanged = false;
                        this.resultText = this.uiDataSource.resultText;
                        this.uiDataSource.attachmentUpdated = false;
                        this.unlockAudit();
                    }
                }
            });
    }

    loadUILayout(auditType, revision) {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   'auditResult',
                "typeCode":     auditType,
                "typeRev":      revision,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                    let allDefaultElements = super.createAndLoadLookUpMap([ this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerView ]);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        if (uiLayoutObj.criticalView) {
                            this.criteriaSectionElements = this.mergeUiLayout(uiLayoutObj.criticalView, this.criteriaSectionElements, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.standardView) {
                            this.resultSectionElements = this.mergeUiLayout(uiLayoutObj.standardView, this.resultSectionElements, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + auditType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assingViewDataSources(this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.criteriaSectionElements, this.resultSectionElements, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                $("#1").attr('contenteditable', false);
                $("#2").attr('contenteditable', true);
                $("#5").attr('contenteditable', true);
                this.applyMenuItemAccess();
                this.loadCustomElementsData();
                if (this.isRecordViewOnly) {
                    this.lookUpUIElementById["auditorsRemarks"].isReadOnly = true;
                    this.auditorsRemarksAttachSettings.isViewOnly = true;
                    this.lookUpUIElementById["passFail"].isReadOnly = true;
                    this.lookUpUIElementById["auditPerformedBy"].isReadOnly = true;
                }
                if (this.internalUser) {
                    this.lookUpUIElementById["resultText"].isReadOnly = this.domain.isAuditReadOnly;
                    this.resultAttachSettings.isViewOnly = this.domain.isAuditReadOnly;
                }

                //not needed handled at method applyMenuItemAccess()
                // if (!this.canEditThisRecord(this.uiDataSource)) {
                //     this.setScreenViewOnly();
                // }

                if (this.uiDataSource && this.uiDataSource.amsn > 0) {
                    if (!this.isRecordViewOnly) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.uiDataSource.amsn).then( data => {
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    this.warningMessage = this.getVariMessage(data.message);
                                    angular.element('#warningMessAm').modal('show');
                                } else if ( data.isLocked && this.domain.lockedByOther) {
                                    this.setScreenViewOnly();
                                    if (data.lockedBy != this.userData.loginId) {
                                        this.warningMessage = this.generateRecordLockInfoMessage(data);
                                        angular.element('#warningMessAm').modal('show');
                                    }
                                } else {
                                    this.subscribeRecordLockUpdate(this.uiDataSource);
                                }
                            }
                        });
                    }
                }
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    assingViewDataSources(criticalView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criteriaSectionElements.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.resultSectionElements.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    saveResultAttachments(attachmentGrp) {
        this.resultAttachSettings.attachmentGrp = attachmentGrp;
        //Mark criteria row as updated so it saves.
        //Get editing row and update a value?
        this.uiDataSource.attachmentUpdated = true;
        this.recChanged();
    }

    saveAuditorRemarksAttachments(attachmentGrp) {
        this.auditorsRemarksAttachSettings.attachmentGrp = attachmentGrp;
        this.recChanged();
    }

    saveAudit(cleanup) {
        //Save grid row
        // let selectedRows = gridGetSelectedRowKeys(this.gridContainer);
        // if(selectedRows.length > 0){
        //     let rowData = selectedRows[0];
        //     if(rowData){
        //         let params = {
        //             amsn: rowData.amResult.amsn,
        //             critSn: rowData.amResult.critSn,
        //             critCode: rowData.amResult.critCode,
        //             critType: rowData.amResult.critType,
        //             passFailCode: rowData.amResult.pfCode,
        //             operationStatus: rowData.amResult.operationStatus,
        //             caRequired: rowData.amResult.caRequired,
        //             resultMtsn: rowData.amResult.resultMtsn,
        //             resultMemoText: this.resultText == this.uiDataSource.resultText ? null : this.uiDataSource.resultText,
        //             resultAttachmentGrp: this.uiDataSource.attachmentUpdated ? this.resultAttachSettings.attachmentGrp : 0,
        //             businessUnit: rowData.amResult.businessUnit
        //         }
        //         this.doSave(params, rowData, true)
        //     }
        // }
        let self2 = this;
        let deferred = gridSaveEditData(this.gridContainer);
        let deferred1 = this.$q.defer();
        deferred.done(function (result) {
            let dataGrid = getGridInstance(self2.gridContainer);
            let selRowData = dataGrid.getSelectedRowsData();
            let selRowKey = gridGetSelectedRowKeys(self2.gridContainer)[0];
            let cont = false;
            if (selRowData && selRowData[0] && selRowKey) {
                self2.saveCriteriaRow(selRowData[0], selRowData[0].amResult, selRowKey).then(() => {
                    deferred1.resolve([]);
                });
                //defaulted back to false because saveCriteriaRow also has save method and was causing duplicate history record error
                cont = false;
            } else {
                cont = true;
            }
            let deferred2 = self2.$q.defer();
            if (cont) {
                //Save Auditor's remarks
                let params = {
                    "loginId":          self2.userData.loginId,
                    "businessUnit":     self2.userData.businessUnit,
                    "amSn":             self2.uiDataSource.amsn,
                    "inspMtsn":         self2.uiDataSource.inspMtsn,
                    "auditRemarksText": '',
                    "attachmentGrp":    self2.auditorsRemarksAttachSettings.attachmentGrp,
                    "passFailCode":     self2.uiDataSource.passFail,
                    "auditPerformedBy": self2.uiDataSource.auditPerformedBy
                };
                if (cleanup) {
                    self2.auditResultService.saveAuditRecordAndCleanup(params, cleanup).then(() => {
                        deferred2.resolve(null);
                    });
                } else {
                    if (self2.auditorsRemarksText != self2.uiDataSource.auditorsRemarks) {
                        //TODO need to be able to handle change to empty comments
                        params.auditRemarksText = self2.uiDataSource.auditorsRemarks;
                        params.memoChanged = true;
                    }
                    self2.auditResultService.saveAuditRecord(params).then(data => {
                        if (data.message) {
                            deferred2.resolve(data.message);
                        } else {
                            deferred2.resolve(null);
                        }
                    });
                }
            } else {
                deferred2.resolve(null);
            }
            deferred2.promise.then(message => {
                if (message) {
                    self2.warningMessage = this.getVariMessage(message);
                    angular.element('#warningMessAm').modal('show');
                    self2.unsavedDataIsOk = true;
                    deferred1.resolve([]);
                } else {
                    self2.clearRecordChanged();
                    self2.saveCustomElementsData().then(() => {
                        self2.unlockAudit();
                        self2.unsavedDataIsOk = true;
                        deferred1.resolve([]);
                    });
                }
            });
        });
        return deferred1.promise;
    }

    getAuditCriteriaPassFailData(critCode) {
        let selItem = this.auditCriteriaGridData.filter(function(item) {
            return item.amResult.critCode === critCode;
        })[0];
        return (selItem ? selItem.passFailRequired : 'F');
    }

    saveUILayout(auditType, auditTypeRev) {
        //remove dataSource so the object is not saved in the json string in the database.
        let criticalView = this.getViewWithoutDataSources(this.criteriaSectionElements);
        let standardView = this.getViewWithoutDataSources(this.resultSectionElements);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "criticalView": criticalView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     auditType,
            "typeRev":      auditTypeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMessAm').modal('show');
            }
        });
    }

    saveConfiguration() {
        // this.updateSaveAmType().then(success =>{
        // if (success) {
        //     let auditType = this.amTypeDomain.currentSelectedRecord ? this.amTypeDomain.currentSelectedRecord.auditTypeCode : "";
        //     let auditTypeRev = this.amTypeDomain.currentSelectedRecord ? this.amTypeDomain.currentSelectedRecord.typeRev : 0;
        this.updateRecordsToElementsRelation();
        let auditType = this.domain.getAmType();
        this.saveUILayout(auditType.auditTypeCode, auditType.typeRev);
        //     }
        // });
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessAm').modal('show');
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ((this.userData.menuAccessMap.AMfrmAMAudit384.accessType == "V") || !this.auditCriteriaAndDetails
            || ( this.auditCriteriaAndDetails && (this.auditCriteriaAndDetails.auditRecord.auditStatus == "W" || (this.auditCriteriaAndDetails.auditRecord.auditStatus == "C" && (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().editCompletedAudit == 'F') )) )
            || ( this.auditCriteriaAndDetails && this.auditCriteriaAndDetails.auditRecord.RStatus == "I")
            || (this.auditCriteriaAndDetails.auditRecord && this.auditCriteriaAndDetails.auditRecord.businessUnit != this.userData.businessUnit)
            || (this.auditCriteriaAndDetails.auditRecord && this.auditCriteriaAndDetails.auditRecord.amsn && this.auditCriteriaAndDetails.auditRecord.assignedTo != this.userData.loginId && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwAssignedToEditOnly == 'T' )
            && !(this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.auditIdentificationData.amRecord.assignedTo, "AM"))) {
            this.setScreenViewOnly();
        } else {
            this.setScreenEditable();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.gridCanEdit = false;
        this.domain.isAuditReadOnly = true;
        this.auditorsRemarksAttachSettings.isViewOnly = true;
        $("#2").attr('contenteditable', false);
        $("#5").attr('contenteditable', false);
        this.resultAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [];
        if ( this.criteriaSectionElements ) {
            combinedArrayOfAllSection.push(this.criteriaSectionElements);
        }
        if ( this.resultSectionElements ) {
            combinedArrayOfAllSection.push(this.resultSectionElements);
        }
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    // Set screen in edit mode
    setScreenEditable() {
        this.gridCanEdit = true;
        this.domain.isAuditReadOnly = false;
        this.auditorsRemarksAttachSettings.isViewOnly = false;
        $("#2").attr('contenteditable', true);
        $("#5").attr('contenteditable', true);
        this.resultAttachSettings.isViewOnly = false;
        let combinedArrayOfAllSection = [];
        if (this.criteriaSectionElements) {
            combinedArrayOfAllSection.push(this.criteriaSectionElements);
        }
        if (this.resultSectionElements) {
            combinedArrayOfAllSection.push(this.resultSectionElements);
        }
        super.restoreScreenViewable(combinedArrayOfAllSection);
    }

    reassignAudit() {
        let params = {
            "supplier":                   this.userData.loginId,
            "businessUnit":               this.userData.businessUnit,
            "amsn":                       this.uiDataSource.amsn,
            "siteCode":                   this.userData.defaultSiteCode,
            "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode
        };
        $log.info("UI Layout save obj:", params);
        this.auditResultService.reassignAudit(params).then(data => {
            $log.info(' this.auditResultService.reassignAudit data: ', data);
            if (data.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + data.message;
                angular.element('#warningMessAm').modal('show');
            } else {
                this.warningMessage = this.vari[0].AUDIT_HAS_BEEN_REASSIGNED_BACK_TO + " " + "SQE" + ".";
                angular.element('#warningMessAm').modal('show');
            }
        });
    }

    loadCriteria(params) {
        this.selRowData = {};
        this.selRowKey = {};
        this.uiDataSource = {};

        let request = {
            "amSn":          params.amsn,
            "loginId":       this.userData.loginId,
            "businessUnit":  params.businessUnit,
            "auditTypeCode": params.auditType,
            "auditTypeRev":  params.auditTypeRev,
            "lockRecord":    !this.isRecordViewOnly
        };
        if (request.amSn && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.domain.isAuditReadOnly = false;
            this.auditResultService.getCriteria(request)
                .then(data => {
                    $log.info('Received getCriteria: ', data);

                    if (data.message && data.messageType == 'ERROR') {
                        this.$state.go('error', { "data": data.message });
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        angular.element('#warningMessAm').modal('show');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true;
                        this.setScreenViewOnly();
                        this.gridCanEdit = false;
                    }
                    this.auditCriteriaAndDetails = data;
                    if (!this.objectIsEmpty(data.amType)) {
                        this.domain.setAmType(data.amType);
                    }
                    this.isAuditApprReq = this.auditCriteriaAndDetails.amType.reqApprovalBeforeComplete;
                    this.domain.auditCriteriaAndDetails = this.auditCriteriaAndDetails;
                    this.auditCriteriaGridData = this.auditCriteriaAndDetails.criteriaDetailsResponseListDTO;
                    this.loadUILayout(data.auditRecord.auditType, data.auditRecord.auditTypeRev);
                    this.updateResultSection(this.auditCriteriaAndDetails.auditRecord);
                    this.domain.amRecord = this.auditCriteriaAndDetails.auditRecord;
                    this.setAttachmentBars();
                    this.setGridConfigForCriteriaGrid();
                    this.setAuditToCaListGrid();
                    if (params && params.isAuditViewOnly) {
                        this.setScreenViewOnly();
                    } else if (this.userData.restrictSupplier) {
                        this.getDefaultContacts();
                    }
                    this.checkForCaRequired();
                    if (this.auditCriteriaGridData && this.auditCriteriaGridData.length > 0 && this.gridInstance) {
                        this.changeRow( this.auditCriteriaGridData[0], this.gridInstance);
                        this.gridInstance.clearSelection(0);
                    }
                });
        }
    }

    updateCriteriaSection(rowData) {
        if (rowData) {
            this.uiDataSource.revision = rowData.amResult.revision;
            this.uiDataSource.revisionDate = rowData.amResult.revisionDate;
            this.uiDataSource.instMtsn = rowData.instMtsn;
            //If criteria is from MBU then load attachment from MBU
            this.instructionAttachSettings.businessUnit = rowData.amResult.origBusinessUnit;
            this.instructionAttachSettings.attachmentGrp = rowData.amResult.instAttachmentGrp;
            this.resultAttachSettings.attachmentGrp = rowData.amResult.resultAttachmentGrp;
            this.getCriteriaSectionMemoText(rowData);
            this.uiDataSource.resultMtsn = rowData.amResult.resultMtsn;
        }
    }

    updateResultSection(auditRecord) {
        $log.info('auditRecord: ', auditRecord);
        let auditorRemarksMemoReqDto = {
            "mtsn":         auditRecord.inspMtsn,
            "businessUnit": auditRecord.businessUnit
        };
        if (auditorRemarksMemoReqDto.mtsn != null && auditorRemarksMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(auditorRemarksMemoReqDto)
                .then(data => {
                    this.uiDataSource.auditorsRemarks = data.text;
                    this.auditorsRemarksText = data.text;
                });
        } else {
            this.uiDataSource.auditorsRemarks = '';
            this.auditorsRemarksText = '';
        }
        this.auditorsRemarksAttachSettings.attachmentGrp = auditRecord.attachmentGrp;
        this.uiDataSource.amsn = auditRecord.amsn;
        this.uiDataSource.inspMtsn = auditRecord.inspMtsn;
        this.uiDataSource.auditType = auditRecord.auditType;
        this.uiDataSource.auditTypeRev = auditRecord.auditTypeRev;
        this.uiDataSource.passFail = auditRecord.passFail;
        this.uiDataSource.qtyPassedPercent = auditRecord.pcntPassed;
        this.uiDataSource.completedByName = auditRecord.inspBy;
        this.uiDataSource.dateAuditCompleted = auditRecord.dateCompleted ? ((typeof auditRecord.dateCompleted) == "string" ? this.frmtDateToDate(auditRecord.dateCompleted) : this.dateToFrmtDate(auditRecord.dateCompleted)) : auditRecord.dateCompleted;
        this.uiDataSource.auditPerformedBy = auditRecord.auditPerformedBy;
        this.uiDataSource.dateStarted = auditRecord.dateStarted ? ((typeof auditRecord.dateStarted) == "string" ? this.frmtDateToDate(auditRecord.dateStarted) : this.dateToFrmtDate(auditRecord.dateStarted)) : auditRecord.dateStarted;
        this.uiDataSource.revisedBy = auditRecord.whoModified;
        this.uiDataSource.totalPossible = auditRecord.totalPossible;
        this.uiDataSource.totalScore = auditRecord.totalScore;
        this.uiDataSource.totalPosWeighted = auditRecord.totalPosWeighted;
        this.uiDataSource.totalWeighted = auditRecord.totalWeighted;
        this.uiDataSource.pcntMaxWeighted = auditRecord.pcntMaxWeighted;
        this.uiDataSource.totalPassed = auditRecord.totalPassed;
        this.uiDataSource.totalFailed = auditRecord.totalFailed;
        this.uiDataSource.fracasIdentifierList = [ '', 'P', 'F' ];
        this.clearRecordChanged();
    }

    getCriteriaSectionMemoText(rowData) {
        let instMemoReqDto = {
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.amResult.origBusinessUnit
        };
        if ( rowData.amResult.critType == 'X') {
            instMemoReqDto.mtsn = rowData.amResult.blankInstMtsn;
        }
        if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0 && (rowData.rStatus == 'A' || rowData.amResult.critType == 'X')) {
            this.auditResultService.getMemoText(instMemoReqDto)
                .then(data => {
                    this.uiDataSource.instructionText = data.text;
                    rowData.instructionText = data.text;
                });
        } else if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0 && rowData.rStatus == 'I') {
            instMemoReqDto.moduleType = "AM";
            instMemoReqDto.rStatus = "A";
            this.dataService.getMemoHistText(instMemoReqDto)
                .then(data => {
                    this.uiDataSource.instructionText = data.data.text;
                    rowData.instructionText = data.data.text;
                });
        } else {
            this.uiDataSource.instructionText = '';
        }

        let resultMemoReqDto = {
            "mtsn":         rowData.amResult.resultMtsn,
            "businessUnit": rowData.amResult.businessUnit
        };
        if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(resultMemoReqDto)
                .then(data => {
                    this.uiDataSource.resultText = data.text;
                    rowData.resultText = data.text;
                    this.resultText = data.text;
                });
        } else {
            this.uiDataSource.resultText = '';
            this.resultText = '';
        }
    }

    complete () {
        this.saveAudit(false).then(() => {
            if (this.auditCriteriaAndDetails.amType.reqApprovalBeforeComplete == 'T' && this.domain.amPwadmin.allowAuditApprove == 'T' && this.params.auditApproved != 'T') {
                this.warningMessage = this.getVariMessage('AUDIT_MUST_BE_APPROVED_PRIOR_TO_COMPLETION');
                angular.element('#warningMessAm').modal('show');
                return;
            }
            let offendingRecords = [];
            if (this.auditCriteriaAndDetails.amType.pventClsWOpnCa == 'T') {
                for (let caRecord of this.auditToCaListGridData) {
                    if (caRecord.caStatus != 'CLS') {
                        offendingRecords.push(caRecord.canumber);
                    }
                }
                if (offendingRecords.length > 0) {
                    this.warningMessage = this.getVariMessage('AUDIT_CANNOT_BE_COMPLETED_CA_DOCUMENTS_ARE_OPEN').replace('%1%', offendingRecords.join(', '));
                    angular.element('#warningMessAm').modal('show');
                    return;
                }
            }
            offendingRecords = [];
            if (this.auditCriteriaAndDetails.amType.allowCompleteWithoutCa != 'N') {
                for (let criteria of this.auditCriteriaGridData) {
                    if (criteria.amResult.caRequired == 'T' && !criteria.amResult.caNumber) {
                        offendingRecords.push(criteria.amResult.critCode);
                    }
                }
                if (offendingRecords.length > 0) {
                    if (this.auditCriteriaAndDetails.amType.allowCompleteWithoutCa == 'M') {
                        this.warningMessage = this.getVariMessage('CA_RECORD_IS_REQUIRED_FOR_CRITERIA_ROW_BUT_NONE_IS_RECORDED_CONTINUE').replace('%1%', offendingRecords.join(', '));
                        this.clickNo = () => {};
                        this.clickYes = () => {
                            this.continueComplete();
                        };
                        angular.element('#OKCancelWarn').modal('show');
                    } else {
                        this.warningMessage = this.getVariMessage('CA_RECORD_IS_REQUIRED_FOR_CRITERIA_ROW').replace('%1%', offendingRecords.join(', '));
                        angular.element('#warningMessAm').modal('show');
                    }
                } else {
                    if (this.validateCritStatus()) {
                        this.continueComplete();
                    }
                }
            } else {
                if (this.validateCritStatus()) {
                    this.continueComplete();
                }
            }
        });
    }

    validateCritStatus() {
        let isValid = true;
        if (this.auditCriteriaAndDetails.amType.statusRequired == 'T') {
            let offendingRecords = [];
            offendingRecords = this.auditCriteriaGridData.filter(row => !row.amResult.operationStatus ).map(row => row.amResult.critCode);
            if (offendingRecords.length > 0) {
                this.warningMessage = this.getVariMessage('PLEASE_ENTER_CRIT_STATUS_BEFORE_COMPLETING').replace('%1%', offendingRecords.join(', '));
                angular.element('#warningMessAm').modal('show');
                isValid = false;
            }
        }
        return isValid;
    }

    continueComplete () {
        let offendingRecords = [];
        if (this.auditCriteriaAndDetails.amType.reqPassFail != 'N') {
            for (let criteria of this.auditCriteriaGridData) {
                if (!criteria.amResult.pfCode) {
                    offendingRecords.push(criteria.amResult.critCode);
                }
            }
            if (offendingRecords.length > 0) {
                if (this.auditCriteriaAndDetails.amType.reqPassFail == 'M') {
                    this.warningMessage = this.getVariMessage('PASS_FAIL_VALUE_REQUIRED_ON_CRITERIA_ROW_CONTINUE').replace('%1%', offendingRecords.join(', '));
                    this.clickNo = () => {};
                    this.clickYes = () => {
                        this.continueComplete1();
                    };
                    angular.element('#OKCancelWarn').modal('show');
                } else {
                    this.warningMessage = this.getVariMessage('PASS_FAIL_VALUE_REQUIRED_ON_CRITERIA_ROW').replace('%1%', offendingRecords.join(', '));
                    angular.element('#warningMessAm').modal('show');
                }
            } else {
                this.continueComplete1();
            }
        } else {
            this.continueComplete1();
        }
    }

    continueComplete1 () {
        if (this.auditCriteriaAndDetails.amType && this.auditCriteriaAndDetails.amType.reqApprovalBeforeComplete == 'T' &&
            (!this.params.auditApproved || 'T' != this.params.auditApproved)) {
            this.warningMessage = this.vari[0]["AUDIT_MUST_BE_APPROVED_BEFORE_COMPLETION"];
            angular.element('#warningMessAm').modal('show');
            return;
        }

        let auditParams = this.domain.getAuditIdentificationParams();
        let request = {
            "amSn":          auditParams.amsn,
            "auditTypeRev":  auditParams.auditTypeRev,
            "loginId":       this.userData.loginId,
            "businessUnit":  auditParams.businessUnit,
            "auditTypeCode": auditParams.auditType,
            "lockRecord":    false
        };
        var self = this;
        if (request.amSn && request.loginId && request.businessUnit) {
            this.lockAudit(request.amSn).then(data => {
                if (request.amSn == this.domain.lockedSn ) {
                    this.dataService.getAuditIdentificationData(request).then(response => {
                        let data = response.data;
                        $log.info('Received: ', data);
                        if (data.message) {
                            self.warningMessage = self.getVariMessage(data.message);
                            angular.element('#warningMessAm').modal('show');
                            self.unlockAudit();
                        } else {
                            let params1 = {
                                "amRecord":                data.amRecord,
                                "isAuditUpdating":         true,
                                "isAuditCreating":         false,
                                "amAuditToCommList":       data.amAuditToCommCodeTabDTO,
                                "amAuditToPnList":         data.amAuditToPartNumTabDTO,
                                "amAuditToPartGrp":        data.amAuditToPgrpTabDTO,
                                "amAuditToProcessCode":    data.amAuditToProcTabDTO,
                                "userAcceptedAllWarnings": true
                            };
                            self.updateAmRecordOnSave(params1.amRecord);
                            self.updateAmRecordOnComplete(params1.amRecord);
                            self.dataService.createOrUpdateAudit(params1).then(response1 => {
                                let data1 = response1.data;
                                if (data1.message) {
                                    self.warningMessage = self.getVariMessage(data1.message);
                                    angular.element('#warningMessAm').modal('show');
                                }
                                self.domain.amRecord = data1.auditIdentificationData.amRecord;
                                self.auditCriteriaAndDetails.auditRecord = self.domain.amRecord;
                                this.domain.selectedListRow = self.domain.amRecord;
                                let auditList = this.domain.getAuditList();
                                auditList.forEach(function(row) {
                                    if (row.amsn == self.domain.amRecord.amsn) {
                                        row.auditStatus = "C";
                                        return;
                                    }
                                });
                                self.setHeaderInfo(self.domain.amRecord, self.parentScope);
                                self.updateResultSection(self.domain.amRecord);
                                self.applyMenuItemAccess();
                                if (this.auditCriteriaAndDetails.amType.freqNumber && this.auditCriteriaAndDetails.amType.freqNumber > 0 &&
                                    this.auditCriteriaAndDetails.amType.freqType) {
                                    self.createFutureAmRecord(angular.copy(self.domain.amRecord),
                                        data.amAuditToCommCodeTabDTO ? angular.copy(data.amAuditToCommCodeTabDTO) : [],
                                        data.amAuditToPartNumTabDTO ? angular.copy(data.amAuditToPartNumTabDTO) : [],
                                        data.amAuditToPgrpTabDTO ? angular.copy(data.amAuditToPgrpTabDTO) : [],
                                        data.amAuditToProcTabDTO ? angular.copy(data.amAuditToProcTabDTO) : []);
                                }
                                self.unlockAudit();
                            });
                        }
                    });
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    updateAmRecordOnComplete (amRecord) {
        amRecord.auditStatus = 'C';
        amRecord.lastEscLoginid = null;
        amRecord.nextEscDate = null;
        amRecord.inspBy = this.userData.loginId;
        amRecord.auditPerformedBy = this.uiDataSource.auditPerformedBy || this.userData.loginId;
        amRecord.inspBy = this.userData.loginId;
    }

    updateAmRecordOnSave (amRecord) {
        let totalPossible = 0;
        let totalScore = 0;
        let totalPosWeighted = 0;
        let totalWeighted = 0;
        let totalPassed = 0;
        let totalFailed = 0;
        let statusNPfCode = this.auditCriteriaAndDetails.passFailCodesListDTO.filter(element =>  element.pfCodeStaus == 'N' || element.pfCodeStaus == "P").map(row => row.pfCode);
        let statusFailfCode = this.auditCriteriaAndDetails.passFailCodesListDTO.filter(element =>  element.pfCodeStaus == 'F').map(row => row.pfCode);
        for (let row of this.auditCriteriaGridData) {
            let maxScore = row.maxScore || row.maxScore == 0 ? row.maxScore : 1;
            let minScore = row.minScore || row.minScore == 0 ? row.minScore : 0;
            let weight = row.weight || row.weight == 0 ? row.weight : 1;
            let score = row.amResult.score ? row.amResult.score : 0;
            totalPossible += maxScore;
            totalScore += score;
            totalPosWeighted += maxScore * weight;
            totalWeighted += score * weight;
            // if (row.amResult.pfCode == 'PASS') {
            //     totalPassed++;
            // } else if (row.amResult.pfCode == 'FAIL') {
            //     totalFailed++;
            // } else {
            //     if (row.amResult.pfCode) {

            //         if (statusNPfCode.length > 0) {
            //             totalPassed++;
            //         }
            //     }
            // }

            if (statusNPfCode.includes(row.amResult.pfCode)) {
                totalPassed++;
            } else if (statusFailfCode.includes(row.amResult.pfCode)) {
                totalFailed++;
            }
        }
        if (this.auditCriteriaAndDetails.amType.showAuditScoring == 'O') {
            amRecord.pcntMaxWeighted = (totalWeighted / totalPosWeighted) * 100;
            amRecord.totalPossible = totalPossible;
            amRecord.totalScore = totalScore;
            amRecord.totalPosWeighted = totalPosWeighted;
            amRecord.totalWeighted = totalWeighted;
            amRecord.totalPassed = totalPassed;
            amRecord.totalFailed = totalFailed;
            amRecord.pcntPassed = (totalPassed / this.auditCriteriaGridData.length) * 100;
        }
        amRecord.passFail = totalPassed === this.auditCriteriaGridData.length ? "P" : "F";
    }

    createFutureAmRecord (amRecord, amAuditToCommCodeTabDTO, amAuditToPartNumTabDTO, amAuditToPgrpTabDTO, amAuditToProcTabDTO) {
        let currentDate = new Date();
        let supplier = null;
        if (this.auditCriteriaAndDetails.amType.clearSupplier != 'T') {
            supplier = amRecord.supplier;
        }
        let project = null;
        if (this.auditCriteriaAndDetails.amType.clearProject != 'T') {
            project = amRecord.project;
        }
        let siteCode = null;
        if (this.auditCriteriaAndDetails.amType.clearSiteCode != 'T') {
            siteCode = amRecord.siteCode;
        }
        let location = null;
        if (this.auditCriteriaAndDetails.amType.clearLocation != 'T') {
            location = amRecord.location;
        }
        let factoryCode = null;
        if (this.auditCriteriaAndDetails.amType.clearFactory != 'T') {
            factoryCode = amRecord.factoryCode;
        }
        let scheduledDate = new Date(amRecord.dateCompleted);
        if (this.auditCriteriaAndDetails.amType.schedDateRelTo == 'C' && amRecord.scheduledDate) {
            scheduledDate = new Date(amRecord.scheduledDate);
        }
        scheduledDate = this.getClonedAmRecordScheduleDate(scheduledDate);
        let delay = null;
        if ((this.auditCriteriaAndDetails.amType.assigneeDelay || this.auditCriteriaAndDetails.amType.assigneeDelay == 0) && (this.auditCriteriaAndDetails.amType.auditedDelay || this.auditCriteriaAndDetails.amType.auditedDelay == 0)) {
            if (this.auditCriteriaAndDetails.amType.assigneeDelay < this.auditCriteriaAndDetails.amType.auditedDelay) {
                delay = this.auditCriteriaAndDetails.amType.assigneeDelay;
            } else {
                delay = this.auditCriteriaAndDetails.amType.auditedDelay;
            }
        } else if (this.auditCriteriaAndDetails.amType.assigneeDelay || this.auditCriteriaAndDetails.amType.assigneeDelay == 0) {
            delay = this.auditCriteriaAndDetails.amType.assigneeDelay;
        } else if (this.auditCriteriaAndDetails.amType.auditedDelay || this.auditCriteriaAndDetails.amType.auditedDelay == 0) {
            delay = this.auditCriteriaAndDetails.amType.auditedDelay;
        }
        let nextEscDate = null;
        if (delay != null) {
            nextEscDate = new Date(scheduledDate);
            nextEscDate.setDate(nextEscDate.getDate() + delay);
        }
        let newAmRecord = {
            "auditType":      amRecord.auditType,
            "auditTypeRev":   amRecord.auditTypeRev,
            "revision":       1,
            "whoModified":    'system',
            "summary":        amRecord.summary,
            "dateModified":   this.frmtDateDetailedToDate(new Date(currentDate), true),
            "auditStatus":    'W',
            "toBeAudited":    amRecord.toBeAudited,
            "assignedTo":     amRecord.assignedTo,
            "supplier":       supplier,
            "project":        project,
            "siteCode":       siteCode,
            "location":       location,
            "programCode":    amRecord.programCode,
            "customerNumber": amRecord.customerNumber,
            "fracasIdentifier": amRecord.fracasIdentifier,
            "factoryCode":    factoryCode,
            "scheduledDate":  this.dateToFrmtDate(scheduledDate),
            "nextEscDate":    this.dateToFrmtDate(nextEscDate),
            "objCommentMtsn": amRecord.objCommentMtsn,
            "businessUnit":   this.userData.businessUnit
        };
        for (let row of amAuditToCommCodeTabDTO) {
            row.whoModified = 'system';
            row.dateModified = this.dateToFrmtDate(new Date(currentDate));
        }
        for (let row of amAuditToPartNumTabDTO) {
            row.whoModified = 'system';
            row.dateModified = this.dateToFrmtDate(new Date(currentDate));
        }
        for (let row of amAuditToPgrpTabDTO) {
            row.whoModified = 'system';
            row.dateModified = this.dateToFrmtDate(new Date(currentDate));
        }
        for (let row of amAuditToProcTabDTO) {
            row.whoModified = 'system';
            row.dateModified = this.dateToFrmtDate(new Date(currentDate));
        }
        let params = {
            "amRecord":                newAmRecord,
            "isAuditUpdating":         false,
            "isAuditCreating":         true,
            "amAuditToCommList":       amAuditToCommCodeTabDTO,
            "amAuditToPnList":         amAuditToPartNumTabDTO,
            "amAuditToPartGrp":        amAuditToPgrpTabDTO,
            "amAuditToProcessCode":    amAuditToProcTabDTO,
            "userAcceptedAllWarnings": true
        };
        this.dataService.createOrUpdateAudit(params).then(response => {
            let data = response.data;
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessAm').modal('show');
            }
        });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                // if (super.getGoingToState() != "app.auditprocess.auditidentification") {
                // if (this.auditorsRemarksText != this.uiDataSource.auditorsRemarks || this.dataChanged) {
                //     // this.saveAudit(false);
                //     if (!this.unsavedDataIsOk) {
                //         event.preventDefault();
                //         angular.element('#unsavedDataWarning').modal('show');
                //     }
                // }
                if (this.domain.recordChanged) {
                    event.preventDefault();
                    break;
                }
                this.unlockAudit();
                this.domain.lockedByOther = false;
                this.notificationService.unsubscribe("AM" + this.uiDataSource.amsn + this.userData.businessUnit, this);
                doLogout = false;
                break;
            case "tip:download":
                if (this.resultAttachSettings.viewingDoc || this.instructionAttachSettings.viewingDoc || this.auditorsRemarksAttachSettings.viewingDoc) {
                    this.resultAttachSettings.viewingDoc = false;
                    this.instructionAttachSettings.viewingDoc = false;
                    this.auditorsRemarksAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.saveAudit(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    unlockAudit() {
        if ( !this.domain.lockedByOther ) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "amSn":         this.uiDataSource.amsn
            };
            this.auditResultService.unlockAudit(params);
            this.domain.lockedSn = 0;
        }
    }

    //offline
    offlineStatus(params) {
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        var open = indexedDB.open("offlineAudit", 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore("offlineAudit", { "keypath": "audit" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction("offlineAudit", "readwrite");
            var store = tx.objectStore("offlineAudit");
            if (params && params.amsn) {
                var getStatus = store.get(params.amsn);
                getStatus.onsuccess = function () {
                    if (getStatus.result == params.amsn) {
                        $("#offlineButton").removeClass("btn btn-primary btn-md").addClass("btn btn-warning btn-md");
                    }
                };
            }
        };
    }

    offlineAudit() {
        if (this.gridCanEdit == true) {
            this.storedbNames(this.params);
            this.loadCriteriaIndexeddb(this.params);
            this.loadAuditIdentificationDataIndexeddb(this.params);
            $("#offlineButton").removeClass("btn btn-primary btn-md").addClass("btn btn-warning btn-md");
            this.$state.go("app.auditprocess.offlineaudit");
        }
    }

    loadCriteriaIndexeddb(params) {
        let request = {
            "amSn":          params.amsn,
            "loginId":       this.userData.loginId,
            "businessUnit":  params.businessUnit,
            "auditTypeCode": params.auditType,
            "auditTypeRev":  params.auditTypeRev,
            "lockRecord":    !this.isRecordViewOnly
        };
        if (request.amSn && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.auditResultService.getCriteria(request)
                .then(data => {
                    $log.info('Criteria Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.$state.go('error', { "data": data.message });
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        angular.element('#warningMessAm').modal('show');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true;
                        this.gridCanEdit = false;
                    }
                    this.auditCriteriaAndDetails = data;
                    this.domain.auditCriteriaAndDetails = this.auditCriteriaAndDetails;
                    this.storeCriteriaIndexeddb(this.auditCriteriaAndDetails);
                    this.getAuditRemarksIndexeddb(this.auditCriteriaAndDetails.auditRecord.businessUnit, this.auditCriteriaAndDetails.auditRecord.inspMtsn);
                });
        }
    }

    getAuditRemarksIndexeddb(businessUnit, inspMtsn) {
        let auditorRemarksMemoReqDto = {
            "mtsn":         inspMtsn,
            "businessUnit": businessUnit
        };
        this.auditResultService.getMemoText(auditorRemarksMemoReqDto)
            .then(data => {
                this.storeAuditRemarksIndexedb(this.params, data.text);
            });
    }

    getCriteriaSectionMemoTextIndexeddb(criteriaCode, criteria, i) {
        var resultText = null;

        var CriteriaMemo = {
            "criteriaCode":    criteriaCode.amResult.critCode,
            "instructionText": " ",
            "resultText":      " ",
            "instMtsn":        criteriaCode.instMtsn,
            "resultMtsn":      criteriaCode.amResult.resultMtsn
        };

        let resultMemoReqDto = {
            "mtsn":         criteriaCode.amResult.resultMtsn,
            "businessUnit": criteriaCode.amResult.origBusinessUnit
        };
        if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(resultMemoReqDto)
                .then(data => {
                    CriteriaMemo.resultText = data.text;
                    resultText = data.text;
                    this.getResultInstructions(criteriaCode, CriteriaMemo, criteria, i, resultText);
                });
        } else {
            CriteriaMemo.resultText = '';
            resultText = " ";
            this.getResultInstructions(criteriaCode, CriteriaMemo, criteria, i, resultText);
        }
    }

    getResultInstructions(criteriaCode, CriteriaMemo, criteria, i, resultText) {
        var instructionText = null;
        let instMemoReqDto = {
            "mtsn":         criteriaCode.instMtsn,
            "businessUnit": criteriaCode.amResult.origBusinessUnit
        };
        if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0) {
            this.auditResultService.getMemoText(instMemoReqDto)
                .then(data => {
                    CriteriaMemo.instructionText = data.text;
                    instructionText = data.text;
                    this.storeMemoTextIndexeddb(this.params, CriteriaMemo, criteria, i, resultText, instructionText);
                });
        } else {
            CriteriaMemo.instructionText = " ";
            instructionText = " ";
            this.storeMemoTextIndexeddb(this.params, CriteriaMemo, criteria, i, resultText, instructionText);
        }
    }

    loadAuditIdentificationDataIndexeddb(auditParams) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "amSn":          auditParams.amsn,
            "auditTypeRev":  auditParams.auditTypeRev,
            "loginId":       userData.loginId,
            "businessUnit":  auditParams.businessUnit,
            "auditTypeCode": auditParams.auditType,
            "lockRecord":    !this.domain.isAuditReadOnly
        };
        if (request.amSn && request.auditTypeRev && request.loginId && request.businessUnit && request.auditTypeCode) {
            this.auditResultService.getAuditIdentificationData(request)
                .then(data => {
                    $log.info('Ident Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.$state.go('error', { "data": data.message });
                    } else if (data.message && data.messageType == 'INFO') {
                        this.warningMessage = data.message;
                        angular.element('#warningMessAm').modal('show');

                        /*Make read only screen when record is locked*/
                        this.isRecordViewOnly = true;
                        this.storeIdentificationIndexeddb(data, userData);
                    } else {
                        this.storeIdentificationIndexeddb(data, userData);
                    }
                });
        }
    }

    storeCriteriaIndexeddb(criteria) {
        var _this = this;
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB);
        }
        $log.info("criteria: " + criteria);

        var open = indexedDB.open(criteria.auditRecord.amsn, 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore(criteria.auditRecord.amsn, { "keypath": "dataType" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(criteria.auditRecord.amsn, "readwrite");
            var store = tx.objectStore(criteria.auditRecord.amsn);
            var addCriteria = store.add(criteria, "criteria");
            addCriteria.onsuccess = function () {
                for (var i = 0; i < criteria.criteriaDetailsResponseListDTO.length; i++) {
                    _this.getCriteriaSectionMemoTextIndexeddb(criteria.criteriaDetailsResponseListDTO[i], criteria, i);
                }
            };
        };
    }

    storeIdentificationIndexeddb(identification, userData) {
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB);
        }

        var open = indexedDB.open(identification.amRecord.amsn, 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore(identification.amRecord.amsn, { "keypath": "dataType" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(identification.amRecord.amsn, "readwrite");
            var store = tx.objectStore(identification.amRecord.amsn);

            var addIdentification = store.add(identification, "identification");

            var addUser = store.add(userData.loginId, "user");
        };
    }

    storeAuditRemarksIndexedb(params, remarks) {
        let auditRemarks = {};
        auditRemarks.text = remarks;
        auditRemarks.isMemoChanged = false;
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB);
        }
        var open = indexedDB.open(params.amsn, 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore(params.amsn, { "keypath": "dataType" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(params.amsn, "readwrite");
            var store = tx.objectStore(params.amsn);

            var addremarks = store.add(auditRemarks, "auditRemarks");
        };
    }

    storeMemoTextIndexeddb(params, memo, criteria, i, resultText, instructionText) {
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        if (!window.indexedDB) {
            window.alert(this.vari[0].BROWSER_DOESNT_SUPPORT_INDEXDB);
        }
        var open = indexedDB.open(criteria.auditRecord.amsn, 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore(criteria.auditRecord.amsn, { "keypath": "dataType" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction(criteria.auditRecord.amsn, "readwrite");
            var store = tx.objectStore(criteria.auditRecord.amsn);

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function (C) {
                var data = C.target.result;

                data.criteriaDetailsResponseListDTO[i].memo = memo;

                var test = memo.resultText;

                data.criteriaDetailsResponseListDTO[i].memo.resultText = resultText;
                data.criteriaDetailsResponseListDTO[i].memo.instructionText = instructionText;

                var addMemo = store.put(data, "criteria");
                $log.info("revised criteria: " + data);
            };
        };
    }

    storedbNames(params) {
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || { "READ_WRITE": "readwrite" };
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;

        var open = indexedDB.open("offlineAudit", 1);

        open.onupgradeneeded = function () {
            var db = event.target.result;
            var store = db.createObjectStore("offlineAudit", { "keypath": "audit" });
        };

        open.onsuccess = function (e) {
            var db = e.target.result;
            var tx = db.transaction("offlineAudit", "readwrite");
            var store = tx.objectStore("offlineAudit");

            var addName = store.add(params.amsn, params.amsn);
            $log.info('storedbNames - params: ', params);
            //downloadlink
            addName.onsuccess = function () {
                var pathname = window.location.pathname; // Returns path only
                var url = window.location.href;
                var test = '';
                var fields = url.split("/");
                if (fields[3].toLowerCase() === "tipqaweb" ) {
                    test = "[InternetShortcut] \n URL=" + fields[0] + "//" + fields[1] + fields[2] + "/TipQAWeb/views/offlineAuditFallback.html";
                } else {
                    test = "[InternetShortcut] \n URL=" + fields[0] + "//" + fields[1] + fields[2] + "/app/components/auditProcess/offlineAudit/offlineAuditFallback.html";
                }
                var hiddenElement = document.createElement('a');

                hiddenElement.href = 'data:attachment/text,' + encodeURI(test);
                hiddenElement.target = '_blank';
                hiddenElement.download = 'offlineaudit_' + params.amsn + '.URL';
                hiddenElement.click();
            };
        };
    }

    //CA Generation
    checkForCaRequired() {
        let isCaRequired = false;
        let displayGenerateCa = false;
        if (this.auditCriteriaGridData) {
            for (let i = 0;i < this.auditCriteriaGridData.length;i++) {
                if (this.auditCriteriaGridData[i].amResult.caRequired == "T" || this.auditCriteriaGridData[i].amResult.caRequired == true) {
                    this.auditCriteriaGridData[i].amResult.caRequired = "T";
                    if (this.auditCriteriaGridData[i].amResult.caNumber == null) {
                        isCaRequired = true;
                        break;
                    }
                } else {
                    this.auditCriteriaGridData[i].amResult.caRequired = "F";
                }
            }
            if (this.isRecordViewOnly == false && isCaRequired == true) {
                if (this.auditCriteriaAndDetails.caPwadmin.allowDocumentCreation == "T" && this.auditCriteriaAndDetails.auditRecord.auditStatus == "S") {
                    displayGenerateCa = true;
                }
            } else {
                displayGenerateCa = false;
            }
        }
        this.setCaRequired(displayGenerateCa);
        this.convertToTorFValues();
        return displayGenerateCa;
    }

    convertToTorFValues() {
        // Somehow it will setting caRequired to "true" or "false". Have to convert back to T and F
        if (this.auditCriteriaGridData) {
            for (let i = 0;i < this.auditCriteriaGridData.length;i++) {
                if (this.auditCriteriaGridData[i].amResult.caRequired == "T" || this.auditCriteriaGridData[i].amResult.caRequired == true) {
                    this.auditCriteriaGridData[i].amResult.caRequired = "T";
                } else {
                    this.auditCriteriaGridData[i].amResult.caRequired = "F";
                }
            }
        }
    }

    generateCA() {
        var element = [];
        for (let i = 0;i < this.auditCriteriaGridData.length;i++) {
            if (this.auditCriteriaGridData[i].amResult.caRequired == "T") {
                if (this.auditCriteriaGridData[i].amResult.caNumber == null) {
                    element.push(this.auditCriteriaGridData[i]);
                }
            }
        }

        this.generatingCaSelectListGridConfig = this.getGeneratingCaSelectListGrid();
        this.generatingCaSelectListGridData = element;
        angular.element('#generateCaSelect').modal('show');
    }

    getGeneratingCaSelectListGrid() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.selection = { "mode": "multiple" };
        gridConfig.columns = this.auditResultService.getGeneratingCaSelectGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.generatingCaSelectListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick(e) ) {
                    this.generatingCaSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.generatingCaSelectOKClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#generateCaSelect').modal('hide');
                    break;
            }
        };

        return gridConfig;
    }

    generatingCaSelectOKClick() {
        let dataGrid = getGridInstance(this.generatingCaSelectListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        if (selectedCriterias && selectedCriterias.length > 0) {
            angular.element('#generateCaSelect').modal('hide');
            this.caTypeListGridData = [];
            this.caTypeListGridConfig = this.getCaTypeListGrid();
            let request = {
                "amType":       this.auditCriteriaAndDetails.amType.auditTypeCode,
                "amTypeRev":    this.auditCriteriaAndDetails.amType.typeRev,
                "businessUnit": this.userData.businessUnit
            };

            this.auditResultService.getCaTypesListForCaGeneration(request)
                .then(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMessAm').modal('show');
                    } else {
                        this.caTypeListGridData = data.caTypes;
                        angular.element('#CaTypeSelect').modal('show');
                    }
                    for (let i = 0; i < selectedCriterias.length; i++) {
                        this.getCriteriaSectionMemoText(selectedCriterias[i]);
                    }
                });
        }
    }

    getCaTypeListGrid() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.auditResultService.getCaTypeListGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.caTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick(e) ) {
                    this.caTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.caTypeSelectOKClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#CaTypeSelect').modal('hide');
                    break;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.caTypeListGridContainer, this.caTypeListConfigGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    caTypeSelectOKClick() {
        this.generateLinkedCA();
    }

    loadCustomElementsforCA () {
        let deferred = this.$q.defer();
        let params = {
            "moduleFk":     this.domain.getAmType().amTypeKey,
            "moduleRev":    this.domain.getAmType().typeRev,
            "moduleSn":     this.domain.amRecord.amsn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "AM",
            "screenName":   "auditIdentification"
        };
        // this.customDataCaptureView = [];
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dataService.getAllCustomElements(params).then(data => {
                let message = data.data.message;
                if (!message) {
                    this.customDataDivArrayforCA = [];
                    if (data.data.elements && data.data.elements.length > 0) {
                        for (let i = 0; i < data.data.elements.length; i++) {
                            if (data.data.elements[i].canFlowOver == "T") {
                                this.customDataDivArrayforCA.push(data.data.elements[i].elementId);
                            }
                        }
                    }
                }
            });
        } else {
            deferred.resolve([]);
            return deferred.promise;
        }
    }

    loadCustomElementsDataforCA() {
        this.customElementsDataforCA = {};
        let deferred = this.$q.defer();
        //No need to call if there are no custom elements in screen
        if (this.domain.amRecord && this.domain.amRecord.amsn && this.customDataDivArrayforCA && this.customDataDivArrayforCA.length > 0) {
            let params = {
                "elementId":    this.customDataDivArrayforCA,
                "amsn":         this.domain.amRecord.amsn,
                "screenName":   "auditIdentification",
                "businessUnit": this.domain.amRecord.businessUnit
            };
            return this.dataService.getSavedCustomElementDataForAm(params).then(data => {
                let message = data.data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.data.customElementsData) {
                        this.customElementsDataforCA = data.data.customElementsData;
                        // let dataObj = data.data.customElementsData;
                        // Object.assign( this.customElementsDataforCA, {elementId: dataObj.elementId, guiElementsFk: dataObj.guiElementsFk, textValue: dataObj.textValue});
                        // console.log(this.customElementsDataforCA);
                    }
                }
            });
        } else {
            deferred.resolve([]);
            return deferred.promise;
        }
    }

    saveCustomElementsAttachment() {
        let deferred = this.$q.defer();
        if (this.customElementsDataforCA && this.customElementsDataforCA.length > 0) {
            let processPromiseList = [];
            for (let index = 0; index < this.customElementsDataforCA.length; index++) {
                this.attachmentGrp = 0;
                if (this.customElementsDataforCA[index].attachmentGrp > 0) {
                    let promise = this.copyAttachmentGrpFrmCustomData(this.customElementsDataforCA[index], "AM").then(()=>{
                        this.customElementsDataforCA[index].attachmentGrp = this.attachmentGrp;
                    });
                    processPromiseList.push(promise);
                }
            }
            Promise.all(processPromiseList).then(()=>{
                deferred.resolve([]);
            });
            return deferred.promise;
        } else {
            deferred.resolve([]);
            return deferred.promise;
        }
    }

    copyAttachmentGrpFrmCustomData (element, moduleType) {
        let customDataFromAttachSettings  = {
            "moduleType":    "G",
            "businessUnit":  "",
            "attachmentGrp": 0
        };
        let customDataToAttachSettings = {
            "moduleType":    "CA",
            "businessUnit":  this.userData.businessUnit,
            "attachmentGrp": 0
        };

        customDataFromAttachSettings.businessUnit = element.businessUnit;
        customDataFromAttachSettings.moduleType = moduleType || "CA";
        customDataFromAttachSettings.attachmentGrp = element.attachmentGrp || 0;

        let responsePromise = Promise.resolve();
        if ( customDataFromAttachSettings.attachmentGrp != 0 ) {
            let copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = customDataFromAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = customDataFromAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = customDataFromAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = customDataToAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = customDataToAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = customDataToAttachSettings.attachmentGrp;

            responsePromise = this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.attachmentGrp = result.data;
                } );
        }
        return responsePromise;
    }

    generateLinkedCA() {
        this.loadCustomElementsforCA().then(() => {
            this.loadCustomElementsDataforCA().then(() => {
                this.saveCustomElementsAttachment().then(() => {
                    let dataGridCaType = getGridInstance(this.caTypeListGridContainer);
                    let selectedRowCaType = dataGridCaType.getSelectedRowsData();
                    if (selectedRowCaType && selectedRowCaType.length > 0) {
                        angular.element('#CaTypeSelect').modal('hide');
                        let caObj = {
                            "typeRev":          selectedRowCaType[0].typeRev,
                            "modLinkFrom":      "AM",
                            "modLinkSn":        this.auditCriteriaAndDetails.auditRecord.amsn,
                            "businessUnit":     this.userData.businessUnit,
                            "caSummary":        '',
                            "caPn":             '',
                            "caPo":             '',
                            "caLn":             0,
                            "releaseNum":       0,
                            "mfgPartNumber":    '',
                            "caCommodity":      '',
                            "caSupPn":          '',
                            "caLotQty":         0,
                            "caQtyInsp":        0,
                            "caQtyNc":          0,
                            "caBuyer":          '',
                            "caInspector":      this.userData.loginId,
                            "caType":           selectedRowCaType[0].type,
                            "caSupplier":       this.auditCriteriaAndDetails.auditRecord.supplier,
                            "siteCode":         this.auditCriteriaAndDetails.auditRecord.siteCode,
                            "caRev":            '',
                            "caWhoResp":        this.userData.loginId,
                            "caLocation":       this.auditCriteriaAndDetails.auditRecord.location,
                            "caFactoryCode":    this.auditCriteriaAndDetails.auditRecord.factoryCode,
                            "fracasIdentifier": this.auditCriteriaAndDetails.auditRecord.fracasIdentifier,
                            "caProject":        this.auditCriteriaAndDetails.auditRecord.project,
                            "caProgramcode":    this.auditCriteriaAndDetails.auditRecord.programCode
                        };
                        let caRecordDataInfo = {
                            "loginId":          this.userData.loginId,
                            "isCaCreating":     true,
                            "isCaUpdating":     false,
                            "isCaDeleting":     false,
                            "correct":          caObj,
                            "typeRev":          selectedRowCaType[0].typeRev,
                            "modLinkFrom":      "AM",
                            "modLinkSn":        this.auditCriteriaAndDetails.auditRecord.amsn,
                            "businessUnit":     this.userData.businessUnit,
                            "caSummary":        '',
                            "caPn":             '',
                            "caPo":             '',
                            "caLn":             0,
                            "releaseNum":       0,
                            "mfgPartNumber":    '',
                            "caCommodity":      '',
                            "caSupPn":          '',
                            "caLotQty":         0,
                            "caQtyInsp":        0,
                            "caQtyNc":          0,
                            "caBuyer":          '',
                            "caInspector":      this.userData.loginId,
                            "caType":           selectedRowCaType[0].type,
                            "caSupplier":       this.auditCriteriaAndDetails.auditRecord.supplier,
                            "siteCode":         this.auditCriteriaAndDetails.auditRecord.siteCode,
                            "caRev":            '',
                            "caWhoResp":        this.userData.loginId,
                            "caLocation":       this.auditCriteriaAndDetails.auditRecord.location,
                            "caFactoryCode":    this.auditCriteriaAndDetails.auditRecord.factoryCode,
                            "fracasIdentifier": this.auditCriteriaAndDetails.auditRecord.fracasIdentifier,
                            "caProject":        this.auditCriteriaAndDetails.auditRecord.project,
                            "caProgramcode":    this.auditCriteriaAndDetails.auditRecord.programCode
                        };
                        let dataGrid = getGridInstance(this.generatingCaSelectListGridContainer);
                        let selectedCriterias = dataGrid.getSelectedRowsData();
                        let amResultList = [];
                        if (selectedCriterias) {
                            for (let i = 0; i < selectedCriterias.length; i++) {
                                amResultList.push(selectedCriterias[i].amResult);
                            }
                        }

                        let params = {
                            "caRecordDataInfo": caRecordDataInfo,
                            "calineList":       this.generateCalineDList(),
                            "amResultList":     amResultList
                        };

                        if (this.customElementsDataforCA && this.customElementsDataforCA.length > 0) {
                            params.customElementsData = this.customElementsDataforCA;
                        }

                        this.auditResultService.createLinkedCA(params).then(data => {
                            if (data.message) {
                                this.warningMessage = data.message;
                                angular.element('#warningMessAm').modal('show');
                            } else {
                                let stateParams = {
                                    "caParams":               data,
                                    "amIdentificationParams": this.params
                                };
                                this.$state.go('app.correctiveaction.caidentification', stateParams);
                            }
                        });
                    }
                });
            });
        });
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    generateCalineDList() {
        let dataGrid = getGridInstance(this.generatingCaSelectListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();

        let caLineDList = [];
        for (let i = 0;i < selectedCriterias.length;i++) {
            let descriptionText = "";
            if (this.auditCriteriaAndDetails.amType.passCritInstToCa == 'T') {
                if (selectedCriterias[i].instructionText && selectedCriterias[i].instructionText.trim() != "") {
                    descriptionText = "Instructions: " + '\n' + selectedCriterias[i].instructionText;
                }
                if (selectedCriterias[i].resultText && selectedCriterias[i].resultText.trim() != "") {
                    descriptionText = descriptionText + '\n' + "Result: " + '\n' + selectedCriterias[i].resultText;
                }
            }
            let caLineObject = {
                "casn":                       0,
                "caLetter":                   this.getLetterFromNumber(i),
                "discrepMtsn":                0,
                "revisedBy":                  null,
                "revisedDate":                null,
                "popupComplete":              'F',
                "attachmentGrp":              0,
                "caCategory":                 '',
                "businessUnit":               this.userData.businessUnit,
                "revision":                   1,
                "isTextRevised":              'T',
                "processCode":                '',
                "caLetterOrd":                0,
                "isPopupRevised":             'F',
                "isAttachmentRevised":        'F',
                "eraImplemented":             'F',
                "eraPerformedBy":             '',
                "dateEraComplete":            null,
                "eraMtsn":                    0,
                "eraAttachmentGrp":           0,
                "isEraTextRevised":           'F',
                "isEraAttachmentRevised":     'F',
                "containImplemented":         'F',
                "containPerformedBy":         '',
                "dateContainComplete":        null,
                "containMtsn":                0,
                "containAttachmentGrp":       0,
                "isContainTextRevised":       'F',
                "isContainAttachmentRevised": 'F',
                "d2ProblemDefined":           'F',
                "dateContainmentDue":         null,
                "isLetterDeleted":            'F',
                "defectLocation":             '',
                "riskCompleted":              'F',
                "riskCompletedBy":            '',
                "dateRiskCompleted":          null,
                "riskMtsn":                   0,
                "riskAttachmentGrp":          0,
                "isRiskTextRevised":          'F',
                "isRiskAttachmentRevised":    'F',
                "riskAssessmentLevel":        '',
                "descriptionText":            descriptionText
            };
            caLineDList.push(caLineObject);
        }

        return caLineDList;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    getDefaultContacts() {
        let selected = this.domain.getSelectedListRow();
        if (selected && selected.supplier) {
            let params = {
                "supplier":     selected.supplier,
                "siteCode":     this.isNullOrEmpty(selected.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : selected.siteCode,
                "businessUnit": selected.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element('#warningMessAm').modal('show');
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    reassignAmPrompt() {
        if ( this.isNullOrEmpty(this.uiDataSource.amsn) || this.uiDataSource.amsn == 0 ) {
            this.warningMessage = this.vari[0].SAVE_BEFORE_REASSIGN;
            angular.element('#warningMessAm').modal('show');
            return;
        }
        this.lockAudit(this.uiDataSource.amsn).then(data => {
            if (this.domain.selectedListRow.amsn == this.domain.lockedSn ) {
                this.reassignmentSupplier = this.amRecord.supplier;
                this.reassignmentSiteCode = this.amRecord.siteCode;
                this.findFormLoaded.reassign = true;
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.amRecord.supplier, this.amRecord.siteCode, true, true, true);
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    angular.element('#reassignModel').modal('show');
                    openReassignModal(this.uiDataSource.auditType, this, "AM", false, supplierRestObj);
                }, 0);
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelReassignModal() {
        this.unlockAudit();
    }

    reassignAm(toWho) {
        if (!this.isNullOrEmpty(this.amRecord.assignedTo) && this.amRecord.assignedTo == toWho) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            angular.element('#warningMessAm').modal('show');
            this.unlockAudit();
        } else if (!this.isNullOrEmpty(this.uiDataSource.amsn) && this.uiDataSource.amsn != 0) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    toWho,
                "supplier":                   this.amRecord.supplier,
                "siteCode":                   this.amRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode
            };

            this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessAm').modal('show');
                    this.unlockAudit();
                } else if (!data.data.valid) {
                    this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                    angular.element('#warningMessAm').modal('show');
                    this.unlockAudit();
                } else {
                    let params = {
                        "amsn":     this.uiDataSource.amsn,
                        "assignTo": toWho
                    };
                    this.dataService.reassignAudit(params).then(data =>{
                        $log.info("reassignAm: ", data);
                        $log.info("message: " + data.data.message);
                        if (data.data.message) {
                            this.warningMessage = this.vari[0][data.data.message];
                            angular.element('#warningMessAm').modal('show');
                        } else {
                            this.updateRecordFieldAfterReassign(data.data);
                            this.applyMenuItemAccess();
                            this.warningMessage = this.vari[0].RECORD_REASSIGNED + " " + data.data.assignedTo;
                            angular.element('#warningMessAm').modal('show');
                        }
                        this.unlockAudit();
                    });
                }
            });
        } else {
            this.warningMessage = this.vari[0].SAVE_BEFORE_REASSIGN;
            angular.element('#warningMessAm').modal('show');
            this.unlockAudit();
        }
    }

    inputChanged() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selRowData = dataGrid.getSelectedRowsData();
        if (selRowData && selRowData[0]) {
            this.dataChanged = true;
            this.unsavedDataIsOk = false;
        }
    }

    unsavedDataOk() {
        this.unsavedDataIsOk = true;
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    drilldownRevisedBy(index) {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let datagrid = getGridInstance(this.gridContainer);
            let key = datagrid.getKeyByRowIndex(index);
            if (key) {
                datagrid.byKey(key).then(data => {
                    this.viewInfoDrilldown(data.amResult.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                });
            }
        }, 0);
    }

    canMarkApproved() {
        if (!this.auditCriteriaAndDetails || !this.auditCriteriaAndDetails.amType || !this.domain.amPwadmin || !this.domain.amRecord) {
            return false;
        }
        let amType = this.auditCriteriaAndDetails.amType;
        if (this.domain.amRecord.auditStatus != 'S' || amType.reqApprovalBeforeComplete != 'T' || this.domain.amPwadmin.allowAuditApprove != 'T' || this.params.auditApproved == 'T' || this.domain.isAuditReadOnly) {
            return false;
        }
        return true;
    }

    updateApproved(req) {
        this.auditResultService.setAuditApproval(req).then( data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessAm').modal('show');
            } else {
                this.params.auditApproved = data.auditApproved;
                this.params.whoApproved = data.whoApproved;
                this.params.dateApproved = data.dateApproved;
                this.params.whoModified = data.whoModified;
                this.params.dateModified = data.dateModified;
                // this.domain.amRecord.auditApproved = data.auditApproved;
                // this.domain.amRecord.whoApproved = data.whoApproved;
                // this.domain.amRecord.dateApproved = data.dateApproved;
                // this.domain.amRecord.whoModified = data.whoModified;
                // this.domain.amRecord.dateModified = data.dateModified;
            }
        });
    }

    markApproved() {
        let req = {};
        req.amsn = this.params.amsn;
        req.businessUnit = this.params.businessUnit;
        req.auditApproved = 'T';
        req.whoApproved = this.userData.loginId;
        this.updateApproved(req);
    }

    canMarkUnapproved() {
        if (this.auditCriteriaAndDetails && this.auditCriteriaAndDetails.amType) {
            let amType = this.auditCriteriaAndDetails.amType;
            if (this.domain.amRecord.auditStatus != 'S' || amType.reqApprovalBeforeComplete != 'T' || this.domain.amPwadmin.allowAuditUnapprove != 'T' || this.params.auditApproved != 'T') {
                return false;
            }
            return true;
        }
    }

    markUnapproved() {
        let req = {};
        req.amsn = this.params.amsn;
        req.businessUnit = this.params.businessUnit;
        req.auditApproved = 'F';
        this.updateApproved(req);
    }

    dataModified() {
        this.recChanged();
    }

    recChanged() {
        this.markRecordChanged();
        //Lock the record
        if (this.uiDataSource.amsn && this.domain.lockedSn != this.uiDataSource.amsn) {
            super.lockAudit(this.uiDataSource.amsn);
        }
    }

    //Audit Objective/ memo Text
    insertMemoText() {
        angular.element( '#standardTextQuery' ).modal( 'show' );
        let copyToAttachmentDTO = {
            "moduleType":    this.auditorsRemarksAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.auditorsRemarksAttachSettings.businessUnit,
            "attachmentGrp": this.auditorsRemarksAttachSettings.attachmentGrp
        };
        openStandardTextFindForm( this, this.userData.businessUnit, "appliesToAmResult", copyToAttachmentDTO );
        //openMemoTextFindForm(this, "appliesToAmResult");
        //angular.element("#memoTextQuery").modal("show");
    }

    standardTextFindFormGridClickOK ( memo, attachmentGrp, attachmentGrpUpdated ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if ( this.uiDataSource.auditorsRemarks ) {
            this.uiDataSource.auditorsRemarks = this.uiDataSource.auditorsRemarks + "\n" + memo;
        } else {
            this.uiDataSource.auditorsRemarks = memo;
        }
        if (attachmentGrpUpdated) {
            this.auditorsRemarksAttachSettings.attachmentGrp = attachmentGrp;
        }
        this.recChanged();
    }

    openInsertCriteria() {
        this.insertCriteriaObj = {};
        $log.info("openInsertCriteria");
        angular.element( '#amInsertCriteria' ).modal( 'show' );
    }

    insertCriteriaType(common) {
        $log.info("insertCriteriaType common: ", common);
        this.insertCriteriaObj = {};
        this.insertCriteriaObj.insertCommon = common;
        this.insertCriteriaObj.insertBlank = !common;
    }

    deleteCriteria() {
        $log.info("deleteCriteria");
        if (!this.objectIsEmpty(this.selRowData) && this.selRowData.amResult && this.selRowData.amResult.amResultPk && (this.selRowData.amResult.critType == 'X' || this.selRowData.amResult.critType == 'I')) {
            this.messageDialogBoxService.show("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "amResultPk": this.selRowData.amResult.amResultPk
                    };
                    this.auditResultService.deleteBlankResult(params).then( data => {
                        $log.info("deleteBlankResult: ", data);
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data.success) {
                            let dataGrid = getGridInstance(this.gridContainer);

                            if (!this.objectIsEmpty(this.selRowData)) {
                                let index = dataGrid.getRowIndexByKey(this.selRowData);
                                if (index > -1) {
                                    this.auditCriteriaGridData.splice(index, 1);
                                }
                            }
                        } else {
                            this.messageDialogBoxService.show("FAILED_TO_DELETE", this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    });
                }
            });
        } else {
            // shouldn't get here, ever
            this.messageDialogBoxService.show("CANNOT_DELETE", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    editCriteria(val) {
        $log.info("editCriteria val: ", val);
        this.insertCriteriaObj = [];
        if ( val == true ) {
            this.insertCriteriaObj.editBlank = true;
        } else {
            this.insertCriteriaObj.editInstructions = true;
            let instMemoReqDto = {
                "mtsn":         this.selRowData.amResult.blankInstMtsn,
                "businessUnit": this.selRowData.amResult.origBusinessUnit
            };
            if (instMemoReqDto.mtsn != null && instMemoReqDto.mtsn != 0 && this.selRowData.amResult.critType == 'X') {
                this.auditResultService.getMemoText(instMemoReqDto)
                    .then(data => {
                        this.insertCriteriaObj.blankInstructions = data.text;
                    });
            }
        }
    }

    changedMemotext() {
        $log.info("changedMemotext");
    }

    insertCriteriaDone() {
        $log.info("insertCriteriaDone: ", this.insertCriteriaObj);
        if ( this.insertCriteriaObj.commonCriteria) {
            //
            if (!this.insertCriteriaObj.crit || this.insertCriteriaObj.crit.critCode != this.insertCriteriaObj.commonCriteria) {
                // get the common criteria
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "critCode":     this.insertCriteriaObj.commonCriteria
                };
                let self = this;
                this.auditResultService.findCommonCriteriaAmList(params).then( data => {
                    $log.info("findCommonCriteriaAmList: ", data);
                    if (data.message) {
                        self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.commonCriteriaList && data.commonCriteriaList.length > 0) {
                        //
                        this.insertCriteriaObj.crit = data.commonCriteriaList[0];
                        this.createCommonRow();
                    } else {
                        self.messageDialogBoxService.show("COMM_CRIT_NOT_FOUND", self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            } else {
                // we have that info, go ahead and insert
                this.createCommonRow();
            }
        } else if ( this.insertCriteriaObj.blankCriteria != null ) {
            let params = {
                "amsn":                this.domain.auditIdentificationTabParams.amsn,
                "blankCritDesc":       this.insertCriteriaObj.blankCriteria,
                "blankInstMtsn":       0,
                "blankInstructions":   "",
                "critSn":              0,
                "critCode":            this.selRowData.amResult.critCode,
                "critCodeOrder":       this.selRowData.amResult.critCodeOrder,
                "critGroupOrder":      this.selRowData.amResult.critGroupOrder,
                "critRev":             null,
                "critType":            "X",
                "passFailCode":        null,
                "score":               null,
                "operationStatus":     "",
                "caRequired":          "F",
                "caNumber":            null,
                "instAttachmentGrp":   0,
                "resultAttachmentGrp": 0,
                "businessUnit":        this.userData.businessUnit,
                "origBusinessUnit":    this.userData.businessUnit,
                "amCommCritPk":        0
            };
            this.newRow( params );
            // this.inspectionData.specificCriteriaDTOList.push( blankCriteria );
        } else if ( this.insertCriteriaObj.blankDescription ) {
            let params = {
                "amResultPk":        this.selRowData.amResult.amResultPk,
                "blankCritDesc":     this.insertCriteriaObj.blankDescription,
                "blankInstructions": ""
            };
            this.auditResultService.updateBlankResult(params).then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( !data.isSuccess) {
                    this.messageDialogBoxService.show("UPDATE_FAILED", this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.selRowData.amResult = data.amResult;
                    this.selRowData.critDesc = data.amResult.blankCritDesc;
                    this.uiDataSource.revision = data.amResult.revision;
                    this.uiDataSource.revisionDate = data.amResult.revisionDate;
                }
            });
            //
        } else if ( this.insertCriteriaObj.blankInstructions ) {
            //
            let params = {
                "amResultPk":        this.selRowData.amResult.amResultPk,
                "blankCritDesc":     "",
                "blankInstructions": this.insertCriteriaObj.blankInstructions
            };
            this.auditResultService.updateBlankResult(params).then( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( !data.isSuccess) {
                    this.messageDialogBoxService.show("UPDATE_FAILED", this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.selRowData.amResult = data.amResult;
                    this.uiDataSource.instructionText = this.insertCriteriaObj.blankInstructions;
                    this.uiDataSource.revision = data.amResult.revision;
                    this.uiDataSource.revisionDate = data.amResult.revisionDate;
                }
            });
        }
    }

    createCommonRow() {
        let params = {
            "amsn":                this.domain.auditIdentificationTabParams.amsn,
            "blankCritDesc":       "",
            "blankInstMtsn":       0,
            "blankInstructions":   "",
            "critSn":              this.insertCriteriaObj.crit.critSn,
            "critCode":            this.insertCriteriaObj.crit.critCode,
            "critCodeOrder":       this.insertCriteriaObj.crit.critCodeOrder,
            "critGroupOrder":      this.insertCriteriaObj.crit.critGroupOrder,
            "critRev":             this.insertCriteriaObj.crit.critRev,
            "critType":            "Common",
            "passFailCode":        null,
            "score":               null,
            "operationStatus":     "",
            "caRequired":          "F",
            "caNumber":            null,
            "instAttachmentGrp":   0,
            "resultAttachmentGrp": 0,
            "businessUnit":        this.userData.businessUnit,
            "origBusinessUnit":    this.insertCriteriaObj.crit.businessUnit,
            "amCommCritPk":        this.insertCriteriaObj.crit.amCommCritPk
        };
        this.newRow( params );
    }

    newRow(params) {
        this.auditResultService.addAuditResult( params ).then( data => {
            $log.info("addAuditResult: ", data);
            //TODO
            let dto = data;
            let dataGrid = getGridInstance(this.gridContainer);
            let selRowData = dataGrid.getSelectedRowsData();
            if (selRowData && selRowData[0]) {
                let index = dataGrid.getRowIndexByKey(selRowData[0]);
                if (index > -1 && index < (this.auditCriteriaGridData.length - 1) ) {
                    index++;
                    this.auditCriteriaGridData.splice(index, 0, dto);
                } else {
                    this.auditCriteriaGridData.push(dto);
                }
            } else {
                this.auditCriteriaGridData.push(dto);
            }
        });
    }

    findFormCommonCrit() {
        $log.info("findFormCommonCrit");
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm( this, "AM", false );
    }

    commonCriteriaFindFormGridClickOK(rows) {
        $log.info("commonCriteriaFindFormGridClickOK: ", rows);
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        this.insertCriteriaObj.crit = rows[0];
        this.insertCriteriaObj.commonCriteria = rows[0].critCode;
    }

    // memoTextFindFormGridClickOK(data) {
    //     angular.element("#memoTextQuery").modal("hide");

    //     if (this.uiDataSource.auditorsRemarks) {
    //         this.uiDataSource.auditorsRemarks = data + "\n" + this.uiDataSource.auditorsRemarks;
    //     } else {
    //         this.uiDataSource.auditorsRemarks = data;
    //     }
    //     this.recChanged();
    // }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateAmType(scope) {
        let self = scope;

        //set auditType record to edited
        self.amTypeDomain.recordEdited = true;
        self.amTypeDomain.saveDataDisable = false;
    }
    getClonedAmRecordScheduleDate(scheduledDate) {
        if (this.auditCriteriaAndDetails.amType.freqType == 'D') {
            scheduledDate.setDate(scheduledDate.getDate() +
                this.auditCriteriaAndDetails.amType.freqNumber);
        } else if (this.auditCriteriaAndDetails.amType.freqType == 'W') {
            scheduledDate.setDate(scheduledDate.getDate() +
                (this.auditCriteriaAndDetails.amType.freqNumber * 7));
        } else if (this.auditCriteriaAndDetails.amType.freqType == 'M') {
            scheduledDate.setMonth(scheduledDate.getMonth() +
                this.auditCriteriaAndDetails.amType.freqNumber);
        } else if (this.auditCriteriaAndDetails.amType.freqType == 'Y') {
            scheduledDate.setFullYear(scheduledDate.getFullYear() +
                this.auditCriteriaAndDetails.amType.freqNumber);
        }
        return scheduledDate;
    }
}

export default AuditResultController;
