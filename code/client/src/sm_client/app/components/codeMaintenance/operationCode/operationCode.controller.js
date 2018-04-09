'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class OperationCodeController extends ComponentController{
    constructor(name, dataService, operationcodedomain, operationcodeservice, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = operationcodedomain
        this.userData = this.dataService.getUser().getUserData();
        // if(!this.userData.menuAccessMap.SFEfrmGOperation828){
        //     this.gridCanEdit = false;
        //     this.warningMessage = "You are not authorized to access operation Codes";
        //     this.$state.go('error', {data: this.warningMessage });
        // } else if(this.userData.menuAccessMap.SFEfrmGOperation828.accessType == "E"){
        //     this.gridCanEdit = true;
        // } else if (this.userData.menuAccessMap.SFEfrmGOperation828.accessType =="V"){
        //     this.gridCanEdit = false;
        // }
         this.vari = this.dataService.returnLanguage();
        // if (!this.vari) {
        //     this.initLanguage($timeout);
        // }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

    }


}

export default OperationCodeController;
