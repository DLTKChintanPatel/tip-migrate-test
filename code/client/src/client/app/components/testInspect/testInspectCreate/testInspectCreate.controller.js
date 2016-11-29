'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TestInspectController from '../testinspect.controller';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class TestInspectCreateController extends TestInspectController {
    constructor(testCreateService, dataService, $state, $stateParams, $q, $scope, domain) {
        super('testinspectcreate', dataService, $state, $stateParams, $q, true, $scope);
        this.$state = $state;
        this.domain = domain;

        this.service = testCreateService;
        this.isRetest = false;
        this.inpsectImage = TRANSPARENT_IMAGE;
        this.recordIsViewOnly = false;
        this.showFailureBox = false;
        this.showCustom = false;
        this.showTestInspection = true;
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
            //debugger;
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