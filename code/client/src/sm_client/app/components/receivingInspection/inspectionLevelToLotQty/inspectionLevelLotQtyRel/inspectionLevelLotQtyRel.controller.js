// LINT_TAG 1590F5FCFC6D893FAFBFCEB24BB396879A661B0460C375C7A38AC42EF1A252CF
'use strict';
import $log from 'hlog';
import InspectionLevelToLotQtyController from '../inspectionLevelToLotQty.controller'
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, initGridStateStoring } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class InspectionLevelLotQtyRelController extends InspectionLevelToLotQtyController {
    constructor(inspectionLevelToLotQtyService, inspectionLevelLotQtyRelService, dataService, $state, inspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $compile, messageDialogBoxService, $timeout) {
        super('inspectionLevelLotQtyRel', inspectionLevelToLotQtyService, dataService, $state, inspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.inspectionLevelLotQtyRelListGridContainer = 'inspectionLevelLotQtyRelListGridContainer';
        this.dataService = dataService;
        this.isScreenReadOnly = false;
        this.$compile = $compile;
        this.scope = $scope;
        this.inspectionLevelLotQtyRelService = inspectionLevelLotQtyRelService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if($stateParams && $stateParams.accessType && $stateParams.accessType == "V"){
            this.isScreenReadOnly = true
        }
        this.originalGridData = [];
        this.inspectionLevelLotQtyRelListGridData = [];
        this.refreshMapSource();
        this.inspectionLevelLotQtyRelListGridConfig = this.getLotQtyRelCurrentGridConfig(this);
        this.gridcanupdate = !this.isScreenReadOnly;
        this.relationDataEdited = false;
        this.loadLotQtyRelList();
        var self = this;
        $scope.$on('INSPECTION_LEVEL_RECORD_CHANGED',function(event,arg){
            self.loadLotQtyRelList();
        });

    }

    loadLotQtyRelList() {
        if (this.domain.currentSelectedRecord) {
            const params = {
                inspectionLevel: this.domain.currentSelectedRecord.inspectionLevel,
                businessUnit: this.userData.businessUnit
            }

            return this.inspectionLevelLotQtyRelService.getInspToLotQtyList(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.inspectionLevelLotQtyRelGridData = data.sampleLetterList
                }
            })
        }
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.inspectionLevelLotQtyRelListGridData.slice(),
            paginate: false
        }); 
    }

    getLotQtyRelCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.inspectionLevelLotQtyRelService.getLotQtyRelCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.inspectionLevelListGridContainer);

            if (this.domain.inspectionLevelGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.inspectionLevelRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.inspectionLevelRowData) {
                        this.domain.currentSelectedRecord = self.inspectionLevelRowData
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.inspectionLevelGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.inspectionLevelGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if(newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.inspectionLevelGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });  
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.inspectionLevelListGridContainer, self.inspectionLevelListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.inspectionLevelListGridContainer, self.inspectionLevelListGenericName, self.inspectionLevelListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.inspectionleveltolotqty.inspectionlevellotqtyrel');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.inspectionLevelGridResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

}


export default InspectionLevelLotQtyRelController;