'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';

class NonconformanceController extends ComponentController {
    constructor(name, dataService, nonconformancedomain,nonconformanceservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = nonconformancedomain;
        this.nonconformanceservice = nonconformanceservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.vari = this.dataService.returnLanguage();
		this.userData = this.dataService.getUser().getUserData();
        this.getPwadmin();
        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        this.ncTypeListGridData = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.createFlag = false;
        this.deleteFlag = false;
        this.saveFlag = false;
        this.cancelFlag = false;
        this.createHide = false;
        this.deleteHide = false;
        this.saveHide = false;
        this.cancelHide = false;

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
            thisScope.ncnumber = (rowData.ncNumber ? rowData.ncNumber : rowData.ncnumber);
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

    getPwadmin(){
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }

        this.dataService.getNcPwAdmin(params)
            .then(data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    this.domain.setPwadmin(data.data.ncPwAdmin);
                }

            });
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
        // this.$state.go('app.nonconformance.ncidentification', params);
        this.navigateToPage('ncidentification', params);
    }

    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    getNc(row) {
        if ( row ) {
            if(!row.isNcViewOnly){
                row.isNcViewOnly = ((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC))? true : false;
            }
            let request = {
                loginId: this.userData.loginId,
                businessUnit: this.userData.businessUnit,
                ncsn: row.ncsn,
                ncnumber: row.ncNumber,
                securityGroups: this.userData.securityGroups,
                siteCode: this.userData.restrictSupplierSite,
                supplierNumber: this.userData.restrictSupplier,
                isNcViewOnly: row.isNcViewOnly
            }
            return this.dataService.getNcRecord(request);
        }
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

    downloadReport(){
        if(this.validateRequestData()){
            let form = this.constructDownloadForm();
            form.submit();
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        //Todo
        if(!this.ncsn || !this.userData.businessUnit){
            $log.info("Select Nonconformance before continue.");
            isValid= false
            // this.warningMessage = "Select Nonconformance before continuing.";
            // angular.element('#warningMess').modal('show');
        }
        return isValid;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'nc/getReport';
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport(){
        let params = {};
        params.ncsn = this.ncsn;
        params.businessUnit = this.userData.businessUnit;
        return params;
    }

    //navbar

    allowFirst() {
        let result = (this.domain.currentNcRecordIndex > 0 ? true : false);
        return result;
    }

    allowPrev() {
        let result = (this.domain.currentNcRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentNcRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        }
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.currentGridResults ) {
            result =  (this.domain.currentNcRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        }
        return result;
    }

    canDelete(){
        return false;
    }

    canCreate(){
        return true;
    }

    saveOrCancelData() {
        let canSave = false
        if(this.domain.getPwadmin().allowDocumentCreation == 'T'){
            if(this.domain.getSelectedListRow() && this.domain.getSelectedListRow().isNcViewOnly == false){
                canSave = true;
            }
            if(!this.domain.getNcData().ncsn){
                canSave = true;
            }
        }
        return canSave;
    }

    cancelChanges() {
        if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && this.domain.getSelectedListRow()) {
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
            this.scope.$broadcast('NC_RECORD_CHANGED');
        } else {
            this.domain.clear();
            this.navigateToPage('nclist');
//            this.$state.go('app.nonconformance.nclist');
        }

    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentNcRecordIndex > 0) {
            this.unlockNc(this.domain.selectedListRow.ncsn);
            this.domain.currentNcRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentNcRecordIndex < this.domain.currentGridResults.length - 1) {
            this.unlockNc(this.domain.selectedListRow.ncsn);
            this.domain.currentNcRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
        }

    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockNc(this.domain.selectedListRow.ncsn);
            this.domain.currentNcRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
        }

    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockNc(this.domain.selectedListRow.ncsn);
            this.domain.currentNcRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentNcRecordIndex], this.Scope);
        };
    }

    saveData(){
        this.scope.$broadcast('NC_RECORD_SAVE');
    }

    setRecord(record, scope){

        this.setHeaderInfo(record, scope);
        this.domain.setSelectedListRow(record);

        let request = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            ncsn: record.ncsn,
            ncnumber: record.ncNumber,
            securityGroups: this.userData.securityGroups,
            siteCode: this.userData.restrictSupplierSite,
            supplierNumber: this.userData.restrictSupplier,
            isNcViewOnly: record.isNcViewOnly
        }
        this.dataService.getNcRecord(request)
        .then(data => {
            if (!data.message || data.messageType === 'INFO') {
                this.domain.setNcData(data.data);
                this.ncscope.$broadcast('NC_RECORD_CHANGED');
            }});

    }

    createNc() {
        //Clear domain data
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        this.nonconformanceservice.getNcTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    angular.element('#NcTypeSelect').modal('show');
                }

            });
    };

    getNcTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.nonconformanceservice.getNcTypeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            mode: 'row'
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.ncTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            if ( gridDoubleClick(e) ) {
                this.ncTypeSelectOkClick();
            }
        }
        gridConfig['onKeyDown'] = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.ncTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#NcTypeSelect').modal('hide');
                    break;
            }
        }
        return gridConfig;
    }

    ncTypeSelectOkClick() {
        $log.info('Submit NC type');
        let dataGrid = getGridInstance(this.ncTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);

        if(selectedRows.length > 0){
            if(this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn){
                this.unlockNc(this.domain.getNcData().ncRecord.ncsn);
            }
            if (this.domain.getPwadmin().allowViewWdPriorToWcl == 'F') {
                $('#ncDisposition').hide();
            }
            let ncType = selectedRows[0];
            this.domain.setSelectedListRow(null);
            this.domain.clear();
            this.domain.setNcType(ncType);
            angular.element('#NcTypeSelect').modal('hide');
            this.navigateToIdentification();
        }
    }

    navigateToPage(pageName, params, reloadPage) {
        let pagePath = this.$state.current.name;
        if (pagePath.indexOf('app.nonconformance') != -1) {
            pagePath = 'app.nonconformance.' + pageName;
        } else {
            pagePath = 'app.shopfloorexecution.sfenonconformance.sfe' + pageName;
        }
        if (reloadPage) {
            this.$state.go(pagePath, params, {reload: true});
        } else {
            this.$state.go(pagePath, params);
        }
    }
}

export default NonconformanceController;
