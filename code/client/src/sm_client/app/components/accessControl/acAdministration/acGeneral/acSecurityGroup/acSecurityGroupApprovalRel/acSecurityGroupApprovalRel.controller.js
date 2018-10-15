// LINT_TAG 5DC33D93285CAD818D11BFCB049DCECD1A5DB38ADDF2C6C8FA70565E7C5F9F6B
'use strict';
import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class acSecurityGroupApprovalRelController extends acSecurityGroupController {
    constructor(acSecurityGroupApprovalRelService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout) {
        super('acSecurityGroupApprovalRel', dataService, acsecuritygroupdomain, acSecurityGroupApprovalRelService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupApprovalRelService = acSecurityGroupApprovalRelService;
        this.userData = this.dataService.getUser().getUserData();

        this.approvalGroupRel = [];
        this.gridSecurityGroupApprovalRelContainer = 'gridContainer';
        this.gridSecurityGroupApprovalRelConfig = this.getGridConfigs(this);
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupApprovalRelService.getSecurityGroupApprovalRelGridColumns(this.vari[0]);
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

    addApprovalRel(){}

    deleteApprovalRel(){}

    saveApprovalRel(){}

    cancelApprovalRel(){}
}

export default acSecurityGroupApprovalRelController;