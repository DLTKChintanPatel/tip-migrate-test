'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class IpinspectiondetailController extends IpInspectionController {
    constructor(ipDetailService, dataService, $state, $stateParams, $q, ipInspection, $scope) {
        super('ipinspectiondetail', dataService, $state, $stateParams, $q, ipInspection, true);

        this.instructions = "";
        this.inpsectionImage = TRANSPARENT_IMAGE;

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

       this.resultRemarks = "";
       this.initialRemarks = "";
       this.resultAttachSettings = {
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
        this.dataService = dataService;

        this.operationStatus = [];
        this.defectCode = [];

        this.gridCols = null;
        this.gridCanEdit = null;
        this.gridConfiguration = this.setGridConifg();
        
        this.specificCriteriaDTOList = null;
        this.entryStateParameters = null;
        this.data = null;
        this.ipInspection = ipInspection;

        this.changedRow = null;
        //this.rowDelta = {};
        this.isRowUpdated = false;

        //Current criteria row selected.  Master criteria records vs child measurement records.
        this.currentCriteria = {
            critCode: "",
            critSN: 0,
            critType: ""
        };   
        this.failedCriteria = [];
        
        //standard remarks
        this.standardRemarkData = null;
        //this.standardRemark = null;
        this.standardRemarkGridConfiguration = null;
        this.standardRemarkModalValue = null;

        this.saveInspectionRowRequestDTO = {
                ipsn: 0,
                businessUnit: "",
                isCompleting: false,
                isSaving: false,
                isCriteriaRowSaving: false,
                inspStatus: "S",
                qtyAccepted: 0,
                qtyRejected: 0,
                whoModified: "",
                dateModified: 0,
                revision: 0,
                hostOrderNumber: 0,
                ipCrit: [],
                serialNumbers: []
        };
        
        // doesn't work.  $rootScope.$on('message', this.listener);

        $scope.$on('$stateChangeStart', function( event ){
            $log.info("CAPTURED StateChange.")
            removeEventListener("message", $scope.ipListener);
            // var answer = confirm("Are you sure you want to leave this page?");
            // if (!answer) {
            //     event.preventDefault();
            // }           
        });

        var curPage = this;
        this.closeEvent = function(event){
            if(event.data === 'iframe_close'){
                curPage.clickSave();
            }
        }
        if(window.addEventListener){
            window.addEventListener("message",this.closeEvent, false);
        }    
        else{
            attachEvent("onmessage", this.closeEvent);
        }
        
        //this.testMessage = 'MESSAGE for Listener.';
        //$scope.ipListener = function(event){
        //     if (event.data == 'iframe_close') {
        //         () => {$log.info(this.testMessage)};
        // //        $scope.saveRecord();  //Doesn't know what saveRecord() is. 
        //         removeEventListener("message", $scope.ipListener);
        //     }        
        // }
        
        // if (window.addEventListener) {
        //     addEventListener("message", $scope.ipListener, false);
        // } else {
        //     attachEvent("onmessage", $scope.ipListener);
        // }
        
        this.activate();
    }

    saveResultAttachments(attachmentGrp) {
        $log.info('saveResultAttachments');
        let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let updatedRow = rows[0];

        updatedRow.resultAttachmentGrp = attachmentGrp;

        this.saveRow(updatedRow);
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
            this.setupAttachBars(this.resultAttachSettings);
            this.setupAttachBars(this.standardRemarkAttachSettings);

            this.getGridAndData();
            this.getStandardRemarkGridAndData();
        }
    }

    saveButtonClick() {
        this.saveInspection();       
        this.NavToIpInspection();    
    }

    inspectionCompleteClick() {
        //Validations.
        
        //Set serial dispositions for any accepted serials?
        //Tell Server Inspection Complete. 
        this.saveInspectionRowRequestDTO.serialNumbers = this.serialList;
        this.saveInspectionRowRequestDTO.isCompleting = true;
        this.saveInspection();
        this.saveInspectionRowRequestDTO.isCompleting = false;
        var critList = this.specificCriteriaDTOList.filter(c =>{
            return c.defectCode;
        });
        var prevCrit = {};
        critList.forEach(e => {  //Only one row per criteria.  So only unique critCode, critSN, and critType combinations. 
            var crit = {critCode: e.critCode, critSN: e.critSN, critType: e.critType};
            var diff = !angular.equals(crit, prevCrit);
            if (diff){
                prevCrit = crit;
                this.failedCriteria.push(e); 
            }             
        });
        
        $log.info("NavToNcCriteriaSelect");
        this.$state.go('app.ipinspection.ipnccriteriaselect', {data: this.failedCriteria});
    }

    saveInspection() {
        $log.info('saveRecord');
        $('#gridContainer').dxDataGrid('instance').saveEditData();
        let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();

        this.saveInspectionRowRequestDTO.isSaving = true;

        this.saveRow(rows[0]);
        
        this.saveInspectionRowRequestDTO.isSaving = false;        
    }
    
    saveRow(rowData) {
        $log.info('saveRow');
        let saveChecks = {
            isNewCriteriaRow: false,
            isNewMeasurement: false,
            isTextRevised: false,
            isBlankInstRevised: false
        }

        if (this.initialRemarks != this.resultRemarks) {
            saveChecks.isTextRevised = true;
            rowData.result = this.resultRemarks;
            //set text to all other criteria lines?  Work around for master/detail issue. 
            var critList = this.specificCriteriaDTOList.filter(c =>{
                return (c.critCode === rowData.critCode) && (c.critSN === rowData.critSN) && (c.critType === rowData.critType);
            });
            critList.forEach(e => {
                e.result = this.resultRemarks;
            });
           
        }

        this.saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

        angular.merge(rowData, saveChecks);
        this.saveInspectionRowRequestDTO.ipCrit = [];  //DO we need the array?  maybe later for insert criteria?
        this.saveInspectionRowRequestDTO.ipCrit.push(rowData);


        $log.info('this.saveInspectionRowRequestDTO', this.saveInspectionRowRequestDTO);
        //$log.info('this.rowDelta', this.rowDelta); //could be useful

        this.ipDetailService.saveInspection(this.saveInspectionRowRequestDTO);
        this.changedRow = null; 
        this.isRowUpdated = false; 
        this.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;  
    }

    navToShowHeader() {
        $log.info("NavToShowHeader");
//		this.$state.go('app.ipinspection.ipshowheader', {data: this.setQueryParms(super.getUser().getUserData())});
        //this.entryStateParameters.ipsn = this.ipInspection.ipsn;
        if(!this.ipInspection.isIpClosed()){   //Don't save a completed inspection.   
            this.saveInspection()
        }
		this.$state.go('app.ipinspection.ipshowheader', {data: this.entryStateParameters});
        //this.$state.go('app.ipinspection.ipshowheader', {data: this.setQueryParms(this.entryStateParameters)});
    }

    setQueryParms(qryParms) {
        return angular.merge({},this.ipInspection,qryParms);
    }

    NavToIpInspection() {
        $log.info("NavToIpInspection");
//        this.$state.go('app.ipinspection.ipinspectiondetail',{data:this.entryStateParameters});
        this.$state.go('app.ipinspection.ipinspectionlist',{data:this.entryStateParameters});
    }

    changeRow(rowData) {
        $log.info('changeRow');
        //$log.info(angular.toJson(rowData));

        if (angular.isObject(rowData)) {

            if (this.changedRow != null && this.isRowUpdated) {
                this.saveRow(this.changedRow);
            }

            this.changedRow = rowData;

            if(this.getUserOnDifferentCriteria(rowData)){
                this.instructionAttachSettings.attachmentGrp = rowData.attachmentGrp ? rowData.attachmentGrp : 0;
                this.resultAttachSettings.attachmentGrp = rowData.resultAttachmentGrp ? rowData.resultAttachmentGrp : 0;
                var attachmentGrpViewable = rowData.attachmentGrpViewable ? rowData.attachmentGrpViewable : 0;

                if (attachmentGrpViewable > 0) {
                    var attachRequest = {
                        moduleType: "IP",
                        businessUnit: rowData.businessUnit,
                        attachmentGrp: attachmentGrpViewable,
                        atSn: 0,
                        atRev: 0,
                        rStatus: "A"
                    };

                    this.dataService.getAdhocAttachment(attachRequest).then(repsonse => {
                        //$log.info(angular.toJson(repsonse));
                        this.inpsectionImage = repsonse.data.attachment;
                    });
                } else {
                    this.inpsectionImage = TRANSPARENT_IMAGE;
                }

                let instructionParams = {
                    critType: rowData.critType,
                    critSN: rowData.critSN,
                    critCode: rowData.critCode,
                    critRev: rowData.critRev,
                    businessUnit: rowData.businessUnit,
                    memoRequestDTO: {
                        rStatus: 'A',
                        mtsn: rowData.instructionsMTSN,
                        moduleType: 'IP'}
                };

            if (instructionParams.memoRequestDTO.mtsn != null) {
                    this.ipDetailService.getIpInspectionMemo(instructionParams)
                        .then(data => {
                            //$log.info(angular.toJson(data));
                            this.instructions = data.text;
                        });
                } else {
                    this.instructions = '';
                }

                this.resultRemarks = rowData.result;
                this.initialRemarks = this.resultRemarks;
            }
        }
        else {
            this.instructions = '';
        }
    }

    getUserOnDifferentCriteria(row){
        //Object.is() did not work in testing.  
        var crit = {critCode: row.critCode, critSN: row.critSN, critType: row.critType};
        var diff = !angular.equals(crit, this.currentCriteria);
        if (diff){
            this.currentCriteria = crit;
        } 
        return diff; 
    }
    
    getIpStandardRemarkMemo(selectedRowData) {
        $log.info('IpInspectionDetailController::getIpStandardRemarkMemo()', angular.toJson(selectedRowData));

        this.ipDetailService.getIpStandardRemarkMemo(selectedRowData)
        .then(data => {
           this.standardRemarkModalValue = (data.text ? data.text : '');
        });

        this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp ? selectedRowData.attachmentGrp : 0;
    }

    appendStandardRemarkModalValue(){
        //this.standardRemark = (this.standardRemark ? this.standardRemark : '') + (this.standardRemarkModalValue ? this.standardRemarkModalValue : '');
        this.resultRemarks = (this.resultRemarks ? this.resultRemarks : '') + (this.standardRemarkModalValue ? this.standardRemarkModalValue : '');
        if(this.isRowUpdated === false){
            this.isRowUpdated = (this.initialRemarks != this.resultRemarks)
        }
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
                mode: 'cell',
                allowUpdating: false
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

    setGridConifg() {
        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.specificCriteriaDTOList',
                'editing.allowUpdating': 'vm.gridCanEdit',
                columns: 'vm.gridCols'
            },
            allowColumnResizing: true,
            allowColumnReordering: true,
            columnAutoWidth: false,
            editing: {mode: 'batch'},
            paging: {pageSize: 4},
            rowAlternationEnabled: true,
            onContentReady: (e) => {           
                e.component.element().find(".dx-datagrid-header-panel").hide();    
                e.component.pageSize(4);
                var pageIndex = e.component.pageIndex() + 1;
                var pageSize = e.component.pageSize();
                var selectedRowKeys = e.component.getSelectedRowKeys();
                if (selectedRowKeys == undefined || selectedRowKeys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                }

            },
            onSelectionChanged: (e) => {
                $("#gridContainer").dxDataGrid('instance').saveEditData();
                this.changeRow(e.selectedRowsData[0]);
                //var index = $("#gridContainer").dxDataGrid('instance').getRowIndexByKey(e.selectedRowsData[0]);
                //$("#gridContainer").dxDataGrid('instance').editRow(index);                
             },
            onRowClick: (e) => {
                //this.changeRow(e.data);
            },
            onRowUpdated: (e) => {  //Fires after onSelectionChanged. 
                // this.isRowUpdated = true;
                // angular.merge(this.rowDelta, e.data);
                // this.changedRow = e.key;  //Since the key is the entire row. 
                
            },
            onRowUpdating: (e) => {
                $log.info('updating row');
                this.isRowUpdated = true;
                //angular.merge(this.rowDelta, e.data);
                if(e.newData.operationStatus || e.newData.defectCode){
                    var critList = this.specificCriteriaDTOList.filter(c =>{
                        return (c.critCode === e.key.critCode) && (c.critSN === e.key.critSN) && (c.critType === e.key.critType);
                    });
                    if(e.newData.operationStatus){
                        critList.forEach(row => {
                            row.operationStatus = e.newData.operationStatus;
                        });
                    }
                    if(e.newData.defectCode){
                        critList.forEach(row => {
                            row.defectCode = e.newData.defectCode; 
                        });                        
                    }
                }
                this.changedRow = e.key;  //Since the key is the entire row. 
            },
            onEditorPreparing: (e) =>{
                $("#gridContainer").dxDataGrid('instance').selectRows(e.row.key, false); 
            },
            selection: {mode: 'single'},
            wordWrapEnabled: false
        };
        return gridConfig;
    }
    
    setGridColumns(){
        // Lookup Data for drop downs
        var passFail = [
            {key: 'PASS', value: 'Pass'},  //Key must match database value, so must be uppercase PASS/FAIL.
            {key: 'FAIL', value: 'Fail'}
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
                displayExpr: 'statusCode'   //desc
            },
            defectCode: {
                dataSource: this.defectCode,
                valueExpr: 'defectCode',
                displayExpr: 'defectCode'
            }
        };
        return this.ipDetailService.getIpInspectionDetailsColumns(lookups);        
    }

    getGridAndData() {
        $log.info('ip details getData()');


        return this.ipDetailService.getIpInspectionDetails(this.$stateParams.data)
            .then(data => {

                this.saveInspectionRowRequestDTO.ipsn = data.ipsn;
                this.saveInspectionRowRequestDTO.whoModified = data.loginId;
                this.saveInspectionRowRequestDTO.businessUnit = data.businessUnit;

                this.data = data;

                //Clear out any data (like serialList) from a previous IP.  
                this.ipInspection.clearIPdata();
                //add to ipDataObject
                this.ipInspection.addIpData(this.data);

                //Set the list of possible serial numbers on the inpsection.
                this.serialList = data.serialList;

                //Set the Status dropdown items list
                this.operationStatus = data.gOperationStatusList;

                //Set the Defect Code dropdown items list
                this.defectCode = data.defectCodeList;

                this.specificCriteriaDTOList = data.specificCriteriaDTOList;
                
                //If the inspection was created update the state data. 
                this.entryStateParameters.ipsn = data.ipsn;
                
                this.resultAttachSettings.isViewOnly = this.ipInspection.isIpClosed();

                //Update grid configuration now that the inspection is loaded. 
                this.gridCanEdit = !this.ipInspection.isIpClosed();
                this.gridCols = this.setGridColumns();                
                //return this.gridConfiguration;
            });

    }

    getStandardRemarkGridAndData(){
        $log.info('IpInspectionDetailController::getStandardRemarkGridAndData()');

        return this.ipDetailService.getStandardRemarkData()
        .then( data => {
            $log.info('IpInspectionDetailController::getStandardRemarkGridAndData()).then(data => ',data);
            if(angular.isObject(data.standardRemarks)) {
                this.standardRemarkData = data.standardRemarks;
                this.standardRemarkGridConfiguration = this.renderStandardRemarkGrid();
            }
            return this.standardRemarkGridConfiguration;

        });
    }
}


export default IpinspectiondetailController;
