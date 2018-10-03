// LINT_TAG BDA35EA84FE73E2787899C7F53B5F42BF9C9A174CDBF08BABDFFF9922F9FA90E
'use strict';
import $log from 'hlog';
import defectLocationToDefectRelationController from '../defectLocationToDefectRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class defectLocationToDefectRelationListController extends defectLocationToDefectRelationController {
    constructor(defectLocationToDefectRelationListService, dataService, $state, defectlocationtodefectrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('defectLocationToDefectRelationList', dataService, defectlocationtodefectrelationdomain, defectLocationToDefectRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = defectlocationtodefectrelationdomain;
        this.defectLocationToDefectRelationListService = defectLocationToDefectRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.defectLocationListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('DEFECT_LOCATION_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("defectLocationToDefectRelationList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.activate();
    }


    activate() {
        if (this.domain.defectLocationList) {
            this.defectLocationListGridData = this.domain.defectLocationList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedDefectLocation, false);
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
            if (keys.length == 0 && self.domain.selectedDefectLocation == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selecteDefectLocationIndex = 0;
                self.domain.selectedDefectLocation = (self.domain.defectLocationList && self.domain.defectLocationList.length > 0) ? self.domain.defectLocationList[0] : {};
                self.getDefectLocationData(self.domain.selectedDefectLocation, false);
            } else {
               // if (self.domain.defectLocationList.length > 0) {
                    e.component.selectRowsByIndexes(self.domain.defectLocationList.indexOf(self.domain.selectedDefectLocation));
                    self.domain.selecteDefectLocationIndex = self.domain.defectLocationList.indexOf(self.domain.selectedDefectLocation);
                    self.domain.selectedDefectLocation = self.domain.defectLocationList[self.domain.defectLocationList.indexOf(self.domain.selectedDefectLocation)];
                //}

            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selecteDefectLocationIndex = self.domain.defectLocationList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedDefectLocation = self.domain.defectLocationList[self.domain.defectLocationList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            self.getDefectLocationData(self.domain.selectedDefectLocation, true);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'defectLocation',
                caption: lang.DEFECT_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'defectLocDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default defectLocationToDefectRelationListController;