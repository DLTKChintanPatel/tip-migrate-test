// LINT_TAG A116CB5B892436FB9FFB8B6C6DC0275386262890F5D087378A7ACF3E5C6BA2AC
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
class ReceivingQualityController extends ProcessMonthlyResultsController {
    constructor(receivingQualityService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, receivingQualityService, $state, $stateParams, $q, $scope, $timeout);

        this.vari = this.dataService.returnLanguage();
        let self = this;
        this.domain = processmonthlyresultsdomain;
        this.receivingQualityService = receivingQualityService;
        this.gridContainer = 'gridContainer';
        this.receivingQualityGenericName = this.enums.SUPPLIER_PMR_QUALITY_GENERIC_NAME;
        this.gridInstance = null;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
        });
        this.userData = this.dataService.getUser().getUserData();
        this.activate(self);
        this.gridCanEdit = false;
        this.isRecordViewOnly = true;
        this.applyMenuItemAccess(this);
        this.sortableOptions = {
            connectWith: '#parentId .tipitem',
            'ui-floating': true,
            stop: function (e, ui) {
                var logEntry = self.adminDrawerElements.map(function (i) {
                    return i.id;
                }).join(', ');
                console.log('After: ' + logEntry);
            }
        }
    }

    listGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.receivingQualityService.getReceivingQualityGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.receivingQualityGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.receivingQualityGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }
}

export default ReceivingQualityController;