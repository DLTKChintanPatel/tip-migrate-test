'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SupplierMasterController extends ComponentController{
    constructor(name, dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $element, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = suppliermasterdomain; 
    //    this.domain.smRecords.smResults = {};       
        // this.$stateParams = $stateParams;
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
        this.getSupplierSites();
        this.moveToFirstSiteCode = () => {
            $log.info('clickFirst');
            let index = this.getCurrentIndex();
            if(index <= 0){
                return;
            }else{
                this.selectSiteCodeByIndex(0, $element);
            }
        }
    
        this.moveToPrevSiteCode = () => {
            $log.info('clickPrev');
            let index = this.getCurrentIndex();
            if(index <= 0){
                return;
            }else{
                this.selectSiteCodeByIndex(index-1, $element);
            }
        }
        
        this.moveToNextSiteCode = () => {
            $log.info('clickNext');
            let index = this.getCurrentIndex();
            if(index >= this.siteCodes.length-1){
                return;
            }else{
                this.selectSiteCodeByIndex(index+1, $element);
            }
        }
    
        this.moveToLastSiteCode = () => {
            $log.info('clickLast');
            let index = this.getCurrentIndex();
            if(index >= this.siteCodes.length-1){
                return;
            }else{
                this.selectSiteCodeByIndex(this.siteCodes.length - 1, $element);
            }
        }                      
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

    getCurrentIndex() {
        this.currentSiteCode = this.domain.getCurrentSiteCode();
        this.siteCodes = this.domain.getSiteCodeList();
        return this.siteCodes.indexOf(this.currentSiteCode);
    }

    selectSiteCodeByIndex(index, element) {
        this.domain.setCurrentSiteCode(this.siteCodes[index]);
        this.scope.$broadcast('SITE_CODE_CHANGED');
    }

    getSupplierSites(){
        if(this.domain.smRecords){
            let selectedRows = this.domain.getSmRecord();
            if(selectedRows && !this.domain.siteCodes){
                let params = {
                    supplierNumber: selectedRows.supplier,
                    businessUnit: this.userData.businessUnit,
                    loginId: this.userData.loginId,
                }
                this.dataService.getSupplierSites(params)
                    .then(data => {
                        $log.info('Received: ', data);
                        this.domain.setSiteCodeList(data.data.siteCodeList);
                        if(data.data.siteCodeList.length > 0){
                            this.domain.setCurrentSiteCode(data.data.siteCodeList[0]);                        
                        }
                    });
            }
        }
    }

}

export default SupplierMasterController;
