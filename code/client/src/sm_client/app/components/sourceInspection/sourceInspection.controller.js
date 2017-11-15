'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SourceInspectionController extends ComponentController{
    constructor(name, dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = sourceinspectiondomain;
       // this.siInspection = siInspection;        
        this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage(); 
        if (!this.vari){
            this.initLanguage($timeout);
        }         
        this.userData = this.dataService.getUser().getUserData();
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });      
        
        $scope.$on('tip:logout', (event) => {
            $log.info("sourceinspection tip:logout");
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
    //Set the header information. 
    setHeaderInfo(rowData, thisScope) {
        thisScope.receiverNum = rowData.receiverNum;
        thisScope.inspStatus = rowData.inspStatus;
        thisScope.whoResp = rowData.whoResp;
        thisScope.whoModified = rowData.whoModified;
        thisScope.lotQty = rowData.lotQty;
    }
    navigateToIdentification(params) {
       // this.$state.go('app.auditprocess.auditidentification', params);
    }
}

export default SourceInspectionController;

