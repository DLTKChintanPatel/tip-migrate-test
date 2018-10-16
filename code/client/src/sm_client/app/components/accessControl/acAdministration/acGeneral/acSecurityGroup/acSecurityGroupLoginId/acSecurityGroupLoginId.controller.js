// LINT_TAG 1CBBCC83F50904A160C05B8700B666336F97E6D382799438BC577529B9B49FA9
'use strict';
import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class acSecurityGroupLoginIdController extends acSecurityGroupController {
    constructor(acSecurityGroupLoginIdService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, $compile) {
        super('acSecurityGroupLoginId', dataService, acsecuritygroupdomain, acSecurityGroupLoginIdService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupLoginIdService = acSecurityGroupLoginIdService;
        this.userData = this.dataService.getUser().getUserData();

        this.secGrpToLoginIdGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToLoginIdGridData();
        }

        if (!this.vari) {
            this.initLanguage($timeout);
        }


        var self = this;
        $scope.$on('RECORD_CHANGED', function (event, arg) {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToLoginIdGridData();
            }
        });

    }

    loadSecGrpToLoginIdGridData() {
        let params = {
            businessUnit: this.userData.businessUnit,
            securityGroup: this.domain.currentSelectedRecord.securityGroup,
        }
        this.dataService.getSecGrpToLoginIdList(params)
            .then(data => {
                $log.info('getSecGrpToLoginIdList: ', data);
                if (data.data.message) {
                    self.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                }
                else {
                    if (data.data.loginIdList) {
                        this.secGrpToLoginIdGridData = data.data.loginIdList;
                    } else {
                        this.secGrpToLoginIdGridData = [];
                    }
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }


    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupLoginIdService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": false,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            } 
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

export default acSecurityGroupLoginIdController;