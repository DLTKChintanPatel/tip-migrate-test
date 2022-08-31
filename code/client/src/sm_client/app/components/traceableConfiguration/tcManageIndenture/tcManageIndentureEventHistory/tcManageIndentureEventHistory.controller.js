// LINT_TAG ABF5D89B9DE7477E8B4FE69750B3A4B843375A9A29E916E11EB0C2F563666317
'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, getAllSortOptions } from '../../../grid/grid.controller';

class TcManageIndentureEventHistoryController extends TcManageIndentureController {
    constructor (tcManageIndentureEventHistoryService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super(tcManageIndentureEventHistoryService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService);

        this.tcManageIndentureEventHistoryService = tcManageIndentureEventHistoryService;
        this.traceableconfigurationdomain = traceableconfigurationdomain;
        this.scope = $scope;
        this.$state = $state;
        this.eventTypeListGridContainer = this.enums.TC_EVENT_TYPE_LIST_GRID_CONTAINER;
        this.eventTypeListGridGenericName = this.enums.TC_EVENT_TYPE_LIST_GRID_GENERIC_NAME;
        this.eventTypeListGridData = [];
        this.eventTypeListGridResults = [];
        this.eventTypeListGridConfig = this.getEventTypeListGridConfig();
        this.eventTypeFilter = null;
        this.eventTypeSortOptions = null;
        this.eventTypeFirstLoad = true;
        this.eventTypeOkDisabled = true;
        this.updateEventTypeMapSource();
        this.showGrid = false;
        $scope.$on( 'tcManageIndentureRowChange', () => {
            this.reloadGrid();
        });
        $scope.$on('REQUEST_RELOAD_EVENT_HISTORY', () => {
            this.scope.$broadcast('RELOAD_EVENT_HISTORY');
        });
        $scope.$on('OPEN_VIEW_EVENT', (event, arg) => {
            this.openViewLogEvent(arg);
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
        this.timeout(() => {
            this.reloadGrid();
        }, 0);
    }

    reloadGrid () {
        if (this.traceableconfigurationdomain.manageIndenturedSelectedRow.partNumber &&
                this.traceableconfigurationdomain.manageIndenturedSelectedRow.serialNumber &&
                this.traceableconfigurationdomain.manageIndenturedSelectedRow.businessUnit) {
            this.selectedRow = this.convertRow(this.traceableconfigurationdomain.manageIndenturedSelectedRow);
            this.showGrid = true;
            this.scope.$broadcast('RECORD_CHANGED', this.selectedRow);
        } else {
            this.selectedRow = {
                "partNumber":   null,
                "serialNumber": null,
                "businessUnit": null
            };
            this.showGrid = false;
        }
    }

    convertRow (row) {
        return {
            "partNumber":   row.partNumber,
            "serialNumber": row.serialNumber,
            "businessUnit": row.businessUnit
        };
    }

    updateEventTypeMapSource () {
        this.eventTypeMapSource = new DevExpress.data.DataSource({
            "store":    this.eventTypeListGridData.slice(),
            "paginate": false
        });
    }

    openViewLogEvent (logEvent) {
        let params = {
            "eventType":    logEvent.eventType,
            "revision":     logEvent.eventRevision,
            "businessUnit": logEvent.eventBusinessUnit
        };
        this.dataService.getEventAuditAtRevision(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.eventAudit) {
                this.scope.$broadcast('OPEN_VIEW_LOG_EVENT', {
                    "logEvent": logEvent,
                    "event":    data.eventAudit
                });
            }
        });
    }

    addLogEvent () {
        let params = {
            "eventType":    null,
            "description":  null,
            "rStatus":      'A',
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getEventList(params).then( data => {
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

    selectEventType () {
        let rows = getGridInstance(this.eventTypeListGridContainer).getSelectedRowKeys();
        if (rows && rows.length > 0) {
            this.scope.$broadcast('OPEN_NEW_LOG_EVENT', {
                "event":        rows[0],
                "partNumber":   this.selectedRow.partNumber,
                "serialNumber": this.selectedRow.serialNumber,
                "workOrder":    this.selectedRow.workOrder
            });
        }
    }

    getEventTypeListGridColumns (lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType":  'string',
                "caption":   lang.EVENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    getEventTypeListGridConfig () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getEventTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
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
}

export default TcManageIndentureEventHistoryController;
