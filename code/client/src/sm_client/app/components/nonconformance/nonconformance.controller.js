'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonconformanceController extends ComponentController{
    constructor(name, dataService, nonconformancedomain, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        this.domain = nonconformancedomain;        
        // this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage();        
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    //Set the header information using jQuery. 
    setHeaderInfo(ncRecord) { // need to update the params ::::::::::::::::revision, caStatus, whoModified, dateModified, caWhoResp, businessUnit, canumber
        $("#headerRevision").text(ncRecord.revision);
        $("#headerStatus").text(ncRecord.ncStatus);
        $("#headerRevisedBy").text(ncRecord.whoModified);
        $("#headerDateRevised").text(ncRecord.dateModified);
        $("#headerAssignedTo").text(ncRecord.ncWhoResp);
        $("#headerBusinessUnit").text(ncRecord.businessUnit);
        $("#headerGeneratedFrom").text(ncRecord.modLinkFrom? ncRecord.modLinkFrom : '' + ' ' + this.getPaddedSn(ncRecord.modLinkSn));
        $("#headerNcNumber").text(ncRecord.ncnumber);
    }

    getPaddedSn(ncsn) {
        if(ncsn != null){
            let padding = "00000000";
            let paddedNcsn = padding.substring(ncsn.toString().length) + ncsn;
            return paddedNcsn;
        }else{
            return "";
        }
    }
    
    navigateToIdentification(params) {
        this.$state.go('app.nonconformance.ncidentification', params);
    }
}

export default NonconformanceController;
