'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditProcessController extends ComponentController{
      constructor(name, dataService, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        // this.traceConfig = traceConfig;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        // this.labels = this.dataService.returnLanguage()[0];
        this.openHeader =() =>{
            console.log("asdasd")
            $('.header-menu .detail-wrapper').addClass('.hide');
        }
    }
}

export default AuditProcessController;

