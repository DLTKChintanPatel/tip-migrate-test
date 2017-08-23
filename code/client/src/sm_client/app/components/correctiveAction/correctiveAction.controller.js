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
        this.userData = this.dataService.getUser().getUserData();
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

}

export default CorrectiveActionController;
