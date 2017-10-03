'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SupplierMasterController extends ComponentController{
    constructor(name, dataService, suppliermasterdomain, $state, $stateParams, $q, $scope){
        super(name, dataService, $state, $q, $scope);
        this.domain = suppliermasterdomain;        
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
    setHeaderInfo(revision, smStatus, whoModified, dateModified, smWhoResp, businessUnit, smnumber) { // need to update the params ::::::::::::::::
        $("#headerRevision").text(revision);
        $("#headerStatus").text(smStatus);
        $("#headerRevisedBy").text(whoModified);
        $("#headerDateRevised").text(dateModified);
        $("#headerAssignedTo").text(smWhoResp);
        $("#headerBusinessUnit").text(businessUnit);
        $("#headerGeneratedFrom").text(smnumber);
    }

            //Set the header information using jQuery. 
/*     setHeaderInfo(smRecord) { // need to update the params ::::::::::::::::revision, caStatus, whoModified, dateModified, caWhoResp, businessUnit, canumber
                $("#headerRevision").text(smRecord.revision);
                $("#headerStatus").text(smRecord.caStatus);
                $("#headerRevisedBy").text(smRecord.whoModified);
                $("#headerBusinessUnit").text(smRecord.businessUnit);
                $("#headerSupplier").text(smRecord.supplier);
                $("#headerSupplierName").text(smRecord.supplierName);
            }
 */        
            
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

    getSMLine(lines , currentLetter) {
        if (currentLetter != '') {
            if (lines && lines.length > 0) {
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].smLetter === currentLetter) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getSMLineIndex(lines, currentLetter) {
        if (lines && lines.length > 0) {
            for (let i = 0; i < lines.length; i++) {
                if (lines[i].smLetter === currentLetter) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    getNumberFromLetter(letter) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getHighestSMLine(lines) {
        if (lines && lines.length > 0) {
            let largestSMLineIndex = 0;
            for (let i = 0; i < lines.length; i++) {
                if (this.getNumberFromLetter(lines[i].smLetter) > this.getNumberFromLetter(lines[largestSMLineIndex].smLetter)) {
                    largestSMLineIndex = i;
                }
            }
            return lines[largestSMLineIndex];
        }
        return {};
    }

}

export default SupplierMasterController;
