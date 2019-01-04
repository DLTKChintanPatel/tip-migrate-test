// LINT_TAG 6938F2745A97E6EE2FB258DCE2FFFB4C1E16480BE0CB320F0AD9BDD0D55306B4
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class GTMasterTestStationController extends GTMasterController {
    constructor(gtMasterTestStationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, gtmasterservice) {
        super(gtMasterTestStationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterTestStationService = gtMasterTestStationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = []
        // if (this.domain.originalGridData) {
        //     this.routingListGridData = this.domain.originalGridData;
        // }
        if (this.domain.currentSelectedRecord) {
            let params={
                toolNum:this.domain.currentSelectedRecord.toolNum,
                businessUnit: this.userData.businessUnit
            };
            this.getgtMasterTestStation(params)
            .then(data=>{
                if(data.message){
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                }
                else{
                    this.domain.TestStationData = data.gtMasterHistList;
                    this.domain.currentRecordIndex = null;
                    this.domain.TestStationcurrentSelectedRecord = null;
                    //this.navToListTab();
                }
            })
            this.routingListGridData = this.domain.TestStationData;
        }
        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });

    }
    getgtMasterTestStation(req){
        return this.dataService.getgtMasterTestStation(req).then(result=>result.data)
    }
    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.TestStationcurrentSelectedRecord, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if (keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.TestStationcurrentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.TestStationcurrentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.TestStationcurrentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.domain.TestStationcurrentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'subToolNumber',
                caption: lang.SUB_TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'subToolDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'toolNumRev',
                caption: lang.TOOL_STATUS
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.MANUFACTURER_SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'stockRoom',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TOOL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.STOCK_ROOM
            },
            {
                alignment: 'center',
                dataField: 'gaugeIdentity',
                caption: lang.STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'certificateNum',
                caption: lang.CUSTODIAN
            },
            {
                alignment: 'center',
                dataField: 'lastActivityDate',
                caption: lang.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OWNING_DEPARTMENT
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.OWINING_CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'manufacturerSn',
                caption: lang.LOCATION_COMMENTS
            },
            {
                alignment: 'center',
                dataField: 'frequency',
                caption: lang.MODEL_NO
            },
            {
                alignment: 'center',
                dataField: 'frequencyType',
                caption: lang.RANGE
            }
            
        ]
        return columns;
    }

}

export default GTMasterTestStationController;