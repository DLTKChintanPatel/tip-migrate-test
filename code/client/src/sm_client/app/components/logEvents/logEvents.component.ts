// LINT_TAG 1803BB73AA89171248F738F248089D251924917662FFB4172319F1311E3561C
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "../../common/dataservice/dataService";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { LogEventsDomain } from "./logEvents.domain";
import { LogEventsService } from "./logEvents.service";

@Component({
    selector: 'log-events',
    templateUrl: './logEvents.html'
})

export class LogEvents extends BaseComponentController implements OnInit, OnDestroy {

    logEventsService: LogEventsService;
    dataService: DataService;
    vari: any[];
    domain: LogEventsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(logEventsService: LogEventsService,
        dataService: DataService,
        logEventsDoamin: LogEventsDomain,
        messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService
    ) {
        super("logEvents", dataService, uiRouter, logEventsDoamin, tipSharedService);
        this.logEventsService = logEventsService;
        
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    /*
    constructor(logEventsService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain) {
        super('logEvents', dataService, $state, $q, $scope, logeventsdomain);
        this.domain = logeventsdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.logEventsService = logEventsService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$compile = $compile;
        this.domain.allAttachmentBarSettings = [];
        this.intervalControlListGridContainer = this.enums.HEADER_INTERVAL_CONTROL_LIST_GRID_CONTAINER;
        this.intervalControlListGridGenericName = this.enums.HEADER_INTERVAL_CONTROL_LIST_GRID_GENERIC_NAME;
        this.intervalControlListGridData = [];
        this.intervalControlListGridResults = [];
        this.intervalControlListGridConfig = this.getIntervalControlListGridConfig();
        this.intervalControlFilter = null;
        this.intervalControlSortOptions = null;
        this.intervalControlFirstLoad = true;
        this.eventTypeListGridContainer = this.enums.EVENT_TYPE_LIST_GRID_CONTAINER;
        this.eventTypeListGridGenericName = this.enums.EVENT_TYPE_LIST_GRID_GENERIC_NAME;
        this.eventTypeListGridData = [];
        this.eventTypeListGridResults = [];
        this.eventTypeListGridConfig = this.getEventTypeListGridConfig();
        this.eventTypeFilter = null;
        this.eventTypeSortOptions = null;
        this.eventTypeFirstLoad = true;
        this.eventTypeOkDisabled = true;
        this.updateIntervalControlMapSource();
        this.updateEventTypeMapSource();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let menuAccess = this.getMenuAccess('SNfrmSnLogEvents');
        this.domain.accessType = menuAccess.accessType;
        if (menuAccess.accessType != 'N') {
            this.domain.viewOnly = menuAccess.accessType != 'E';
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.viewOnly = true;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.$state.go('error', { "data": this.warningMessage });
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', (event, arg) => {
            this.vari = this.dataService.returnLanguage();
        });
        $scope.$on('UPDATE_HEADER', (event, args) => {
            this.updateHeader();
        });
        $scope.$on('OPEN_VIEW_EVENT', (event, arg) => {
            this.openViewLogEvent(arg);
        });
        $scope.$on('REQUEST_RELOAD_EVENT_HISTORY', (event, arg) => {
            this.loadLogEventSummaries();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationController tip:logout");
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

        $('#eventTypeModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#eventTypeModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#eventTypeModal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#eventTypeModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    */

    /*
    loadLogEventSummaries() {
        let snLogEventSummaryPk = this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.snLogEventSummaryPk : null;
        let params = {
            "partNumber": this.domain.queryData.partNumber,
            "serialNumber": this.domain.queryData.serialNumber,
            "workOrder": this.domain.queryData.workOrder,
            "eventType": this.domain.queryData.eventType,
            "segment": this.domain.queryData.segment,
            "segmentResult": this.domain.queryData.segmentResult,
            "rStatus": this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getLogEventSummaryList(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.summaryList;
                this.domain.currentSelectedRecord = this.domain.originalGridData ? this.domain.originalGridData.find(record => record.snLogEventSummaryPk == snLogEventSummaryPk) : null;
                this.domain.currentRecordIndex = this.domain.currentGridResults ? this.domain.currentGridResults.findIndex(record => record.snLogEventSummaryPk == snLogEventSummaryPk) : null;
                this.updateHeader();
                this.segmentScope.$broadcast('RECORD_CHANGED');
            }
        });
    }

    isViewOnlyUIConfig() {
        return this.domain.accessType != 'E';
    }

    manageAccess(record) {
        if (record) {
            this.recordViewOnly = this.domain.viewOnly || record.RStatus == 'I' || record.businessUnit != this.userData.businessUnit;
        } else {
            this.recordViewOnly = true;
        }
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record) {
        let params = {
            "isNew": this.domain.newRecord,
            "event": record,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.saveUpdateEvent(params)
            .then(data => {
                $log.info('logEvents: ', data);
                if (data.data.message) {
                    if (data.data.message == "DUPLICATE") {
                        this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                $('#logEvents').focus();
                            }, 100);
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(data.data.event);
                        this.domain.currentGridResults.push(data.data.event);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index >= 0) {
                            this.domain.originalGridData[index] = data.data.event;
                        }
                        if (this.domain.currentRecordIndex >= 0) {
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.data.event;
                        }
                    }
                    this.domain.currentSelectedRecord = data.data.event;
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            });
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment(false);
            }
        });
    }

    deleteSegment(reactivate = false) {
        let params = {
            "isNew": false,
            "event": this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.event.RStatus = reactivate ? "A" : "I";

        this.dataService.saveUpdateEvent(params)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index >= 0) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    if (this.domain.currentRecordIndex >= 0) {
                        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    }
                    if (this.domain.currentGridResults.length > 0) {
                        if (this.domain.currentRecordIndex > 0) {
                            this.domain.currentRecordIndex--;
                        }
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            });
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].LOG_EVENTS);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment(true);
            }
        });
    }

    addLogEvent() {
        let params = {
            "eventType": null,
            "description": null,
            "rStatus": 'A',
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getEventList(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.eventTypeListGridData = data.data.eventList;
                this.eventTypeOkDisabled = true;
                this.eventTypeFirstLoad = true;
                getGridInstance(this.eventTypeListGridContainer).selectRows([], false);
                this.updateEventTypeMapSource();
                angular.element('#eventTypeModal').modal('show');
            }
        });
    }

    selectEventType() {
        let rows = getGridInstance(this.eventTypeListGridContainer).getSelectedRowKeys();
        if (rows && rows.length > 0) {
            this.segmentScope.$broadcast('OPEN_NEW_LOG_EVENT', {
                "event": rows[0]
            });
        }
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
        this.updateHeader();
    }

    updateHeader() {
        this.loadIntervalControl();
    }

    updateIntervalControlMapSource() {
        this.intervalControlMapSource = new DevExpress.data.DataSource({
            "store": this.intervalControlListGridData.slice(),
            "paginate": false
        });
    }

    updateEventTypeMapSource() {
        this.eventTypeMapSource = new DevExpress.data.DataSource({
            "store": this.eventTypeListGridData.slice(),
            "paginate": false
        });
    }

    getIntervalControlListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'controlType',
                "dataType": 'string',
                "caption": lang.CONTROL_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'interval',
                "dataType": 'number',
                "caption": lang.INTERVAL
            },
            {
                "alignment": 'center',
                "dataField": 'warnAt',
                "dataType": 'number',
                "caption": lang.WARN_AT
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimited',
                "dataType": 'boolean',
                "caption": lang.LIFE_LIMITED,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.lifeLimited == 'T' || data.lifeLimited == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimit',
                "dataType": 'number',
                "caption": lang.LIFE_LIMIT,
                "cellTemplate": (container, options) => {
                    container.append(`${options.data.lifeLimit || options.data.lifeLimit == 0 ? options.data.lifeLimit : ''}`);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitWarnAt',
                "dataType": 'number',
                "caption": lang.LIFE_LIMIT_WARN_AT,
                "cellTemplate": (container, options) => {
                    container.append(`${options.data.lifeLimitWarnAt || options.data.lifeLimitWarnAt == 0 ? options.data.lifeLimitWarnAt : ''}`);
                }
            },
        ];
        return columns;
    }

    getEventTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType": 'string',
                "caption": lang.EVENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "dataType": 'string',
                "caption": lang.DESCRIPTION
            },
        ];
        return columns;
    }

    getIntervalControlListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getIntervalControlListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 200;
        if (gridConfig.columnChooser) {
            gridConfig.columnChooser.enabled = false;
        }
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (self.intervalControlListGridData.length > 0) {
                if (self.intervalControlFirstLoad) {
                    self.intervalControlFirstLoad = false;
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0) {
                        e.component.selectRowsByIndexes(0);
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.intervalControlFilter, newFilter, self.intervalControlSortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.intervalControlFilter = newFilter;
                    self.intervalControlSortOptions = newSortOptions;
                    self.intervalControlMapSource.filter(self.filter ? self.filter : null);
                    self.intervalControlMapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.intervalControlMapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.intervalControlListGridResults = items;
                    });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.intervalControlListGridContainer, self.intervalControlListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.intervalControlListGridContainer, self.intervalControlListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getEventTypeListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getEventTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.eventTypeListGridData.length > 0) {
                if (self.eventTypeFirstLoad) {
                    self.eventTypeFirstLoad = false;
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0) {
                        e.component.selectRowsByIndexes(0);
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.eventTypeFilter, newFilter, self.eventTypeSortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.eventTypeFilter = newFilter;
                    self.eventTypeSortOptions = newSortOptions;
                    self.eventTypeMapSource.filter(self.filter ? self.filter : null);
                    self.eventTypeMapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.eventTypeMapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.eventTypeListGridResults = items;
                    });
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            self.eventTypeOkDisabled = e.selectedRowsData.length == 0;
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.eventTypeListGridContainer, self.eventTypeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.eventTypeListGridContainer, self.eventTypeListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    loadIntervalControl() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partNumber && this.domain.currentSelectedRecord.businessUnit) {
            let params = {
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "partNumber": this.domain.currentSelectedRecord.partNumber
            };
            this.dataService.getIntervalControl(params).then(result => result.data).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.intervalControlList.forEach(intervalControl => {
                        intervalControl.lifeLimited = intervalControl.lifeLimited == 'T';
                    });
                    this.intervalControlListGridData.splice(0, this.intervalControlListGridData.length, ...data.intervalControlList);
                    this.updateIntervalControlMapSource();
                    this.intervalControlFirstLoad = true;
                }
            });
        } else {
            this.intervalControlListGridData.splice(0, this.intervalControlListGridData.length);
            this.updateIntervalControlMapSource();
            this.intervalControlFirstLoad = true;
        }
    }

    allowAddLogEvent() {
        return !this.domain.viewOnly;
    }

    allowPrev() {
        return (this.domain.currentGridResults && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.currentGridResults && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.logevents.logeventslist');
    }

    navToQueryTab() {
        this.$state.go('app.logevents.logeventsquery');
    }

    navToFormViewTab() {
        this.$state.go('app.logevents.logeventsformview');
    }

    openViewLogEvent(logEvent) {
        let params = {
            "eventType": logEvent.eventType,
            "revision": logEvent.eventRevision,
            "businessUnit": logEvent.eventBusinessUnit
        };
        this.dataService.getEventAuditAtRevision(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.eventAudit) {
                this.segmentScope.$broadcast('OPEN_VIEW_LOG_EVENT', {
                    "logEvent": logEvent,
                    "event": data.eventAudit
                });
            }
        });
    }
    */
}


