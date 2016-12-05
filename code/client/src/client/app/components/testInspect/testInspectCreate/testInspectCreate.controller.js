'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TestInspectController from '../testinspect.controller';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class TestInspectCreateController extends TestInspectController {
    constructor(testCreateService, dataService, $state, $stateParams, $q, $scope, testInspectDomain, $compile) {
        super('testinspectcreate', dataService, $state, $stateParams, $q, true, $scope);
        this.$compile = $compile;
        this.$state = $state;
        this.domain = testInspectDomain;

        this.dataService = dataService;
        this.service = testCreateService;
        this.isRetest = false;
        this.inpsectImage = TRANSPARENT_IMAGE;
        this.recordIsViewOnly = false;

        //Show/Hide flags
        this.showFailureBox = false;
        this.showCustom = false;
        this.showTestInspection = true;
        this.showImgPlus = false;
        this.showSingleMultiple = false;
        this.hideSingle = false;
        
        //Enable/Disable Flags
        this.operationPassFail = true;
        this.disallowDefectFreeComments = false;
        this.disableRetestCheckbox = false;
        this.disableStandardRemarkButton = false;

        this.componentDetails = {
            partNumber: null,
            serialNumber: null,
            refDesignator: null,
            dateCode: null,
            heatCode: null,
            lotCode: null,
            traceCode: null,
            supplier: null,
            siteCode: null,
            operatorResponsible: null
        };
        this.miscValues = {

        };
        this.customPopupHtml = "<div></div>";
        this.customPopup = {
            
        };

        this.dataObject = null;
        this.userData = null;
        this.isMultiple = false;
        this.serialsCount = null;
        this.defectCodeDesc = null;
        this.standardRemarkModalValue = null;

        this.instructionAttachSettings = {
            isViewOnly: true,
            moduleType: "SN",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.resultAttachSettings = {
            isViewOnly: false,
            moduleType: "SN",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.standardRemarkAttachSettings = {
            isViewOnly: true,
            moduleType: "G",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.standardRemarkGridConfiguration = null;

        this.validations = {
            inspPartRev: {
                required: true,
                invalid: false,
                tooltip: ""
            },
            comPartNumber: {
                required: true,
                invalid: false,
                tooltip: ""
            },
            comSupplier: {
                required: false,
                invalid: false,
                tooltip: ""
            },
            comRefDes: {
                required: true,
                invalid: false,
                tooltip: ""
            }
        }

        this.activate();
    }

    activate() {
        super.activate();
        this.service.getTestInspectCreateSetup(this.domain).then(data => {

            this.dataObject = data;
            this.isMultiple = data.isSingleOrMultipleDefect !== 'single'
            this.inpsectImage = data.attachment;
            if (data.componentDetails === null){
                data.componentDetails = this.componentDetails;
           } else {
               this.componentDetails = data.componentDetails;
           }
            if (data.selectedSerials && data.selectedSerials.length > 1) {
                this.serialsCount = data.selectedSerials.length;
            } else {
                this.serialsCount = data.gWorkOrders.orderQty;
            }
            this.showImgPlus = data.snSetup.usingSpecInstructions !== "F";
            this.showSingleMultiple = data.snSetup.allowMultipleTiEntry === "T";
            this.showCustom = data.operation.snPopupType === "Custom T/I Pop Up" && data.operationCustomPopup.enablePopup === "T";
            this.showTestInspection = data.operation.snPopupType === "Test / Inspect Pop Up";
            this.setVisibleComponent();
            this.isOperationFail = data.operation.passFail === "F";
            this.disallowDefectFreeComments = data.snSetup.allowCommentWithZeroDefect === "F";
            this.disableRetestCheckbox = data.snSetup.setRetstReinspct === "F" && data.snSetup.alwRetstReinspct === "T";
            this.setStandardButton();
            this.gridConfiguration = this.getGridConfiguration();
            this.setupRedborders();
        });
        this.userData = this.dataService.getUser().getUserData();
        this.getStandardRemarkGridAndData();
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.standardRemarkAttachSettings);
    }

    getGridConfiguration() {
         $log.info('getGridConfiguration');
        var lookups = {
                dataSource: this.dataObject.defectCodeList,
                valueExpr: 'defectCode',
                displayExpr: 'defectCode'
        };

        let gridConfiguration = {
            bindingOptions: {
                dataSource: 'vm.dataObject.component'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: false,
            columns: this.service.getMultDefectColumns(lookups),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {

            },
            selection: { mode: 'single' },
            paging: {
                pageSize: 4
            },
            editing: {
                mode: 'batch'
            }, 
            onCellPrepared: (e) => {
                e.cellElement.mousemove( () => {
                    if (e.rowType == 'data' && e.column.dataField == 'defectCode') {
                        let found = false;
                        let tooltip = "";
                        for (let i=0; i < e.column.lookup.dataSource.length && !found; i++) {
                            found = e.column.lookup.dataSource[i].defectCode === e.displayValue; 
                            if (found) {
                                tooltip = e.column.lookup.dataSource[i].defLongDesc;
                            }
                        }
                        if (found) {
                            e.cellElement.attr('title', tooltip);
                        } 
                    }
                })
            },
            onEditorPreparing: (e) =>{
                if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
                    e.editorOptions.itemTemplate = (itemData, itemIndex, itemElement) => {
                        $('<div>')
                        .appendTo(itemElement)
                        .text(itemData['defectCode'])
                        .attr('title', itemData['defLongDesc']);  
                    };
                }
            },
            selection: 
            {
                mode: 'single'
            },
            /*     stateStoring: {
                     enabled: true,
                     savingTimeout: 5000,
                     type: 'custom',
                     customLoad: () => {
                         return this.dataService.getGridLayout(super.getUser(), 'testinspectcreate');
                     },
                     customSave: (e) => {
                         return this.dataService.setGridLayout(super.getUser(), 'testinspectcreate',e)                    ;
                     }
                 },*/
            
            wordWrapEnabled: false
        };
        return gridConfiguration;
    }

    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }

    saveResultAttachments(attachmentGrp) {
        $log.info('saveResultAttachments');
        this.dataObject.resultAttachmentGrp = attachmentGrp;
    }

    // Standard Remarks functions
    renderStandardRemarkGrid() {
        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.dataObject.standardRemarksList'
            },
            columns: this.service.getStandardRemarkColumns(),
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                mode: 'cell',
                allowUpdating: false
            },
             onContentReady: (e) => {      
                 e.component.selectRowsByIndexes(0);
            },
            paging: {pageSize: 3},
            wordWrapEnabled: true,
            selection: {mode: 'single'},
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ipinspectionstandardremarks');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ipinspectionstandardremarks',e)                    ;
                }
            },
            onSelectionChanged: (e) => {
                if(angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
                    this.getStandardRemarkMemo(e.selectedRowsData[0]);
                }
            }
        };
        return gridConfig;
    }
    getStandardRemarkMemo(selectedRowData) {
        $log.info('TestInspectCreateController::getStandardRemarkMemo()', angular.toJson(selectedRowData));
        this.service.getStandardRemarkMemo(selectedRowData)
        .then(data => {
           this.standardRemarkModalValue = (data.text ? data.text : '');
        });
        this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp ? selectedRowData.attachmentGrp : 0;
    }
    appendStandardRemarkModalValue(){
        this.dataObject.resultRemarks = (this.dataObject.resultRemarks ? this.dataObject.resultRemarks : '') + '\n' + (this.standardRemarkModalValue ? this.standardRemarkModalValue : '');
        
        if (this.standardRemarkAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO = {
                copyFromAttachmentDTO: {},
                copyToAttachmentDTO: {}
            };
            
            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardRemarkAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardRemarkAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardRemarkAttachSettings.attachmentGrp;
            
            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.resultAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.resultAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.resultAttachSettings.attachmentGrp;
            
            this.dataService.copyAttachments(copyAttachmentsDTO)
                .then(result => {
                    this.saveResultAttachments(result.data);
                    this.resultAttachSettings.attachmentGrp = result.data;
                });
        }
    }
    getStandardRemarkGridAndData(){
        $log.info('TestInspectCreateController::getStandardRemarkGridAndData()');
        this.standardRemarkGridConfiguration = this.renderStandardRemarkGrid();
        return this.standardRemarkGridConfiguration;
    }

    setVisibleComponent(selectedDefect){
        let compDefect = false;
        if (selectedDefect){
            compDefect = selectedDefect.componentDefect === "F";
        }
        this.hideSingle = this.dataObject.snSetup.disableCompDetails === "T" && this.dataObject.snSetup.forceCompDetailsByDefect === "F" && 
                        this.dataObject.snSetup.reqCnfmDfctInfo === "F" && compDefect;
    }
    setStandardButton(selectedDefect){
        let compDefect = false;
        if (selectedDefect){
            compDefect = selectedDefect.defectCode === "0";
        }
        this.disableStandardRemarkButton = this.dataObject.snSetup.allowCommentWithZeroDefect  === "F" && compDefect;
    }
    setupRedborders(selectedDefect) {
        let canEdit = !this.recordIsViewOnly;
        this.validations.inspPartRev.required = this.dataObject.snSetup.componentValidate === "T" && canEdit;
        this.validations.comSupplier.required = this.dataObject.snSetup.supplierValidate === "T" && canEdit;

        if (selectedDefect){
            this.validations.comPartNumber.required = (this.dataObject.snSetup.componentValidate === "V" || (selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T")) && canEdit;
            this.validations.comRefDes.required = selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T" && canEdit;
        } else {
            this.validations.comPartNumber.required = false;
            this.validations.comRefDes.required = false;
        }
    }

    launchTcDetail() {
        debugger;
        let params = {
            fromState: 'app.testinspect.testinspectcreate',
            serials: this.dataObject.selectedSerials
        };
        $log.info('navigateToTCList');  
        this.$state.go('app.traceableconfiguration.tclist', { data: params } );       
    }
    serialNumbersClick() {
        $log.info("serialNumbersClick");
        angular.element('#selectSerials').modal('show');
    }
    navToTCDetail() {
        $log.info("navToTCDetail");
         this.launchTcDetail();    
    }
    okButtonClick() {
        $log.info("okButtonClick");
        debugger;
        this.dataObject;
        //TODO validation etc
        this.navBack();
    }
    CreateNCButtonClick() {
        $log.info("CreateNCButtonClick");
    }
    copyDefectButtonClick() {
        $log.info("copyDefectButtonClick");
    }
    clickDefectPlus() {
        $log.info("clickDefectPlus");
    }
    clickDefectMinus() {
        $log.info("clickDefectMinus");
    }
    resultToggle(selected) {
        $log.info("resultToggle::selected", selected);
        if (selected === "Pass"){
            this.dataObject.selectedDefectCode = JSON.stringify({defectCode:'0', defLongDesc: 'No Defect'});
            this.defectCodeDesc = 'No Defect';
            this.isMultiple = false;
        }
    }

    defectToggle(e) {
        this.dataObject.isSingleOrMultipleDefect = e;
        $log.info("resultToggle::e", e);
    }

    navBack() {
        this.$state.go('app.testinspect.testinspectlist');
    }

    selectDefectCode() {
        $log.info("selectDefectCode::dataObject.selectedDefectCode", angular.fromJson(this.dataObject.selectedDefectCode));
        let tempCode =  angular.fromJson(this.dataObject.selectedDefectCode);
        this.defectCodeDesc = tempCode.defLongDesc;

        this.disallowDefectFreeComments = data.snSetup.allowCommentWithZeroDefect === "F" && tempCode.defectCode === "0";
        this.setupRedborders(tempCode);
        this.setVisibleComponent(tempCode);
        this.setStandardButton(tempCode);
    }
    // Serials Screen events
    clickCancelSN() {
        $log.info("clickCancelSN");
        angular.element('#selectSerials').modal('hide');
    }
    clickSubmitSN() {
        $log.info("clickSubmitSN");
    }
    clickCancelBOMRef() {
        $log.info("clickCancelBOMRef");
        angular.element('#tiBomRefDes').modal('hide');
    }
    clickSubmitBOMRef() {
        $log.info("clickSubmitBOMRef");
    }
    clickCancelBOMRevision() {
        $log.info("clickCancelBOMRevision");
        angular.element('#tiBomPartRevision').modal('hide');
    }
    clickSubmitBOMRevition() {
        $log.info("clickSubmitBOMRevition");
    }
}

export default TestInspectCreateController;