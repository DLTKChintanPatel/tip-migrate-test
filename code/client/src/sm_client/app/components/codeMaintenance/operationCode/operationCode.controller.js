'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';

class OperationCodeController extends CodeMaintenanceController{
    constructor(operationCodeService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('operationCode', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        super.activate();

        // if(!this.userData.menuAccessMap.SFEfrmGOperation828){
        //     this.gridCanEdit = false;
        //     this.warningMessage = "You are not authorized to access operation Codes";
        //     this.$state.go('error', {data: this.warningMessage });
        // } else if(this.userData.menuAccessMap.SFEfrmGOperation828.accessType == "E"){
        //     this.gridCanEdit = true;
        // } else if (this.userData.menuAccessMap.SFEfrmGOperation828.accessType =="V"){
        //     this.gridCanEdit = false;
        // }
        let self = this;
        if(!this.vari){
            $scope.$on('LANGUAGE_READY', function(event, arg) {
                self.vari = self.dataService.returnLanguage();
            });
        }

    }


}

export default OperationCodeController;
