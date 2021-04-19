// LINT_TAG 8D1AA7536001D823BB6EFB7D8CBB9B9B376FE207D68E98E186C2AC5F3F23A586
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { forEach } from 'lodash';

class ReceivingInspectionListController extends ReceivingInspectionController {
    constructor(receivingInspectionListService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, notificationService) {
        super("receivingInspectionList", receivingInspectionListService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, true, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.receivingInspectionListService = receivingInspectionListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.receivingInspectionGridContainer = this.enums.RECEIVING_INSPECTION_LIST_GRID_CONTAINER;
        this.receivingInspectionGenericName = this.enums.RECEIVING_INSPECTION_LIST_GENERIC_NAME;

        this.riAssigneeGridContainer = this.enums.RECEIVING_INSPECTION_LIST_ASSIGN_CONTAINER;

        this.savedQuery = null;

        let self = this;

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
            self.initializeRiIdentificationFields();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.receivingInspectionListData ? this.domain.receivingInspectionListData.slice() : [],
            "paginate": false
        });
        this.receivingInspectionGridConfig = this.getListGridConfig(this);

        this.autoLoad = (this.domain.receivingInspectionListData.length > 0 || this.passedQuery ) ? false : true;
        this.addCol = {};
        this.addCol.showTrace = { "val": false, "display": "SHOW_TRACE" };
        this.queryArg = {
            "queryType":    'RI',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.handleQuery,
            "autoLoad":     this.autoLoad,
            "ctx":          this,
            "addCol":       this.addCol
        };

        if (this.passedQuery) {
            this.handleQuery(angular.copy(this.passedQuery));
        }

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('ADD_SI_RECORD', (event, arg) => {
            $log.info('SI record added');
            // if (this.domain.queryCheckBoxData.waitingSourceInspection) {
            this.addListItem(arg);
            // }
        });

