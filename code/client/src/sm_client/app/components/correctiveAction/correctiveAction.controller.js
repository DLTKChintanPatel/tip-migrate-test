'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CorrectiveActionController extends ComponentController{
    constructor(name, dataService, correctiveactiondomain, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        this.domain = correctiveactiondomain;        
        // this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;   
        this.vari = this.dataService.returnLanguage();        
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }
    //Set the header information using jQuery. 
    setHeaderInfo(revision, caStatus, whoModified, dateModified, caWhoResp, businessUnit, canumber) { // need to update the params ::::::::::::::::
        $("#headerRevision").text(revision);
        $("#headerStatus").text(caStatus);
        $("#headerRevisedBy").text(whoModified);
        $("#headerDateRevised").text(dateModified);
        $("#headerAssignedTo").text(caWhoResp);
        $("#headerBusinessUnit").text(businessUnit);
        $("#headerGeneratedFrom").text(canumber);
    }
    
    navigateToIdentification(params) {
        this.$state.go('app.correctiveaction.caidentification', params);
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
        return frmtDate;
    }

    processCa(params){
        return this.dataService.processCa(params).then(result => result.data)
    }
}

export default CorrectiveActionController;
