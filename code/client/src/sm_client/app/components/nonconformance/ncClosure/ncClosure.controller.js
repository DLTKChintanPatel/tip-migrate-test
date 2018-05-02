'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ncClosureController extends NonconformanceController {
    constructor(ncClosureService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncClosure', dataService, nonconformancedomain,ncClosureService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.stateName = $state.current.name;
        this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.name = 'ncClosure'
        this.ncClosureService = ncClosureService;
        this.lookUp = {};
        this.fromState = this.$state.previousState.url;
        if ( this.fromState == "/nclist" ) {
            this.directLoad = true;
            this.loadData(this);
        }
        this.siState =this.domain.getSiStateData();
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardDispoGridContainer = 'standardDispoGridContainer'
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.serialAssignGridData = [];
        this.location = $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.isNcViewOnly = false;
        this.isFirstLoad = false;
        this.isProcessVisible = true;
        this.isTaskPlanEnable = false;
        this.isFromNcUIConfig = false;
        this.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData =[];

        $scope.$on('tip:logout', (event) => {
            $log.info("ncClosure tip:logout");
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

        let self = this;
        $scope.$on('NC_RECORD_CHANGED', function(event,arg){
            self.$state.go(self.stateName, {}, {reload: self.stateName});
            self.activate();
         });
         $scope.$on('NC_RECORD_SAVE', function(event,arg){
            self.saveData();
        });

        if ( !this.directLoad ) {
            this.ncData = this.domain.getNcData();
            this.ncRecord = this.ncData.ncRecord;
            if(this.userData.restrictSupplier) {
                this.getDefaultContacts();
            }
            this.ncType = this.ncData.ncTypeObject?this.ncData.ncTypeObject:this.domain.getNcType();
            if((this.ncRecord && this.ncRecord.ncsn) || this.domain.getIsStateFromNcUIConfig() == true){
                this.activate();
            }
        }

        this.closureTextElement = {
            "id": "taclosuretext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue": "standardClosureModalValue"
        }
    }

    loadData(self) {
        this.dataReset();
        self.getNc(self.domain.getSelectedListRow()).then(data => {
            $log.info("getNc data: " + data);
            self.domain.setNcData(data.data);
            self.ncData = self.domain.getNcData();
            self.ncRecord = self.ncData.ncRecord;
            if(self.userData.restrictSupplier) {
                self.getDefaultContacts();
            }
            self.ncType = self.ncData.ncTypeObject?self.ncData.ncTypeObject:self.domain.getNcType();
            self.activate();
        });
    }

    dataReset() {
        this.ncLineItem = {};
        this.ncLineItemOrig = {};
        this.traceGridData = [];
        this.assignGridData =[];
        this.serialAssignGridData = [];
        this.ncSerialMasterListBasedOnLetterForAssign = [];
        this.ncSerialMasterListBasedOnLetterForTrace  = [];
    }

    activate() {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNCClosureData();
        this.checkIfTaskPlanExist();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsNCDrawer = {
            connectWith: '#NCClosureId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.NCDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralView = {
            connectWith: '#NCClosureId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsStandardView = {
            connectWith: '#NCClosureId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }

        this.sortableOptionsStandardView = {
            disabled: true
        }

        if(this.userData.isWebAdmin == false){
            this.sortableOptionsNCDrawer = {
                disabled : true
            }
            this.sortableOptionsGeneralView = {
                disabled : true
            }
            this.sortableOptionsStandardView = {
                disabled : true
            }
        }
    }

    initAttachmentBars() {
        this.clsAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.standardClosureAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.setupAttachBars(this.clsAttachSettings);
        this.setupAttachBars(this.standardClosureAttachSettings);
    }

    checkIfTaskPlanExist(){
        if(this.domain.getIsStateFromNcUIConfig() == false && this.ncData && ((this.ncType.activateDis == 'F' && this.ncData.nclines) || (this.ncType.activateDis == 'T' && this.ncData.nclinesD))){
            if(this.ncType.activateDispositionManager == 'T'){
                this.isTaskPlanEnable = false
            } else {
                if(this.ncType.activateDis == 'F') {
                    for(let i=0;i<this.ncData.nclines.length;i++){
                        if(this.ncData.nclines[i].detailTaskPlanReq == 'T'){
                            this.isTaskPlanEnable = true;
                            break;
                        }
                    }
                } else {
                    for(let i=0;i<this.ncData.nclinesD.length;i++){
                        if(this.ncData.nclinesD[i].detailTaskPlanReq == 'T'){
                            this.isTaskPlanEnable = true;
                            break;
                        }
                    }
                }
            }
        }
    }

    assingViewDataSources(generalView, standardView, NCDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(NCDrawerView);
    }

    defaultUiFields() {
        this.NCDrawerView = [

        ];
        this.generalView = [
            {
                id: "letterAndLine",
                elementType: "input",
                displayLabelID: "LETTER",
                isVisible: true,
                isReadOnly: true,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "letterAndLine",
            },
            {
                id: "letterHighest",
                elementType: "input",
                displayLabelID: "HIGHEST_LETTER",
                isVisible: true,
                isReadOnly: true,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "scope",
                bindValue: "highestLine",
            },
            {
                id: "loginId",
                elementType: "input",
                displayLabelID: "REVISED_BY",
                isVisible: true,
                isReadOnly: true,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "loginid",
            },
            {
                id: "ndate",
                elementType: "input",
                displayLabelID: "DATE_REVISED",
                isVisible: true,
                isReadOnly: true,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "ndate",
            },
            {
                id: "lineQty",
                elementType: "number",
                displayLabelID: "QUANTITY",
                isVisible: true,
                isReadOnly: true,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "lineQty",
                drawRedBorder: false
            },
            {
                id: "physicalQty",
                elementType: "number",
                displayLabelID: "PHYSICAL_QUANTITY",
                isVisible: true,
                isReadOnly: false,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "physicalQty",
                drawRedBorder: false
            }
        ];

        this.standardView = [
            {
                id: "clsCommentsText",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "CLS_COMMENTS",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                dataSourceName: "ncLineItem",
                bindValue: "clsCommentsText",
                attachmentSettingsName: "clsAttachSettings",
                attachmentSaveEventName: "saveClsCommentsAttachments",
                ngChangeEventName: "updateClsCommentsText",
                drawRedBorder: false,
                zoomMemoEventName: "openZoomMemoForm"
            },
        ];
    }

    loadNCClosureData() {
        this.bindDataToScreen();
        if(this.ncRecord && this.ncRecord.ncsn >0){
            super.lockNc(this.ncRecord.ncsn);
        }
    }

    /** bindDataToScreen binds the Nc Dispsotion information to the UI: Fields, grids and the Nc Dispsotion Objective attachment bar. */
    bindDataToScreen() {
        if(this.domain.getIsStateFromNcUIConfig() == false && this.ncRecord){
            if(this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T'){
                this.loadSerialAssignGridWithData();
            }
            if(this.ncData.nclinesCls && this.ncData.nclinesCls.length >0 ){
                this.ncLineItem = this.getNCLine(this.ncData.nclinesCls[0].letterAndLine);
                this.ncLineItem.lineQty = this.getLineQtyFromNclineD(this.ncLineItem.letterAndLine)
                this.scope.currentNumber = 0;
                this.scope.highestLine = this.getHighestLine();
                this.scope.lineNumber = this.getHighestNCLine().lineNumber;
                this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
                this.getAllocatedBasedOnLetter();
                this.updateViews();
            }
            else{
                this.ncLineItem ={}
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    enableDisableFields() {
        this.isNcNonTraceable = false
        this.lookUpUIElementById["physicalQty"].isReadOnly = true
        if (this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F' && this.isNcViewOnly == false) {
            this.lookUpUIElementById["physicalQty"].isReadOnly = false
            this.isNcNonTraceable = true;
        }
        if (this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F'){
            this.isNcNonTraceable = true;
        }

        if (this.ncData.ncPwadminObject.allowProcWcl == 'F' && this.ncRecord.ncStatus == 'WCL') {
            this.isProcessVisible = false;
        }

        // if(this.ncData.ncPwadminObject.allowEditTaskPlanReq == 'T'){
        //     this.lookUpUIElementById['detailTaskPlanReq'].isReadOnly = false;
        // }
    }

    drawAsterisks() {
        this.lookUpUIElementById["clsCommentsText"].isRequired = false;
        if(this.ncType.mustEnterClosureComment == "P" || this.ncType.mustEnterClosureComment == "M"){
            this.lookUpUIElementById["clsCommentsText"].isRequired = true;
        }
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true
        }
        return false
    }

    process() {
        this.processClick = true;
        this.saveData().then(data => {
            this.validateNclinesData();
        });
    }

    validateNclinesData(continueWithEmptyComments) {
        for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
            if(this.lookUpUIElementById["clsCommentsText"].isRequired && this.isNullOrEmpty(this.ncData.nclinesCls[i].closeMtsn) ){
                if(this.ncType.mustEnterClosureComment == "P"){
                    this.lookUpUIElementById["clsCommentsText"].drawRedBorder = true;
                    this.warningMessage = this.vari[0].CLS_COMMENTS_REQ + ": "+ this.ncData.nclinesCls[i].letterAndLine;
                    angular.element('#warningMess').modal('show');
                    return false;
                }else if(this.ncType.mustEnterClosureComment == "M" && !continueWithEmptyComments){
                    this.warningMessage = this.vari[0].CLS_COMMENTS_EMPTY_WARN + ": "+ this.ncData.nclinesCls[i].letterAndLine +". ";
                    angular.element('#warnOnEmptyComment').modal('show');
                    return false;
                }
            }
            if (this.getLineQtyFromNclineD(this.ncData.nclinesCls[i].letterAndLine) > this.ncData.nclinesCls[i].physicalQty) {
                this.lookUpUIElementById["physicalQty"].drawRedBorder = true;
                this.warningMessage = this.vari[0].PHYSICAL_QTY_VALIDATION + ": " + this.ncData.nclinesCls[i].letterAndLine
                angular.element('#warningMess').modal('show');
                return false;
            }
        }
        this.processToNextNcStatus();
    }

    saveData(cleanup) {
        let ncLineList = angular.copy(this.ncData.nclinesCls);
        for (var i = 0; i < ncLineList.length; i++) {
            ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
        }
        let params = {
            ncLineClsList: ncLineList,
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId
        }

        this.domain.clearMemoText();

        if (cleanup) {
            super.saveAndCleanup(params, cleanup);
        }
        else {
            return this.ncClosureService.saveNcClosure(params)
                .then(data => {
                    $log.info('Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.ncData.nclinesCls = data.ncLineClsList;
                        this.ncLineItem = this.getNCLine(this.ncLineItem.letterAndLine);
                        this.ncLineItem.lineQty = this.getLineQtyFromNclineD(this.ncLineItem.letterAndLine);
                        this.domain.setNcData(this.ncData);
                        if(!this.processClick){
                            this.checkFromState();
                        }
                        this.updateViews();
                    }
                });
        }
    }

    checkFromState(){
        if(this.siState == "app.sourceinspection.sourcenccriteriaselect"){
            this.$state.go('app.sourceinspection.sourceresults');
        }
    }

    processToNextNcStatus() {
        if (this.ncType.dfltApprGrpWcl && this.ncType.dfltApprGrpWcl === this.ncType.dfltApprGrpWcl.toLowerCase()) {
            this.ncRecord.ncWhoResp = this.ncType.dfltApprGrpWcl;
            this.processToNextStatus();
        }
        else if (this.ncType.dfltApprGrpWcl) {
            let params = {
                businessUnit: this.userData.businessUnit,
                approvalGroup: this.ncType.dfltApprGrpWcl
            }
            this.ncClosureService.getApprovalData(params).
                then(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    }
                    else {
                        this.loginIdGridData = data.loginIdList;
                        if (this.loginIdGridData && this.loginIdGridData.length > 0) {
                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                            angular.element('#loginIdModal').modal('show');
                        }
                        else {
                            this.ncRecord.ncWhoResp = data.approvalGroup
                            this.processToNextStatus();
                        }
                    }
                })
        }
        else {
            this.processToNextStatus();
        }
    }

    loginIdModalClickOk() {
        this.ncRecord.ncWhoResp = this.assignToTemp;
        angular.element('#loginIdModal').modal('hide');
        this.processToNextStatus();
    }

    loginIdModalClickCancel() {
        this.assignToTemp = null;
        angular.element('#loginIdModal').modal('hide');
    }

    processToNextStatus() {
        $log.info('processToNextStatus');
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId
        }
        this.ncClosureService.processToNextNcStatus(params)
            .then(data => {
                if (data.message) {
                    if (data.message == "TASKPLAN_INCOMPLETE_WARN" || data.message == "NO_TASKPLAN_ASSOCIATED" || data.message == "CLOSE_CA") {
                        this.warningMessage = this.vari[0][data.message]
                    } else {
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    }
                    angular.element('#warningMess').modal('show');
                }
                else {
                    let reqParams = {
                        ncnumber: data.ncRecord.ncnumber,
                        loginId: this.userData.loginId,
                        businessUnit: this.userData.businessUnit,
                        ncsn: data.ncRecord.ncsn,
                        siteCode: data.ncRecord.siteCode,
                        supplierNumber: data.ncRecord.ncSupplier,
                        securityGroups: this.userData.securityGroups
                    }
                    this.ncClosureService.getNcRecord(reqParams).
                        then(ncData => {
                            if (ncData.message) {

                            } else {
                                this.domain.setNcData(ncData);
                                this.ncRecord = ncData.ncRecord;
                                super.setHeaderInfo(this.ncRecord, this.parentScope);
                                if(this.userData.restrictSupplier) {
                                    this.getDefaultContacts();
                                }
                                // this.eraseRedBorders();
                                this.changeState();
                            }
                        })
                }
            });
    }

    changeState() {
        if (this.ncRecord.ncStatus == 'CLS') {
            this.$state.go('app.nonconformance.ncclosure', {}, { reload: true });
            if(this.siState == "app.sourceinspection.sourcenccriteriaselect"){
                this.$state.go('app.sourceinspection.sourceresults');
            }
        }
    }

    getLineQtyFromNclineD(letterAndLine) {
        let lineQty = 0;
        if(this.ncData.nclinesD){
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                if (this.ncData.nclinesD[i].letterAndLine == letterAndLine) {
                    lineQty = this.ncData.nclinesD[i].lineQty
                    break;
                }
            }
        }
        else{
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                if ((this.ncData.nclines[i].ncletter+"1") == letterAndLine) {
                    lineQty = this.ncData.nclines[i].lineQty
                    break;
                }
            }
        }

        return lineQty;
    }

    getCurrentLineIndex(letterAndLine) {
        let index = 0;
        for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
            if (this.ncData.nclinesCls[i].letterAndLine == letterAndLine) {
                index = i
            }
        }
        return index;
    }

    getHighestLine() {
        if (this.isNullOrEmpty(this.ncData.nclinesCls)) {
            return 'A1';
        }
        else {
            let highestLine = this.ncData.nclinesCls[this.ncData.nclinesCls.length - 1].letterAndLine
            return highestLine;
        }
    }

    clickPrevious() {
        $log.info('clickPrevious');
        if (this.isNullOrEmpty(this.ncData.nclinesCls) || this.ncLineItem.letterAndLine == this.ncData.nclinesCls[0].letterAndLine) {
            return;
        }
        this.saveData().then(data => {
            let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
            currentIndex = currentIndex - 1;
            this.ncLineItem = this.getNCLine(this.ncData.nclinesCls[currentIndex].letterAndLine);
            this.ncLineItem.lineQty = this.getLineQtyFromNclineD(this.ncLineItem.letterAndLine);
            this.getAllocatedBasedOnLetter();
            this.updateViews();
        });
    }

    clickNext() {
        $log.info('clickNext');
        if (this.isNullOrEmpty(this.ncData.nclinesCls) || this.ncLineItem.letterAndLine == this.scope.highestLine) {
            return;
        }
        this.saveData().then(data => {
            let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
            currentIndex = currentIndex + 1;
            this.ncLineItem = this.getNCLine(this.ncData.nclinesCls[currentIndex].letterAndLine);
            this.ncLineItem.lineQty = this.getLineQtyFromNclineD(this.ncLineItem.letterAndLine);
            this.getAllocatedBasedOnLetter();
            this.updateViews();
        });
    }

    clickFirst() {
        $log.info('clickFirst');
        if (this.isNullOrEmpty(this.ncData.nclinesCls) || this.ncLineItem.letterAndLine == this.ncData.nclinesCls[0].letterAndLine) {
            return;
        }
        this.saveData().then(data => {
            this.ncLineItem = this.getNCLine(this.ncData.nclinesCls[0].letterAndLine);
            this.ncLineItem.lineQty = this.getLineQtyFromNclineD(this.ncLineItem.letterAndLine);
            this.getAllocatedBasedOnLetter();
            this.updateViews();
        });
    }

    clickLast() {
        $log.info('clickLast');
        if (this.isNullOrEmpty(this.ncData.nclinesCls) || this.ncLineItem.letterAndLine == this.scope.highestLine) {
            return;
        }
        this.saveData().then(data => {
            this.ncLineItem = this.getNCLine(this.ncData.nclinesCls[this.ncData.nclinesCls.length - 1].letterAndLine);
            this.ncLineItem.lineQty = this.getLineQtyFromNclineD(this.ncLineItem.letterAndLine);
            this.getAllocatedBasedOnLetter();
            this.updateViews();
        });
    }

    clickCancel() {
        $log.info('clickCancel');
        let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        this.ncLineItem = this.ncData.nclinesCls[currentIndex] = jQuery.extend(true, {}, this.ncLineItemOrig);
        this.updateViews();
    }

    getNCLine(letterAndLine) {
        this.resetMemoTextFlags();
        if (letterAndLine != '') {
            if (this.ncData.nclinesCls && this.ncData.nclinesCls.length > 0) {
                for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
                    if (this.ncData.nclinesCls[i].letterAndLine === letterAndLine) {
                        return this.ncData.nclinesCls[i];
                    }
                }
            }
        }
        return {};
    }

    getHighestNCLine() {
        if (this.ncData.nclinesCls && this.ncData.nclinesCls.length > 0) {
            return this.ncData.nclinesCls[this.ncData.nclinesCls.length - 1];
        }
        return {};
    }

    updateViews() {
        $log.info('updateViews');
        this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
        // this.formatDate();
        this.clsAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        this.loadMemoTextForLetter();
        this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);
    }

    updateMemosTextForLetter() {
        if (this.ncLineItem.isTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.closeMtsn, this.ncLineItem.clsCommentsText);
        }
    }

    loadMemoTextForLetter() {
        let descriptionMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncLineItem.closeMtsn,
            businessUnit: this.userData.businessUnit
        };

        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            let clMemoText = this.domain.getMemoText(descriptionMemoReqDto.mtsn);

            if (clMemoText != null) {
                this.ncLineItem.clsCommentsText = clMemoText;
            } else {
                return this.ncClosureService.getMemoText(descriptionMemoReqDto)
                    .then(data => {
                        this.ncLineItem.clsCommentsText = data.text;
                        this.domain.setMemoText(descriptionMemoReqDto.mtsn, data.text);
                    });
                }
        } else {
            this.ncLineItem.clsCommentsText = '';
        }
    }

    saveClsCommentsAttachments(attachmentGrp) {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
    }

    updateClsCommentsText() {
        console.log("updateClsCommentsText");
        this.ncLineItem.isTextRevised = 'T';
    }

    resetMemoTextFlags() {
        if (this.ncData.nclinesCls) {
            for (let i = 0; i < this.ncData.nclinesCls.length; i++) {
                this.ncData.nclinesCls[i].isTextRevised = 'F';
                this.ncData.nclinesCls[i].isAttachmentRevised = 'F';
            }
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isNcViewOnly = true;
        this.clsAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let ncType = this.ncType.typeCode
        let params = {
            loginId: this.userData.loginId,
            screenName: this.name,
            typeCode: ncType,
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result => {
            if (result && angular.isString(result.layoutObject)) {
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if (uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
                    let allElementsById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                    if (uiLayoutObj.generalView) {
                        this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allElementsById);
                    }
                    if (uiLayoutObj.standardView) {
                        this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allElementsById);
                    }
                    if (uiLayoutObj.NCDrawerView) {
                        this.NCDrawerView = this.mergeUiLayout(uiLayoutObj.NCDrawerView, this.NCDrawerView, allElementsById);
                    }
                }
            }
            else {
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:" + params.screenName + " type:" + ncType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);
            let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if (this.isNullOrEmpty(this.ncData.nclinesD) && (this.domain.getIsStateFromNcUIConfig() == false)) {
                this.setScreenViewOnly();
                this.isFirstLoad = true;
            }
            super.setHeaderInfo(this.ncRecord, this.parentScope);
            if(this.domain.getIsStateFromNcUIConfig() == true){
                // this.setScreenViewOnly();
                this.isNcViewOnly = true;
                this.isFromNcUIConfig = true;
            }
            else if(!this.userData.restrictSupplier){
                if(this.ncRecord && this.ncRecord.ncStatus){
                    if((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || this.ncRecord.ncStatus != 'WCL' || this.ncData.recordAlreadyLocked == true ){
                        this.setScreenViewOnly();
                    }
                }
                else{
                    this.setScreenViewOnly();
                }
            }
            else if(this.userData.restrictSupplier){
                if(this.ncRecord && this.ncRecord.ncStatus){
                    //TODO: Need to remove after TUG
                    // if(!this.userData.menuAccessMap.PStsClosure349 && this.userData.isWebAdmin != true){
                    //     this.$state.go('error', { data: "User do not have access to the screen: Closure (CLS)" });
                    // }
                    // else if((this.userData.menuAccessMap.PStsClosure349.accessType == 'V' && this.userData.isWebAdmin != true) || this.ncRecord.ncStatus != 'WCL'){
                    //     this.setScreenViewOnly();
                    // }
                    if((this.userData.menuAccessMap.PSfrmNcProcess65 && this.userData.menuAccessMap.PSfrmNcProcess65.accessType == 'V') || this.ncRecord.ncStatus != 'WCL' || this.ncData.recordAlreadyLocked == true || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC)){
                        this.setScreenViewOnly();
                    }

                }
                else {
                    this.setScreenViewOnly();
                }
            }
            else {
                this.setScreenViewOnly();
            }
            if(this.isFromNcUIConfig != true){
                this.enableDisableFields();
            }

            // this.updateViews();
            this.drawAsterisks();
        });
    }

    openTaskPlanning() {
        $log.info('openTaskPlanning');
        let params = {
            currentLetter: this.ncLineItem.ncLetter,
            fromState: this.$state.current.name,
            recordIsViewOnly: this.isNcViewOnly,
            lineNumber: this.ncLineItem.lineNumber
        }
        this.$state.go('app.nonconformance.nctaskplan', params);
    }

    getDefaultContacts() {
        if(this.ncRecord){
            let params = {
                "supplier": this.ncRecord.ncSupplier,
                "siteCode": this.isNullOrEmpty(this.ncRecord.siteCode)? 'N/A' : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            }
            this.dataService.getSupplierDefaultContacts(params).then(data =>{
                if (data.data.message){
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP
                    angular.element('#warningMess').modal('show');
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    reassignNcPrompt(){
         if(!this.isNullOrEmpty(this.ncRecord.ncsn)){
            if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
                this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                angular.element('#warningMess').modal('show');
            } else{
                angular.element('#reassignModel').modal('show');
                openReassignModal(this.ncType, this, "NC");
            }
         }
         else{
             this.warningMessage = this.vari[0].SAVE_NC_FIRST
             angular.element('#warningMess').modal('show');
         }
    }

    reassignNc(newWhoResp){
        if(!this.isNullOrEmpty(this.ncRecord.ncsn)){
            let params = {
                businessUnit: this.userData.businessUnit,
                supplierNumber: this.ncRecord.ncSupplier,
                ncsn: this.ncRecord.ncsn,
                reassignComntText: this.reassignComntText? this.reassignComntText : null,
                newNcWhoResp: newWhoResp,
                isSupplier: this.userData.restrictSupplier? true: false
            }
            this.dataService.reassignNc(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    this.updateNcRecordFieldAfterReassign(data.data.ncRecord);
                    this.warningMessage = this.vari[0].NC_REASSIGNED_TO + " " + data.data.ncRecord.ncWhoResp;
                    angular.element('#warningMess').modal('show');
                }
            });
        }
        else{
            this.warningMessage = this.vari[0].SAVE_NC_FIRST
            angular.element('#warningMess').modal('show');
        }
    }

    updateNcRecordFieldAfterReassign(ncRecord) {
        this.ncRecord.whoModified = ncRecord.whoModified,
        this.ncRecord.dateModified = ncRecord.dateModified,
        this.ncRecord.revision = ncRecord.revision,
        this.ncRecord.nextEscDate = ncRecord.nextEscDate,
        this.ncRecord.lastEscLoginId = ncRecord.lastEscLoginId,
        this.ncRecord.ncWhoResp = ncRecord.ncWhoResp,
        this.ncRecord.nonconformPk = ncRecord.nonconformPk
        super.setHeaderInfo(this.ncRecord, this.parentScope);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let ncType = this.ncType.typeCode;
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let NCDrawerView = this.getViewWithoutDataSources(this.NCDrawerView);

        let uiLayout = { generalView: generalView, standardView: standardView, NCDrawerView: NCDrawerView };
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties.

        let params = {
            loginId: this.userData.loginId,
            screenName: this.name,
            typeCode: ncType,
            businessUnit: this.userData.businessUnit,
            layoutObject: uiLayoutString
        }
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }

    allocatedDeallocate() {
        angular.element("#allocateDeallocate").modal('show');
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignGridConfig();
    }

    closeAllocateDeallocate() {
        this.saveData();
    }

    getSerialAssignGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncClosureService.getSerialAssignGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        }
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    loadSerialAssignGridWithData() {
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    /* Trace grid */
    getTraceGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncClosureService.getTraceGridColumns(this.vari[0]);
        gridConfig['height'] = 200;
        gridConfig['scrolling'] = {
            mode: 'infinte'
        }
        gridConfig['selection'] = {
            mode: 'multiple'
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClickForTrace', e);
            this.setDataToGlobalVar(e)
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.setDataToGlobalVar(e)
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncClosureService.getAssignGridColumns(this.vari[0]);
        gridConfig['height'] = 200;
        gridConfig['scrolling'] = {
            mode: 'infinte'
        }
        gridConfig['selection'] = {
            mode: 'multiple'
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClickForAssign', e);
            this.setDataToGlobalVar(e)
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.setDataToGlobalVar(e)
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    setDataToGlobalVar(e) {
        this.moveData = e.component.getSelectedRowsData()
        this.eventObjFor = e
    }

    moveTraceToAssign() {
        this.insertNcSerialCls(this.moveData)
    }

    moveAssignToTrace() {
        this.deleteNcSerialCls(this.moveData)
    }

    loadAllocateDeallocateTrace(ncSerialMasterListBasedOnLetterForTrace) {
        this.traceGridData = [];
        if (ncSerialMasterListBasedOnLetterForTrace) {
            for (var i = 0; i < ncSerialMasterListBasedOnLetterForTrace.length; i++) {
                let element = {
                    ncsn: ncSerialMasterListBasedOnLetterForTrace[i].ncsn,
                    ncLetter: this.ncLineItem.ncLetter,
                    serialNumber: ncSerialMasterListBasedOnLetterForTrace[i].sn,
                    lotCode: ncSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    dateCode: ncSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    heatCode: ncSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    businessUnit: ncSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    quantity: ncSerialMasterListBasedOnLetterForTrace[i].quantity,
                    ncTransactSn: ncSerialMasterListBasedOnLetterForTrace[i].ncTransactSn
                }
                this.traceGridData.push(element);
            }
        }
    }

    loadAllocateDeallocateAssign(ncSerialMasterListBasedOnLetterForAssign) {
        this.assignGridData = [];
        if (ncSerialMasterListBasedOnLetterForAssign) {
            for (var i = 0; i < ncSerialMasterListBasedOnLetterForAssign.length; i++) {
                let element = {
                    ncsn: ncSerialMasterListBasedOnLetterForAssign[i].ncsn,
                    ncLetter: this.ncLineItem.ncLetter,
                    serialNumber: ncSerialMasterListBasedOnLetterForAssign[i].sn,
                    lotCode: ncSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    dateCode: ncSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    heatCode: ncSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    businessUnit: ncSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    quantity: ncSerialMasterListBasedOnLetterForAssign[i].quantity,
                    ncTransactSn: ncSerialMasterListBasedOnLetterForAssign[i].ncTransactSn
                }
                this.assignGridData.push(element);
            }

        }
        this.serialAssignGridData = this.assignGridData;
    }

    getAllocatedBasedOnLetter(notUpdateViews) {
        if (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') {
            let params = {
                ncsn: this.ncRecord.ncsn,
                businessUnit: this.userData.businessUnit,
                ncLetter: this.ncLineItem.ncLetter,
                lineNumber: this.ncLineItem.lineNumber
            }
            this.ncClosureService.getAllocatedBasedOnLetterForCls(params)
                .then(data => {
                    if (data.message) {

                    }
                    else {
                        if (data.ncSerialMasterList || data.ncSerialMasterForUnassigned) {
                            this.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                            this.ncSerialMasterListBasedOnLetterForTrace = data.ncSerialMasterForUnassigned;
                            this.loadAllocateDeallocateAssign(this.ncSerialMasterListBasedOnLetterForAssign);
                            this.loadAllocateDeallocateTrace(this.ncSerialMasterListBasedOnLetterForTrace);
                        }
                    }
                    this.updateQuantityBasedOnGrid();
                    if (notUpdateViews) {

                    } else {
                        this.updateViews();
                    }
                });
        }
        this.updateViews();
    }

    insertNcSerialCls(moveData) {
        let ncSerailClsList = [];
        for (var i = 0; i < moveData.length; i++) {
            let element = {
                ncsn: moveData[i].ncsn,
                ncLetter: moveData[i].ncLetter,
                businessUnit: moveData[i].businessUnit,
                ncTransactSn: moveData[i].ncTransactSn,
                quantity: moveData[i].quantity,
                lineNumber: this.ncLineItem.lineNumber
            }
            ncSerailClsList.push(element);
        }
        let params = {
            ncSerialClsList: ncSerailClsList
        }
        this.ncClosureService.saveNcSerialClsPerLetterPerTracebility(params)
            .then(data => {
                if (data.message) {

                } else {
                    this.getAllocatedBasedOnLetter(true);
                    this.moveData = [];
                }
            });

    }

    deleteNcSerialCls(moveData) {
        let ncSerailClsList = [];
        for (var i = 0; i < moveData.length; i++) {
            let element = {
                ncsn: moveData[i].ncsn,
                ncLetter: moveData[i].ncLetter,
                businessUnit: moveData[i].businessUnit,
                ncTransactSn: moveData[i].ncTransactSn,
                quantity: moveData[i].quantity,
            }
            ncSerailClsList.push(element);
        }
        let params = {
            ncSerialClsList: ncSerailClsList
        }
        this.ncClosureService.deleteNcSerialCls(params)
            .then(data => {
                if (data.message) {

                } else {
                    this.getAllocatedBasedOnLetter(true);
                    this.moveData = [];
                }
            });
    }

    updateQuantityBasedOnGrid() {
        if (this.serialAssignGridData) {
            let quantity = 0;
            for (let i = 0; i < this.serialAssignGridData.length; i++) {
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }
            this.ncLineItem.physicalQty = quantity;
            this.updateViews();
        }
    }

    showStandardClosure() {
        this.standardClosureGridConfig = this.getStandardClosureGridConfig();
        this.standardClosureModalValue = '';
        this.ncClosureService.getStandardClosureData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    this.standardClosureGridData = data.standardClosure;

                    // this.domain.setCAList(this.caListGridData);
                }
            });
        angular.element('#standardClosureSelect').modal('show');
    }

    getStandardClosureGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncClosureService.getStandardClosureGridColumns(this.vari[0]);
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        }
        gridConfig['paging'] = {
            pageSize: 3
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
                this.getStandardClosureMemoText(e.selectedRowsData[0]);
            }
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    getStandardClosureMemoText(selectedRowData) {
        $log.info('getStandardClosureMemo()', angular.toJson(selectedRowData));
        let standardClosureMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: selectedRowData.standCloseMtsn,
            businessUnit: selectedRowData.businessUnit
        };
        if (standardClosureMemoReqDto.mtsn != null && standardClosureMemoReqDto.mtsn != 0) {
            this.ncClosureService.getMemoText(standardClosureMemoReqDto)
                .then(data => {
                    this.standardClosureModalValue = data.text;
                });
        } else {
            this.standardClosureModalValue = '';
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit
        this.standardClosureAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardClosure() {
        this.ncLineItem.clsCommentsText = (this.ncLineItem.clsCommentsText || '') + '\n' + (this.standardClosureModalValue || '');
        this.updateClsCommentsText();

        if (this.standardClosureAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO = {
                copyFromAttachmentDTO: {},
                copyToAttachmentDTO: {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardClosureAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardClosureAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardClosureAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.clsAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.clsAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.clsAttachSettings.attachmentGrp;

            this.dataService.copyAttachments(copyAttachmentsDTO)
                .then(result => {
                    this.ncLineItem.attachmentGrp = this.clsAttachSettings.attachmentGrp = result.data;
                    this.ncLineItem.isAttachmentRevised = 'T';
                });
        }
    }

    getLoginIdGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncClosureService.getLoginIdGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.loginIdContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.setData(e.component.getSelectedRowsData(0)[0]);
            }
            else {
                this.setData(e.component.getSelectedRowsData(0));
            }

        }
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick getLoginIdGridConfig', e);
            this.setData(e.data)
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    setData(data) {
        if (data) {
            this.assignToTemp = data.loginid;
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.ncRecord) {
            switch(eventType) {
                case "stateChange":
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    if ((!super.getGoingToState().includes("app.nonconformance") || super.getGoingToState().includes("app.nonconformance.nclist")) && this.ncRecord && this.ncRecord.ncsn) {
                        super.unlockNc(this.ncRecord.ncsn);
                    } else {
                        this.updateMemosTextForLetter();
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    if (this.clsAttachSettings.viewingDoc || this.standardClosureAttachSettings.viewingDoc) {
                        this.clsAttachSettings.viewingDoc = false;
                        this.standardClosureAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                case "tip:logout":
                    super.cleanup();
                    if(this.ncRecord && this.ncRecord.ncsn >0){
                        this.saveData(true);
                        super.unlockNc(this.ncRecord.ncsn);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show")
        openZoomMemoForm(this);
    }

}

export default ncClosureController;
