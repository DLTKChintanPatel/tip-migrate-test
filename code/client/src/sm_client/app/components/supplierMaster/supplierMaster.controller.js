'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SupplierMasterController extends ComponentController{
    constructor(name, dataService, suppliermasterdomain, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        this.domain = suppliermasterdomain; 
    //    this.domain.smRecords.smResults = {};       
        // this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }


            //Set the header information using jQuery. 
     setHeaderInfo(smRecord) { // need to update the params ::::::::::::::::revision, caStatus, whoModified, dateModified, caWhoResp, businessUnit, canumber
                $("#headerRevision").text(smRecord.supplier);
                $("#headerStatus").text(smRecord.supplierStatus);
                //$("#headerRevisedBy").text(smRecord.whoModified);
                $("#headerBusinessUnit").text(smRecord.businessUnit);
                $("#headerSupplierMaster").text(smRecord.supplier + '       ' + smRecord.supplierName );
                $("#headerSupplierName").text(smRecord.supplierName);
            }
        
            
    navigateToGeneral(params) {
        this.$state.go('app.suppliermaster.smgeneral', params);
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate) {
        let date = new Date(strDate);
        return date;
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        if(dateObj){
            let date = new Date(dateObj);
            let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
            return frmtDate;
        }else{
            return null;
        }
    }

    processSm(params){
        return this.dataService.processSm(params).then(result => result.data)
    }

}

export default SupplierMasterController;
