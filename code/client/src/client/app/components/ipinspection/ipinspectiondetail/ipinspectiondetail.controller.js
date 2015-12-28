'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';

class IpinspectiondetailController extends IpInspectionController {
    constructor(ipDetailService, dataService, $state, $stateParams, $q, ipInspection) {
        super('ipinspectiondetail', dataService, $state, $stateParams, $q, ipInspection, true);

        this.instructions = "";
        
        this.instructionAttachSettings = {
                    isViewOnly: true,
                    moduleType: "IP",
                    canInsertAttachment: false,
                    maxAttachmentSize: 0,
                    allowProprietary: false,
                    canShowProprietary: false,
                    businessUnit: "",
                    attachmentGrp: 0
        };
        
       this.instructionParentGrp = 0;
        
       this.remarkAttachSettings = {
                    isViewOnly: false,
                    moduleType: "IP",
                    canInsertAttachment: false,
                    maxAttachmentSize: 0,
                    allowProprietary: false,
                    canShowProprietary: false,
                    businessUnit: "",
                    attachmentGrp: 0
        };
        
        this.standardRemarkAttachSettings = {
                    isViewOnly: true,
                    moduleType: "G",
                    canInsertAttachment: false,
                    maxAttachmentSize: 0,
                    allowProprietary: false,
                    canShowProprietary: false,
                    businessUnit: "",
                    attachmentGrp: 0
        };

        this.ipDetailService = ipDetailService;

        this.operationStatus = [];
        this.defectCode = [];

        this.gridConfiguration = null;

        this.specificCriteriaDTOList = null;
        this.entryStateParameters = null;
        this.data = null;

        //standard remarks
        this.standardRemarkData = null;
        this.standardRemark = null;
        this.standardRemarkGridConfiguration = null;
        this.standardRemarkModalValue = null;

        this.activate();
    }
    
    saveInstructionAttachments(attachmentGrp) {
        this.instructionParentGrp = attachmentGrp;    
    }


