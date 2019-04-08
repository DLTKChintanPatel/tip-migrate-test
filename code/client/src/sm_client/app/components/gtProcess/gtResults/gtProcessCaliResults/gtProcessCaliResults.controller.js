// LINT_TAG BB40542B7939795AC8B8F041FEF35B934F8384680179819C9B7636F6AD080601
'use strict';
import $log from 'hlog';
import GtResultController from '../gtResults.controller'
import GridController, { gridDoubleClick } from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';


class GtProcessCaliResultsController extends GtResultController {
    constructor(gtProcessCaliResultsService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, gtprocessservice) {
        super("gtProcessCaliResults",  dataService, $state, gtprocessdomain, $stateParams, $q, $scope,$timeout, gtprocessservice)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.gtProcessCaliResultsService = gtProcessCaliResultsService;
        // this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtprocessdomain;
        this.stdToolNumGridContainer = this.enums.GT_STD_TOOL_NUM_CONTAINER;
        this.stdToolNumGenericName = this.enums.GT_STD_TOOL_NUM_GENERIC_NAME;
        this.stdToolNumGridData = [];

        this.historyListGridContainer = this.enums.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];

        // let self = this;

        // this.getAttachmentSettings();
        // this.quantities = {};
        // this.previousQuantity = {};
        // $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
        //     if (this.isTraceControlled()) {
        //         this.$state.go('app.receivinginspection.traceableresult');
        //     }
        // });
        // this.loadGridData();
        // this.defaultUiFields();
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;
        this.completeLabel = this.domain.gtType.calScreenDesc + " " +this.vari[0].COMPLETE
        this.loadData();
        this.getStandardToolNumbers();
        this.getAttachmentSettings();

