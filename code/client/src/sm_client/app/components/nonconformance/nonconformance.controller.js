'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonconformanceController extends ComponentController {
    constructor(name, dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = nonconformancedomain;
        // this.$stateParams = $stateParams;
        // this.labels = this.dataService.returnLanguage()[0];
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
		this.userData = this.dataService.getUser().getUserData()
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("nonconformance tip:logout");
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


    }

    //Set the header information using jQuery. 
    setHeaderInfo(ncRecord) { // need to update the params ::::::::::::::::revision, caStatus, whoModified, dateModified, caWhoResp, businessUnit, canumber
        if(ncRecord){
            $("#headerRevision").text(ncRecord.revision);
            $("#headerStatus").text(ncRecord.ncStatus);
            $("#headerRevisedBy").text(ncRecord.whoModified);
            $("#headerDateRevised").text(ncRecord.dateModified);
            $("#headerAssignedTo").text(ncRecord.ncWhoResp);
            $("#headerBusinessUnit").text(ncRecord.businessUnit);
            $("#headerGeneratedFrom").text(ncRecord.modLinkFrom? ncRecord.modLinkFrom : '' + ' ' + this.getPaddedSn(ncRecord.modLinkSn));
            $("#headerNcNumber").text(ncRecord.ncnumber);
            $("#seqNumber").text(ncRecord.modLinkSn)
            $("#module").text(ncRecord.modLinkFrom)
            $("#headerNcNumberHead").text(ncRecord.ncnumber);
        }
    }

    emptyHeaderInfo() { // need to update the params ::::::::::::::::revision, caStatus, whoModified, dateModified, caWhoResp, businessUnit, canumber
        $("#headerRevision").text("");
        $("#headerStatus").text("");
        $("#headerRevisedBy").text("");
        $("#headerDateRevised").text("");
        $("#headerAssignedTo").text("");
        $("#headerBusinessUnit").text("");
        $("#headerGeneratedFrom").text("");
        $("#headerNcNumber").text("");
        $("#seqNumber").text("")
        $("#module").text("")
        $("#headerNcNumberHead").text("");
    }

    getPaddedSn(ncsn) {
        if (ncsn != null) {
            let padding = "00000000";
            let paddedNcsn = padding.substring(ncsn.toString().length) + ncsn;
            return paddedNcsn;
        } else {
            return "";
        }
    }

    navigateToIdentification(params) {
        this.$state.go('app.nonconformance.ncidentification', params);
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate) {
        let date = new Date(strDate);
        return date;
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' + date.getFullYear();
            return frmtDate;
        } else {
            return null;
        }
    }

    // processNc(params){
    //     return this.dataService.processCa(params).then(result => result.data)
    // }

    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    getNCLine(lines, currentLetter) {
        if (currentLetter != '') {
            if (lines && lines.length > 0) {
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].ncLetter === currentLetter) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getNCLineIndex(lines, currentLetter) {
        if (lines && lines.length > 0) {
            for (let i = 0; i < lines.length; i++) {
                if (lines[i].ncLetter === currentLetter) {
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

    getHighestNCLine(lines) {
        if (lines && lines.length > 0) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < lines.length; i++) {
                if (this.getNumberFromLetter(lines[i].ncLetter) > this.getNumberFromLetter(lines[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return lines[largestNCLineIndex];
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

    unlockNc(ncsn, cleanup) {
        let params = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            ncsn: ncsn,
            moduleCode: "NC"
        }
        this.dataService.unlockNc(params, cleanup);
    }

    saveAndCleanup(request, cleanup) {
        return this.dataService.saveAndCleanupNc(request, cleanup);
    }
}

export default NonconformanceController;
