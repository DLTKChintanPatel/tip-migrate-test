// LINT_TAG 3ED2A8165B3FD7AF019D30006686193DEF50EDAFA2B24C8564A92126F7E498DA
/* global critCode */
'use strict';
import $log from 'hlog';
import SfeTestInspectController from '../sfetestinspect.controller';
import lodash from 'lodash';
import GridController from '../../../grid/grid.controller';
import { gridSelectAll, gridSelectRows, gridGetSelectedRowKeys, getToolBarConfig, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class SourceNcCriteriaSelectController extends SfeTestInspectController {
    constructor(sfeTestInspectNcCreateService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, ncListService, messageDialogBoxService, $compile) {
        super('sfeTestinspectnccreate', dataService, shopfloorexecutiondomain, sfeTestInspectNcCreateService, $state, $stateParams, $q, $scope, $timeout, $compile);
        this.dataService = dataService;
        this.domain = shopfloorexecutiondomain;
        this.entryStateParams = $stateParams.data;
        this.sfeTestInspectNcCreateService = sfeTestInspectNcCreateService;
        this.ncListService = ncListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.siRecordData = $stateParams.data.nonconformanceListDto;
        this.userData = this.dataService.getUser().getUserData();
        this.serialNums = $stateParams.data.nonconformanceListDto.defects[0].serials;
        this.createDefectList(this.siRecordData.defects[0]);
        this.sourceNcGridContainer = 'sourceNcGridContainer';
        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        //If we are looping back from NC Create, exculde NCs already used.
        // let unUsed = this.failedCriteria.filter(row =>{
        //     return row.consumed === false;
        // });
        // this.failedCriteria = unUsed;
        this.activate();
        this.store = {};
        this.selectedfailedCritData = {};
        this.hasSelected = false;
        this.sourceNcgridCanEdit = true;
        this.sourceNCGenericName = this.enums.SOURCE_NC_GENERIC_NAME;
        this.isSerialized = this.siRecordData.isSerialized; //view is not shown if isSerialized is false.

        this.gridConfiguration = this.getGridConfiguration();

        if (this.vari) {
            this.gridConfiguration = this.getGridConfiguration(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfiguration = self.getGridConfiguration(self.vari);
            });
        }
        //super.activate();

        // if (!this.isSerialized) {  //For Non-serialized W/O all criteria are used to generate the NC.
        //     this.entryStateParams.allCriteriaUsed = true;
        //     this.selectedCriteria = angular.merge([], this.failedCriteria);
        //     this.generateNC();
        // } else {
        //     //JPC 3/14/16 ID#32159 Had to use this timeout solution with dxdatagrid version 15.2.5 and 15.2.7. With 15.2.4 the onInitialized event was used.
        //     setTimeout(()=>{
        //         //$("#gridContainer").dxDataGrid('instance').selectAll();
        //          gridSelectAll(this.sourceNcGridContainer);
        //     }, 250);
        // }
    }

    activate() {
        super.activate();
        this.isNcCreating = true;
        this.lookUp = {};
        this.ncRecord = {};
        this.ncLineItem = {};
        this.ncRecordParams = {};
        this.ncType = this.domain.getNcType();
        this.serialMaster = [];
    }

    createDefectList(defectData) {
        this.defectList = [];
        let param = {
            "critCode":        defectData.critCode,
            "critSN":          defectData.critSN,
            "critType":        defectData.critType,
            "defectCode":      defectData.defectCode,
            "defectQty":       defectData.failQty,
            "instructions":    defectData.instructions,
            "defectLocation":  defectData.defectLocation,
            "remarks":         defectData.remarks,
            "measurementText": defectData.measurementText,
            "loginId":         defectData.loginId,
            "modLinkFrom":     defectData.modLinkFrom,
            "modLinkSn":       defectData.modLinkSn,
            "serials":         defectData.serials,
            "componentPart":   defectData.componentPart,
            "componentSerial": defectData.componentSerial,
            "refDesignator":   defectData.refDesignator,
            "supplier":        defectData.supplier,
            "siteCode":        defectData.siteCode,
            "serial":          null,
            "lineQty":         (this.serialNums && this.serialNums.length > 0) ? 1 : this.siRecordData.ncQtyNc
        };
        if (this.serialNums && this.serialNums.length > 0) {
            for (var i = 0; i < this.serialNums.length; i++) {
                let tempParam = angular.copy(param);
                tempParam.serial = this.serialNums[i];
                this.defectList.push(tempParam);
            }
        } else {
            this.defectList.push(param);
        }
    }

    getGridConfiguration() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.sfeTestInspectNcCreateService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":                    'vm.results',
            'editing.allowUpdating':         false,
            'editing.allowDeleting':         false,
            'editing.allowAdding':           false,
            'editing.allowColumnResizing':   true,
            'editing.allowColumnReordering': true,
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.hasSelected = e.selectedRowsData.length > 0;
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectAll();
            }
        };
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        };

        gridConfig['onInitialized'] = (e) => {
            $log.info('onInitialized', e);
            e.component.selectAll();
        };

        gridConfig['paging'] = { "pageSize": 10 };
        return gridConfig;
    }

    onclickCreateNC() {
        $log.info('Create NC Onclick');  //Only gives the Key row.
        let selectedKeys = gridGetSelectedRowKeys(this.sourceNcGridContainer);
        $log.info('Selected key row: ', selectedKeys);
        if (selectedKeys.length > 0) {
            this.generateNC();
        }
    }
    generateNC() {
        $log.info('Selected Criteria: ');
        this.createNc();
    }

    onclickCancel() {
        this.$state.go(this.entryStateParams.fromState, { "data": this.entryStateParams.nonconformanceListDto });
    }
    createNc() {
        //Clear domain data
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        this.sfeTestInspectNcCreateService.getNcTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    let self = this;
                    this.ncTypeListGridData = data.ncTypeList.filter(function(obj) {
                        if (self.$state.previousState.name.includes('app.testinspect')) {
                            if (obj.appliesToSn == 'T') {
                                return obj;
                            }
                        } else if (obj.appliesToSfeSn == 'T') {
                            return obj;
                        }
                    });
                    angular.element('#NcTypeSelect').modal('show');
                }
            });
    }

    getNcTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncListService.getNcTypeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.ncTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.ncTypeSelectOkClick();
            }
        };
        gridConfig['onKeyDown'] = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch (e.jQueryEvent.key) {
                case "Enter":
                    e.handled = true;
                    this.ncTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#NcTypeSelect').modal('hide');
                    break;
            }
        };
        return gridConfig;
    }

    ncTypeSelectOkClick() {
        $log.info('Submit NC type');
        let dataGrid = getGridInstance(this.ncTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);

        if (selectedRows.length > 0) {
            // if(this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn){
            //     super.unlockNc(this.domain.getNcData().ncRecord.ncsn);
            // }
            // if (this.ncPwAdmin.allowViewWdPriorToWcl == 'F') {
            //     $('#ncDisposition').hide();
            // }
            let ncType = selectedRows[0];
            this.domain.clear();
            this.domain.setNcType(ncType);
            angular.element('#NcTypeSelect').modal('hide');
            this.saveNcDataToDb();
        }
    }

    saveNcDataToDb(accepted) {
        this.ncRecord.ncPn = this.entryStateParams.nonconformanceListDto.partNumber;
        this.ncRecord.workOrder = this.entryStateParams.nonconformanceListDto.workOrder;
        this.ncRecord.ncLn = this.entryStateParams.nonconformanceListDto.lineNumber;
        this.ncRecord.ncSupplier = this.defectList[0].supplier, // Here we use this.defectList[0] because we have supplier and site code only in single defects
        this.ncRecord.supplier = this.defectList[0].supplier;
        this.ncRecord.ncReleaseNum = this.entryStateParams.nonconformanceListDto.releaseNumber;
        this.ncRecord.businessUnit = this.userData.businessUnit;
        this.ncRecord.ncType = this.domain.getNcType().typeCode;
        this.ncRecord.ncTypeRev = this.domain.getNcType().typeRev;
        this.ncRecord.ncInspector = this.userData.loginId;
        this.ncRecord.ncDateCreat = this.getCurrentDate();
        this.ncRecord.ncQtyNc = this.entryStateParams.nonconformanceListDto.ncQtyNc;
        this.ncRecord.ncLotQty = this.entryStateParams.nonconformanceListDto.ncQtyNc;
        this.ncRecord.ncQtyInsp = this.entryStateParams.nonconformanceListDto.ncQtyInsp;
        this.ncRecord.siteCode = this.defectList[0].siteCode;
        this.ncRecord.customerNumber = this.userData.restrictCustomer;
        this.ncRecord.modLinkSn = this.entryStateParams.nonconformanceListDto.modLinkSn;
        //this.ncRecord.ncCommodity = this.entryStateParams.siRecordData.commRefNum;
        this.ncRecord.modLinkFrom = this.entryStateParams.nonconformanceListDto.modLinkFrom;
        this.ncRecord.stepOrderSub = this.entryStateParams.nonconformanceListDto.subStepOrder;
        this.ncRecord.stepOrder = this.entryStateParams.nonconformanceListDto.stepOrder;
        this.ncRecord.operationCode = this.entryStateParams.nonconformanceListDto.operationCode;
        this.ncRecord.ncProject = this.entryStateParams.nonconformanceListDto.project;
        if (this.ncRecord.ncDateCreat) {
            this.ncRecord.ncDateCreat = this.dateToFrmtDateDetailed(this.ncRecord.ncDateCreat);
        } else {
            this.ncRecord.ncDateCreat = $('#ncDateCreat').val() ? $('#ncDateCreat').val() : null;
        }
        this.ncRecordParams.ncLineList = [];
        //this.ncLineCritQtyCalc();
        for (let i = 0; i < this.defectList.length; i++) {
            this.createNcLine(i);
        }
        this.ncRecordParams.nonconformance = angular.copy(this.ncRecord);
        this.ncRecordParams.loginId = this.userData.loginId;
        this.ncRecordParams.businessUnit = this.userData.businessUnit;
        this.ncRecordParams.isNcCreating = true;
        this.ncRecordParams.createFromSFE = true;

        this.ncRecordParams.serialMaster = [];
        // let uniqueSerials = this.selectedCritUnqSerials();
        for (let i = 0; i < this.defectList.length; i++) {
            this.serialMasterList(this.defectList[i]);
            //}   this.serialMasterList(this.ncRecordParams.defects.serialNumber);
        }
        if (this.isNcCreating) {
            if (this.isSerialized) {
                this.ncRecordParams.isSerialized = this.isSerialized;
            } else if (this.ncRecordParams && this.ncRecordParams.serialMaster && this.ncRecordParams.serialMaster.length && this.ncRecordParams.serialMaster[0].serialNumber) {
                this.ncRecordParams.isSerialized = true;
            } else {
                this.ncRecordParams.isSerialized = false;
            }
            this.ncRecordParams.isLotControlled = false;
        }
        this.ncRecordParams.serialCreate = [];
        this.ncRecordParams.defects = [];
        for (let i = 0; i < this.defectList.length; i++) {
            this.serialCreateList(i);
            this.createNcDefects(i);
        }
        this.ncRecordParams.userAcceptedAllWarnings = accepted;

        if (this.entryStateParams.fromState === "app.testinspect.testinspectcreate") {
            this.ncRecordParams.nonconformance.ncStatus = "NEW";
            setTimeout(() => {
                this.$state.go("app.nonconformance.ncidentification", {
                    "ncType":               this.domain.getNcType(),
                    "stateToReturn":        "app.testinspect.testinspectcreate",
                    "fromModule":           "SN",
                    "ncDataInfo":           { "ncRecordParams": this.ncRecordParams, "screenName": "TEST_INSPECTION" },
                    "isCreateFromOtherMod": true });
            }, 0);
            return;
        }
        // if(cleanup){
        //     if(!ncRecordParams.isNcCreating){
        //         super.saveAndCleanup(ncRecordParams, cleanup);
        //     }
        // }else{
        this.sfeTestInspectNcCreateService.createNcFromSi(this.ncRecordParams)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    this.handleValidationErrors(message);
                } else {
                    let reqParams = {
                        "ncnumber":       data.nonconformance.ncnumber,
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "ncsn":           data.nonconformance.ncsn,
                        "siteCode":       this.ncRecord.siteCode,
                        "supplierNumber": this.ncRecord.ncSupplier,
                        "securityGroups": this.userData.securityGroups
                    };
                    this.sfeTestInspectNcCreateService.getNcRecord(reqParams)
                        .then(ncData => {
                            if (ncData.message) {
                                this.warningMessage = ncData.message;
                                angular.element('#warningMess').modal('show');
                            } else {
                                this.domain.preventOpStepSelectionChangeDueToLinkedNCInProgress = true; // User should not be able to change the Op Step selection until the 'Done' button is clicked from NC screen.
                                this.dataService.setNcData(ncData);
                                this.ncRecord = ncData.ncRecord;
                                this.scope.$emit("UPDATE_STEP_NC_STATUS");
                                this.$state.go('app.shopfloorexecution.sfenonconformance.sfencdiscrepancy');
                            }
                        });
                }
            });
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.warningMessage = '' ;
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataWarningMsgs = [];
            this.domain.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";

            Object.keys( errors ).forEach( key => {
                let valType = errors[key][0];
                if ( valType == 'V' || valType == 'N' ) {
                    self.validData = false;
                    //
                    str = self.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += ( str.replace( "%1%", key ) + '\n' );
                } else {
                    str = self.vari[0].YES_NO_VARIABLE;
                    str = str.replace("%1%", key);
                    let pair = [ key, str ];
                    self.domain.savedDataWarningMsgs.push( pair );
                }
            } );

            if ( !this.validData ) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataWarningMsgs = [];
                this.messageDialogBoxService.show(errorMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if ( this.domain.savedDataWarningMsgs.length ) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage () {
        if ( this.domain.savedDataWarningMsgs.length ) {
            let key = this.domain.savedDataWarningMsgs[0][0];
            let str = this.domain.savedDataWarningMsgs[0][1];

            let warningMessage = str;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let index = this.domain.savedDataWarningMsgs.findIndex( function ( element ) {
                        return element[0] == key;
                    } );

                    if ( index > -1 ) {
                        this.domain.savedDataWarningMsgs.splice( index, 1 );
                        this.domain.userAcceptedWarnings.push( key );
                    }
                    this.showNextWarningMessage();
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    //
                }
            });
            return false;
        } else {
            this.saveNcDataToDb(true);
            return true;
        }
    }

    softWarningMessageClickYes () {
        switch ( this.warningYesNoMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                this.saveDataToDb();
                break;
            case this.vari[0].DELETE_RECORD_CONFIRM:
                this.deleteDataFromDb();
                break;
            default:
            {
                let self = this;
                let index = this.domain.savedDataWarningMsgs.findIndex( function ( element ) {
                    return element[0] == self.domain.focusId;
                } );

                if ( index > -1 ) {
                    this.domain.savedDataWarningMsgs.splice( index, 1 );
                    this.domain.userAcceptedWarnings.push( this.domain.focusId );
                }
                this.showNextWarningMessage();
                break;
            }
        }
    }

    softWarningMessageClickNo () {
        switch ( this.warningMessage ) {
            case this.vari[0].NO_CRITERIA_LIMITATIONS_HAVE_BEEN_PROVIDED_WILL_APPLY_TO_ALL_INSPECTION:
                break;
            default:
                this.doFocus();
                break;
        }
    }

    getCurrentDate() {
        let currentDate = new Date();
        return currentDate;
    }

    createNcLine(i) {
        $log.info('createNcLine');

        let currentNumber = i;
        this.ncLineItem =
            {
                "ncsn":                       this.ncRecord.ncsn,
                "ncLetter":                   this.getLetterFromNumber(currentNumber),
                "lineQty":                    this.defectList[i].lineQty,
                "causeCode":                  '',
                "disposition":                '',
                "defectCode":                 this.defectList[i].defectCode,
                //"nclineMtsn":this.selectedfailedCritData[i].resultMtsn,
                "ncDesc":                     this.defectList[i].remarks,
                "loginid":                    null,
                "ndate":                      null,
                "canumber":                   '',
                "ncLetterOrd":                0,
                "popupComplete":              'F',
                "defectQty":                  this.defectList[i].defectQty,
                //"attachmentGrp":this.selectedfailedCritData[i].ncDiscrepancyAttachmentGrp,
                "businessUnit":               this.userData.businessUnit,
                "defectLocation":             '',
                "complainCode":               '',
                "revision":                   1,
                "isTextRevised":              'F',
                "dispPn":                     '',
                "dispPnSn":                   '',
                "childDocNcsn":               0,
                "processCode":                '',
                "isPopupRevised":             'F',
                "isAttachmentRevised":        'F',
                "detailTaskPlanReq":          this.ncType.activateDis == 'F' ? this.ncType.activateTaskPlanningDis : 'F',
                "isLetterDeleted":            'F',
                "referenceDesignator":        this.defectList[i].refDesignator,
                "investigationMtsn":          0,
                "attachmentGrpInvestigation": 0,
                "isInvestTextRevised":        'F',
                "isInvestAttachmentRevised":  'F',
                "modLinkFrom":                'SN',
                "modLinkSn":                  0
            };
        this.ncRecordParams.ncLineList.push(this.ncLineItem);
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

    serialMasterList(e) {
        let param = {
            "businessUnit": this.userData.businessUnit,
            "serialNumber": e.serial,
            "quantity":     e.defectQty,
            "modLinkFrom":  'SN',
            "receiverNum":  0
        };
        this.ncRecordParams.serialMaster.push(param);
    }

    serialCreateList(i) {
        let serial = this.defectList[i].serial;
        var letter = this.ncRecordParams.ncLineList[i].ncLetter;
        let param = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "serialNumber": serial,
            "ncLetter":     letter,
        };
        this.ncRecordParams.serialCreate.push(param);
    }

    createNcDefects(i) {
        $log.info('createNcDefects');

        let currentNumber = i;
        this.ncdefects =
            {
                "ncsn":        this.ncRecord.ncsn,
                "defectCode":  this.defectList[i].defectCode,
                "modLinkFrom": 'SN',
                "modLinkSn":   0
            };

        this.ncRecordParams.defects.push(this.ncdefects);
    }
}

export default SourceNcCriteriaSelectController;