    setupAttachBars(settings) {
        //settings.isViewOnly = false;
        //settings.moduleType = "IP";
        settings.canInsertAttachment = (this.entryStateParameters.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = this.entryStateParameters.setupObj.maxAttachmentSize;
        settings.allowProprietary = (this.entryStateParameters.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (this.entryStateParameters.businessUnitObj.proprietaryAttachments == "T"); 
        settings.businessUnit = this.entryStateParameters.businessUnit;
        //settings.attachmentGrp = 0;       
    }

    activate() {

        //Do we need to check on three parms for this.
        if (angular.isObject(this.$stateParams.data)) {
            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;
            //these are called in parrallel
            
            this.setupAttachBars(this.instructionAttachSettings);
            this.setupAttachBars(this.remarkAttachSettings);
            this.setupAttachBars(this.standardRemarkAttachSettings);
            
            this.getGridAndData();
            this.getStandardRemarkGridAndData();
        }
    }

    navToShowHeader() {
        $log.info("NavToShowHeader");
        this.$state.go('app.ipinspection.ipshowheader', {data: this.entryStateParameters});
    }

    NavToIpInspection() {
        $log.info("NavToIpInspection");
        this.$state.go('app.ipinspection.ipinspectionlist', {data: this.entryStateParameters});
    }

    NavToNcCriteriaSelect() {
        $log.info("NavToNcCriteriaSelect");
        this.$state.go('app.ipinspection.ipnccriteriaselect');
    }

    changeInstructions(e) {
        $log.info('changeInstructions');
        $log.info(angular.toJson(e.data));

        if (angular.isDefined(e) && angular.isObject(e.data)) {
            $log.info('ip memo()');
            
            this.instructionAttachSettings.attachmentGrp = e.data.attachmentGrp ? e.data.attachmentGrp : 0;
            this.remarkAttachSettings.attachmentGrp = e.data.resultAttachmentGrp ? e.data.resultAttachmentGrp : 0;    
            
            let parms = {
                serialNum: e.data.serialNumber,
                stepOrder: this.$stateParams.data.stepOrder,
                stepOrderSub: this.$stateParams.data.stepOrderSub
            };

            return this.ipDetailService.getIpInspectionMemo(parms)
                .then(data => {
                    this.instructions = data.text;
                    return this.instructions;
                });
        }
        else {
            this.instructions = '';
        }
    
    }

    getIpStandardRemarkMemo(selectedRowData) {
        $log.info('IpInspectionDetailController::getIpStandardRemarkMemo()', angular.toJson(selectedRowData));

        this.ipDetailService.getIpStandardRemarkMemo(selectedRowData)
        .then(data => {
           this.standardRemarkModalValue = (data.text ? '\n'+ data.text : '');
        });
        
        this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp ? selectedRowData.attachmentGrp : 0;
    }

    appendStandardRemarkModalValue(){
        this.standardRemark = (this.standardRemark ? this.standardRemark : '') + (this.standardRemarkModalValue ? this.standardRemarkModalValue : '');
    
        //TODO lgh: have to append attachments or replace?
    }

    clearStandardRemarkModalValue(){
        this.standardRemarkModalValue=null;
    }

    renderStandardRemarkGrid() {

        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.standardRemarkData'
            },
            columns: this.ipDetailService.getIpStandardRemarkColumns(),
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                editMode: 'cell',
                editEnabled: false
            },
            paging: {pageSize: 3},
            wordWrapEnabled: true,
            selection: {mode: 'single'},
            onSelectionChanged: (e) => {
                if(angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
                    this.getIpStandardRemarkMemo(e.selectedRowsData[0]);
                }
            }
        };
        return gridConfig;
    }

    renderTipTech() {

        // Lookup Data for drop downs
        var passFail = [
            {key: 'Pass', value: 'Pass'},
            {key: 'Fail', value: 'Fail'}
        ];

        // Configuration of the lookup datasource
        var lookups = {
            serialNumber: {
                dataSource: this.serialList,
                valueExpr: 'serialNum',
                displayExpr: 'serialNum'
            },
            passfail: {
                dataSource: passFail,
                valueExpr: 'key',
                displayExpr: 'value'
            },
            statusCodes: {
                dataSource: this.operationStatus,
                valueExpr: 'statusCode',
                displayExpr: 'statusCodeDesc'
            },
            defectCode: {
                dataSource: this.defectCode,
                valueExpr: 'businessUnit',
                displayExpr: 'defectCode'
            }
        };

        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.specificCriteriaDTOList'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            columns: this.ipDetailService.getIpInspectionDetailsColumns(lookups),
            editing: {
                editMode: 'cell',
                editEnabled: true
            },
            paging: {pageSize: 3},
            rowAlternationEnabled: true,
            onContentReady: (e) => {
               e.component.selectRowsByIndexes(0);
            },
            onSelectionChanged: (e) => {
                this.changeInstructions(e);
             },
            onRowClick: (e)=> {
                this.changeInstructions(e);
            },
            selection: {mode: 'single'},
            wordWrapEnabled: true
        };
        return gridConfig;
    }

    getGridAndData() {
        $log.info('ip details getData()');


        return this.ipDetailService.getIpInspectionDetails(this.$stateParams.data)
            .then(data => {

                this.data = data;

                //add to ipDataObject
                this.ipInspection.addIpData(this.data);

                //Set the list of possible serial numbers on the inpsection.
                this.serialList = data.serialList;

                //Set the Status dropdown items list
                this.operationStatus = data.gOperationStatusList;

                //Set the Defect Code dropdown items list
                this.defectCode = data.defectCodeList;

                this.specificCriteriaDTOList = data.specificCriteriaDTOList;

                //load grid
                this.gridConfiguration = this.renderTipTech();


                return this.gridConfiguration;
            });

    }

    getStandardRemarkGridAndData(){
        $log.info('IpInspectionDetailController::getStandardRemarkGridAndData()');

        return this.ipDetailService.getStandardRemarkData()
        .then( data => {
            $log.info('IpInspectionDetailController::getStandardRemarkGridAndData()).then(data => ',angular.toJson(data));
            if(angular.isObject(data.standardRemarks)) {
                this.standardRemarkData = data.standardRemarks;
                this.standardRemarkGridConfiguration = this.renderStandardRemarkGrid();
            }
            return this.standardRemarkGridConfiguration;

        });
    }

}


export default IpinspectiondetailController;
