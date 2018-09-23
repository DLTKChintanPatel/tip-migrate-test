// LINT_TAG 853F2ED2A7AE32A8AD80B02BE4E7E7E6FC6F9BE03367B23ADF4C339F2CAA1EB0
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
class PmrNonconformanceController extends ProcessMonthlyResultsController {
    constructor(pmrNonconformanceService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, pmrNonconformanceService, $state, $stateParams, $q, $scope, $timeout);
        
        this.vari = this.dataService.returnLanguage();  
        
        this.pmrNonconformanceService = pmrNonconformanceService;
        this.domain = processmonthlyresultsdomain;
        this.gridContainer = 'gridContainer';
        this.pmrNonconformanceGenericName = this.enums.SUPPLIER_PMR_NONCOMFORMANCE_GENERIC_NAME;
        this.gridInstance = null;
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        if (this.vari) {
            this.gridConfigEarlyLate = this.listGridConfigEarlyLate(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfigEarlyLate = self.listGridConfigEarlyLate(self.vari);
            });
        }
        $scope.$on('UPDATE_LANG',function(event,arg) {
            self.vari = self.dataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
            self.gridConfigEarlyLate = self.listGridConfigEarlyLate(self.vari);
        });
        this.userData = this.dataService.getUser().getUserData();
        this.activate(self);
        
        this.gridCanEdit = false;
        this.isRecordViewOnly = true;
        this.applyMenuItemAccess(this);
        this.sortableOptions={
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

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.pmrNonconformanceService.getPmrNonconformanceGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.pmrNonconformanceGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.pmrNonconformanceGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;   
    }
    listGridConfigEarlyLate(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.pmrNonconformanceService.getEarlyLateGridColumns(this.vari[0]);
        //gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        delete gridConfig['export']; 
        delete gridConfig['columnChooser']; 
        return gridConfig;   
    }
}

export default PmrNonconformanceController;