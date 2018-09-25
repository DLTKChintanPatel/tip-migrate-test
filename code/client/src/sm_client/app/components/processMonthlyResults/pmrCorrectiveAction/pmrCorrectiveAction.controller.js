// LINT_TAG 4E32690D5F641D0E834067891C2C448D58A50A713990A644A74AF5A8D24462AB
'use strict';
import $log from 'hlog';
import ProcessMonthlyResultsController from '../processMonthlyResults.controller';
import GridController from '../../grid/grid.controller';
import AdminUIDrawerController from '../../common/adminUiDrawer/adminUiDrawer.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
class PmrCorrectiveActionController extends ProcessMonthlyResultsController {
    constructor(pmrCorrectiveActionService, dataService, $state, processmonthlyresultsdomain, $stateParams, $q, $scope, $timeout) {
        super('processMonthlyResults', dataService, processmonthlyresultsdomain, pmrCorrectiveActionService, $state, $stateParams, $q, $scope, $timeout);

        this.vari = this.dataService.returnLanguage();
        

        this.domain = processmonthlyresultsdomain;
        this.pmrCorrectiveActionService = pmrCorrectiveActionService;
        this.gridContainer = 'gridContainer';
        this.pmrCorrectiveActionGenericName = this.enums.SUPPLIER_PMR_CORRECTIVE_GENERIC_NAME;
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
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
            self.gridConfig = self.listGridConfig(self.vari);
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
        gridConfig['columns'] = this.pmrCorrectiveActionService.getPmrCorrectiveActionGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.pmrCorrectiveActionGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.pmrCorrectiveActionGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;   
    }
}

export default PmrCorrectiveActionController;