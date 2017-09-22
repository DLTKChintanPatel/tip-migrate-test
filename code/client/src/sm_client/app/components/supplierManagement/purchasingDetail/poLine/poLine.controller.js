'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';

class PoLineController extends PurchasingDetailController{
    constructor(poLineService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(poLineService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.poLineService = poLineService;   
        this.vari = this.dataService.returnLanguage();    
        
        this.poLineDetails = this.poLineService.currentPOLine;

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "partNumber" : this.partNumber
        } 
    }
    
}

export default PoLineController;
