// LINT_TAG B45F6DEA3B44A28ABC1AA665C83C31BB28926D234F749B424ACF7410EE3E2F54
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../../grid/grid.controller';

import { openLoginIdFindForm } from '../loginIdFindForm/loginIdFindForm.controller';
import { openWorkOrderFindForm } from '../workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../partNumberFindForm/partNumberFindForm.controller';
import { openContractFindForm } from '../contractFindForm/contractFindForm.controller';
import { openProjectFindForm } from '../projectFindForm/projectFindForm.controller';
import { openCustomerFindForm } from '../customerFindForm/customerFindForm.controller';
import { openReceiverFindForm } from '../receiverFindForm/receiverFindForm.controller';
import { openPoNumberFindForm } from '../poNumberFindForm/poNumberFindForm.controller';
import { openLocationFindForm } from '../locationFindForm/locationFindForm.controller';
import { openBinLocationFindForm } from '../binLocationFindForm/binLocationFindForm.controller';
import { openWorkCenterFindForm } from '../workCenterFind/workCenterFind.controller';
import { openFactoryFindForm } from '../factoryFindForm/factoryFindForm.controller';
import { openOperationFindForm } from '../operationFindForm/operationFindForm.controller';
import { openManufacturerFindForm } from '../manufacturerFindForm/manufacturerFindForm.controller';
import { openSupplierFindForm } from '../supplierFindForm/supplierFindForm.controller';
import { openProgramFindForm } from '../programFindForm/programFindForm.controller';
import { openProcessCodeFindForm } from '../processCodeFindForm/processCodeFindForm.controller';
import { getDefaultHtmlEditorConfig } from '../../components.controller';

import Enums from '../enums';

var parentScope = {};
var cmnf;

class CopyMultiNcFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        $log.info("CopyMultiNcFormController constructor");
        this.name = 'copyMultiNcForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList("receiverNumberMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.enums =  new Enums();
        this.copyMultiNcListGridContainer = 'copyMultiNcListGridContainer';
        this.copyMultiNcListLineGridContainer = 'copyMultiNcListLineGridContainer';
        this.ncCounter = 1;
        this.newNcList = [];
        this.typeCodeList = [];
        this.newNcListLines = new Map();
        this.cmnfListIdx = -1;
        this.newNc = {};
        this.newNcLines = [];
        this.newNcLines[0] = {};
        this.redBorder = {};
        this.newNc.isCopy = false;
        this.setDefaultNcData();
        this.buildIdDisplayMap();
        this.cmnfSelectedRow = null;
        this.changed = false;
        this.userAcceptedAllWarnings = false;
        this.pheight = {
            'height':   '500px',
            'overflow': 'auto'
        };
        this.ncDateCreat = null;
        this.dueDate = null;
        $log.info("CopyMultiNcFormController mid constructor");

        cmnf = this;
        //this.buildHeight();

        $('#copyMultiNcModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#copyMultiNcModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#copyMultiNcModal').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#copyMultiNcModal').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });

        $log.info("CopyMultiNcFormController end of constructor");
    }

    buildHeight() {
        try {
            $log.info("buildHeight w", this.w);
        } catch (e) {
            $log.info("buildHeight error", e);
        }
        //this.pheight = "{'height': '" + (w.innerHeight - 100) + "px'}";
        $log.info("pheight", this.pheight);
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate, ignoreSeconds) {
        if (strDate) {
            let date = new Date(strDate);
            if (ignoreSeconds) {
                date.setSeconds(0);
            }
            return date;
        } else {
            return null;
        }
    }

    dateToFrmtDate(dateObj) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring( 0, pad.length - str.length ) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = ( month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    cmnfInitialize() {
        $log.info("cmnfInitialize");
        this.domain = parentScope.domain;

        this.typeCodeList = this.domain.typeCodeList;
        if (!this.typeCodeList) {
            let params = {};
            params.businessUnit = this.userData.businessUnit;
            params.modLinkFrom = "";
            params.typeSrClass = "";
            this.dataService.getNcTypeList(params).then(data => {
                $log.info("getNcTypeList", data);
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element('#copyMultiNcWarningMess').modal('show');
                } else {
                    this.domain.typeCodeList = data.data.ncTypeList;
                    this.typeCodeList = data.data.ncTypeList;
                }
            });
        }
        this.processCodeList = this.domain.processCodeList;
        if (!this.processCodeList) {
            this.dataService.getSrProcessCodes().then(data => {
                $log.info("getSrProcessCodes", data);
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element('#copyMultiNcWarningMess').modal('show');
                } else {
                    this.domain.processCodeList = data.data.processCodesList;
                    this.processCodeList = data.data.processCodesList;
                }
            });
        }

        let h = Math.round((this.wh - 180) * .75) + 'px';
        this.pheight = {
            'height':   h,
            'overflow': 'auto'
        };
        $log.info("pheight", this.pheight);
    }

    buildIdDisplayMap() {
        this.idDisplayMap = new Map();
        this.idDisplayMap.set("binLocationCode", "BIN_LOC_CODE");
        this.idDisplayMap.set("causeCode", "CAUSE_CODE");
        this.idDisplayMap.set("customerNumber", "CUSTOMER");
        this.idDisplayMap.set("defectCode", "DEFECT_CODE");
        this.idDisplayMap.set("defectQty", "DEFECT_QTY");
        this.idDisplayMap.set("description", "NONCONFORMANCE_DESCRIPTION");
        this.idDisplayMap.set("disposition", "PREDISPOSITION");
        this.idDisplayMap.set("dueDate", "DATE_DUE");
        this.idDisplayMap.set("lineQty", "LINE_QUANTITY");
        this.idDisplayMap.set("lotNumber", "LOT_CODE");
        this.idDisplayMap.set("manufacturer", "MANUFACTURER");
        this.idDisplayMap.set("ncContract", "CONTRACT");
        this.idDisplayMap.set("ncDateCreat", "DATE_CREATED");
        this.idDisplayMap.set("ncDrawNum", "DRAWING_NUMBER");
        this.idDisplayMap.set("ncDrawRev", "DRAWING_REVISION");
        this.idDisplayMap.set("ncEndItemSn", "END_ITEM_SN");
        this.idDisplayMap.set("ncFactoryCode", "FACTORY_CODE");
        this.idDisplayMap.set("ncInspector", "AUTHOR");
        this.idDisplayMap.set("ncLetter", "NC_LETTER");
        this.idDisplayMap.set("ncLn", "PO_LINE_NUMBER");
        this.idDisplayMap.set("ncLocation", "LOCATION_CODE");
        this.idDisplayMap.set("ncLotQty", "LOT_QTY");
        this.idDisplayMap.set("ncPn", "PART_NUMBER");
        this.idDisplayMap.set("ncPnRev", "PART_REVISION");
        this.idDisplayMap.set("ncPo", "PO");
        this.idDisplayMap.set("ncPriority", "PRIORITY_RATING");
        this.idDisplayMap.set("ncProgramcode", "PROGRAM_CODE");
        this.idDisplayMap.set("ncProject", "PROJECT");
        this.idDisplayMap.set("ncQtyInsp", "QUANTITY_INSPECTED");
        this.idDisplayMap.set("ncQtyNc", "QTY_NC");
        this.idDisplayMap.set("ncRecNum", "RECEIVER_NUMBER");
        this.idDisplayMap.set("ncReferenceDoc", "REFERENCE_DOCUMENT");
        this.idDisplayMap.set("ncSummary", "SUMMARY");
        this.idDisplayMap.set("ncSupPn", "SUPPLIER_PART_NUMBER");
        this.idDisplayMap.set("ncSupplier", "SUPPLIER");
        this.idDisplayMap.set("ncType", "NC_TYPE");
        this.idDisplayMap.set("ncTypeRev", "TYPE_REV");
        this.idDisplayMap.set("ncWhoResp", "ASSIGNED_TO");
        this.idDisplayMap.set("ncnumber", "NC_NUMBER");
        this.idDisplayMap.set("ncsn", "NCSN");
        this.idDisplayMap.set("operationCode", "OPERATION");
        this.idDisplayMap.set("processCode", "PROCESS_CODE");
        this.idDisplayMap.set("workCenter", "WORK_CENTER");
        this.idDisplayMap.set("workOrder", "WORK_ORDER");
    }

    lookupTypeCode(tc) {
        let tempType = this.typeCodeList.find(function (e) {
            return e.typeCode == tc;
        });
        if (tempType && tempType != this.typeCode) {
            this.typeCode = tempType;
            $("#ncType").val(this.typeCode.typeCode);
            $("#ncTypeRev").val(this.typeCode.typeRev);

            this.ncTypeChanged();
        }
    }

    setDefaultNcData() {
        this.newNc.ncsn = this.ncCounter + '-TBD';
        $("#ncsn").val(this.newNc.ncsn);

        this.newNc.ncnumber = 'NEW';
        this.newNc.ncStatus = 'NEW';
        this.ncDateCreat = null;
        this.dueDate = null;
        if (!this.newNc.ncWhoResp) {
            this.newNc.ncWhoResp = this.userData.loginId;
        }
        this.newNc.ncInspector = this.userData.loginId;
        for (let i = 0; i < this.newNcLines.length; i++) {
            this.newNcLines[i].ncsn = this.newNc.ncsn;
        }
        if (!this.newNcLines[0].ncLetter) {
            this.newNcLines[0].ncLetter = 'A';
        }
    }

    ncTypeChanged() {
        this.newNc.ncType = this.typeCode.typeCode;
        this.newNc.ncTypeRev = this.typeCode.typeRev;
        this.setChanged();
        //list
        // disposition
        if (this.typeCode.useDisToTypRel != this.useDisToTypRel ||
            (this.lastType != this.newNc.ncType && this.typeCode.useDisToTypRel == 'T')) {
            let params = {};
            params.loginId = this.userData.loginId;
            params.businessUnit = this.userData.businessUnit;
            params.userRelation = this.typeCode.useDisToTypRel;
            params.typeCode = this.newNc.ncType;
            this.dataService.nonconformanceDispositionCodes(params).then(data => {
                $log.info("nonconformanceDispositionCodes", data);
                if (data.data[0].message) {
                    this.warningMessage = this.getVariMessage(data.data[0].message);
                    angular.element('#copyMultiNcWarningMess').modal('show');
                } else {
                    this.dispCodeList = data.data;
                }
            });
            this.useDisToTypRel = this.typeCode.useDisToTypRel;
        }
        // cause code
        if (this.typeCode.useCcToTypeRel != this.useCcToTypeRel ||
            (this.lastType != this.newNc.ncType && this.typeCode.useCcToTypeRel == 'T')) {
            let params = {};
            params.loginId = this.userData.loginId;
            params.businessUnit = this.userData.businessUnit;
            params.userRelation = this.typeCode.useCcToTypeRel;
            params.typeCode = this.newNc.ncType;
            this.dataService.getCauseCodesForNcType(params).then(data => {
                $log.info("getCauseCodesForNcType ", data);
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element('#copyMultiNcWarningMess').modal('show');
                } else {
                    this.causeCodeList = data.data.causeRecordList;
                }
            });
            this.useCcToTypeRel = this.typeCode.useCcToTypeRel;
        }
        // defect code
        if (this.typeCode.useFactoryToDef == 'T') {
            this.defectUse = "useFactoryToDef";
        } else if (this.typeCode.useDefectLocRel == 'T') {
            this.defectUse = "useDefectLocRel";
        } else if (this.typeCode.useProcessToDefect == 'T') {
            this.defectUse = "useProcessToDefect";
        } else if (this.typeCode.useDefToTypRel == 'T') {
            this.defectUse = "useDefToTypRel";
        } else {
            this.defectUse = "";
        }
        if (this.defectUse !== this.lastDefectUse) {
            let params = {};
            params.businessUnit = this.userData.businessUnit;
            switch (this.defectUse) {
                case "useFactoryToDef":
                    params.factoryCode = this.newNc.factoryCode;
                    this.defRes = this.dataService.getDefectCodeBasedOnFactoryForNc(params).then(result => result.data);
                    break;
                case "useDefectLocRel":
                    params.defectLocation = this.newNcLines[0].defectLocation;
                    this.defRes = this.dataService.getDefectCodeBasedOnDefLocationForNc(params).then(result => result.data);
                    break;
                case "useProcessToDefect":
                    params.processCode = this.newNc.processCode;
                    this.defRes = this.dataService.getDefectCodesBasedOnProcCodeForNc(params).then(result => result.data);
                    break;
                case "useDefToTypRel": // flows into default
                default:
                    params.loginId = this.userData.loginId;
                    params.useRelation = this.typeCode.useDefToTypRel;
                    params.typeCode = this.newNc.ncType;
                    this.defRes = this.dataService.getDefectCodeBasedOnType(params).then(result => result.data);
                    this.useDefToTypRel = this.typeCode.useDefToTypRel;
                    break;
            }
            this.lastDefectUse = this.defectUse;
        } else if (this.defectUse == "useDefToTypRel" &&
            (this.typeCode.useDefToTypRel != this.useDefToTypRel ||
                (this.lastType != this.newNc.ncType && this.typeCode.useDefToTypRel == 'T'))) {
            let params = {};
            params.businessUnit = this.userData.businessUnit;
            params.useRelation = this.typeCode.useDefToTypRel;
            params.typeCode = this.newNc.ncType;
            this.defRes = this.dataService.getDefectCodeBasedOnType(params).then(result => result.data);
            this.useDefToTypRel = this.typeCode.useDefToTypRel;
        }
        this.defRes.then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#copyMultiNcWarningMess').modal('show');
            } else {
                this.defectCodeList = data.defectCodeList;
            }
        });
    }

    setChanged() {
        this.changed = true;
    }

    canCopy() {
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.allowCopyNc == 'T') {
            if (this.changed) {
                return false;
            }
            if (this.newNcList.length === 0 || this.domain.pwAdmin.allowMultipleNc == 'T') {
                return true;
            }
        }
        return false;
    }

    canCreate() {
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.allowMultipleNc == 'T' && !this.changed) {
            return true;
        }
        return false;
    }

    isPurchasingDetailEnabled() {
        return this.domain && this.domain.pwAdmin && this.domain.pwAdmin.allowViewPurchDetailsBtn == 'T';
    }

    createNc() {
        this.ncCounter++;
        this.newNc = {};
        this.newNcLines = [];
        this.newNcLines[0] = {};
        this.newNc.isCopy = false;
        this.setDefaultNcData();
        this.typeCode = null;
        this.userAcceptedAllWarnings = false;
        this.changed = false;
        this.redBorder = {};
        angular.element('#copy_Entry').trigger('click');
    }

    buildMessageString(key) {
        let str = this.vari[0].ENTER_VALID_VARIABLE;
        let displayKey = this.idDisplayMap.get(key);
        displayKey = (displayKey ? displayKey : key);
        let repStr = this.getVariMessage(displayKey);
        return str.replace("%1%", repStr);
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            angular.element('#copyMultiNcWarningMess').modal('show');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;
            this.redBorder = {};

            let errors = JSON.parse(message);
            let errorMsg = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    this.validData = false;
                    // Have to handle FORCE_MATCHING_PART differently
                    if (key == 'ncRcvrWoPn') {
                        errorMsg = this.vari[0].RCVR_WO_PN_ERROR;
                        this.focusId = 'workOrder';
                    } else {
                        this.redBorder[key] = true;
                        errorMsg += this.buildMessageString(key) + '\n';
                        if (this.focusId == "") {
                            this.focusId = key;
                        }
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#copyMultiNcWarningMess').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            // Have to handle FORCE_MATCHING_PART differently
            this.focusId = key;
            if (key == 'ncRcvrWoPn') {
                this.warningMessage = this.vari[0].RCVR_WO_PN_WARN;
            } else {
                this.warningMessage = this.buildMessageString(key);
            }
            //
            this.yesnoChoice = 'message';
            angular.element('#copyMultiNcYesNoWarnMess').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveToList();
            return true;
        }
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            if (this.focusId == 'ncRcvrWoPn') {
                this.focusId = 'workOrder';
            }

            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    clickWarningOk() {
        this.doFocus();
    }

    canDelete() {
        if (this.newNcList.length > 0 && this.cmnfListIdx >= 0 && !this.changed) {
            return true;
        }
        return false;
    }

    canSaveOrCancel() {
        if (this.changed) {
            return true;
        }
        return false;
    }

    cancelChangesWarn() {
        this.warningMessage = this.vari[0].CANCEL_CHANGES;
        this.yesnoChoice = 'cancel';
        angular.element('#copyMultiNcYesNoWarnMess').modal('show');
    }

    cancelChanges() {
        // when cancel x is clicked
        let ncsn = this.newNc.ncsn;
        let idx = this.newNcList.findIndex(function (e) {
            return e.ncsn == ncsn;
        });
        if (idx > -1) {
            this.selectNewNcListGridRow(idx);
        } else {
            this.ncCounter = ncsn - 1;
            this.createNc();
        }
        this.changed = false;
        this.redBorder = {};
    }

    buildNonconformanceDTO(row, lineArr) {
        let params = {};
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;
        params.ncsn = 0;
        params.ncnumber = row.ncnumber;
        params.ncType = row.ncType;
        params.ncTypeRev = row.ncTypeRev;
        params.ncStatus = row.ncStatus;
        params.ncWhoResp = row.ncWhoResp;
        params.ncInspector = row.ncInspector;
        params.dueDate = row.dueDate ? this.dateToFrmtDate(row.dueDate) : null;
        params.workOrder = row.workOrder;
        params.ncPn = row.ncPn;
        params.ncPnRev = row.ncPnRev;
        params.ncContract = row.ncContract;
        params.ncProject = row.ncProject;
        params.ncPriority = row.ncPriority;
        params.ncSummary = row.ncSummary;
        params.customerNumber = row.customerNumber;
        params.lotNumber = row.lotNumber;
        params.ncEndItemSn = row.ncEndItemSn;
        params.ncRecNum = row.ncRecNum;
        params.ncPo = row.ncPo;
        params.ncLn = row.ncLn;
        params.ncLocation = row.ncLocation;
        params.binLocationCode = row.binLocationCode;
        params.workCenter = row.workCenter;
        params.ncFactoryCode = row.ncFactoryCode;
        params.ncLotQty = row.ncLotQty;
        params.ncQtyInsp = row.ncQtyInsp;
        params.ncQtyNc = row.ncQtyNc;
        params.operationCode = row.operationCode;
        params.manufacturer = row.manufacturer;
        params.ncSupplier = row.ncSupplier;
        params.ncSupPn = row.ncSupPn;
        params.ncDrawNum = row.ncDrawNum;
        params.ncDrawRev = row.ncDrawRev;
        params.ncProgramcode = row.ncProgramcode;
        params.processCode = row.processCode;
        params.ncReferenceDoc = row.ncReferenceDoc;
        params.validateOnly = false;
        params.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
        params.ncline = [];
        params.releaseNum = row.releaseNum;
        params.siteCode = row.siteCode;
        for (let i = 0; i < lineArr.length; i++) {
            let line = angular.copy(lineArr[i]);
            line.ncsn = 0;
            line.loginId = this.userData.loginId;
            line.businessUnit = this.userData.businessUnit;
            params.ncline.push(line);
        }

        return params;
    }

    buildTrialReq() {
        let params = this.buildNonconformanceDTO(this.newNc, this.newNcLines);
        params.validateOnly = true;
        return params;
    }

    saveToListCheck() {
        $log.info("saveToListCheck");
        if (!this.localValidate()) {
            return;
        }
        // validate
        let request = this.buildTrialReq();
        if ( request.workOrder ) {
            this.dataService.addMRUEntry( "workOrderMRU", request.workOrder );
        }
        if ( request.ncPn ) {
            this.dataService.addMRUEntry( "partNumberMRU", request.ncPn );
        }
        if ( request.customerNumber ) {
            this.dataService.addMRUEntry( "customerNumberMRU", request.customerNumber );
        }
        if ( request.ncRecNum ) {
            this.dataService.addMRUEntry( "receiverNumberMRU", request.ncRecNum );
        }
        if ( request.workCenter ) {
            this.dataService.addMRUEntry( "workCenterMRU", request.workCenter );
        }
        if ( request.ncSupplier ) {
            this.dataService.addMRUEntry( "supplierMRU", request.ncSupplier );
        }

        this.dataService.nonconformanceCreate(request).then(data => {
            $log.info("nonconformanceCreate", data);
            if (data.data.message) {
                this.handleValidationErrors(data.data.message);
            } else {
                this.saveToList();
                this.refreshCmnfGrid();
            }
        });
    }

    saveToList() {
        $log.info("saveToList");
        // see if already in list
        let ncsn = this.newNc.ncsn;
        let idx = this.newNcList.findIndex(function (e) {
            return e.ncsn == ncsn;
        });
        if (idx < 0) {
            this.newNcList.push(angular.copy(this.newNc));
            this.newNcListLines.set(ncsn, this.newNcLines);
            this.cmnfLastRecord();
        } else {
            angular.copy(this.newNc, this.newNcList[idx]);
            this.newNcListLines.set(ncsn, this.newNcLines);
            this.newNcLines = [];
            this.newLinesFromOld(ncsn);
            this.cmnfListIdx = idx;
            this.selectNewNcListGridRow(idx);
        }
        this.changed = false;
        this.userAcceptedAllWarnings = false;
    }

    deleteWarning() {
        //
        let t = this.vari[0].NONCONFORMANCE;
        let w = this.vari[0].YES_NO_VARIABLE_DELETE;
        this.warningMessage = w.replace("%1%", t);
        this.yesnoChoice = 'delete';
        angular.element('#copyMultiNcYesNoWarnMess').modal('show');
    }

    deleteNC() {
        let ncsn = this.newNc.ncsn;
        // find index
        let idx = this.newNcList.findIndex(function (e) {
            return e.ncsn == ncsn;
        });
        if (idx >= 0) {
            this.newNcList.splice(idx, 1);
            this.newNcListLines.delete(ncsn);
        }
        // navigate to first
        if (this.newNcList.length > 0) {
            this.cmnfFirstRecord();
        } else {
            this.ncCounter = 0;
            this.createNc();
            angular.element('#copy_Entry').trigger('click');
        }
    }

    softWarningMessageClickYes() {
        switch (this.yesnoChoice) {
            case 'delete':
                this.deleteNC();
                break;
            case 'cancel':
                this.cancelChanges();
                break;
            case 'message': {
                let index = this.savedDataWarningMsgs.indexOf(this.focusId);
                if (index > -1) {
                    this.savedDataWarningMsgs.splice(index, 1);
                }
                this.showNextWarningMessage();
                break;
            }
            case 'endSession':
                //TODO export report to
                this.readyToExit = true;
                if (this.cmnfMainGrid) {
                    this.cmnfMainGrid.exportToExcel(false);
                }
                break;
            case 'cancelSession':
                this.allDone();
                break;
            default:
                break;
        }
        this.yesnoChoice = "";
    }

    softWarningMessageClickNo() {
        switch (this.yesnoChoice) {
            case 'message':
                this.doFocus();
                break;
            case 'endSession':
                this.allDone();
                break;
            default:
                break;
        }
        this.yesnoChoice = "";
    }

    loadNewNcFromDb(row) {
        this.newNc.ncsn = row.ncsn;
        this.newNc.ncnumber = row.ncnumber;
        this.newNc.ncType = row.ncType;
        this.newNc.ncTypeRev = row.ncTypeRev;
        this.newNc.ncStatus = row.ncStatus;
        this.newNc.ncWhoResp = row.ncWhoResp;
        this.newNc.ncDateCreat = row.ncDateCreat ? this.frmtDateToDate(row.ncDateCreat) : null;
        this.newNc.dueDate = row.dueDate ? this.frmtDateToDate(row.dueDate) : null;
        this.newNc.workOrder = row.workOrder;
        this.newNc.ncPn = row.ncPn;
        this.newNc.ncPnRev = row.ncPnRev;
        this.newNc.ncContract = row.ncContract;
        this.newNc.ncProject = row.ncProject;
        this.newNc.ncPriority = row.ncPriority;
        this.newNc.ncSummary = row.ncSummary;
        this.newNc.customerNumber = row.customerNumber;
        this.newNc.lotNumber = row.lotNumber;
        this.newNc.ncEndItemSn = row.ncEndItemSn;
        this.newNc.ncRecNum = row.ncRecNum;
        this.newNc.ncPo = row.ncPo;
        this.newNc.ncLn = row.ncLn;
        this.newNc.ncLocation = row.ncLocation;
        this.newNc.binLocationCode = row.binLocationCode;
        this.newNc.workCenter = row.workCenter;
        this.newNc.ncFactoryCode = row.ncFactoryCode;
        this.newNc.ncLotQty = row.ncLotQty;
        this.newNc.ncQtyInsp = row.ncQtyInsp;
        this.newNc.ncQtyNc = row.ncQtyNc;
        this.newNc.operationCode = row.operationCode;
        this.newNc.manufacturer = row.manufacturer;
        this.newNc.ncSupplier = row.ncSupplier;
        this.newNc.ncSupPn = row.ncSupPn;
        this.newNc.ncDrawNum = row.ncDrawNum;
        this.newNc.ncDrawRev = row.ncDrawRev;
        this.newNc.ncProgramcode = row.ncProgramcode;
        this.newNc.processCode = row.processCode;
        this.newNc.ncReferenceDoc = row.ncRenferenceDoc;
        this.newNc.releaseNum = row.releaseNum;
        this.newNc.siteCode = row.siteCode;
    }

    copyNC() {
        if (this.newNcList.length == 0) {
            $log.info("copyNC from main nc list");
            //get from main
            this.newNc.isCopy = true;
            let mainrow = this.domain.getSelectedListRow();
            if (mainrow && mainrow != null) {
                let params = {
                    "ncsn":         mainrow.ncsn,
                    "loginId":      this.userData.loginId,
                    "businessUnit": this.userData.businessUnit,
                    "isNcViewOnly": true
                };
                this.dataService.getNonConformance(params).then(data => {
                    $log.info("getNonConformance", data);
                    if (data.data.message) {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element('#copyMultiNcWarningMess').modal('show');
                    } else {
                        let row = data.data;
                        this.newNcLines = row.ncline;
                        this.loadNewNcFromDb(row.ncRecord);
                        this.setDefaultNcData();
                        this.lookupTypeCode(this.newNc.ncType);
                        this.ncTypeChanged();
                    }
                });
            }
        } else {
            $log.info("copyNC from new nc list");

            if (!this.cmnfSelectedRow || (this.cmnfSelectedRow.ncsn == this.newNc.ncsn)) {
                this.ncCounter++;
            }
            // get copy from last in list
            let idx = this.newNcList.length - 1;
            let old = this.newNcList[idx];

            this.newNc = angular.copy(old);
            this.newNc.isCopy = true;
            // copy nclines
            this.newNcLines = [];
            this.newNcLines[0] = {};
            this.newLinesFromOld(old.ncsn);
            this.setDefaultNcData();
            this.lookupTypeCode(this.newNc.ncType);
            this.ncTypeChanged();
        }
        this.userAcceptedAllWarnings = false;
    }

    newLinesFromOld(ncsn) {
        let oldLines = this.newNcListLines.get(ncsn);
        for (let i = 0; i < oldLines.length; i++) {
            let newLine = angular.copy(oldLines[i]);
            this.newNcLines.push(newLine);
        }
    }

    localValidate() {
        let base = this.vari[0].ENTER_VALID_VARIABLE;
        let t;
        let sub;
        let message = "";

        if (this.typeCode.woValidate === 'V' && !this.newNc.workOrder) {
            t = this.vari[0].WORK_ORDER;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDisPre == 'T' && !this.newNcLines[0].disposition) {
            t = this.vari[0].PREDISPOSITION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDefectQty == 'T' && !this.newNcLines[0].defectQty) {
            t = this.vari[0].DEFECT_QTY;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forcePartRevision == 'T' && !this.newNc.ncPnRev) {
            t = this.vari[0].PART_REVISION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceNcSummary == 'T' && !this.newNc.ncSummary) {
            t = this.vari[0].SUMMARY;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceLotCode == 'T' && !this.newNc.lotNumber) {
            t = this.vari[0].LOT_CODE;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceInspectQty == 'T' && !this.newNc.ncQtyInsp) {
            t = this.vari[0].QUANTITY_INSPECTED;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDrawingNum == 'T' && !this.newNc.ncDrawNum) {
            t = this.vari[0].DRAWING_NUMBER;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceDrawingRev == 'T' && !this.newNc.ncDrawRev) {
            t = this.vari[0].DRAWING_REVISION;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (this.typeCode.forceReferenceDoc == 'T' && !this.newNc.ncReferenceDoc) {
            t = this.vari[0].REFERENCE_DOCUMENT;
            sub = base.replace("%1%", t);
            message = message + (message.length > 0 ? "\n" : "") + sub;
        }
        if (message.length > 0) {
            this.warningMessage = message;
            angular.element('#copyMultiNcWarningMess').modal('show');
            return false;
        }
        return true;
    }

    // Record Navigation

    cmnfAllowPrev() {
        if (this.cmnfListIdx > 0 && !this.changed) {
            return true;
        } else {
            return false;
        }
    }

    cmnfAllowNext() {
        if (this.cmnfListIdx < (this.newNcList.length - 1) && !this.changed) {
            return true;
        } else {
            return false;
        }
    }

    cmnfPrevRecord() {
        this.selectNewNcListGridRow(this.cmnfListIdx - 1);
    }

    cmnfNextRecord() {
        this.selectNewNcListGridRow(this.cmnfListIdx + 1);
    }

    cmnfFirstRecord() {
        this.selectNewNcListGridRow(0);
    }

    cmnfLastRecord() {
        this.selectNewNcListGridRow(this.newNcList.length - 1);
    }

    selectNewNcListGridRow(index) {
        if (index > -1) {
            this.cmnfListIdx = index;
            this.cmnfSelectedRow = this.newNcList[this.cmnfListIdx];
            if (this.cmnfSelectedRow) {
                let dataGrid = getGridInstance(this.copyMultiNcListGridContainer);
                dataGrid.selectRowsByIndexes(this.cmnfListIdx);
                this.cmnfCurrentLines = this.newNcListLines.get(this.cmnfSelectedRow.ncsn);
                this.newNc = angular.copy(this.cmnfSelectedRow);
                this.newNcLines = [];
                this.newLinesFromOld(this.newNc.ncsn);
                this.redBorder = {};
                this.changed = false;
            }
        }
    }

    endSession() {
        $log.info("endSession");
        this.userAcceptedAllWarnings = true;
        let createArr = [];
        // build list
        for (let i = 0; i < this.newNcList.length; i++) {
            let row = this.newNcList[i];
            let lineArr = this.newNcListLines.get(row.ncsn);
            createArr.push(this.buildNonconformanceDTO(row, lineArr));
        }

        let params = {
            "ncList": createArr
        };

        this.dataService.ncMultiCreate(params).then(data => {
            $log.info("ncMultiCreate results: ", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#copyMultiNcWarningMess').modal('show');
            } else {
                // handle return
                let ncList = data.data.ncList;
                this.newNcList = [];
                this.newNcListLines = new Map();
                //angular.element('#copy_List').trigger('click');
                for (let i = 0; i < ncList.length; i++) {
                    this.newNc = {};
                    this.loadNewNcFromDb(ncList[i]);
                    this.newNcLines = ncList[i].ncline;
                    this.newNcList.push(this.newNc);
                    this.newNcListLines.set(this.newNc.ncsn, this.newNcLines);
                }
                this.cmnfFirstRecord();

                this.warningMessage = this.vari[0].PRINT_CREATED_NC;
                this.yesnoChoice = 'endSession';
                angular.element('#copyMultiNcYesNoWarnMess').modal('show');
            }
        });
    }

    allDone() {
        angular.element('#copyMultiNcModal').modal('hide');
        this.ncCounter = 1;
        this.newNcList = [];
        this.newNcListLines = new Map();
        this.cmnfListIdx = -1;
        this.typeCode = null;
        this.newNc = {};
        this.newNcLines = [];
        this.newNcLines[0] = {};
        this.redBorder = {};
        this.newNc.isCopy = false;
        this.setDefaultNcData();
        this.cmnfSelectedRow = null;
        this.cmnfCurrentLines = null;
        this.changed = false;
        this.userAcceptedAllWarnings = false;
        this.readyToExit = false;
    }

    cancelSessionWarn() {
        if (this.newNcList.length > 0) {
            this.warningMessage = this.vari[0].CANCEL_SESSION_CHANGES;
            this.yesnoChoice = 'cancelSession';
            angular.element('#copyMultiNcYesNoWarnMess').modal('show');
        } else {
            this.cancelSession();
        }
    }

    cancelSession() {
        $log.info("cancelSession");
        //
        angular.element('#copyMultiNcModal').modal('hide');
        this.allDone();
    }

    // lookup calls
    lookupAssignedTo() {
        $log.info("lookupAssignedTo");
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.newNc.ncWhoResp != rows[0].loginId) {
            this.newNc.ncWhoResp = rows[0].loginId;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupWorkOrder() {
        $log.info("lookupWorkOrder");
        openWorkOrderFindForm(this, null, null);
        angular.element('#WorkOrderFind').modal('show');
    }
    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderFind').modal('hide');
        this.newNc.workOrder = selectedRow.workOrder;
        this.newNc.ncPn = selectedRow.partNumber;
        this.newNc.ncProject = selectedRow.project;
        this.newNc.ncPnRev = selectedRow.partRevision;
        this.newNc.planner = selectedRow.planner;
        this.newNc.ncPnDesc = selectedRow.partDesc;
        this.newNc.ncPartCriticality = selectedRow.partCriticalityCode;
        this.newNc.mslLevel = selectedRow.moistureSensitivityLevel;
        this.newNc.unitOfMeasure = selectedRow.unitOfMeasure;
        this.newNc.productGroup = selectedRow.productGroup;
        this.newNc.productSubgroup = selectedRow.productSubgroup;
        this.newNc.fracasIdentifier = selectedRow.fracasIdentifier;
        this.newNc.warehouse = selectedRow.warehouse;
        this.newNc.ncFactoryCode = selectedRow.factoryCode;
        this.newNc.ncModelNumber = selectedRow.modelNumber;
        this.newNc.ncCommodity = selectedRow.commodityCode;
        this.newNc.ncBuyer = selectedRow.partBuyer;
        this.newNc.partFamily = selectedRow.partFamily;
        this.newNc.ncPriority = selectedRow.priorityRating;
        this.newNc.ncContract = selectedRow.contract;
        this.newNc.ncDrawNum = selectedRow.drawingNumber;

        this.setChanged();

        angular.element('#copy_Entry').trigger('click');
    }

    lookupPartNumber() {
        $log.info("lookupPartNumber");
        openPartNumberFindForm(this, true);
    }
    partNumberFindFormGridClickOK(rows) {
        angular.element('#partNumberQuery').modal('hide');
        if (this.newNc.ncPn != rows[0].partNumber || this.newNc.ncPnRev != rows[0].partRevision) {
            this.newNc.ncPn = rows[0].partNumber;
            this.newNc.ncPnRev = rows[0].partRevision;
            this.newNc.ncPartCriticality = rows[0].partCriticalityCode;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupContract() {
        $log.info("lookupContract");
        openContractFindForm(this, false);
        angular.element('#contractQuery').modal('show');
    }
    contractFindFormGridClickOK(rows) {
        angular.element('#contractQuery').modal('hide');
        if (this.newNc.ncContract != rows[0].contract) {
            this.newNc.ncContract = rows[0].contract;
            this.newNc.ncProject = rows[0].project;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupProject() {
        $log.info("lookupProject");
        if (!this.typeCode) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_NC_TYPE;
            angular.element('#copyMultiNcWarningMess').modal('show');
        } else {
            let params = {
                "useProgramToProject": this.typeCode.useProgramToProject,
                "programCode":         this.newNc.ncProgramcode
            };
            openProjectFindForm(this, params, false);
            angular.element('#projectQuery').modal('show');
        }
    }

    projectFindFormGridClickOK(rows) {
        angular.element('#projectQuery').modal('hide');
        if (this.newNc.ncProject != rows[0].project) {
            this.newNc.ncProject = rows[0].project;
            this.newNc.ncContract = rows[0].contract;
            this.newNc.priorityRating = rows[0].priorityRating;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupCustomer() {
        $log.info("lookupCustomer");
        openCustomerFindForm(this, 'NC');
        angular.element('#customerQuery').modal('show');
    }
    customerFindFormGridClickOK(rows) {
        angular.element('#customerQuery').modal('hide');
        openReceiverFindForm(this);
        if (this.newNc.customerNumber != rows[0].customer) {
            this.newNc.customerNumber = rows[0].customer;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupReceiver() {
        $log.info("lookupReceiver");
        this.timeout(() => {
            openReceiverFindForm( this );
        }, 0);
        angular.element('#receiverQuery').modal('show');
    }
    receiverFindFormGridClickOK(row) {
        angular.element('#receiverQuery').modal('hide');
        if (this.newNc.ncRecNum != row.receiverNum) {
            this.newNc.ncRecNum = row.receiverNum;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupPO() {
        $log.info("lookupPO");
        openPoNumberFindForm(this);
        angular.element('#poNumberQuery').modal('show');
    }
    poNumberFindFormGridClickOK(rows) {
        angular.element('#poNumberQuery').modal('hide');
        if (this.newNc.ncPo != rows[0].poNumber || this.newNc.ncLn != rows[0].poLine) {
            this.newNc.ncPo = rows[0].poNumber;
            this.newNc.ncLn = rows[0].poLine;
            this.newNc.releaseNum = rows[0].releaseNum;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupLocation() {
        $log.info("lookupLocation");
        if (!this.typeCode) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_NC_TYPE;
            angular.element('#copyMultiNcWarningMess').modal('show');
        }
        let params = {
            "useContractToLocation": this.typeCode.useContractToLocation,
            "contract":              this.newNc.ncContract
        };
        openLocationFindForm(this, params, false);
        angular.element('#locationQuery').modal('show');
    }
    locationFindFormGridClickOK(rows) {
        angular.element('#locationQuery').modal('hide');
        if (this.newNc.ncLocation != rows[0].locateCode) {
            this.newNc.ncLocation = rows[0].locateCode;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupBinLocation() {
        $log.info("lookupBinLocation");
        openBinLocationFindForm(this);
        angular.element('#binLocationQuery').modal('show');
    }
    binLocFindFormGridClickOK(rows) {
        $log.info("binLocFindFormGridClickOK", rows);
        angular.element('#binLocationQuery').modal('show');
        if (this.newNc.binLocationCode != rows[0].binLocationCode) {
            this.newNc.binLocationCode = rows[0].binLocationCode;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupWorkCenter() {
        $log.info("lookupWorkCenter");
        openWorkCenterFindForm(this);
        angular.element('#workCenterQuery').modal('show');
    }
    workCenterFindFormGridClickOK(row) {
        angular.element('#workCenterQuery').modal('hide');
        if (this.newNc.workCenter != row.workCenter) {
            this.newNc.workCenter = row.workCenter;
            this.newNc.workCenterDesc = row.wcDesc;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupFactory() {
        $log.info("lookupFactory");
        openFactoryFindForm(this, 'NC', false);
        angular.element('#factoryQuery').modal('show');
    }
    factoryFindFormGridClickOK(rows) {
        angular.element('#factoryQuery').modal('hide');
        if (this.newNc.ncFactoryCode != rows[0].factoryCode) {
            this.newNc.ncFactoryCode = rows[0].factoryCode;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupOperation() {
        $log.info("lookupOperation");
        if (!this.typeCode) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_NC_TYPE;
            angular.element('#copyMultiNcWarningMess').modal('show');
        }
        let params = {
            "useFactoryToOperation": this.typeCode.useFactoryToOperation,
            "factory":               this.newNc.ncFactoryCode
        };
        openOperationFindForm(this, params, false);
        angular.element('#OperationFind').modal('show');
    }
    selectOperationFind(rows) {
        angular.element('#OperationFind').modal('hide');
        if (this.newNc.operationCode != rows[0].operationCode) {
            this.newNc.operationCode = rows[0].operationCode;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupManufacturer() {
        $log.info("lookupManufacturer");
        openManufacturerFindForm(this);
        angular.element('#manufacturerQuery').modal('show');
    }
    manufacturerFindFormGridClickOK(rows) {
        angular.element('#manufacturerQuery').modal('hide');
        if (this.newNc.manufacturer != rows[0].manufacturer) {
            this.newNc.manufacturer = rows[0].manufacturer;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupSupplier() {
        $log.info("lookupSupplier");
        openSupplierFindForm(this);
        angular.element('#supplierQuery').modal('show');
    }
    supplierFindFormGridClickOK(row) {
        angular.element('#supplierQuery').modal('hide');
        if (this.newNc.ncSupplier != row.supplierNumber) {
            this.newNc.ncSupplier = row.supplierNumber;
            this.newNc.siteCode = row.siteCode;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupProgramCode() {
        $log.info("lookupProgramCode");
        if (!this.typeCode) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_NC_TYPE;
            angular.element('#copyMultiNcWarningMess').modal('show');
        } else {
            let params = {
                "useContractToProgram": this.typeCode.useContractToProgram,
                "contract":             this.newNc.ncContract,
                "useProjectToProgram":  this.typeCode.useProjectToProgram,
                "project":              this.newNc.ncProject
            };
            openProgramFindForm(this, params, false);
            angular.element('#programQuery').modal('show');
        }
    }

    programFindFormGridClickOK(rows) {
        angular.element('#programQuery').modal('hide');
        if (this.newNc.ncProgramcode != rows[0].programCode) {
            this.newNc.ncProgramcode = rows[0].programCode;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    lookupProcessCode() {
        $log.info("lookupProcessCode");
        openProcessCodeFindForm(this);
        angular.element('#processCodeQuery').modal('show');
    }
    processCodeFindFormGridClickOK(rows) {
        angular.element('#processCodeQuery').modal('hide');
        if (this.newNc.processCode != rows[0].processCode) {
            this.newNc.processCode = rows[0].processCode;
            this.setChanged();
        }
        angular.element('#copy_Entry').trigger('click');
    }

    // grid setup

    getCopyMultiNcGridConfig(self) {
        let h = Math.round((this.wh - 180) * .75 * .5);
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getCopyMultiNcListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = h;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.copyMultiNcListGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && self.newNcList.length > 0) {
                if (self.cmnfListIdx < 0) {
                    self.cmnfListIdx = 0;
                }
                e.component.selectRowsByIndexes(self.cmnfListIdx);
                self.cmnfSelectedRow = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.cmnfSelectedRow = e.data;
                if (self.cmnfSelectedRow) {
                    let ncsn = self.cmnfSelectedRow.ncsn;
                    self.cmnfListIdx = self.newNcList.indexOf(e.data);
                    self.newNc = angular.copy(self.cmnfSelectedRow);
                    self.cmnfCurrentLines = self.newNcListLines.get(ncsn);
                    self.newNcLines = [];
                    self.newLinesFromOld(ncsn);
                    self.newNcLines =
                        self.changed = false;
                    self.redBorder = {};
                    angular.element('#copy_Entry').trigger('click');
                }
            }
        };
        gridConfig.onExported = (e) => {
            $log.info('exported', e);
            if (self.readyToExit) {
                self.allDone();
            }
        };
        return gridConfig;
    }

    getCopyMultiNcLineGridConfig(self) {
        let h = Math.round((this.wh - 180) * .75 * .25);
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getCopyMultiNcLineGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = h;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        return gridConfig;
    }

    refreshCmnfGrid() {
        if (!this.cmnfMainGrid) {
            if (!this.copyMultiNcListGridConfig) {
                this.copyMultiNcListGridConfig = this.getCopyMultiNcGridConfig(this);
            }
            this.cmnfMainGrid = getGridInstance(this.copyMultiNcListGridContainer);
        }
        this.cmnfMainGrid.refresh();
        if (!this.cmnfLineGrid) {
            if (!this.copyMultiNcListLineGridConfig) {
                this.copyMultiNcListLineGridConfig = this.getCopyMultiNcLineGridConfig(this);
            }
            this.cmnfLineGrid = getGridInstance(this.copyMultiNcListLineGridContainer);
        }
        this.cmnfLineGrid.refresh();
    }

    getCopyMultiNcListGridColumns(lang) {
        let columns = [
            {
                "alignment":      'center',
                "dataField":      'ncsn',
                "caption":        lang.NCSN,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment":      'center',
                "dataField":      'ncType',
                "caption":        lang.TYPE,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncTypeRev',
                "caption":        lang.TYPE_REV,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment":      'center',
                "dataField":      'ncInspector',
                "caption":        lang.AUTHOR,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncDateCreat',
                "dataType":       'date',
                "caption":        lang.DATE_CREATED,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncWhoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment":      'center',
                "dataField":      'ncPn',
                "caption":        lang.PART_NUMBER,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncSupplier',
                "caption":        lang.SUPPLIER,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncSupPn',
                "caption":        lang.SUPPLIER_PART_NUMBER,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncFactoryCode',
                "caption":        lang.FACTORY_CODE,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment":      'center',
                "dataField":      'binLocationCode',
                "caption":        lang.BIN_LOC_CODE,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncContract',
                "caption":        lang.CONTRACT,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncProject',
                "caption":        lang.PROJECT,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'ncPriority',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment":      'center',
                "dataField":      'ncLotQty',
                "caption":        lang.LOT_QTY,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncQtyNc',
                "caption":        lang.QTY_NC,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'manufacturer',
                "caption":        lang.MANUFACTURER,
                "allowExporting": false
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment":      'center',
                "dataField":      'workCenter',
                "caption":        lang.WORK_CENTER,
                "allowExporting": false
            },
            {
                "alignment":      'center',
                "dataField":      'ncSummary',
                "caption":        lang.SUMMARY,
                "allowExporting": false
            }
        ];
        return columns;
    }

    getCopyMultiNcLineGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang.NCSN
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   lang.LINE_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   lang.DEFECT_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'disposition',
                "caption":   lang.DISPOSITION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   lang.CAUSE_CODE
            }
        ];
        return columns;
    }

    IsJsonString(str) {
        if (str.indexOf('{') < 0) {
            return false;
        }
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    getVariMessage(message) {
        let warning;
        if (this.vari[0][message]) {
            warning = this.vari[0][message];
        } else {
            warning = message;
        }
        return warning;
    }

    changeWorkOrderDesc() {
        this.setChanged();
        if (this.newNc.workCenterDesc && this.newNc.workCenterDesc != null && this.newNc.workCenterDesc != "") {
            let params = {
                "description":  this.newNc.workCenterDesc,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findWorkCenterList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    if (data.data.workCenterList && data.data.workCenterList.length > 0) {
                        this.newNc.workCenterDesc = data.data.workCenterList[0].wcDesc;
                        this.newNc.workCenter = data.data.workCenterList[0].workCenter;
                    }
                }
            });
        }
    }

    changeWorkOrder() {
        this.setChanged();
        if (this.newNc.workCenter && this.newNc.workCenter != null && this.newNc.workCenter != "") {
            let params = {
                "workCenter":   this.newNc.workCenter,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findWorkCenterList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    if (data.data.workCenterList && data.data.workCenterList.length > 0) {
                        this.newNc.workCenterDesc = data.data.workCenterList[0].wcDesc;
                        this.newNc.workCenter = data.data.workCenterList[0].workCenter;
                    }
                }
            });
        }
    }

    // Purchasing Detail Button
    getPurchasingDetailInfo() {
        let ncRecord = this.newNc;
        this.purchasingDetailsData = [];
        if (ncRecord && this.userData.businessUnit &&  ncRecord.ncRecNum && ncRecord.ncPo && ncRecord.ncLn > 0) {
            let params = {
                "businessUnit":   this.userData.businessUnit,
                "receiverNumber": ncRecord.ncRecNum,
                "poNumber":       ncRecord.ncPo,
                "poLine":         ncRecord.ncLn
            };
            this.dataService.getPurchasingDetailForByReceiver(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] || data.data.message;
                    angular.element('#copyMultiNcWarningMess').modal('show');
                } else {
                    this.purchasingDetailsData = data.data.receipts || [];
                    angular.element("#purchasingDetailModal2").modal("show");
                    this.loadPurchasingDetailGrid();
                }
            });
        }
    }

    loadPurchasingDetailGrid() {
        this.purchasingDetailGridContainer = this.enums.PURCHASING_DETAILS_FOR_NC_CONTAINER_2;
        this.purchasingDetailGenericName = this.enums.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME_2;
        this.purchasingDetailGridConfig = this.getPuchasingDetailGridConfig();
    }

    getPuchasingDetailGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getReceiptsGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.height = 300;
        // gridConfig['stateStoring'] = initGridStateStoring(this, this.purchasingDetailGridContainer, this.purchasingDetailGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.purchasingDetailGridContainer, this.purchasingDetailGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    getReceiptsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVER_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'transactionType',
                "caption":   lang.TRANSACTION_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'poDistributionId',
                "caption":   lang.PO_DISTRIBUTION_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "caption":   lang.PROJECT_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'taskId',
                "caption":   lang.TASK_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOrdered',
                "caption":   lang.QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDelivered',
                "caption":   lang.QUANTITY_DELIVERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyCancelled',
                "caption":   lang.QUANTITY_CANCELED,
            },
            {
                "alignment": 'center',
                "dataField": 'hostMrpType',
                "caption":   lang.HOST_MRP_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption":   lang.HOST_LAST_IMP_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION,
            }
        ];
        return columns;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.setChanged();
                }
            });
        };
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.newNcLines[0].description',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export function openCopyMultiNcForm(pageScope) {
    angular.element('#copyMultiNcModal').modal('show');
    parentScope = pageScope;
    let h;
    if (pageScope.win) {
        h = pageScope.win.innerHeight;
        $log.info("h:", h);
    }
    cmnf.wh = (h ? h : 800);
    cmnf.cmnfInitialize();
    angular.element('#copy_Entry').trigger('click');
}

export default CopyMultiNcFormController;
