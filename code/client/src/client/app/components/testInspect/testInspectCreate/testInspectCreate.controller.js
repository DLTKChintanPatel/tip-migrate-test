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
        this.entryStateParams = $stateParams.data;

        this.dataService = dataService;
        this.service = testCreateService;

        this.initShowHideFlags();
        this.initEnableDisableFlags();
        this.initAttachSettingsObjects();
        this.initValidationObject();
        this.initMiscProperties();
        this.initSerialNumbersProperties();
        this.initMiscObjects();

        this.activate();
    }
    initSerialNumbersProperties() {
        this.pageSize = 50;
        this.currentPage = 0;
        this.allSelected = false;
        this.allowSubmit = false;
        this.serialNumberList = [];
    }
    initShowHideFlags() {
        //Show/Hide flags
        this.showFailureBox = false;
        this.showCustom = false;
        this.showTestInspection = true;
        this.showImgPlus = false;
        this.showSingleMultiple = false;
        this.hideSingle = false;
        this.hideGetSupplierBtn = false;
        this.hideSerialBtn = false;
    }
    initEnableDisableFlags() {
        //Enable/Disable Flags
        this.operationPassFail = true;
        this.disallowDefectFreeComments = false;
        this.disableRetestCheckbox = false;
        this.disableStandardRemarkButton = false;
        this.disabledNCCreate = true;
    }
    initAttachSettingsObjects() {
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
    }
    initValidationObject() {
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
            },
            defCode: {
                required: false,
                invalid: false,
                tooltip: ""
            }
        }
    }
    initMiscProperties() {
        this.dataObject = null;
        this.userData = null;
        this.isMultiple = false;
        this.isSerialized = false;
        this.inspQty = null;
//        this.inspPartRevision = null;
 //       this.defectCodeDesc = 'No Defect';
        this.standardRemarkModalValue = null;
        this.standardRemarkGridConfiguration = null;
        this.tiToolUsageGridConfiguration = null;
        this.isRetest = false;
        this.inpsectImage = TRANSPARENT_IMAGE;
        this.recordIsViewOnly = false;
        this.uniqueId = 0;
        this.siteCodesList = ["", " ", "  "];
        this.lastSupplier = null;
        this.focusId = null;
        this.tempSerialListSelection = null;
        this.BOMRefDesList = null;
        this.BOMPartRev = null;
        this.BOMPartRevList = null;   
        this.tiBomRefDesSubmitFn = 'vm.componentRefDesModalSubmit()'; 
        this.tiBomPartRevisionSubmitFn = 'componentPartRevModalSubmit()';    
        this.tiRefDesRowSelected = 'false';
        this.tiPartRevSelected = 'false';
        this.fromGridRefDes = 'false';
        this.fromGridPartRev = 'false';
    }
    initMiscObjects() {
        // for the single Defect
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
        // for multiple defect table
        this.componentItem = {
                    defectCode: 0,
                    defectQty: null,
                    refDesignator: null,
                    partNumber: null,
                    ncRequired: null,
                    failChainRequired: null,
                    serialNumber: null,
                    lotCode: null,
                    heatCode: null,
                    dateCode: null
                };
        this.toolNumEntry = {
            toolNumDesc: "", 
            toolNum: "",

            toolBeingValidated: false
        };
    }

    activate() {
        super.activate();
        this.service.getTestInspectCreateSetup(this.domain, this.entryStateParams).then(data => { this.thenSetupData(data) });
        this.userData = this.dataService.getUser().getUserData();
        this.getStandardRemarkGridAndData();
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.standardRemarkAttachSettings);
        this.getTIRecordToolsGridSettings();
        this.tiBOMRefDesGridConfiguration = this.gettiBOMRefDesGridConfiguration();
        this.tiBOMPartRevGridConfiguration = this.gettiBOMPartRevGridConfiguration();
    }
    thenSetupData(data) {
        this.dataObject = data;
        this.isMultiple = data.isSingleOrMultipleDefect !== 'single'
        this.inpsectImage = data.attachment;
        if (data.componentDetails === null) {
            data.componentDetails = this.componentDetails;
        } else {
            this.componentDetails = data.componentDetails;
        }
        if (data.selectedSerials && data.selectedSerials.length > 0) {
            this.inspQty = data.selectedSerials.length;
            this.setRetestReinspect(data.selectedSerials);
        } else {
            this.inspQty = data.gWorkOrders.orderQty;
            this.hideSerialBtn = true;
        }

        this.initSerialNumbersPopup(data);

        this.BOMulPartRev = data.snSetup.substPartRev;  
        this.isSerialized = data.isSerialized;  
        this.showImgPlus = data.snSetup.usingSpecInstructions !== "F";
        this.showSingleMultiple = data.snSetup.allowMultipleTiEntry === "T";
        this.showCustom = data.operation.snPopupType === "Custom T/I Pop Up" && data.operationCustomPopup.enablePopup === "T";
        this.showTestInspection = data.operation.snPopupType === "Test / Inspect Pop Up";
        this.setVisibleComponent();
        this.isOperationFail = data.operation.passFail === "F";
        this.disallowDefectFreeComments = data.snSetup.allowCommentWithZeroDefect === "F";
        this.disableRetestCheckbox = data.snSetup.setRetstReinspct === "F" && data.snSetup.alwRetstReinspct === "T";
        this.partNumber = data.gWorkOrders.partNumber;
        this.hideGetSupplierBtn = this.dataObject.snSetup.supplierValidate === "D" ||
            this.dataObject.snSetup.componentValidate === "D" || this.dataObject.snSetup.componentSnValidate === "D";
        this.setStandardButton();
        this.gridConfiguration = this.getGridConfiguration();
        this.setupRedborders();
        this.instructionAttachSettings.attachmentGrp = this.dataObject.attachmentGrp;
        this.setupAttachBars(this.instructionAttachSettings);
        if (this.dataObject.ncsn) {
            if (this.dataObject.ncsn == 0 && (!this.isMultiple)) {
                this.warningMessage = `The Test/Inspection record requires that a Nonconformance be created. \n 
                                       Please create a Nonconformance for this Test/Inspection.`
                angular.element('#warningMess').modal('show');
            }
            if (this.dataObject.ncsn > 0) {
                this.okButtonClick();
            }
        }
    }

    initSerialNumbersPopup(data){
        //initial all serial numbers as selected
        this.serialNumberList = lodash.map(data.selectedSerials, function (serialNumber) {
            return { SerialNumber: serialNumber, Selected: true };
        });
        // since all serials are selected, then both these values need to init to true.
        this.allSelected = true;
        this.allowSubmit = true;

        this.numberOfPages = Math.ceil(this.serialNumberList.length / this.pageSize);
        if (this.serialNumberList && angular.isArray(this.serialNumberList) && this.serialNumberList.length == 1) {
            this.onclickAllSerialNumbers();
            this.clickSubmitSN();
        };
    }

    getGridConfiguration() {
        $log.info('getGridConfiguration');
        let data = this.dataObject.defectCodeList;

        let gridConfiguration = {
            bindingOptions: {
                dataSource: 'vm.dataObject.component',
                'editing.allowUpdating': 'true'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: false,
            columns: this.service.getMultDefectColumns(data),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onEditingStart: (e) => {
                $log.info('onEditingStart');
                let keys = this.grid().getSelectedRowKeys();
                if (keys[0] !== e.key) {
                    this.saveGridRowChanges();
                }
                if (e.key && keys[0] !== e.key) {
                    this.grid().selectRows(e.key);
                }
            },
            selection: { mode: 'single' },
            paging: {
                pageSize: 4
            },
            editing: {
                mode: 'batch'
            },
            onCellPrepared: (e) => { this.cellPrepared(e) },
            onEditorPreparing: (e) => { this.editorPreparing(e) },
            onEditorPrepared: (e) => { this.editorPrepared(e) },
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
    gettiBOMRefDesGridConfiguration() {
        $log.info('gettiBOMRefDesGridConfiguration');
        let gridConfiguration = {
            bindingOptions: {
                datasource: 'vm.BOMRefDesList'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            selection: { mode: 'single' },
            rowAlternationEnabled: true,
            columns: [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Part Number',
                dataField: 'llPartNumber'          
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Reference Designator',
                dataField: 'llRefDesignator'
            }],       
            onSelectionChanged: (e) => {
                this.tiRefDesRowSelected = angular.isObject(e) && angular.isObject(e.selectedRowsData[0])
            },     
            stateStoring: {   
                 enabled: true,
                 savingTimeout: 5000,
                 type: 'custom',
                 customLoad: () => {
                     return this.dataService.getGridLayout(super.getUser(), 'tiBOMRefDes')
                 },
                 customSave: (e) => {
                     return this.dataService.setGridLayout(super.getUser(), 'tiBOMRefDes',e)
                 }
            },
            wordWrapEnabled: false
        };
        return gridConfiguration;
    }
    gettiBOMPartRevGridConfiguration () {
        $log.info('gettiBOMPartRevGridConfiguration');
        let gridConfiguration = {
            bindingOptions: {
                datasource: 'vm.BOMPartRevList'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            selection: { mode: 'single' },
            rowAlternationEnabled: true,
            columnAutoWidth: false,
            columns: [
            {
                alignment: 'center',
                caption: 'Part Number',
                allowEditing: false,
                dataField: 'partNumber'                    
            }, {
                alignment: 'center',
                caption: 'Part Rev',
                allowEditing: false,
                dataField: 'partRev'                    
            }],
            onSelectionChanged: (e) => {
                this.tiPartRevSelected = angular.isObject(e) && angular.isObject(e.selectedRowsData[0])
            },
            stateStoring: {
                 enabled: true,
                 savingTimeout: 5000,
                 type: 'custom',
                 customLoad: () => {
                     return this.dataService.getGridLayout(super.getUser(), 'tiBOMPartRev')
                 },
                 customSave: (e) => {
                     return this.dataService.setGridLayout(super.getUser(), 'tiBOMPartRev',e)
                 }
            },
            wordWrapEnabled: false
        };
        return gridConfiguration;
    }
    cellPrepared(e){
        e.cellElement.mousemove( () => {
            if (e.rowType == 'data' && e.column.dataField == 'defectCode') {
                let found = false;
                let tooltip = "";
                // first Item in the list is an empty object. 
                for (let i = 1; i < e.column.lookup.dataSource.length && !found; i++) {
                    found = e.column.lookup.dataSource[i].defectCode === e.displayValue;
                    if (found) {
                        tooltip = e.column.lookup.dataSource[i].defLongDesc;
                    }
                }
                if (found) {
                    e.cellElement.attr('title', tooltip);
            }
            }
        });
    }
    editorPreparing(e) {
        if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
            e.editorOptions.itemTemplate = (itemData, itemIndex, itemElement) => {
                $('<div>')
                .appendTo(itemElement)
                .text(itemData['defectCode'])
                .attr('title', itemData['defLongDesc']);
            };
        }
    }
    editorPrepared(e) {
        if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
            e.editorElement.dxSelectBox('instance').option('onValueChanged', (e) => {
                let key = this.grid().getSelectedRowKeys()[0];
                key.failChainRequired = e.selectedItem.forceFailChain === "T";
                key.ncRequired = e.selectedItem.forceNcCreation === "T";
                key.defectCode = e.selectedItem.defectCode;
            });
        }
        // if user enters a part number and leaves the refDesignator field blank,
        // a modal dialog will prompt the user to select one from a list.
        if (e.parentType == 'dataRow' && e.dataField == 'partNumber') {
            e.editorElement.dxTextBox('instance').option('onValueChanged', (evt) => {
                let key = this.grid().getSelectedRowKeys()[0];
                key.partNumber = evt.value;
                if ((!e.row.data.refDesignator) && (evt.value)) {                    
                    this.setGridRefDesFromBOM(e);                    
                }
            });
        }
        // if user enters a refDesignator and leaves the part number field blank,
        // a modal dialog will prompt the user to select one from a list.
        if (e.parentType == 'dataRow' && e.dataField == 'refDesignator') {
            e.editorElement.dxTextBox('instance').option('onValueChanged', (evt) => {
                let key = this.grid().getSelectedRowKeys()[0];
                key.refDesignator = evt.value;
                if ((!e.row.data.partNumber) && (evt.value)) {                    
                    this.setGridPartFromBOM(e);                    
                }
            });
        }
    }
    grid() {
        return $("#gridContainer").dxDataGrid('instance');
    }

    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }
    newCopiedItem(toCopy) {
        this.uniqueId += 1;
        let newCopy = angular.copy(toCopy);
        newCopy.uniqueId = this.uniqueId;
        return newCopy;
    }
    addRowToGrid(item) {
        this.dataObject.component.push(item);
        this.grid().clearSelection();
        let pageNum = Math.ceil(this.dataObject.component.length / this.grid().pageSize()) - 1;
        this.grid().pageIndex(pageNum);
        this.grid().selectRows(this.grid().keyOf(item));
    }
    defectToCase(item) {
        if (item.refDesignator) {
            item.refDesignator = item.refDesignator.toUpperCase();
        }
        if (item.partNumber) {
            item.partNumber = item.partNumber.toUpperCase();
        }
        if (item.serialNumber) {
            item.serialNumber = item.serialNumber.toUpperCase();
        }
        if (item.lotCode) {
            item.lotCode = item.lotCode.toUpperCase();
        }
        if (item.heatCode) {
            item.heatCode = item.heatCode.toUpperCase();
        }
        if (item.dateCode) {
            item.dateCode = item.dateCode.toUpperCase();
        }
        if (item.supplier) {
            item.supplier = item.supplier.toUpperCase();
        }
        if (item.traceCode) {
            item.traceCode = item.traceCode.toUpperCase();
        }
        if (item.siteCode) {
            item.siteCode = item.siteCode.toUpperCase();
        }
        if (item.operatorResponsible) {
            item.operatorResponsible = item.operatorResponsible.toLowerCase();
        }
    }
    saveResultAttachments(attachmentGrp) {
        $log.info('saveResultAttachments');
        this.dataObject.resultAttachmentGrp = attachmentGrp;
    }
    saveGridRowChanges() {
        //First save puts the data into the grid object 2nd save happens after any case changes are made.
        this.grid().saveEditData();
        let keys = this.grid().getSelectedRowKeys();
        if (keys[0]) {
            this.defectToCase(keys[0])
            this.grid().saveEditData();
        }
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
            paging: { pageSize: 3 },
            wordWrapEnabled: true,
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ipinspectionstandardremarks');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ipinspectionstandardremarks', e);
                }
            },
            onSelectionChanged: (e) => {
                if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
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
    appendStandardRemarkModalValue() {
        this.dataObject.resultRemarks = (this.dataObject.resultRemarks ? this.dataObject.resultRemarks : '') + '\n' + (this.standardRemarkModalValue ? this.standardRemarkModalValue : '');
        if (this.standardRemarkAttachSettings.attachmentGrp != 0) {
            this.service.appendStandardRemarkModalValue(this.standardRemarkAttachSettings, this.resultAttachSettings, this.dataObject.resultAttachmentGrp);
        }
    }
    getStandardRemarkGridAndData() {
        $log.info('TestInspectCreateController::getStandardRemarkGridAndData()');
        this.standardRemarkGridConfiguration = this.renderStandardRemarkGrid();
        return this.standardRemarkGridConfiguration;
    }

    //settings that need the selected defect for correct calculations
    setVisibleComponent(selectedDefect) {
        let compDefect = false;
        if (selectedDefect) {
            compDefect = selectedDefect.componentDefect === "F";
        }
        this.hideSingle = this.dataObject.snSetup.disableCompDetails === "T" && this.dataObject.snSetup.forceCompDetailsByDefect === "F" &&
                        this.dataObject.snSetup.reqCnfmDfctInfo === "F" && compDefect;
    }
    setStandardButton(selectedDefect) {
        let compDefect = false;
        if (selectedDefect) {
            compDefect = selectedDefect.defectCode === "0";
        }
        this.disableStandardRemarkButton = this.dataObject.snSetup.allowCommentWithZeroDefect  === "F" && compDefect;
    }
    setupRedborders(selectedDefect) {
        let canEdit = !this.recordIsViewOnly;
        this.validations.inspPartRev.required = this.dataObject.snSetup.showInspectionPartRev === "T" && canEdit;
        this.validations.comSupplier.required = this.dataObject.snSetup.supplierValidate === "V" && canEdit;
        this.validations.defCode.required = this.dataObject.snSetup.defectValidate === "V" && canEdit;

        if (selectedDefect) {
            this.validations.comPartNumber.required = (this.dataObject.snSetup.componentValidate === "V" || (selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T")) && canEdit;
            this.validations.comRefDes.required = selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T" && canEdit;
        } else {
            this.validations.comPartNumber.required = false;
            this.validations.comRefDes.required = false;
        }
    }

    launchTcDetail() {
        let params = {
            fromState: 'app.testinspect.testinspectcreate',
            serials: this.dataObject.selectedSerials
        };
        $log.info('navigateToTCList');
        this.$state.go('app.traceableconfiguration.tclist', { data: params });
    }
    navToTCDetail() {
        $log.info("navToTCDetail");
        this.launchTcDetail();
    }

    //******************************************************************************************
    // NC Create Functions
    navigateToCreateNC(ncCreateObj, nonconformanceListDto, ncSerial, ipStateData, fromState){
            var params = { ncCreateObj: ncCreateObj, nonconformanceListDto: nonconformanceListDto, ncSerial: ncSerial, ipStateData: ipStateData, fromState };
            $log.info('navigateToCreateNC', [ncCreateObj, nonconformanceListDto, ncSerial, ipStateData, fromState]);
            this.$state.go('app.nonconformance.nccreate', params);
    }
    navigateToQtySelect(nonconformanceListDto, ipStateData, fromState) {
            $log.info('navigateToQtySelect', [nonconformanceListDto, ipStateData, fromState]);
            this.$state.go('app.nonconformance.ncqtyselect', { nonconformanceListDto: nonconformanceListDto, ipStateData: ipStateData, fromState });
    }
    doCreateNC(){
        var traceableElements = [];
        if (this.isSerialized){
            this.dataObject.selectedSerials.forEach( serial => {
                traceableElements.push({
                businessUnit: this.userData.businessUnit,
                transactSn: 0,
                serialNumber: serial,
                dateCode: null,
                heatCode: null,
                lotCode: null,
                traceCode: null,
                quantity: 1,
                modLinkTransactSn: 0,
                modLinkFrom: "SN"
                })  
            });
        }

        let defects = [];
        if (this.isMultiple){
            this.dataObject.component.forEach(row =>{
                let param = {
                    defectCode: row.defectCode,
                    defectQty: row.defectQty,
                    snSpecialInstructionText: this.dataObject.snSpecialInstructionText,
                    resultRemarks: this.dataObject.resultRemarks,
                    loginId: this.dataService.getUser().getLoginId(),
                    partNumber: row.partNumber,
                    serialNumber: row.serialNumber,
                    refDesignator: row.refDesignator
                }
                Defects.push(this.service.createNCDefectRecord(param));
            });
        } else {
            let param = {
            defectCode: this.dataObject.defectCode,
            defectQty: this.dataObject.defectQty,
            snSpecialInstructionText: this.dataObject.snSpecialInstructionText,
            resultRemarks: this.dataObject.resultRemarks,
            loginId: this.dataService.getUser().getLoginId(),
            partNumber: this.componentDetails.partNumber,
            serialNumber: this.componentDetails.serialNumber,
            refDesignator: this.componentDetails.refDesignator
            }
            Defects.push(this.service.createNCDefectRecord(param));
        }

        let nonconformanceListDto = {
                modLinkSn: null,
                modLinkFrom: "SN",
                isSerialized: this.isSerialized,
                lotQty: this.inspQty,
                ncQtyNc: this.inspQty,
                ncQtyInsp: this.inspQty,
                traceableElements: traceableElements,
                defects: defects
        }
        if (this.isSerialized){
            this.navigateToCreateNC(null, nonconformanceListDto, null, null, 'app.testinspect.testinspectcreate');
        } else {
            this.navigateToQtySelect(nonconformanceListDto, null, 'app.testinspect.testinspectcreate');
        }
    }
    createNC(){
        let componentArr = this.dataObject.component;
        if (!this.isMultiple){
            componentArr = [this.componentDetails];
        }
        let params = {
            selectedSerials: this.dataObject.selectedSerials,
            components: componentArr,
            workOrder: this.userData.orderNum,
            operationCode: this.userData.operation,
            stepOrder: this.userData.stepOrder,
            stepOrderSub: this.userData.subStepOrder,
            businessUnit: this.userData.businessUnit,
            masterBusinessUnit: this.userData.masterBusinessUnit,
            retestInsp: this.isRetest,
            partNumber: this.dataObject.gWorkOrders.partRevision,
            isPass: this.dataObject.isPass,
            inspectionPartRev: this.dataObject.inspPartRevision,
            toolNums: this.dataObject.toolUsageData
        }

        this.service.validateTestInspect(params).then(validRtn => {
            if (!validRtn.data.validated) {
                this.warningMessage = validRtn.data.message;
                angular.element('#warningMess').on('hidden.bs.modal', (e) => { });
                angular.element('#warningMess').modal('show');
            } else if (validRtn.data.validated && validRtn.data.askToContinue) {
                this.warningMessage = validRtn.data.message;
                this.modalYesEvent = this.doCreateNC;
                angular.element('#warningMessYesNo').modal('show');
            } else {
                this.doCreateNC();
            }
        });
    }
    createNCButtonClick() {
        $log.info("createNCButtonClick");
        this.createNC();
    }
    // End NC Create Functions
    //******************************************************************************************

    okButtonClick() {
        $log.info("okButtonClick");
        //debugger;
        this.dataObject;
        //TODO validation etc
        this.navBack();
    }
    
    clickGetSupplierFromReceiver() {
        this.setSupplierFromReceiver();
    }
    clickSelectSite() {
        if (this.componentDetails.supplier && this.componentDetails.supplier.length > 0 && this.componentDetails.supplier !== this.lastSupplier) {
            this.setSiteCodes();
        }
    }
    setSupplierFromReceiver() {
        if (this.componentDetails.serialNumber && this.componentDetails.serialNumber.length > 0 && this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0) {
            let params = {
                serialnum: this.componentDetails.serialNumber.toUpperCase(),
                partNumber: this.componentDetails.partNumber.toUpperCase(),
                businessUnit: this.userData.businessUnit
            }
            this.service.getSupplierFromReceiver(params).then(results => {
                this.componentDetails.supplier = results.supplier;
                this.setSiteCodes(results.siteCode);
            });
        } else {
            this.warningMessage = "You must enter both a Component Part Number and Component Serial Number to be able to pull in a Supplier and Supplier Site from a matching Receiver Number.";
            angular.element('#warningMess').on('hidden.bs.modal', (e) => {
                this.setPartNumberSerialFocus();
            });
            angular.element('#warningMess').modal('show');
        }
    }
    setSiteCodes(selectSiteCode) {
        this.lastSupplier = this.componentDetails.supplier;
        let parms = {
            supplier: this.componentDetails.supplier,
            businessUnit: this.userData.businessUnit,
            masterBusinessUnit: this.userData.masterBusinessUnit
        };
        this.service.getSupplierSiteCodes(parms).then((results) => {
            this.siteCodesList = results.siteCodes;
            if (selectSiteCode) {
                if (this.siteCodesList.indexOf(selectSiteCode) === -1) {
                    this.siteCodesList.push(selectSiteCode);
                }
                this.componentDetails.siteCode = selectSiteCode;
            }
        });
    }
    setPartNumberSerialFocus() {
        if (!this.componentDetails.partNumber || this.componentDetails.partNumber.length === 0) {
            $('#partNumber').focus();
        } else {
            $('#serialNumber').focus();
        }
    }
    copyDefectButtonClick() {
        $log.info("copyDefectButtonClick");
        this.saveGridRowChanges();
        let keys = this.grid().getSelectedRowKeys();
        if (keys[0]) {
            this.addRowToGrid(this.newCopiedItem(keys[0]));
        }
    }
    clickDefectPlus() {
        $log.info("clickDefectPlus");
        this.saveGridRowChanges();
        this.addRowToGrid(this.newCopiedItem(this.componentItem));
    }
    clickDefectMinus() {
        $log.info("clickDefectMinus");

        let keys = this.grid().getSelectedRowKeys();
        if (keys[0]) {
            this.grid().deleteRow(this.grid().getRowIndexByKey(keys[0]));
        }
        this.grid().saveEditData();
    }
    resultToggle(selected) {
        $log.info("resultToggle::selected", selected);
        if (selected === "Pass") {
            this.dataObject.selectedDefectCode = JSON.stringify({ defectCode: '0', defLongDesc: 'No Defect' });
            this.dataObject.defectCodeDesc = 'No Defect';
            this.isMultiple = false;
            this.dataObject.defectQty = null;
            this.disabledNCCreate = true;
        } else {
            this.dataObject.defectQty = this.inspQty;
            this.disabledNCCreate = this.dataObject.snSetup.usingNcTrace !== "T"; 
        }
    }

    defectToggle(e) {
        this.dataObject.isSingleOrMultipleDefect = e;
        $log.info("defectToggle::e", e);
    }
    modalContinue() {
        angular.element('#warningMessYesNo').modal('hide');
        this.modalYesEvent();
        this.modalYesEvent = null;
    }
    navBack() {
        this.$state.go('app.testinspect.testinspectlist');
    }

    selectDefectCode() {
        $log.info("selectDefectCode::dataObject.selectedDefectCode", angular.fromJson(this.dataObject.selectedDefectCode));
        let tempCode =  angular.fromJson(this.dataObject.selectedDefectCode);
        this.dataObject.defectCodeDesc = tempCode.defLongDesc;

        this.disallowDefectFreeComments = this.dataObject.snSetup.allowCommentWithZeroDefect === "F" && tempCode.defectCode === "0";
        this.setupRedborders(tempCode);
        this.setVisibleComponent(tempCode);
        this.setStandardButton(tempCode);
    }

    cleanup(eventType) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "messageHandler") {
            super.cleanup();
            this.saveTestInspect()
        }
        if (eventType === "unloadHandler") {
            if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc || this.standardRemarkAttachSettings.viewingDoc) {
                this.instructionAttachSettings.viewingDoc = false;
                this.resultAttachSettings.viewingDoc = false;
                this.standardRemarkAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                this.saveTestInspect(true);   //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
                doLogout = false;
            }
        }
        return doLogout;
    }
    saveTestInspect(){
        // TODO Later
    }

    // Serials Screen events  
    showSerials(){
        this.tempSerialListSelection = angular.copy(this.serialNumberList);
    }
    clickCancelSN(){
        this.serialNumberList = this.tempSerialListSelection;
        this.tempSerialListSelection = null;
    }
    onclickAllSerialNumbers() {
        $log.info('Select All Numbers Onclick');
        var toggle = !this.allSelected;
        $("#selectAllSerialsBtn").blur();
        this.allSelected = toggle;
        this.allowSubmit = toggle;
        this.serialNumberList.forEach(function (element) {
            element.Selected = toggle;
        }, this);
    }
    clickSNSelected() {
        this.allowSubmit = this.serialNumberList.some(element => element.Selected);
        this.allSelected = this.serialNumberList.every(element => element.Selected);
    }
    setRetestReinspect(serials) {
        let userData = this.dataService.getUser().getUserData();
        if (this.dataObject.snSetup.setRetstReinspct === 'T') {
             let parms = {
                serialNums: serials,
                partNumber: this.dataObject.gWorkOrders.partNumber,
                operation: userData.operation,
                businessUnit: userData.businessUnit,
                stepOrder: userData.stepOrder,
                stepOrderSub: userData.subStepOrder
            }
            userData = '';
            this.service.getSerialRework(parms).then(result => {
                this.isRetest = result.rework;
            });
        }
    }
    selectedSerialNumberListUpdate(selectedSerialNumbers) {
        this.inspQty = selectedSerialNumbers.length;
        let serials = [];
        selectedSerialNumbers.forEach(serial => {
            serials.push(serial.SerialNumber);
        });
        this.setRetestReinspect(serials);
        angular.element('#selectSerials').modal('hide');
    }
    clickSubmitSN() {
        $log.info("clickSubmitSN");
        if (this.serialNumberList.some(element => element.Selected)) {
            const selectedSerialNumbers = lodash.filter(
                this.serialNumberList,
                (serialNumber) => { return serialNumber.Selected });
            this.selectedSerialNumberListUpdate(selectedSerialNumbers);
        }
    }
    // end serial number screen events

    // start BOM events
    partNumberExit() {
        $log.info("partNumberExit");
        this.setComponentRefDesFromBOM();
    }
    refDesGrid() {
        return $('#tiBOMGridContainer').dxDataGrid('instance');
    }
    componentRefDesModalSubmit() {
        $log.info("componentRefDesModalSubmit");
        let keys = this.refDesGrid().getSelectedRowKeys();        
        if (keys[0]) {
            let selectedRow = this.refDesGrid().getRowIndexByKey(keys[0]);
            this.componentDetails.refDesignator = this.refDesGrid().cellValue(selectedRow, 'llRefDesignator');
        }        
        angular.element('#tiBomRefDes').modal('hide');
    }
    gridRefDesModalSubmit() {
        $log.info("gridRefDesModalSubmit");
        angular.element('#tiBomRefDes').modal('hide');
        let keys = this.refDesGrid().getSelectedRowKeys(); // selected keys from modal grid
        let gridKeys = this.grid().getSelectedRowKeys();  // selected keys from primary grid     
        if (keys[0] && gridKeys[0]) {           
            gridKeys[0].refDesignator = keys[0].llRefDesignator;
        }
    }
    setComponentRefDesFromBOM() {
        if ((this.componentDetails.partNumber) 
            && (!this.componentDetails.refDesignator)
            && (this.dataObject.snSetup.useRefdesigCompFromBom === 'T')) {
            let qryParams = {
                partNumber: this.dataObject.gWorkOrders.partNumber.toUpperCase(),
                component: this.componentDetails.partNumber.toUpperCase(),
                businessUnit: this.dataService.getUser().getUserData().businessUnit
            };
            this.fromGridRefDes = 'false';
            return this.service.getComponentRefDesFromBOM(qryParams).then(data => {
                this.initializeRefDesModal();
                this.BOMRefDesList = data.snRefDesignators;
                angular.element("#tiBOMGridContainer").dxDataGrid('instance').option('dataSource', this.BOMRefDesList);
                angular.element("#tiBomRefDes").modal("show");
            });                                   
        }
    }
    initializeRefDesModal() {
        this.BOMRefDesList = [];
        this.tiRefDesRowSelected = 'false';
    }
    clickCancelBOMRef() {
        $log.info("clickCancelBOMRef");
        angular.element('#tiBomRefDes').modal('hide');
    }    
    refDesignatorExit() {
        $log.info("refDesignatorExit");
        this.setComponentPartFromBOM();
    }
    partRevGrid() {
        $log.info("partRevGrid");
        return $('#tiBOMPartRevGridContainer').dxDataGrid('instance');
    }
    componentPartRevModalSubmit() {
        $log.info("componentPartRevModalSubmit");
        let keys = this.partRevGrid().getSelectedRowKeys();
        angular.element('#tiBomPartRevision').modal('hide');         
        if (keys[0]) {
            let selectedRow = this.partRevGrid().getRowIndexByKey(keys[0]);
            var partRevision = this.partRevGrid().cellValue(selectedRow, 'partRev');
            let qryParams = {
                serialnum: '',
                partNumber: this.dataObject.gWorkOrders.partNumber, 
                partRev: partRevision.toUpperCase(),
                businessUnit: this.dataService.getUser().getUserData().businessUnit,
                refDesignator: this.componentDetails.refDesignator.toUpperCase()
            };
            this.service.getComponentPartFromBOM(qryParams).then(data => {
                if (data) {
                    if (data.componentParts !== 'undefined') {
                        this.componentDetails.partNumber = data.componentParts[0].partNumber;
                    }
                }
            });
        }             
    }
    gridPartRevModalSubmit() {
        $log.info("gridPartRevModalSubmit");
        let keys = this.partRevGrid().getSelectedRowKeys();  
        let gridKeys = this.grid().getSelectedRowKeys(); 
        angular.element('#tiBomPartRevision').modal('hide');  
        var partRevision;    
        if (keys[0] && gridKeys[0]) {
            gridKeys[0].partNumber = keys[0].partNumber;
        }        
    }
    setComponentPartFromBOM() {
        $log.info("setComponentPartFromBOM");
        if ((this.componentDetails.refDesignator) &&
            (!this.componentDetails.partNumber) &&
            (this.dataObject.snSetup.useRefdesigCompFromBom === 'T')) {
            let qryParams = {
                serialnum: this.serialNumberList && this.serialNumberList.length === 0 ? '' : this.serialNumberList[0].SerialNumber,
                partNumber: this.dataObject.gWorkOrders.partNumber.toUpperCase(),
                partRev: '',
                businessUnit: this.dataService.getUser().getUserData().businessUnit,
                refDesignator: this.componentDetails.refDesignator.toUpperCase()
            };
            this.service.getComponentPartFromBOM(qryParams).then(data => {
                if (data.componentParts.length !== 0)  {
                    if (data.componentParts.length === 1) {
                        this.componentDetails.partNumber = data.componentParts[0].partNumber;
                    } else {
                        this.initializePartRevision();
                        this.fromGridPartRev = 'false'; 
                        this.BOMPartRevList = data.componentParts;                      
                        angular.element("#tiBOMPartRevGridContainer").dxDataGrid('instance').option('dataSource', this.BOMPartRevList);                              
                        angular.element("#tiBomPartRevision").modal('show');                     
                     }
                }                    
            });
        }
    }
    initializePartRevision() {
        this.BOMPartRevList = [];
        this.tiPartRevSelected = 'false';

    }
    setGridRefDesFromBOM(e) {
        let qryParams = {
            partNumber: this.dataObject.gWorkOrders.partNumber,
            component: e.row.data.partNumber.toUpperCase(),
            businessUnit: this.dataService.getUser().getUserData().businessUnit
        }
        this.fromGridRefDes = 'true';
        this.service.getComponentRefDesFromBOM(qryParams).then(data => {
            if (data.snRefDesignators.length !== 0) {
                this.initializeRefDesModal();
                this.BOMRefDesList = data.snRefDesignators;     
                angular.element("#tiBOMGridContainer").dxDataGrid('instance').option('dataSource', this.BOMRefDesList);           
                angular.element("#tiBomRefDes").modal("show");
            }
        });
    }  
    clickCancelBOMRevision() {
        $log.info("clickCancelBOMRevision");
        angular.element('#tiBomPartRevision').modal('hide');
    }
    setGridPartFromBOM(e) {
        if (e.row.data.refDesignator) {
            let qryParams = {
                serialnum: this.serialNumberList && this.serialNumberList.length === 0 ? '' : this.serialNumberList[0].SerialNumber,
                partNumber: this.dataObject.gWorkOrders.partNumber,
                partRev: '',
                businessUnit: this.dataService.getUser().getUserData().businessUnit,
                refDesignator: e.row.data.refDesignator.toUpperCase()
            }
            this.service.getComponentPartFromBOM(qryParams).then(data => {
                if (data) {
                    if (data.componentParts.length === 1) {
                        let keys = this.grid().getSelectedRowKeys();
                        if (keys[0]) {
                            keys[0].partNumber = data.componentParts[0].partNumber;
                        }
                    } else {
                        this.fromGridPartRev = 'true';
                        this.initializePartRevision();
                        this.BOMPartRevList = data.componentParts;                    
                        angular.element("#tiBOMPartRevGridContainer").dxDataGrid('instance').option('dataSource', this.BOMPartRevList); 
                        angular.element("#tiBomPartRevision").modal('show');
                    }
                }            
            });
        }
    }
    rowUpdating(e) {
        if ( this.dataObject.snSetup.useRefdesigCompFromBom === 'T') {
            debugger;
            if((e.newdata.partNumber) && (!e.newdata.refDesignator) && (!e.olddata.refDesignator)) {
                this.setGridPartFromBOM(e);
            }
            if ((e.newdata.refDesignator) && (!e.newdata.partNumber) && (!e.olddata.partNumber)) {
                this.setGridRefDesFromBOM(e);
            }
        }
    }
    // end of BOM

    //******************************************************************************
    // Record Tools events/functions
    toolGrid() {
        return $("#tiToolUsageGridContainer").dxDataGrid('instance');
    }
    deleteTool() {
        let grid = this.toolGrid();
        let keys = grid.getSelectedRowKeys();
        if (keys[0]) {
            grid.deleteRow(grid.getRowIndexByKey(keys[0]));
        }
        grid.saveEditData();
    }
    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = angular.uppercase(this.toolNumEntry.toolNum);
            this.validateToolNumber();
        }
    }
    getTIRecordToolsGridSettings() {
        $log.info('TestInspectCreateController.getTIRecordToolsGridSettings()');

        this.tiToolUsageGridConfiguration = this.service.renderTIRecordToolsGrid(super.getUser());
        //mwi 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
        //focus on the window is shown instead of using auto focus in the html
        $('#ipRecordTools').on('shown.bs.modal', function () {
           $('#txtToolNumber').focus();
            $('#ipToolUsageGridContainer').dxDataGrid('instance').option('height', 300);
        });
        //mwi 4/15/2016 #31946 - if we are in the tool number text box, we want to tab (keyCode 9) and enter (keyCode 13)
        //keys to process the tool number entered in the text box
        $(document).delegate('#txtToolNumber', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault(); //stops the tab key from moving to the next field
                this.addTool();
            }
        });
    }
    saveToolNumEntered() {
        let newTool = angular.copy(this.toolNumEntry);
        this.dataObject.toolUsageData.push(newTool);
        this.toolNumEntry.toolNum = "";   //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }
    validateToolNumber() {
        //Check for duplicate entry for this criteria.
        this.toolNumEntry.toolBeingValidated = true;
        this.service.validateToolNumber(this.toolNumEntry.toolNum, this.dataObject.toolUsageData, this.dataObject.skillsToEmpList, this.dataObject.snSetup.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = validation.message;
                if (validation.askToContinue) {
                    this.modalYesEvent = this.saveToolNumEntered;
                    angular.element('#warningMessYesNo').modal('show');
                } else {
                    angular.element('#warningMess').modal('show');
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered();
            }
        });
    }
    // END Record Tool functions
    //************************************************************************************
}

export default TestInspectCreateController;