        this.domain.firstRILoad = true;
    }

    checkEscape(e) {
        $log.info("checkEscape: ", e);
        if (e.key === "Escape" || e.key === "Esc") {
            this.assignClickCancel();
            e.stopPropagation();
            e.preventDefault();
        }
    }

    cleanup(eventType, event) {
        $log.info("Component CleanUp");
        switch (eventType) {
            case "tip:download":
                break;
            case "stateChange":
                {
                    super.cleanup();
                    let goingTo = super.getGoingToState();
                    $log.info( "goingtostate=", goingTo );
                    if (this.assigneeChanged && this.shouldPreventStateChange) {
                        event.preventDefault();
                        this.messageDialogBoxService.show("WARNING_ABOUT_TO_DISCARD_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.shouldPreventStateChange = false;
                                this.$state.go(goingTo);
                            }
                        });
                    }
                    //doLogout = false;
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            default:
                break;
        }
        return true;
    }

    addListItem (item) {
        // if (this.domain.receivingInspectionListData) {
        //     this.domain.receivingInspectionListData.splice(0, 0, item);
        // } else {
        //     this.domain.receivingInspectionListData = [ item ];
        // }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.receivingInspectionListData,
            "paginate": false
        });
        this.domain.currentSelectedRI = item;
        getGridInstance(this.receivingInspectionGridContainer).refresh();
        this.timeout(() => {
            this.domain.currentRIIndex = this.domain.currentReceivingInspectionGridResults.indexOf(this.domain.currentSelectedRI);
            this.changeSelectedRow();
            this.initializeRiIdentificationFields();
        }, 0);
    }

    refreshList() {
        if (this.savedQuery) {
            this.loadRIListGrid(this.savedQuery);
        }
    }

    handleQuery (params, qsource) {
        if (!params) {
            return;
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        // 868 is the inspection status, 862 is inspection origin, the checkboxes cover both
        if (params.conditions && (params.conditions.includes(':868,') || params.conditions.includes(':862,'))) {
            this.domain.queryCheckBoxData.waitingInspection = false;
            this.domain.queryCheckBoxData.startedInspection = false;
            this.domain.queryCheckBoxData.completedInspection = false;
            this.domain.queryCheckBoxData.waitingSourceInspection = false;
            this.domain.queryCheckBoxData.startedSourceInspection = false;
            this.domain.queryCheckBoxData.completedSourceInspection = false;
        } else {
            params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
            params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
            params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
            params.waitingSourceInspection = this.domain.queryCheckBoxData.waitingSourceInspection;
            params.startedSourceInspection = this.domain.queryCheckBoxData.startedSourceInspection;
            params.completedSourceInspection = this.domain.queryCheckBoxData.completedSourceInspection;
        }
        if (this.passedQuery) {
            params.waitingInspection = false;
            params.startedInspection = false;
            params.completedInspection = false;
            params.waitingSourceInspection = false;
            params.startedSourceInspection = false;
            params.completedSourceInspection = false;
            this.passedQuery = null;
        }
        if ( this.domain.queryCheckBoxData.skippable ) {
            params.skippable = "T";
        } else if ( this.domain.queryCheckBoxData.skippable === false) {
            params.skippable = "F";
        }
        this.savedQuery = angular.copy(params);
        this.loadRIListGrid(params);
    }

    loadRIListGrid(params) {
        let self = this;
        $log.info(`queryRIList start: ${new Date().getTime() - this.domain.startMs}`);
        this.receivingInspectionListService.queryRIList(params).then( data => {
            $log.info(`queryRIList received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info("queryRIList result: ", data);
            if ( data.message && data.messageType != "INFO") {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (this.passedQuery) {
                    this.passedQuery = null;
                }
                self.domain.clear();
                self.domain.receivingInspectionListData = data.riRecords;
                self.mapSource = new DevExpress.data.DataSource({
                    "store":    self.domain.receivingInspectionListData,
                    "paginate": false
                });
                self.domain.currentReceivingInspectionGridResults = self.mapSource.store()._array.slice();
                self.filter = null;
                self.sortOptions = null;
                self.clearGridSelection();
                if ( self.domain.receivingInspectionListData && self.domain.receivingInspectionListData.length > 0 ) {
                    self.buildAdditionalGridColumns();
                    self.domain.currentSelectedRI = self.domain.receivingInspectionListData[0];
                    self.domain.currentRIIndex = 0;
                    self.changeSelectedRow();
                    self.initializeRiIdentificationFields();
                }
            }
        });
    }

    assignAll() {
        $log.info("assignAll");
        let dataGrid = getGridInstance(this.riAssigneeGridContainer);
        let selected = dataGrid.getSelectedRowsData();
        for (let i = 0; i < selected.length; i++) {
            let orig = selected[i].whoResp;
            selected[i].whoResp = this.assignee;
            if (orig != this.assignee) {
                this.assigneeChanged = true;
            }
        }
        dataGrid.refresh();
    }

    assignClickOk() {
        $log.info("assignClickOK");
        let dataGrid = getGridInstance(this.riAssigneeGridContainer);
        dataGrid.saveEditData().then( () => {
            let changed = [];
            this.riAssigneeListData.forEach( (rec) => {
                let orig = this.domain.receivingInspectionListData.find( (item) => {
                    return item.riRecordPk == rec.riRecordPk;
                });
                if (!angular.equals(rec, orig)) {
                    changed.push(rec);
                }
            });
            if (changed.length) {
                let params = {};
                params.riRecordDtoList = changed;
                params.businessUnit = this.userData.businessUnit;
                params.loginid = this.userData.loginId;
                this.dataService.massReassignRi(params).then( result => {
                    $log.info("massReassignRi Result: ", result);
                    let data = result.data;
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let recList = data.riRecordList;
                        if (recList && recList.length) {
                            recList.forEach( (rec) => {
                                let orig = this.domain.receivingInspectionListData.find( (item) => {
                                    return item.riRecordPk == rec.riRecordPk;
                                });
                                if (orig) {
                                    orig.whoModified = rec.whoModified;
                                    orig.whoResp = rec.whoResp;
                                }
                            });
                        }
                        let dg = getGridInstance(this.receivingInspectionGridContainer);
                        dg.refresh();
                        angular.element('#massReassign').modal('hide');
                        this.assigneeChanged = false;
                    }
                });
            } else {
                angular.element('#massReassign').modal('hide');
                this.assigneeChanged = false;
            }
        });
    }

    assignClickCancel() {
        $log.info("assignClickCancel");
        angular.element('#massReassign').modal('show');
        if (this.assigneeChanged) {
            this.messageDialogBoxService.show("WARNING_ABOUT_TO_DISCARD_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then( response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    angular.element('#massReassign').modal('hide');
                    this.riAssigneeListData = [];
                    this.assignee = null;
                    this.assigneeChanged = false;
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    angular.element('#massReassign').modal('show');
                } else {
                    this.assignClickCancel();
                }
            });
            this.timeout(()=> {
                angular.element('#massReassign').modal('show');
            }, 0);
        } else {
            angular.element('#massReassign').modal('hide');
        }
    }

    openAssignTo() {
        openReassignModal(null, this, "RI_ASSIGN", false);
    }

    approvalGroupFindFormGridClickOK(row) {
        $log.info("approvalGroupFindFormGridClickOK: ", row);
        if (row.apprGrp) {
            this.assignee = row.apprGrp;
        } else if (row.loginid) {
            this.assignee = row.loginid;
        } else {
            this.assignee = row.loginId;
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.receivingInspectionGridContainer);

        if (dataGrid) {
            if (this.domain.allSelectedListRows && this.domain.allSelectedListRows.length > 1) {
                dataGrid.selectRows(this.domain.allSelectedListRows, false);
            } else {
                dataGrid.selectRows([ this.domain.currentSelectedRI ], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRIIndex);
        }
    }

    buildAdditionalGridColumns(self) {
        if (!self) {
            self = this;
        }

        let dataGrid = getGridInstance(self.receivingInspectionGridContainer);

        let addon;
        if (self.domain.receivingInspectionListData && self.domain.receivingInspectionListData[0] && self.domain.receivingInspectionListData[0].additionalFields) {
            addon = self.domain.receivingInspectionListData[0].additionalFields;
        }

        if (!addon) {
            return;
            // addon = [];
        }

        let columns = self.receivingInspectionListService.getListGridColumns(self.vari[0]);
        let state = dataGrid.state();

        // dataGrid.beginUpdate();

        for (let i = 0; i < addon.length; i++) {
            if (addon[i].displayName == 'RI_TRANSACT_SN') {
                continue;
            }
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            let display = self.getVariMessage(addon[i].displayName);
            let type = "string";
            if (addon[i].name.includes("DATE")) {
                type = "datetime";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }
            let column = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "dataType":  type,
                "caption":   display
            };
            columns.push(column);
        }

        dataGrid.option("columns", columns);

        dataGrid.state(state);

        for (let i = 0; i < addon.length; i++) {
            if (addon[i].displayName == 'RI_TRANSACT_SN') {
                continue;
            }
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";

            let colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
            }
        }
        // dataGrid.endUpdate();
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.receivingInspectionListService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e, true);

            if (self.domain.receivingInspectionListData && self.domain.receivingInspectionListData.length > 0) {
                if (self.domain.firstRILoad) {
                    self.domain.firstRILoad = false;

                    self.domain.currentReceivingInspectionGridResults = self.mapSource.store()._array.slice();

                    if (this.$state.previousState.name.includes("app.dashboard") && self.domain.receivingInspectionListData.length == 1) {
                        self.domain.currentSelectedRI = self.domain.receivingInspectionListData[0];
                        self.domain.modifiedRiIdentRec = {};
                        self.$state.go('app.receivinginspection.receivinginspectionidentification');
                    }

                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0 && (self.domain.currentSelectedRI == null || Object.keys(self.domain.currentSelectedRI).length === 0)) {
                        e.component.selectRowsByIndexes(0);
                        let receivingInspectionRowData = e.component.getSelectedRowsData(0)[0];
                        if (receivingInspectionRowData) {
                            self.domain.currentSelectedRI = receivingInspectionRowData;
                            self.domain.currentRIIndex = 0;
                        }
                    } else {
                        self.domain.currentRIIndex = self.domain.currentReceivingInspectionGridResults.indexOf(self.domain.currentSelectedRI);
                    }
                    self.changeSelectedRow();
                    self.initializeRiIdentificationFields();
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.currentReceivingInspectionGridResults = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.currentReceivingInspectionGridResults = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.receivingInspectionGridContainer, self.receivingInspectionGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.receivingInspectionGridContainer, self.receivingInspectionGenericName, self.gridConfigList, self.vari[0]);
            let mr = {
                "location": "before",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": function () {
                        self.refreshList();
                    },
                },
                "style": "padding-bottom: 6px"
            };
            e.toolbarOptions.items.unshift(mr);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.doubleClicked = false;
                if (gridDoubleClick(e)) {
                    self.doubleClicked = true;
                    self.domain.modifiedRiIdentRec = {};
                    self.$state.go('app.receivinginspection.receivinginspectionidentification');
                } else {
                    self.domain.currentSelectedRI = e.data;
                    self.domain.currentRIIndex = self.domain.currentReceivingInspectionGridResults.indexOf(self.domain.currentSelectedRI);
                    self.changeSelectedRow();
                    self.timeout(() => {
                        if (!self.doubleClicked) {
                            self.initializeRiIdentificationFields();
                        }
                    }, 350);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.allSelectedListRows = e.selectedRowsData;
                self.domain.currentSelectedRI = e.selectedRowsData[0];
                self.domain.currentRIIndex = self.domain.currentReceivingInspectionGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

        return gridConfig;
    }

    getAssigneeGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.receivingInspectionListService.getAssignGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.editing = {
            "allowUpdating":         true,
            "allowDeleting":         false,
            "allowAdding":           false,
            "mode":                  'cell',
            "selectTextOnEditStart": true,
            "startEditAction":       'click'
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.stateStoring = false;
        gridConfig.height = 600;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedAssigneeRows = e.selectedRowsData;
        };
        gridConfig.onRowUpdated = () => {
            self.assigneeChanged = true;
        };

        return gridConfig;
    }

    initializeRiIdentificationFields() {
        if (this.domain && this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn) {
            let params = {
                "risn":         this.domain.currentSelectedRI.risn,
                "businessUnit": this.userData.businessUnit
            };
            this.receivingInspectionListService.getRIIdent(params).then(data => {
                $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.formatDate(data.riRecord);
                    this.domain.riIdentRec = data;
                    if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                        this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                    }
                    this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                }
            });
        }
        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.getInspStatus() == 'W';
    }

    formatDate(riRecord) {
        riRecord.dateInsp = riRecord.dateInsp ? new Date(riRecord.dateInsp) : null;
        riRecord.dateCreated = riRecord.dateCreated ? new Date(riRecord.dateCreated) : null;
    }

    openReassignModal() {
        this.riAssigneeListData = [];
        this.shouldPreventStateChange = true;
        this.assigneeChanged = false;
        this.assignee = null;
        let dataGrid = getGridInstance(this.receivingInspectionGridContainer);
        let data = dataGrid.getSelectedRowsData();
        for (let i = 0; i < data.length; i++) {
            this.riAssigneeListData.push(angular.copy(data[i]));
        }
        if (this.riAssigneeListData.length) {
            this.riAssigneeGridConfig = this.getAssigneeGridConfig(this);
            angular.element('#massReassign').modal('show');
        } else {
            this.messageDialogBoxService.show("SELECT_A_RECORD", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    canReProcessForAutomation() {
        return (this.userData.businessUnitObj && !this.domain.isScreenReadOnly && this.domain.riPwAdmin && this.domain.riPwAdmin.allowReprocessAutomation == 'T' && (this.userData.businessUnitObj.autoProcessRiSkipClose == 'T' || this.userData.businessUnitObj.autoProcessRiCertClose == 'T' || this.userData.businessUnitObj.autoProcessRiSrcClose == 'T'));
    }

    canMassReassign() {
        return (this.domain.riPwAdmin && this.domain.riPwAdmin.allowMassUpdateRi == 'T' && !this.domain.isScreenReadOnly);
    }

    reprocessForAutomation() {
        let dataGrid = getGridInstance(this.receivingInspectionGridContainer);
        if (dataGrid) {
            let receiverList = [];
            let selectedRows = dataGrid.getSelectedRowKeys();
            if (selectedRows && selectedRows.length > 0) {
                for (let i = 0;i < selectedRows.length ; i++) {
                    receiverList.push(selectedRows[i].receiverNum);
                }
            }
            let params = {
                "inspectionList": receiverList,
                "businessUnit":   this.userData.businessUnit
            };
            this.receivingInspectionListService.reProcessForAutomation(params).then(data => {
                $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.automatedReceivers || data.notAutomatedReceiver) {
                    let message = "";
                    let automatedReceivers = data.automatedReceivers;
                    if (!this.objectIsEmpty(automatedReceivers)) {
                        message = message + this.vari[0].FOLLOWING_RECEIVER_AUTOMATED + "\n";
                        for (let receiverNum in automatedReceivers) {
                            if (automatedReceivers[receiverNum] == "SKIP_LOT") {
                                let tempMsg = receiverNum + ": " + this.vari[0].RECEIVER_AUTOMATED_USING_SKIP_LOT + "\n";
                                message += tempMsg;
                            } else if (automatedReceivers[receiverNum] == "CERTIFIED_SUP_PART") {
                                let tempMsg = receiverNum + ": " + this.vari[0].RECEIVER_AUTOMATED_USING_CERTIFIED_SUP_PART + "\n";
                                message += tempMsg;
                            } else {
                                let tempMsg = receiverNum + ": " + this.vari[0].RECEIVER_AUTOMATED_USING_MATCHING_SOURCE_INSPECTION.replace( "%2%", automatedReceivers[receiverNum] ) + "\n";
                                message += tempMsg;
                            }
                        }
                        message += "\n";
                    }

                    let notAutomatedReceiver = data.notAutomatedReceiver;
                    if (!this.objectIsEmpty(notAutomatedReceiver)) {
                        message = message + this.vari[0].FOLLOWING_RECEIVER_DID_NOT_AUTOMATE + "\n";
                        for (let receiverNum in notAutomatedReceiver) {
                            let tempMsg = receiverNum + ": " + this.getAutomationValidationError(notAutomatedReceiver[receiverNum]) + "\n";
                            message += tempMsg;
                        }
                    }

                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK && !this.objectIsEmpty(automatedReceivers)) {
                            //Change the status in the List or requery
                            this.loadRIListGrid(this.savedQuery);
                        }
                    });
                } else {
                    //Change the status in the List or requery
                    this.loadRIListGrid(this.savedQuery);
                }
            });
        }
    }

    getAutomationValidationError(message) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            let messageToReturn = null;
            if (this.vari[0][message]) {
                messageToReturn = this.vari[0][message];
            } else {
                messageToReturn = message;
            }
            return messageToReturn;
        } else {
            this.validData = true;
            this.domain.savedDataConfirmMsgs = [];
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    self.validData = false;
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = key;
                    if (str) {
                        if (self.vari[0][dkey]) {
                            errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                        } else {
                            errorMsg += (str.replace("%1%", dkey.split(', ').map(part => self.vari[0][part]).join(', ')) + '\n');
                        }
                    } else {
                        errorMsg += `${ekey}\n`.replace("%1%", self.vari[0][dkey]);
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                return errorMsg;
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs && this.domain.savedDataConfirmMsgs.length > 0) {
                    let key = this.domain.savedDataConfirmMsgs[0][0];
                    let ekey = this.domain.savedDataConfirmMsgs[0][1];
                    let dkey = key;
                    let messageToReplace = this.generateMessageUsingMultipleKeys(dkey);
                    let createWarningMessage;
                    if (this.vari[0][ekey]) {
                        createWarningMessage = this.vari[0][ekey];
                    } else {
                        createWarningMessage = ekey ? ekey : 'undefined';
                    }
                    createWarningMessage = createWarningMessage.replace("%1%", messageToReplace);
                    return createWarningMessage;
                }
            }
        }
    }

    clearGridSelection() {
        this.domain.currentRIIndex = -1;
        this.domain.currentSelectedRI = null;
        this.domain.allSelectedListRows = [];
        let dataGrid = getGridInstance(this.receivingInspectionGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRIIndex = this.domain.currentReceivingInspectionGridResults.indexOf(this.domain.currentSelectedRI);
        if (this.domain.currentRIIndex == -1) {
            if (this.domain.currentReceivingInspectionGridResults.length > 0) {
                this.domain.currentRIIndex = 0;
                this.domain.currentSelectedRI = this.domain.currentReceivingInspectionGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
        this.initializeRiIdentificationFields();
    }
}

export default ReceivingInspectionListController;
