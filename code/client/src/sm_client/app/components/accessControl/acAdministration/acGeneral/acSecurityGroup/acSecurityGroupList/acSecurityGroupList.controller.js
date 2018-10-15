// LINT_TAG 1331E2F109115D173885FBA1CFAB92F4572A210FBEC8D951871D09F0DAAAF7E3
'use strict';
import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class acSecurityGroupListController extends acSecurityGroupController {
    constructor(acSecurityGroupListService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout) {
        super('acSecurityGroupList', dataService, acsecuritygroupdomain, acSecurityGroupListService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupListService = acSecurityGroupListService;
        this.userData = this.dataService.getUser().getUserData();

        this.securityGroupList = [];
        this.gridSecurityGroupListContainer = 'gridContainer';
        this.gridSecurityGroupListConfig = this.getGridConfigs(this);
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupListService.getSecurityGroupListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }


}

export default acSecurityGroupListController;