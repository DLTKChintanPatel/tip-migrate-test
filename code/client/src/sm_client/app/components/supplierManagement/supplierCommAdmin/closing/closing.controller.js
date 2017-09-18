'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ClosingController extends SupplierCommAdminController{
    constructor(closingService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(closingService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.closingService = closingService;   
        this.vari = this.dataService.returnLanguage();  
               
        this.showCompClose = false;
        this.compClose = "";
        this.showAuthor = false;
        this.author = "";
        this.showAuthorTitle = false;
        this.authorTitle = "";
        this.showClosing = false;
        this.closing = "";
        this.footerLines = 0;

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    getSupplierInfo(suppliers){
        let params = this.getParamBase();
        params.supplierList = suppliers;
       /* this.supplierBidsAndData = this.closingService.getSupplierData(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.supplierBidsAndData = data.amTypes;
               $log.info('RESULTS: ', this.supplierBidsAndData);
           })*/;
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

export default ClosingController;
