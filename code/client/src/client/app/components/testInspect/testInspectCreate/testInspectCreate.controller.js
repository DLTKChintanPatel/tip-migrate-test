'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TestInspectController from '../testinspect.controller';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class TestInspectCreateController extends TestInspectController {
    constructor(testCreateService, dataService, $state, $stateParams, $q, $scope, testInspectDomain) {
        super('testinspectcreate', dataService, $state, $stateParams, $q, true, $scope);
        this.$state = $state;
        this.domain = testInspectDomain;

        this.service = testCreateService;
        this.isRetest = false;
        this.inpsectImage = TRANSPARENT_IMAGE;
        this.recordIsViewOnly = false;
        this.showFailureBox = false;
        this.showCustom = false;
        this.showTestInspection = true;
        this.showImgPlus = false;
        this.showSingleMultiple = false;
        this.hideSingle = false;

        this.gridConfiguration = this.getGridConfiguration();
        this.dataObject = null;
        this.isMultiple = false;
        this.serialsCount = null;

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
            if (data.selectedSerials && data.selectedSerials.length > 1) {
                this.serialsCount = data.selectedSerials.length;
            } else {
                this.serialsCount = data.gWorkOrders.orderQty;
            }
            this.showImgPlus = data.snSetup.usingSpecInstructions !== "F";
            this.showSingleMultiple = data.snSetup.allowMultipleTiEntry === "T";
            this.setVisibleComponent();
            this.setupRedborders();
            debugger;
        });

        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.standardRemarkAttachSettings);
    }

    getGridConfiguration() {
        let gridConfiguration = {
            dataSource: "",
            //bindingOptions: { dataSource: 'vm.results.testInspectList' },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: this.service.getMultDefectColumns(),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {

            },
            onContentReady: (e) => {
                e.component.selectRowsByIndexes(0);

                var selectedRowKey = e.component.getKeyByRowIndex(0);
                $log.info('Selected row keys are : ', selectedRowKey);
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                //  this.gridInstance = e.component;
            },
            selection: { mode: 'single' },
            paging: {
                pageSize: 10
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
            onSelectionChanged: (selectedItems) => {
                $log.info('onSelectionChanged');
            },
            wordWrapEnabled: true
        };
        return gridConfiguration;
    }

    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }

    saveResultAttachments(attachmentGrp) {
        $log.info('saveResultAttachments');
        debugger;
        this.dataObject.resultAttachmentGrp = attachmentGrp;
    }

    setVisibleComponent(){
        this.hideSingle = data.snSetup.disableCompDetails === "T" && data.snSetup.forceCompDetailsByDefect === "F" && 
                        data.snSetup.reqCnfmDfctInfo === "F" ;// TODO && if a Defect Code is selected and has componentDefect = 'F'
    }
    setupRedborders() {
        let canEdit = !this.recordIsViewOnly;
        this.validations.inspPartRev.required = this.dataObject.snSetup.componentValidate === "T" && canEdit;
        this.validations.comSupplier.required = this.dataObject.snSetup.supplierValidate === "T" && canEdit;

        //TODO need to only check these if Defect Code has a selected value, else should be false;
        /*
            ii.      Component Details > Part Number if snSetup.componentValidate = 'V' or the selected Defect Code has componentDefect = 'T' and forceCompDetails = 'T'
            iv.      Component Details > Ref Designator if the selected Defect Code has componentDefect = 'T' and forceCompDetails = 'T' 
            */
        this.validations.comPartNumber.required = (this.dataObject.snSetup.componentValidate === "V" || (this.dataObject.snSetup.componentDefect === "T" && this.dataObject.snSetup.forceCompDetails === "T")) && canEdit;

        this.validations.comRefDes.required = this.dataObject.snSetup.componentDefect === "T" && this.dataObject.snSetup.forceCompDetails === "T" && canEdit;
    }

    serialNumbersClick() {
        $log.info("serialNumbersClick");
        angular.element('#selectSerials').modal('show');
    }
    traceableConfigurationClick() {
        $log.info("traceableConfigurationClick");
    }
    okButtonClick() {
        $log.info("okButtonClick");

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
        //TODO temporary for testing
        /* if (selected === "Fail"){
             angular.element('#tiBomPartRevision').modal('show');
         } else{
             angular.element('#tiBomRefDes').modal('show');
         }*/
        $log.info("resultToggle::selected", selected);
    }

    defectToggle(e) {
        this.dataObject.isSingleOrMultipleDefect = e;
        $log.info("resultToggle::e", e);
    }

    navBack() {
        this.$state.go('app.testinspect.testinspectlist');
    }

    selectDefectCode(e) {
        debugger;
        this.setupRedborders();
        this.setVisibleComponent();
        $log.info("resultToggle::e", e);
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