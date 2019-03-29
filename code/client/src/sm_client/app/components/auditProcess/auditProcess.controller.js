// LINT_TAG 87C6DDF73D19CDA032AD134AABAC9BE98B9249F9DA6E11F3BA50C23C71A1FB51
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';


class AuditProcessController extends ComponentController {
    constructor(name, dataService, auditprocessdomain, auditprocessservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = auditprocessdomain;
        this.auditProcessService = auditprocessservice;
        this.amTypeListGridContainer = 'amTypeListGridContainer';
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $log.info("this.vari", this.vari);

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordChanged) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.isAmSchedulingDisabled = true
        if (this.userData.menuAccessMap.AMfrmAmAuditMaint384) {
            if (this.userData.menuAccessMap.AMfrmAmAuditMaint384.accessType == "E") {
                this.isAmSchedulingDisabled = false
            }
        }
        this.loadAndPopulateCodesInDomain();
        this.setPwadmin(self);

        $log.info("this.$state: ", this.$state);
    }
    

    drilldownAssignedTo() {
        this.viewInfoDrilldown(this.assignedTo, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    setHeaderInfo(rowData, thisScope) {
        if (rowData) {
            thisScope.sequenceNumber = rowData.amsn;
            thisScope.revision = rowData.revision;
            thisScope.auditType = rowData.auditType;
            thisScope.auditStatus = rowData.auditStatus;
            thisScope.businessUnit = rowData.businessUnit;
            thisScope.assignedTo = rowData.assignedTo;
            thisScope.dateAuditDue = this.dateToFrmtDate(rowData.scheduledDate);
        }
    }

    clearHeaderInfo(thisScope) {

        thisScope.sequenceNumber = "";
        thisScope.revision = "";
        thisScope.auditType = "";
        thisScope.auditStatus = "";
        thisScope.businessUnit = "";
        thisScope.assignedTo = "";
        thisScope.dateAuditDue = "";

    }

    navigateToIdentification(params) {
        this.$state.go('app.auditprocess.auditidentification', params);
    }

    setPwadmin(self) {
        if(!self.domain.amPwadmin) {
            this.dataService.getAMPwadmin().then(data => {
                $log.info('get AMPWADMIN: ', data);
                if (data.data.message) {
                    self.$state.go('error', { data: data.data.message });
                } else {
                    self.domain.setAmPwadmin(data.data.pwadmin);
                }
            });
        }
    }


    canDeleteAudit() {
        let disableDelete = true;
        if (!this.userData.restrictSupplier) {
            let params = this.domain.getAmPwadmin();
            let selectedRow = this.domain.getSelectedListRow();
            if (selectedRow && selectedRow.businessUnit == this.userData.businessUnit) {
                if (!this.isAmSchedulingDisabled && this.domain.getSelectedListRow()) {
                    if (params.alwDelStatWa == "T" && selectedRow.auditStatus == "W") {
                        disableDelete = false;
                    }
                    if (params.alwDelStatAll == "T") {
                        disableDelete = false;
                    }
                }
            }
        }
        return disableDelete;
    }

    deleteWarning() {
        angular.element('#deleteWarning').modal('show');
    }

    deleteAudit() {
        let selectedRow = this.domain.getSelectedListRow();
        let query = this.domain.getQuery();

        let params = {
            amsn: selectedRow.amsn,
            businessUnit: selectedRow.businessUnit,
            queryType: query.queryType,
            conditions: query.conditions,
            loginID: this.userData.loginId
        }

        this.auditProcessService.deleteAudit(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.warningMessage = data.message
                    angular.element("#generalWarningModal").modal("show")
                } else {
                    this.reloadList(data);
                    angular.element('#audits').trigger('click');
                }

            });
    }

    canSaveOrCancelAudits() {
        let res = false;
        if(!this.domain.recordChanged) {
            return false;
        }
        if (this.userData.menuAccessMap.AMfrmAmAuditMaint384 && this.userData.menuAccessMap.AMfrmAmAuditMaint384.accessType == "E") {
            if(this.domain.getAuditIdentificationParams() && !this.domain.isAuditReadOnly){
                if (this.$state.current.name == 'app.auditprocess.auditresult') {
                    if(this.domain.auditCriteriaAndDetails) {
                        res = true;
                    } else {
                        res = false;
                    }
                } else {
                    res = true;
                }
            }
        }
        return res;
    }

    markRecordChanged() {
        this.domain.recordChanged = true;
    }

    clearRecordChanged() {
        this.domain.recordChanged = false;
    }

    canEditAudits() {
        let allowScheduling = false;
        if ((!this.userData.restrictSupplier) && this.userData.menuAccessMap.AMfrmAmAuditMaint384 && this.userData.menuAccessMap.AMfrmAmAuditMaint384.accessType == "E") {
            allowScheduling = true;
        }
        return allowScheduling;
    }

    allowPrev() {
        if(this.domain.recordChanged) {
            return false;
        }
        let result = (this.domain.currentAuditRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        if(this.domain.recordChanged) {
            return false;
        }
        let result = false;
        if ( this.domain.currentGridResults ) {
            result = (this.domain.currentAuditRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
        } 
        return result;
    }

    saveChanges(){
        this.scope.$broadcast('AM_RECORD_SAVE');
    }

    viewReactivateButton() {
        let canReactivate = false;
        if (this.domain.getSelectedListRow() && this.domain.getSelectedListRow().businessUnit == this.userData.businessUnit && this.domain.getQuery().rStatus == 'I') {
            canReactivate = true;
        }
        return canReactivate;
    }

    reactivateAudit() {
        let selectedRow = this.domain.getSelectedListRow();
        let query = this.domain.getQuery();

        let params = {
            amsn: selectedRow.amsn,
            businessUnit: selectedRow.businessUnit,
            queryType: query.queryType,
            conditions: query.conditions,
            rStatus: query.rStatus
        }

        this.auditProcessService.reactivateAudit(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    this.reloadList(data);
                }

            });
    }

    reloadList(data) {
        this.domain.clearAndInitiate();
        this.domain.setAuditList(data.auditResponseDTO);
        if (data.auditResponseDTO.length > 0 && data.auditResponseDTO.length - 1 > this.domain.currentAuditRecordIndex - 1) {
            this.domain.currentAuditRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
        } else if (data.length == 1) {
            this.domain.currentAuditRecordIndex == 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
        } else {
            this.domain.currentAuditRecordIndex = 0;
        }

        this.scope.$broadcast('AM_RELOAD');
    }


    //Schedule Audit
    scheduleAudit() {
        this.amTypeListGridConfig = this.getAmTypeListGridConfigs();
        this.auditProcessService.getAuditSchedulingTypeSelect(this.userData)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.warningMessage = data.message
                    angular.element('#warningMess').modal('show');
                } else {
                    this.amTypeListGridData = data;
                    angular.element('#AmTypeSelect').modal('show');
                }

            });

    }

    getAmTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.auditProcessService.getAmTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            mode: 'row'
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            var dataGrid = getGridInstance(this.amTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        }
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.amTypeSelectOkClick();
            }
        }
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch (e.jQueryEvent.key) {
                case "Enter":
                    e.handled = true;
                    this.amTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#AmTypeSelect').modal('hide');
                    break;
            }
        }
        return gridConfig;
    }

    amTypeSelectOkClick() {

        angular.element('#AmTypeSelect').modal('hide');

        if (this.domain.getSelectedListRow()) {
            this.unlockAudit();
        }
        let dataGrid = getGridInstance(this.amTypeListGridContainer);
        let selectedRow = dataGrid.getSelectedRowsData();

        let newAuditParams = {
            auditDTO: {
                amsn: null,
                assignedTo: null,
                assignedToName: null,
                auditApproved: null,
                auditPerformedBy: null,
                auditStatus: null,
                auditType: selectedRow[0].auditTypeCode,
                auditTypeRev: selectedRow[0].typeRev,
                auditperformedByName: null,
                businessUnit: this.userData.businessUnit,
                contract: null,
                customerName: null,
                customerNumber: null,
                dateApproved: null,
                dateCompleted: null,
                dateStarted: null,
                factoryCode: null,
                inspBy: null,
                inspByName: null,
                isAuditViewOnly: false,
                location: null,
                passFail: null,
                priorityRating: null,
                programCode: null,
                project: null,
                revision: 0,
                scheduleComments: null,
                scheduledDate: null,
                siteCode: null,
                summary: null,
                supplier: null,
                supplierName: null,
                toBeAudited: null,
                toBeAuditedName: null,
            }

        };

        this.domain.setAuditResultsParams("");
        this.domain.setAmType(selectedRow[0]);
        this.domain.setSelectedListRow(null);

        let header = {
            sequenceNumber: "",
            revision: "",
            auditType: selectedRow[0].auditTypeCode,
            auditStatus: "W",
            businessUnit: this.userData.businessUnit,
            assignedTo: "",
            dateAuditDue: ""
        }

        this.setHeaderInfo(header, this.Scope);
        this.domain.isFromUIConfiguration = false;
        this.domain.setAuditIdentificationParams(newAuditParams);
        this.$state.go('app.auditprocess.auditidentification', newAuditParams);
        // this.$state.go('app.auditprocess.auditidentification', newAuditParams);

    }
    //unlockAudit
    unlockAudit() {
        let params = {
            amSn: this.domain.getSelectedListRow().amsn,
            businessUnit: this.domain.getSelectedListRow().businessUnit,
            loginId: this.userData.loginId
        }
        this.auditProcessService.unlockAudit(params);
    }

    //navigation
    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentAuditRecordIndex > 0) {
            this.unlockAudit();
            this.domain.currentAuditRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this.Scope);
            this.scope.$broadcast('AM_RECORD_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentAuditRecordIndex < this.domain.currentGridResults.length - 1) {
            this.unlockAudit();
            this.domain.currentAuditRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this.Scope);
            this.scope.$broadcast('AM_RECORD_CHANGED');
        }

    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockAudit();
            this.domain.currentAuditRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this.Scope);
            this.scope.$broadcast('AM_RECORD_CHANGED');
        }

    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.unlockAudit();
            this.domain.currentAuditRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this.Scope);
            this.scope.$broadcast('AM_RECORD_CHANGED');
        }
    }


    setRecord(record, scope) {
        this.setHeaderInfo(record, scope);
        this.domain.setSelectedListRow(record);
        this.domain.setAmType([]);
        this.domain.setAuditIdentificationParams(record);
        this.domain.setAuditResultsParams("");
    }

    loadAndPopulateCodesInDomain() {
        this.loadLocationCodes();
        this.loadFactoryCodes();
        this.loadFracasIdentifier();
    }



    loadLocationCodes() {
        let params = {
            appliesToAm: "T",
            businessUnit: this.userData.businessUnit
        }
        if (this.domain.locationCodes && this.domain.locationCodes.length <= 0) {
            return this.dataService.getLocationCodeList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.locationCodes = data.data.locationCodesStringList;
                }
            });
        }

    }

    loadFactoryCodes() {
        let params = {
            appliesToAm: "T",
            businessUnit: this.userData.businessUnit
        }
        if (this.domain.factoryCodes && this.domain.factoryCodes.length <= 0) {
            return this.dataService.getFactoryCodeList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.factoryCodes = data.data.factoryCodesStringList;
                }
            });
        }
    }

    loadFracasIdentifier() {
        let params = {
            rStatus: "A",
            businessUnit: this.userData.businessUnit
        }
        if (this.domain.fracasIdentifierList && this.domain.fracasIdentifierList.length <= 0) {
            return this.dataService.getFracasIdentifierList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.fracasIdentifierList = data.data.fracasIdentifierStringList;
                }
            });
        }
    }


    viewInitializeButton() {
        let canView = false;
        if(this.$state.current.name != 'app.auditprocess.auditidentification') {
            return canView;
        }
        if(!this.userData.restrictSupplier && this.domain.amRecord.auditStatus == 'W' && this.domain.amRecord.amsn && this.domain.amRecord.amsn > 0 && !this.domain.auditIdentificationTabParams.isAuditViewOnly) {
            canView = true;
        }
        return canView;
    }

    clickInitiate() {
        this.scope.$broadcast('AM_INITIATE');
    }

    viewReassignButton() {
        let canView = false;
        if(this.$state.current.name == 'app.auditprocess.auditlist') {
           //
        }
        if(this.$state.current.name == 'app.auditprocess.auditidentification') {
            if(!this.userData.restrictSupplier && this.domain.amRecord && !this.domain.isAuditReadOnly) {
                canView = true;
            } else {
                canView = false;
            }
        }
        if(this.$state.current.name == 'app.auditprocess.auditresult') {
            //
        }
        return canView;
    }

    clickReassign() {
        this.scope.$broadcast('AM_REASSIGN');
    }

    setCaRequired(val) {
        this.domain.caRequired = val;
    }

    viewGenerateCAButton() {
        let canView = false;
        if (this.$state.current.name == 'app.auditprocess.auditresult' && this.domain.caRequired) {
            canView = true;
        }
        return canView;
    }

    clickGenerateCA() {
        this.scope.$broadcast('AM_GENERATE_CA');
    }

    viewOfflineButton() {
        let canView = false;
        if (this.$state.current.name == 'app.auditprocess.auditresult' && !this.domain.isFromUIConfiguration) {
            canView = true;
        }
        return canView;
    }

    clickOfflineAudit() {
        this.scope.$broadcast('AM_OFFLINE_AUDIT');
    }

    //reverse Function

    viewReverseButton() {
        let canView = false;
        if(this.$state.current.name == 'app.auditprocess.auditresult') {
            return canView;
        }
        if (this.domain.getSelectedListRow() && this.domain.getSelectedListRow().businessUnit == this.userData.businessUnit) {
            if (this.domain.getAuditList().length > 0 && this.domain.getSelectedListRow() != null) {
                if (this.domain.getAmPwadmin().alwRvrsRvsCls == "T" && this.domain.getSelectedListRow().isAuditViewOnly == false) {
                    if (this.domain.getSelectedListRow().auditStatus == "C" || this.domain.getSelectedListRow().auditStatus == "S") {
                        canView = true;
                    }
                }
                if (this.domain.getAmPwadmin().alwRvrsRvsOther == "T" && this.domain.getSelectedListRow().isAuditViewOnly == false) {
                    if (this.domain.getSelectedListRow().auditStatus == "S") {
                        canView = true;
                    }
                }
            }
        }
        return canView;
    }

    clickReverse() {
        if (this.domain.getSelectedListRow().auditStatus == "S") {
            angular.element('#AmRevFromS').modal('show');
        }
        else {
            angular.element('#AmRevFromC').modal('show');
        }
    }

    reverseComp() {
        angular.element('#AmRevClearReview').modal('show');
    }

    reverseAudit(input) {

        let query = this.domain.getQuery();

        let params = {
            amsn: this.domain.getSelectedListRow().amsn,
            businessUnit: this.domain.getSelectedListRow().businessUnit,
            loginId: this.userData.loginId,
            clearReview: Boolean(input)
        }

        this.auditProcessService.reverseAudit(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    let AuditList = this.domain.getAuditList();
                    AuditList[this.domain.currentAuditRecordIndex] = data.amRecord;
                    this.domain.setAuditList(AuditList);
                    this.domain.setSelectedListRow(data.amRecord);
                    this.setRecord(data.amRecord, this.Scope);
                    this.scope.$broadcast('AM_RECORD_CHANGED');
                }

            });

    }

    cancelChanges() {
        if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) {
            this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex], this.Scope);
            this.scope.$broadcast('AM_RECORD_CHANGED');
            this.clearRecordChanged();
        } else {
            this.clearRecordChanged();
            this.$state.go('app.auditprocess.auditlist');
        }

    }

    // showAuditTrail() {
    //     let params = {};
    //     params.amsn = this.sequenceNumber;
    //     params.module = "AM";
    //     params.businessUnit = this.businessUnit;
        
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + '/getAuditTrail';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";
    //     this.addFieldsToDownloadForm(params, form);

    //     document.body.appendChild(form);

    // }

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
        if(!this.sequenceNumber){
            $log.info("Select Audit before continue.");
            isValid= false
            // this.warningMessage = "Select Audit before continue.";
            // angular.element('#warningMess').modal('show');
        }
        return isValid;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'am/getReport';
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";
        let params = this.prepParamsForReport();
        this.addFieldsToDownloadForm(params, form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(params, form) {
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
        params.amsn = this.sequenceNumber;
        params.businessUnit = this.businessUnit;
        return params;
    }
}

export default AuditProcessController;

