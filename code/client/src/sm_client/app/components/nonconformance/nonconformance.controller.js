'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonconformanceController extends ComponentController {
    constructor(name, dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = nonconformancedomain;
        this.dataService = dataService;
        this.Scope = $scope.vm;
        this.vari = this.dataService.returnLanguage();
		this.userData = this.dataService.getUser().getUserData();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        });
       
    }

    //Set the header information 
    setHeaderInfo( rowData, thisScope ) { // need to update the params ::::::::::::::::revision, caStatus, whoModified, dateModified, caWhoResp, businessUnit, canumber
        if(rowData){
            thisScope.revision = rowData.revision;
            thisScope.ncStatus = rowData.ncStatus;
            thisScope.whoModified = rowData.whoModified;
            thisScope.dateModified = rowData.dateModified;
            thisScope.ncWhoResp = rowData.ncWhoResp;
            thisScope.ncSupplier = rowData.ncSupplier;
            thisScope.siteCode = rowData.siteCode;
            thisScope.businessUnit = rowData.businessUnit
            thisScope.modLinkFrom = rowData.modLinkFrom? rowData.modLinkFrom + ' ' + this.getPaddedSn(rowData.modLinkSn) : "";
            thisScope.ncnumber = rowData.ncnumber;
            thisScope.ncsn = rowData.ncsn;
        }
    }

    emptyHeaderInfo(thisScope) { // need to update the params ::::::::::::::::revision, caStatus, whoModified, dateModified, caWhoResp, businessUnit, canumber
        thisScope.revision = "";
        thisScope.ncStatus = "";
        thisScope.whoModified = "";
        thisScope.dateModified = "";
        thisScope.ncWhoResp = "";
        thisScope.ncSupplier = "";
        thisScope.siteCode = "";
        thisScope.businessUnit = "";
        thisScope.modLinkFrom = "";
        thisScope.ncnumber = "";
        thisScope.ncsn = "";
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

    lockNc(ncsn) {
        let params = {
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            ncsn: ncsn,
        }

        this.dataService.nonconformanceLock(params);
    }

    saveAndCleanup(request, cleanup) {
        return this.dataService.saveAndCleanupNc(request, cleanup);
    }

     allowFirst() {
        let result = (this.domain.currentRecordIndex > 0 ? true : false);
        return result;
    }

    allowPrev() {
        let result = (this.domain.currentRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        } 
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        } 
        return result;
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.unlockNc();
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.unlockNc();
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');
        }

    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockNc();
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');;
        }

    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockNc();
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');
        }
    }

    hideCreate() {
        return false;
    }
    hideDelete() {
        return false;
    }
    hideSave() {
        return false;
    }
    hideCancel() {
        return false;
    }

    canCreate() {
        return false;
    }
    canDelete() {
        return false;
    }
    canSave() {
        return false;
    }
    canCancel() {
        return false;
    }

    setRecord(record, scope) {
        this.setHeaderInfo(record, scope);
        this.domain.setSelectedListRow(record);
    }
}

export default NonconformanceController;
