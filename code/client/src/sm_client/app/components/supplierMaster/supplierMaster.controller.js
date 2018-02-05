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
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T'? true : false;
        this.buildAccessMap();

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("suppliermaster tip:logout");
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
        
        this.getSuppliers();
        this.moveToFirstSupplier = () => {
            $log.info('clickFirstSupplier');
            let index = this.getSupplierCurrentIndex();
            if(index <= 0){
                return;
            }else{
                this.selectSupplierByIndex(0, $element);
            }
        }
    
        this.moveToPrevSupplier = () => {
            $log.info('clickPrevSupplier');
            let index = this.getSupplierCurrentIndex();
            if(index <= 0){
                return;
            }else{
                this.selectSupplierByIndex(index-1, $element);
            }
        }
        
        this.moveToNextSupplier = () => {
            $log.info('clickNextSupplier');
            let index = this.getSupplierCurrentIndex();
            if(index >= this.domain.supplierList.length-1){
                return;
            }else{
                this.selectSupplierByIndex(index+1, $element);
            }
        }
    
        this.moveToLastSupplier = () => {
            $log.info('clickLastSupplier');
            let index = this.getSupplierCurrentIndex();
            if(index >= this.domain.supplierList.length-1){
                return;
            }else{
                this.selectSupplierByIndex(this.domain.supplierList.length - 1, $element);
            }
        }                      
   
    }

    buildAccessMap() {
        if ( !this.domain.accessMap ) {
            this.domain.accessMap = {};
            this.domain.accessMap.tsGeneralInfo7 = this.checkUserPermission("tsGeneralInfo7");
            this.domain.accessMap.tsAddress7 = this.checkUserPermission("tsAddress7");
            this.domain.accessMap.tsRatingHistory7 = this.checkUserPermission("tsRatingHistory7");
            this.domain.accessMap.tsSurveyResults7 = this.checkUserPermission("tsSurveyResults7");
            this.domain.accessMap.tsSupplierRecovery7 = this.checkUserPermission("tsSupplierRecovery7");
            this.domain.accessMap.tsProcessCapability7 = this.checkUserPermission("tsProcessCapability7");
            this.domain.accessMap.tsCurrentRatings7 = this.checkUserPermission("tsCurrentRatings7");
            this.domain.accessMap.tsStatusUpdates7 = this.checkUserPermission("tsStatusUpdates7");
            this.domain.accessMap.tsReportSetup7 = this.checkUserPermission("tsReportSetup7");
            this.domain.accessMap.tsPartStatus7 = this.checkUserPermission("tsPartStatus7");
            this.domain.accessMap.tsCommCodeStatus7 = this.checkUserPermission("tsCommCodeStatus7");
            this.domain.accessMap.tsPnCertifications7 = this.checkUserPermission("tsPnCertifications7");
            this.domain.accessMap.tsAssocDox7 = this.checkUserPermission("tsAssocDox7");
            this.domain.accessMap.tsSubtierlist7 = this.checkUserPermission("tsSubtierlist7");
            if ( this.userData.restrictSupplier ) {
                this.domain.accessMap.qic = "V";
            } else {
                this.domain.accessMap.qic = "E";
            }
        }
    }

    checkUserPermission(module) {
        let permName;
        if ( this.userData.restrictSupplier ) {
            permName = "PS" + module;
        } else {
            permName = "SR" + module;
        }
        if ( !this.userData.menuAccessMap[permName] ) {
            return "";
        } else if ( this.userData.menuAccessMap[permName].accessType == "V" ) {
            return "V";
        } else {
            return "E";
        }
    }

    getSupplierCurrentIndex() {
        this.currentSupplier = this.domain.getCurrentSupplier();
        if ( this.currentSupplier === undefined) {
            return 0;
        }
        this.suppliers = this.domain.getSupplierList();
        return this.domain.supplierList.indexOf(this.currentSupplier);
    }

    selectSupplierByIndex(index, element) {
        this.deep = this.deepCopy(this.domain.supplierList);
        let newSup = this.deep[index];
        if ( this.domain.currentSupplierName != newSup.supplier  ||
            this.domain.supplierBusinessUnit != newSup.businessUnit ) {
            this.domain.setCurrentSupplier(newSup);  
            this.domain.setSupplierList(this.deep);
            this.domain.setCurrentSiteCode(newSup.siteCode);
            this.setHeaderInfo(newSup);
            this.getCurrentSupplierSites(newSup.supplier, newSup.businessUnit).then(data => {
                // this.selectSiteCodeByIndex(0, element);
                this.scope.$broadcast('SUPPLIER_CHANGED');
            })
       }
    
    }

    deepCopy (arr) {
        var out = [];
        for (var i = 0, len = arr.length; i < len; i++) {
            var item = arr[i];
            var obj = {};
            for (var k in item) {
                obj[k] = item[k];
            }
            out.push(obj);
        }
        return out;
    }
    

    getSuppliers(){
        if(this.domain.smRecords){
            let selectedRows = this.domain.getSmRecord();
            if(selectedRows && !this.domain.suppliers){
                /* let params = {
                    supplierNumber: selectedRows.supplier,
                    businessUnit: this.userData.businessUnit,
                    loginId: this.userData.loginId,
                }
                this.dataService.getSuppliers(params)
                    .then(data => {
                        $log.info('Received: ', data);
                        this.domain.setSupplierList(data.data.supplierList);
                        if(data.data.supplierList.length > 0){
                            this.domain.setCurrentSupplier(data.data.supplierList[0]);                        
                        }
                    }); */
            }
        }
    }

    //Set the header information using jQuery. 
    setHeaderInfo(smRecord) { 
        var supplierText = '';
        
        // if (smRecord.supplier != null) {
        //     supplierText = smRecord.supplier + ' - ' + smRecord.supplierName;
        // }
        
        $("#headerMrpStatus").text(smRecord.mrp_Status);
        $("#headerSuppStatus").text(smRecord.supplierStatus);
        $("#headerBusinessUnit").text(smRecord.businessUnit);
        // $("#headerSupplierMaster").text(supplierText);
        // $("#headerSupplierCode").text(smRecord.siteCode);
        $("#SM_LAST_RECEIPT").text(smRecord.lastReceipt);
    }
        
            
    navigateToFirstAvailable(params) {
        if ( this.domain.accessMap.tsGeneralInfo7 ) {
            this.$state.go('app.suppliermaster.smgeneral', params);
        } else if ( this.domain.accessMap.tsAddress7  ) {
            this.$state.go('app.suppliermaster.smaddress', params);
        } else if ( this.domain.accessMap.tsRatingHistory7  ) {
            this.$state.go('app.suppliermaster.smratinghistory', params);
        } else if ( this.domain.accessMap.tsSurveyResults7  ) {
            this.$state.go('app.suppliermaster.smsurveyresults', params);
        } else {
            this.$state.go('app.suppliermaster.smqualitativeanalysis', params);
        }
        // if a perm is added for qualitative analysis, this will have to be built out for the following 
        // tabs as well 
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
        if(this.siteCodes && this.siteCodes.length > 0){
            return this.siteCodes.indexOf(this.currentSiteCode)
        }
        return 0;
    }

    selectSiteCodeByIndex(index, element) {
        this.domain.setCurrentSiteCode(this.domain.siteCodes[index]? this.domain.siteCodes[index] : null);
        this.scope.$broadcast('SITE_CODE_CHANGED');
    }

    getCurrentSupplierSites(supplier,businessUnit){
        let params = {
            supplierNumber: supplier,
            businessUnit: businessUnit,
            loginId: this.userData.loginId,
        }
        return this.dataService.getSupplierSites(params)
            .then(data => {
                $log.info('Received: ', data);
                if(data.data.siteCodeList && data.data.siteCodeList.length > 0){
                    this.domain.setSiteCodeList(data.data.siteCodeList);
                    // this.domain.setCurrentSiteCode(data.data.siteCodeList[0]); 
                    // this.domain.currentSiteCode = this.domain.getCurrentSiteCode();                        
                }
                else{
                    this.domain.setSiteCodeList([])
                    this.domain.setCurrentSiteCode(null)
                    this.domain.currentSiteCode = "";
                }
            });
    }


    getSupplierSites(){
        if(this.domain.smRecords){
            let selectedRows = this.domain.getSmRecord();
            if(selectedRows && !this.domain.siteCodes){ //If site code is already exist in domain, then don't call server to get sitecode every time we go to different tab in supplier master
                // if(selectedRows){
                    let params = {
                    supplierNumber: selectedRows.supplier,
                    businessUnit: selectedRows.businessUnit,
                    loginId: this.userData.loginId,
                }
                this.dataService.getSupplierSites(params)
                    .then(data => {
                        $log.info('Received: ', data);
                        if(data.data.siteCodeList && data.data.siteCodeList.length > 0){
                            this.domain.setSiteCodeList(data.data.siteCodeList);
                            this.domain.setCurrentSiteCode(selectedRows.siteCode);
                            this.domain.currentSiteCode = this.domain.getCurrentSiteCode();                    
                        }
                        else{
                            this.domain.setSiteCodeList([])
                            this.domain.setCurrentSiteCode(null)
                            this.domain.currentSiteCode = "";
                        }
                    });
            }
        }
    }

}

export default SupplierMasterController;
