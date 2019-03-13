// LINT_TAG A58E32B8942ABAF624C3F7ED8034676096AD90D43F98681BC11AA861310F964F
'use strict';
import $log from 'hlog';
import AuditObjectiveCommentsController from '../auditObjectiveComments.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class AuditObjectiveCommentsListController extends AuditObjectiveCommentsController {
    constructor(auditObjectiveCommentsListService, dataService, $state, auditobjectivecommentsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditObjectiveCommentsList', dataService, auditobjectivecommentsdomain, auditObjectiveCommentsListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.aocListGridContainer = 'aocListGridContainer';
        this.dataService = dataService;
        this.auditObjectiveCommentsListService = auditObjectiveCommentsListService;

        this.aocListGridConfig = this.getGridConfig();

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.aocListGridData,
            paginate: false
        });
        this.gridcanedit = false;

        var self = this

        $scope.$on('AOC_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

    }

    getGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.auditObjectiveCommentsListService.getAOCListGridColumns(this.vari[0]);
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(self.aocListGridContainer);
            let filter = dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (filter) {
                self.domain.currentAOCRecord = {}
            }
            if (!self.isEmpty(self.domain.currentAOCRecord)) {
                self.changeSelectedRow();
            } else {
                e.component.selectRowsByIndexes(0);
                self.domain.setCurrentAOC(e.component.getSelectedRowsData()[0], self.userData.businessUnit)
            }
            self.mapSource.filter(filter ? filter : null);
            self.mapSource.sort(sortOptions ? sortOptions : null);
            self.domain.aocMapList = self.mapSource.store()._array;
            // dataGrid.filter(filter);
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self.domain.aocMapList = items;
                    });
            }

        }
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.setCurrentAOC(e.selectedRowsData[0], self.userData.businessUnit);
            self.changeSelectedRow();
        }
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.changeState();
            }
        }
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.aocListGridContainer);
        dataGrid.selectRows(this.domain.currentAOCRecord, false);
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key)) {
                return false;
            }
        }
        return true;
    }

    runQuery() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.description = this.domain.descQuery;
        params.rStatus = this.domain.activeQuery ? 'A' : 'I';
        
        this.auditObjectiveCommentsListService.getObjectiveComments(params).then( data => {
            $log.info("getObjectiveComments results: ", data);
            if(data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.aocListGridData = data.objectiveComments;
                if(data.maxExceeded) {
                    let warningMessage = this.vari[0].RESULT_EXCEEDED_MAX_RECORD_COUNT;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

}

export default AuditObjectiveCommentsListController;