        if ( this.vari ) {
            this.stdToolNumGridConfig = this.getListGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.stdToolNumGridConfig = self.getListGridConfig( self );
            } );
        }
    }

    covertDateFieldsForUI(){
        if(this.currentCalibRec){
            this.currentCalibRec.dateModifiedString = this.dateToFrmtDateDetailed(this.currentCalibRec.dateModified);
            this.currentCalibRec.completeDate = this.frmtDateToDate(this.currentCalibRec.completeDate);
            this.currentCalibRec.calDueDate = this.frmtDateToDate(this.currentCalibRec.calDueDate);
            this.currentCalibRec.nextCalDate = this.frmtDateToDate(this.currentCalibRec.nextCalDate);
            this.currentCalibRec.startDate = this.frmtDateToDate(this.currentCalibRec.startDate);
        }
    }

    loadData() {
        if(this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit){
            let params = {};
            params.gtsn = this.domain.gtSelectRow.gtsn;
            params.businessUnit = this.domain.gtSelectRow.businessUnit;
            params.toolNum = this.domain.gtSelectRow.toolNum;
            this.gtProcessCaliResultsService.getGtCalibrationRecord(params).then(data => {
                if(data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                } else {
                    this.currentCalibRec = data;
                    this.orignalCalibRec = angular.copy(data);
                    this.inspectorsRemarksSettings.attachmentGrp = this.currentCalibRec ? this.currentCalibRec.attachmentGrp : 0;
                    this.covertDateFieldsForUI();
                    this.loadUILayout();
                    // this.loadGridData();
                    // this.loadResultRemarks();
                }
            });
        }
        else{
            this.loadUILayout();
        }
    }

    getStandardToolNumbers(){
        if(this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit){
            let params ={
                gtsn : this.domain.gtSelectRow.gtsn,
                businessUnit:  this.domain.gtSelectRow.businessUnit
            }
            this.gtProcessCaliResultsService.getGtStdToolsUsed(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                }
                else{
                    this.stdToolNumGridData = data.standardToolUsedList || [];
                    this.origStdToolNumGridData = angular.copy(this.stdToolNumGridData);
                }
            })
        }
    }

    loadUILayout() {
        this.defaultUiFields();
        let uiView = this.getUILayoutView();
        if (!this.objectIsEmpty(this.currentCalibRec) && !this.objectIsEmpty(this.domain.gtSelectRow)) {
            uiView.forEach(view => {
                this.assignUILayoutDataSources(view);
            });
        }
        this.lookUpUIElementById = super.createAndLoadLookUpMap( uiView );
        if(!this.currentCalibRec.gtMasterRec){
            this.currentCalibRec.gtMasterRec = {}
        }
        this.enableDisableShowHideFields(this.lookUpUIElementById, this.currentCalibRec.gtMasterRec);
    }

    getAttachmentSettings() {
        this.inspectorsRemarksSettings = {
            "isViewOnly": this.fieldReadOnly,
            "moduleType": "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp":  0,
            "viewingDoc": false,
        };
        this.setupAttachBars(this.inspectorsRemarksSettings);
    }

    loadResultRemarks() {
        let self = this;
        this.getMemoText(this.domain.modifiedRiIdentRec.riRecord.lotResultMtsn).then(data => {
            self.timeout(function() {
                self.domain.modifiedRiIdentRec.riRecord.resultText = data;
                self.domain.riIdentRec.riRecord.resultText = data;
            });
        }).catch(err => {
            self.showWarningMessages(err);
        })
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType": "RI",
                    "rStatus": "A",
                    "mtsn": mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.text);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    inspectorsRemarksSaveEvent(attachmentGrp) {
        this.domain.modifiedRiIdentRec.riRecord.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    // loadGridData() {
    //     this.domain.RINonTraceableResultData = this.domain.modifiedRiIdentRec ? (this.domain.modifiedRiIdentRec.linkedNcRecords ? this.domain.modifiedRiIdentRec.linkedNcRecords : []) : [];
    //     this.mapSource = new DevExpress.data.DataSource({
    //         store: this.domain.RINonTraceableResultData,
    //         paginate: false
    //     });
    //     this.RINonTraceableResultGridConfig = this.getListGridConfig(this);
    // }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.stdToolNumGridContainer, self.stdToolNumGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.stdToolNumGridContainer, self.stdToolNumGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            

        };

        return gridConfig;
    }

    getUILayoutView() {
        return [this.generalFields];
    }


    defaultUiFields() {
        this.generalFields = [{
                "id": "startDate",
                "elementType": "date",
                "displayLabelID": "DATE_STARTED",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "startDate",
            },
            {
                "id": "supplier",
                "elementType": "searchableinput",
                "displayLabelID": "SUPPLIER",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "supplier",
                "ngClickEventName":  "handleSupplierFindForm",
                "isRequiredIconVisible":    false,
            },
            {
                "id": "siteCode",
                "elementType": "input",
                "displayLabelID": "SITE_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "siteCode",
                "isRequiredIconVisible":    false,
            },
            {
                "id": "cirtificateNumber",
                "elementType": "input",
                "displayLabelID": "CIRTIFICATE_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "cirtificateNumber",
            },
            {
                "id": "completeDate",
                "elementType": "date",
                "displayLabelID": "DATE_CALIBRATION_COMPLETED",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "completeDate",
                "ngBlurEventName": "",
            },
            {
                "id": "endLogin",
                "elementType": "input",
                "displayLabelID": "COMPLETED_BY",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "endLogin",
            },
            {
                "id": "calDueDate",
                "elementType": "date",
                "displayLabelID": "DATE_CURRENT_CALIBRATION_DUE",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "calDueDate",
            },
            {
                "id": "frequency",
                "elementType": "number",
                "displayLabelID": "FREQUENCY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "frequency",
                "ngBlurEventName": "",
            },
            {
                "id": "frequencyType",
                "elementType": "input",
                "displayLabelID": "FREQUENCY_TYPE",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "frequencyType",
            },
            {
                "id": "nextCalDate",
                "elementType": "date",
                "displayLabelID": "NEXT_CALIBRATION_DATE",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "nextCalDate",
            },
            {
                "id": "passOrFail",
                "elementType": "input",
                "displayLabelID": "PASS_OR_FAIL",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "passOrFail",
                "ngBlurEventName": "",
            },
            {
                "id": "ncNumber",
                "elementType": "input",
                "displayLabelID": "NC_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "ncNumber",
            },
            {
                "id": "ncStatus",
                "elementType": "input",
                "displayLabelID": "NC_STATUS",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "ncStatus",
            },
            {
                "id": "calibWithAdj",
                "elementType": "checkbox",
                "displayLabelID": "CALIBRATED_WITH_ADJUSTMENT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "calibWithAdj",
                "ngChangeEventName": "",
            },
            {
                "id": "startedBy",
                "elementType": "input",
                "displayLabelID": "STARTED_BY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "startedBy",
                "ngBlurEventName": "",
            },
            {
                "id": "whoModified",
                "elementType": "input",
                "displayLabelID": "REVISED_BY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "whoModified",
            },
            {
                "id": "dateModifiedString",
                "elementType": "input",
                "displayLabelID": "DATE_MODIFIED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "dateModifiedString",
            },
            {
                "id": "calibrationCost",
                "elementType": "number",
                "displayLabelID": "CALIBRATION_COST",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "calibrationCost",
                "ngBlurEventName": "",
            },
            {
                "id":                "toolStatus",
                "elementType":       "codeWithDescription",
                "displayLabelID":    "TOOL_STATUS",
                "isVisible":         true,
                "isReadOnly":        true,
                "dataSourceName":    "currentCalibRec",
                "dropdownselection": "assetStatusList",
                "bindValue":         "gtStatusCode",
                "codePropertyName":  "gtStatusCode",
                "descriptionPropertyName":  "statusDesc",

            },
            {
                "id":                "locationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "LOCATION_CODE",
                "isVisible":         true,
                "isReadOnly":        true,
                "dataSourceName":    "currentCalibRec",
                "bindValue":         "locationCode",
                // "ngChangeEventName": "handleCaChange",
                "ngClickEventName":  "openLocationFind",
                // "showSearch":        false,
                "isRequiredIconVisible":    false,
            },
        ];
    }

    checkSupplier(){
        if(this.currentCalibRec && this.currentCalibRec.gtsn > 0 && this.currentCalibRec.businessUnit && this.currentCalibRec.supplier && gtMasterRec.calIntOrExt == "E"){
            this.commonValidateSupplierAndGetSiteCodes(this.currentCalibRec, this.currentCalibRec.supplier, this.currentCalibRec.businessUnit);
        }
    }

    handleSupplierFindForm(){
        let params = {
            mfgOnly : this.domain.gtType.toolMfgOnly == 'T'
        }
        angular.element("#supplierQuery").modal("show");
        openSupplierFindForm(this, params);
    }

    supplierFindFormGridClickOK(selectedRow){
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow.supplierNumber){
            this.currentCalibRec.supplier = selectedRow.supplierNumber;
        }
    }

    validateSupplierAndGetSiteCodes(){
        this.checkSupplier();
    }

    openLocationFind() {
        angular.element( '#locationQuery' ).modal( 'show' );
        let lookupParams = {
            moduleType : "GT"
        }
        openLocationFindForm(this, lookupParams, false);
    }

    locationFindFormGridClickOK ( row ) {
        angular.element( '#locationQuery' ).modal( 'hide' );
        if(row && row[0].locateCode){
            this.currentCalibRec.locationCode = row[0].locateCode;
        }
    }

    openStdToolNumAuditTrail(){
        if(this.domain.gtSelectRow && this.domain.gtSelectRow.toolNum){
            let params = {
                gtsn: this.domain.gtSelectRow.gtsn,
                businessUnit: this.domain.gtSelectRow.businessUnit
            }
            this.gtProcessCaliResultsService.getGtStdToolsUsedHistoryList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                }
                else{
                    this.historyList = data.standardToolUsedHistoryList || [];
                    angular.element("#stdToolUsageAuditModal").modal("show");
                    this.stdToolNumHistoryListGridConfig = this.getAuditListGridConfig(this);
                }
            })
        }
    }


    validateBeforeSave(){
        if(this.domain.gtType.supValidate == 'V' && !this.currentCalibRec.supplier){
            this.warningMessage = this.vari[0].ENTER_VALID_SUPPLIER
            angular.element("#gtCalibResultsWarningModal").modal("show");
            return;
        }
       

    }

    validateBeforeCompletion(){
        if(!this.currentCalibRec.passOrFail){
            if(this.domain.gtType.reqPassFail == "P"){
                this.warningMessage = this.vari[0].ENTER_PASS_FAIL_VALUE_ON_REUSLTS_TAB
                angular.element("#gtCalibResultsWarningModal").modal("show");
                return;
            }
            else if(this.domain.gtType.reqPassFail == "M" && !this.skipPassFailValidation){
                this.warningYesNoMessage = this.vari[0].CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB
                angular.element("#gtCalibResultsYesNoWarningModal").modal("show");
                return;
            }
        }
        // Criteria validation  gtType.statusRequired == 'T'

    }

    warningYesNoClickYes(){
        switch(this.warningYesNoMessage){
            case this.vari[0].CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB:
                this.skipPassFailValidation = true;
                break;
            default:
                break;
        }
    }

    warningYesNoClickNo(){
        switch(this.warningYesNoMessage){
            case this.vari[0].CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB:
                this.skipPassFailValidation = false;
                setTimeout($("#passOrFail").focus(),200);
                break;
            default:
                break;
        }
    }


    warningYesNoClickYes2() {
        // if (this.addingAssociatedWO) {
        //     this.deleteAssocWOClickYes();
        // } else {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#gtCalibResultsYesNoWarningModal2').modal('hide');
        this.showNextWarningMessage();
        // }
    }

    warningYesNoClickNo2() {
        angular.element('#gtCalibResultsYesNoWarningModal2').modal('hide');
        this.doFocus();
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];

            this.focusId = key;
            this.warningYesNoMessage2 = this.vari[0].YES_NO_VARIABLE;
            this.warningYesNoMessage2 = this.warningYesNoMessage2.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]);
            
            angular.element('#gtCalibResultsYesNoWarningModal2').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            // this.saveNcDataToDb();
            return true;
        }
    }

    IsJsonString(str) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            angular.element('#gtCalibResultsWarningModal').modal('show');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    this.validData = false;
                    this.lookUpUIElementById[key].drawRedBorder = true;
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]) + '\n';
                    if (this.focusId == "") {
                        this.focusId = key;
                    }
                    
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#gtCalibResultsWarningModal').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }


}

export default GtProcessCaliResultsController;
