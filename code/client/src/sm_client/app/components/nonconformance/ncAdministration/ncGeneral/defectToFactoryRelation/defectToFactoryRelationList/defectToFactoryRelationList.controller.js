// LINT_TAG 5C1DAFC4632ABA91A26B3C5D246D0525D254463081540B5EA64B778A594E6281
'use strict';
import $log from 'hlog';
import defectToFactoryRelationController from '../defectToFactoryRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class defectToFactoryRelationListController extends defectToFactoryRelationController {
    constructor(defectToFactoryRelationListService, dataService, $state, defecttofactoryrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('defectToFactoryRelationList', dataService, defecttofactoryrelationdomain, defectToFactoryRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = defecttofactoryrelationdomain;
        this.defectToFactoryRelationListService = defectToFactoryRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.defectListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('DEFECT_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("defectToFactoryRelationList tip:logout");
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
        if (this.domain.defectList) {
            this.defectListGridData = this.domain.defectList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedDefect, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedDefect == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedDefectIndex = 0;
                self.domain.selectedDefect = (self.domain.defectList && self.domain.defectList.length > 0) ? self.domain.defectList[0] : {};
                self.getDefectData(self.domain.selectedDefect, false);
            } else {
                // if (self.domain.defectList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.defectList.indexOf(self.domain.selectedDefect));
                self.domain.selectedDefectIndex = self.domain.defectList.indexOf(self.domain.selectedDefect);
                self.domain.selectedDefect = self.domain.defectList[self.domain.defectList.indexOf(self.domain.selectedDefect)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedDefectIndex = self.domain.defectList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedDefect = self.domain.defectList[self.domain.defectList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getDefectData(self.domain.selectedDefect, true);
                } else {
                    self.domain.selectedDefectIndex = self.domain.defectList.indexOf(e.data);
                    self.domain.selectedDefect = e.data;
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'defLongDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default defectToFactoryRelationListController;