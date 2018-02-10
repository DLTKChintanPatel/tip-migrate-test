'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CorrectiveActionController extends ComponentController{
    constructor(name, dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = correctiveactiondomain;        
        // this.$stateParams = $stateParams;
        this.dataService = dataService;   
        this.userData = this.dataService.getUser().getUserData();
        
        this.vari = this.dataService.returnLanguage();
        if (!this.vari){
            this.initLanguage($timeout);
        }  

        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
        
    }
    
    setHeaderInfo(rowData, thisScope){
        if(rowData){            
            thisScope.revision = rowData.revision;
            thisScope.caStatus = rowData.caStatus;
            thisScope.whoModified = rowData.whoModified;
            thisScope.dateModified = rowData.dateModified;
            thisScope.caWhoResp = rowData.caWhoResp;
            thisScope.caSupplier = rowData.caSupplier;
            thisScope.siteCode = rowData.siteCode;
            thisScope.businessUnit = rowData.businessUnit;
            thisScope.modLinkFrom = rowData.modLinkFrom? rowData.modLinkFrom + ' ' + this.getPaddedSn(rowData.modLinkSn) : "";
            thisScope.canumber = rowData.canumber;
        }
    }

    getPaddedSn(casn) {
        if(casn != null){
            let padding = "00000000";
            let paddedCasn = padding.substring(casn.toString().length) + casn;
            return paddedCasn;
        }else{
            return "";
        }
    }
    
    navigateToIdentification() {
        this.$state.go('app.correctiveaction.caidentification', {});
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

    processCa(params){
        return this.dataService.processCa(params).then(result => result.data)
    }

    processNc(params){
        return this.dataService.processNc(params).then(result => result.data)
    }

    getCALine(lines , currentLetter) {
        if (currentLetter != '') {
            if (lines && lines.length > 0) {
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].caLetter === currentLetter) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getCALineIndex(lines, currentLetter) {
        if (lines && lines.length > 0) {
            for (let i = 0; i < lines.length; i++) {
                if (lines[i].caLetter === currentLetter) {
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

    getHighestCALine(lines) {
        if (lines && lines.length > 0) {
            let largestCALineIndex = 0;
            for (let i = 0; i < lines.length; i++) {
                if (this.getNumberFromLetter(lines[i].caLetter) > this.getNumberFromLetter(lines[largestCALineIndex].caLetter)) {
                    largestCALineIndex = i;
                }
            }
            return lines[largestCALineIndex];
        }
        return {};
    }

    getMessageOrException(message) {
        if (message) {
            if (message.indexOf("exception") >= 0) {
                return message;
            } else {
                return this.vari[0][message];
            }
        } else {
            return null;
        }    
    }

    saveAndCleanup(request, cleanup) {
        return this.dataService.saveAndCleanupCa(request, cleanup);
    }

    unlockCa(casn, cleanup){
        let params = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            lockSN: casn,
            moduleCode: "CA"
        }
        
        this.dataService.unlockCa(params, cleanup);
    }

    lockCa(casn){
        let params = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            lockSN: casn,
        }
        
        this.dataService.lockCa(params);
    }

    printCa() {
        $('input:text, input[type="date"]').each(function() {
            $(this).attr('value', $(this).val());
        });
        $('input[type="checkbox"]').each(function() {
            var $this = $(this);
            if($this.is(':checked')) {
               $this.attr('checked', true);
            } else {
                $this.removeAttr('checked');
            }
        });
        $('#print-view-container').printThis({       
            printContainer: true,  // preserve the BASE tag, or accept a string for the URL
            formValues: true,    // copy classes from the html & body tag
        });
    }

    isNullOrEmpty(field){
        if(!field){
            if(field == 0){
                return false;
            }
            return true;
        }
        return false
    }

}

export default CorrectiveActionController;
