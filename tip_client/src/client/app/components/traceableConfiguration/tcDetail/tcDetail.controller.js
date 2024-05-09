'use strict';
import $log from 'src/client/hiram-logger.js';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
const REST = new WeakMap();

class TcDetailController extends TraceableConfigurationController {
    constructor(tcDetailService, dataService, $state, $stateParams, $q, traceConfig, $scope) {
        super('tcDetail', dataService, $state, $stateParams, $q, traceConfig, $scope);
        // 31166: Traceable Configuration screen – HTML
        
        REST.set(this, dataService); 
        this.$q = $q;
        this.$state = $state;
        $log.info("TcDetailController!");
        this.tcDetailService = tcDetailService;
        this.ipStateData = this.$stateParams.data.ipStateData;
        this.fromIP = this.ipStateData ? true : false;   
        this.fromState = this.$stateParams.data.fromState;
        this.recordIsViewOnly = true;
        this.showTCRemoveButton = true;
        this.lotCode ="";
        this.isSerialized = super.getUser().getIsSerialized();
        
        this.gridContainer = 'gridContainer' //#33521
        this.upperLevelAttachSettings = {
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
        
        this.lowerLevelAttachSettings = {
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
        
        this.allowDeleteRows = false;
        this.allowInsertNewRows = false;
        this.approvalAllowed = false;
        this.baseAllowDeleteRows = this.allowDeleteRows;
        this.stopNav = false;
        this.completable = false;
        this.componentPartNumberFilter = "";
        this.curEditRow = {};   //TODO eval if this is used or should be removed.
        this.dupMessage = "";
        this.gridInstance = {};
        this.isComplete = true;
        this.isDeviceApproval = true;
        this.isUlAttachmentRevised = false;
        this.isUlTextRevised = false;
        this.lowerConfigurationList = [];
        this.lowerLevelMemo = "";
        this.nextId = 0;
        this.operation = "";
        this.partNumber = "";
   //     this.rowDelta = {};   //TODO eval if this is used or should be removed.
        this.rowWasDeleted = false;
        this.serialNumber = "";
        this.store = {};
        this.upperLevelComments = "";
        this.warningMessage = "";
        this.successCheck = "F";
        this.lowerLevelCommentsEditable = false;
        this.skipRowValidation = false;   //Flag to skip the duplicate sn/pn check on row change.
               
        this.clickDeviceApprovalQuestionCancel = () => {
            $log.info("clickDeviceApprovalQuestionCancel");
            angular.element('#DeviceApprovalQuestion').modal('hide');
        };
        
        this.clickDeviceApprovalQuestionOk = () => {
            $log.info("clickDeviceApprovalQuestionOk");
            angular.element('#DeviceApprovalQuestion').on('hidden.bs.modal', function (e) {
                $state.go("app.traceableconfiguration.tcdeviceapproval");
            });
            angular.element('#DeviceApprovalQuestion').modal('hide');
        };
        
        this.clickCompleteAnywayCancel = () => {
            $log.info("clickCompleteAnywayCancel");
            angular.element('#completeAnyway').modal('hide');
        };
        
        this.clickCompleteAnywayOk = () => {
            $log.info("clickCompleteAnywayOk");
            angular.element('#completeAnyway').modal('hide');
            this.applyChanges(true);
        };

        //load grid
        
        this.gridConfiguration = this.RenderGrid();
        this.vari; 
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });  
        this.activate();
    }
    cleanup(eventType) {  //JPC 5/27/16 ID#32765 IFrame_Close and window body unload handlers, handle close & logout
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;

         if(eventType === "stateChange")
        {
            super.cleanup();
            if(super.checkStates() && this.getGoingToState() != "app.traceableconfiguration.tclist"){
                    
                    try {
                        gridSaveEditData(this.gridContainer);
                        
                    } catch (e) {
                        $log.error('cleanup messageHandler: Error comitting grid change.',e);
                    }              
                    this.applyChanges(false);
                    this.unLockRecord();   
            }
            var doLogout = false;
            console.log("in the  Change")
        }
        
        if (eventType === "messageHandler") {
            super.cleanup();
            try {
                gridSaveEditData(this.gridContainer);
                // $('#gridContainer').dxDataGrid('instance').saveEditData();
            } catch (e) {
                $log.error('cleanup messageHandler: Error comitting grid change.',e);
            }              
            this.applyChanges(false);
            this.unLockRecord();   
        }
        if (eventType === "unloadHandler") {
            if (this.upperLevelAttachSettings.viewingDoc) {
                this.upperLevelAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                try {
                    gridSaveEditData(this.gridContainer);
                    // $('#gridContainer').dxDataGrid('instance').saveEditData();
                } catch (e) {
                    $log.error('cleanup unloadHandler: Error comitting grid change.',e);
                }                
                //There can be only one call to the server, so the unlock and logout will be done with the applyChanges call. 
                this.applyChanges(false, true);  //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event.
                doLogout = false;
            }
        }        
        return doLogout;            
    }
    clickDrillUp(){
        $log.info("clickDrillUp", this.$stateParams.data);
        let queryData = this.dataService.getUser().getUserData();  //Pass down login data and it will come back up in the response. 
        $log.info("queryData clickDrillUp", queryData);
        queryData.ulLotCode = this.lotCode
        queryData.serialNumber = this.serialNumber;
        queryData.partNumber = this.partNumber;
        queryData.workOrder = this.$stateParams.data.orderNum;
        queryData.businessUnit = this.$stateParams.data.businessUnit;
        queryData.substWorkOrder = this.substWorkOrder;
        queryData.traceBySerialNumber = "F";
        $log.info("clickDrillUp:parms", queryData);

        this.tcDetailService.getDrillUpDetails(queryData)
            .then(data => {
                $log.info("clickDrillUp:return data", data);
                if (data.ulsn > 0) {
                    this.unLockRecord();                    
                    this.setDataElements(data, queryData);    //Only set dataElements if there is valid data.
                }
            });
    };
    
    clickDrillDown(){
        $log.info("clickDrillDown");
        // let queryData = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0];
        let queryData = gridGetSelectedRowsData(this.gridContainer);
        if (angular.isObject(queryData)){                
            $log.info("clickDrillDown:queryData", queryData);
            this.unLockRecord();
            queryData.isSerialized = (queryData.traceBySerialNumber == "F" && queryData.traceByLotCode =="T")? false: true;
            queryData.ulLotCode = queryData.lotCode;
            queryData.ulSerialNumber = queryData.llSerialNumber;
            queryData.ulPartNumber = queryData.llPartNumber;
            queryData.orderNum = queryData.workOrder;
            this.getGridAndData(queryData);
        }
    };
        
    clickComponentPlus(){
            $log.info("clickComponentPlus");
            // $('#gridContainer').dxDataGrid('instance').addRow();
            gridAddRow(this.gridContainer);
            this.lowerLevelMemo = "";
            this.jumpToPage = true;
            // $('#gridContainer').dxDataGrid('instance').saveEditData();  //23430
            gridSaveEditData(this.gridContainer);
    };
    
    clickComponentMinus(){
            $log.info("clickComponentMinus");
            this.rowWasDeleted = true;
            this.stopNav = true;
            let dataGrid = getGridInstance(this.gridContainer);
            // let dataGrid = $('#gridContainer').dxDataGrid('instance');
            let theKey = null;
            let indices = dataGrid.getSelectedRowKeys().map(function(key){
                theKey = key;
                return dataGrid.getRowIndexByKey(key);
            });
            gridGetSelectedRowsData(this.gridContainer).isDeleted = true;
            // $('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0].isDeleted = true;
            //angular.merge(this.rowDelta, theKey);  
            dataGrid.deleteRow(indices[0]);
            dataGrid.saveEditData();
     };
     
     onGridContentReady(){
        $log.info("onGridContentReady");
        if (this.jumpToPage) {
            let dataGrid = getGridInstance(this.gridContainer);
            // let dataGrid = $('#gridContainer').dxDataGrid('instance');
            this.jumpToPage = false;
            let totalCount = dataGrid.totalCount() +1;
            let pageSize = dataGrid.pageSize();
            let pageCount = Math.floor(totalCount / pageSize);
            if (pageCount && totalCount % pageSize) {
                dataGrid.pageIndex(pageCount);
            }
        }
     }

    traceToggle(e){
            $log.info("traceToggle Filter:e", e);
            if (e == 'Missing'){
              gridFilter(this.gridContainer, ["Missing", "=", true]);
            //   $("#gridContainer").dxDataGrid('instance').filter(["Missing", "=", true]);
            }
            else{
                gridFilter(this.gridContainer, ["Part Number", "startswith", this.componentPartNumberFilter]);
            //   $("#gridContainer").dxDataGrid('instance').filter(["Part Number", "startswith", this.componentPartNumberFilter]);                
            }
    }
    
    onUlCommentsChange(){
        $log.info("onUlCommentsChange");
        this.stopNav = true;
        this.isUlTextRevised = true;
    }
    
    onLlCommentsChange(){
        $log.info("onLlCommentsChange");
        this.stopNav = true;
        var data = gridGetSelectedRowsData(this.gridContainer);
        // var data = $("#gridContainer").dxDataGrid('instance').getSelectedRowsData()[0];
        $log.info("onLlCommentsChange:data", data);
        data.llcustText = this.lowerLevelMemo;
        data.isTextRevised = true;
        data.isModified = true; 
    }   
     
    onChange(){
            $log.info("onChange Filter");
            gridFilter(this.gridContainer, ["Part Number", "startswith", this.componentPartNumberFilter]);
            //   $("#gridContainer").dxDataGrid('instance').filter(["Part Number", "startswith", this.componentPartNumberFilter]);
    }

	//Merge in the work order, business unit and master business unit. 
    mergeWithCommonData(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }

    // Upper level navigation buttons.  First, Last, Next, Previous
    clickFirst(){
        $log.info("clickFirst");
        let data = this.traceConfig.getTcData().tclist;
        let curIndex = data.map(function(x) {return x.ulSerialNumber; }).indexOf(this.serialNumber);
        if (curIndex != 0){
            this.unLockRecord();
            const row = this.mergeWithCommonData(data[0]);
            this.getGridAndData(row); 
        }
    };
    
    clickPrevious(){
        $log.info("clickPrevious");
        let data = this.traceConfig.getTcData().tclist;
        let curIndex = data.map(function(x) {return x.ulSerialNumber; }).indexOf(this.serialNumber);
        let newIndex = curIndex-1;
        if (newIndex >= 0){
            this.unLockRecord();
            const row = this.mergeWithCommonData(data[newIndex]);
            this.getGridAndData(row); 
        }
    };
    
    clickNext(){
        $log.info("clickNext");
        let data = this.traceConfig.getTcData().tclist;
        let curIndex = data.map(function(x) {return x.ulSerialNumber; }).indexOf(this.serialNumber);
        let newIndex = curIndex+1;
        if (newIndex < data.length){
            this.unLockRecord();
            const row = this.mergeWithCommonData(data[newIndex]);
            this.getGridAndData(row); 
        }
    };
    
    clickLast(){
        $log.info("clickLast");
        let data = this.traceConfig.getTcData().tclist;
        let curIndex = data.map(function(x) {return x.ulSerialNumber; }).indexOf(this.serialNumber);
        if (curIndex != data.length-1){
            this.unLockRecord();
            const row = this.mergeWithCommonData(data[data.length-1]);
            this.getGridAndData(row); 
       }
    };

    clickValidDup(){  
        $log.info('clickValidDup');
        angular.element('#validDup').modal('hide');  
        
        this.curEditRow.isModified = true;
        angular.merge(this.rowDelta, this.curEditRow);
    }
    
    clickNotValidDup(){
        $log.info('clickNotValidDup');
        angular.element('#validDup').modal('hide');
        gridSelectRows(this.gridContainer, this.curEditRow, false);
        // $("#gridContainer").dxDataGrid('instance').selectRows(this.curEditRow, false);                
    }
    
    clickContinueSave(){
        $log.info('clickContinueSave');
        angular.element('#unfinishedConfig').modal('hide');  
        this.applyChanges(true);
    }
    
    clickStopSave(){
        $log.info('clickStopSave');
        angular.element('#unfinishedConfig').modal('hide');
    }
    
    clickHideWarning(){
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
    }
    
    clickViewConfiguration(){
        $log.info("clickViewConfiguration");
        this.$state.go("app.traceableconfiguration.tcdetailconfiguration");
    };
    
    clickApproval(){
        $log.info("clickApproval");
        this.commitRowChangesForValidate();
        this.validateChanges().then(result =>{  //mob 7/15/16 #32909
            if (result) {
	            this.applyChanges(false);
	            if (this.traceConfig.getTcData().deviceApprSkillLevel) {
	                var hasSkill = this.traceConfig.getTcData().gSkillsToEmpList.some(skill =>{
	                    return skill.skillLevel === this.traceConfig.getTcData().deviceApprSkillLevel;
	                });
	            } else {
	                hasSkill = true;
	            }

	            if (hasSkill) {
                    //Check for Part Number on Hold. 
                    // Provide messages like the client does. 
	                this.$state.go("app.traceableconfiguration.tcdeviceapproval");
	            } else {
	            //  this.warningMessage = "You do not have the correct skill to complete this configuration.";
	                this.warningMessage = "This Device Approval is not allowed. The Skill Level is not obtained or Skill is expired."; //bk 6/16/2016 ID# 32839//
	                angular.element('#warningMess').modal('show');         
	            }
	        }
        })
    };    
      
    clickComplete(){
        $log.info("clickComplete");
        this.commitRowChangesForValidate();
        this.validateChanges(true).then(result =>{  //mob 7/15/16 #32909
            if (result) {
                let parms = {};
                parms.businessUnit = this.$stateParams.data.businessUnit;
                parms.isSerialised = !this.noSerial;
                parms.ulLotCode = this.lotCode;
                parms.partNumber = this.partNumber;
                parms.serialNumber = this.serialNumber;
                parms.workOrder = this.$stateParams.data.orderNum;
                parms.includeNCs = false;
                this.tcDetailService.getViewConfiguation(parms).then(result => { 
                    $log.info('clickComplete:returned result',  result);
                    
                    //VieConfiguration will return NULL in isConfigComplete if the lower is not an upper
                    // The null will be treated as a "T" or N/A.  Verified this is how the Delphi Client also works. 
                    //TODO: change the function to return "N/A" or "T" and make the functionality cleaner than it was in client/server. 
                    let res = result.viewConfigurationList.filter((el) => {
                        return el.ulsn != this.data.ulsn &&
                        el.isConfigComplete === 'F';
                    });
                    if (res.length > 0){
                        angular.element('#completeAnyway').modal('show');      
                    }
                    else{
                        this.applyChanges(true);
                    }
                });
            }
       })
    };
    
    clickSave(){
        $log.info("clickSave");
        if (this.recordIsViewOnly) {
            this.navBack();
        } else {
            this.commitRowChangesForValidate();
            this.validateChanges().then(result =>{  //mob 7/15/16 #32909
                if (result) {
                    this.applyChanges(false).then(result =>{
                        this.unLockRecord().then(result=>{                    
                            this.navBack();
                        })
                    })
                }
            });
        }
    }
    
    clickApplyChanges(){
        $log.info("clickApplyChanges");
        this.commitRowChangesForValidate();
        this.validateChanges().then(result =>{  //mob 7/15/16 #32909
            if (result) { 
                this.applyChanges(false);
            }
        })
        // else{
        //      this.warningMessage = "An error occured while saving changes.";
        //      angular.element('#warningMess').modal('show'); 
        // }
    }
    
    commitRowChangesForValidate() {
        $log.info('commitRowChangesForValidate');
        this.skipRowValidation = true;  //Skip duplicate sn/pn check on row change.
        gridSaveEditData(this.gridContainer).then(()=>{
            $log.info('gridSaveEditData: promise');
            this.skipRowValidation = false;
        });
        // $("#gridContainer").dxDataGrid('instance').saveEditData().then(()=>{
        //     console.log('result return');
        //     this.skipRowValidation = false;
        // });          
    }

    navBack() {
        if (this.fromState) {  //JPC 3/10/16 ID#31994
            this.$state.go(this.fromState);            
        } else {        
            if (this.fromIP) {
                this.$state.go('app.ipinspection.ipinspectiondetail', { data: this.ipStateData });
            } else {
                this.$state.go("app.traceableconfiguration.tclist");                    
            }
        }         
    }
    
    saveUpperLevelAttach(attachmentGrp){
        $log.info('saveUpperLevelAttach');
        // not needed for here like it is in Nc, not sure why viewing in SN doesn't run the save event but it does in NC.
        // if (this.upperLevelAttachSettings.viewingDoc) {
        //     this.upperLevelAttachSettings.viewingDoc = false;
        // }
        // else {
            let baseData = this.traceConfig.getTcData();
            this.isUlAttachmentRevised = true;
            baseData.attachmentGrp = attachmentGrp;
            this.applyChanges(false);      
        // }
    }
    
    saveLowerLevelAttach(attachmentGrp){
        $log.info('saveLowerLevelAttach');
        // not needed for here like it is in Nc, not sure why viewing in SN doesn't run the save event but it does in NC.
        // if (this.lowerLevelAttachSettings.viewingDoc) {
        //     this.lowerLevelAttachSettings.viewingDoc = false;
        // }
        // else {
            let data = gridGetSelectedRowsData(this.gridContainer);
            // let data = $("#gridContainer").dxDataGrid('instance').getSelectedRowsData()[0];
            data.attachmentGrp = attachmentGrp;
            data.isModified = true;
            this.applyChanges(false);
        // }    
    }

    applyChanges(isConfigComplete, sync){
        let baseData = this.traceConfig.getTcData();
        var saveObj = {};
        saveObj.message = null;
        saveObj.ulSerialNumber = baseData.ulSerialNumber;//"MK-UP-0119";
        saveObj.ulPartNumber = baseData.ulPartNumber;//"MK-UPPER-1";
        saveObj.ulOperation = baseData.ulOperation;//"ASBLT";
        saveObj.ulsn = baseData.ulsn;//286;
        saveObj.ulRev = baseData.ulRev;//3.003;
        saveObj.whoModified = baseData.loginId;//"jmw";
        saveObj.ulConfigMtsn =  baseData.ulConfigMtsn;//0;
        saveObj.configText =  this.upperLevelComments;
        saveObj.isTextRevised = this.isUlTextRevised;
        saveObj.attachmentGrp = baseData.attachmentGrp;// 0;
        saveObj.isAttachmentRevised =  this.isUlAttachmentRevised ? "T" : "F";
        saveObj.businessUnit = baseData.businessUnit;
        saveObj.completingConfig = isConfigComplete;  //Are we trying to complete this configuration. 
        saveObj.loginId = baseData.loginId;
        saveObj.isRowDeleted = this.rowWasDeleted;
        saveObj.lowerConfigurationList = this.store._array;
        $log.info('clickApplyChanges:Save Parms',  saveObj);
        return this.tcDetailService.applyChangesToTcConfiguration(saveObj, sync)
            .then(result => { 
                $log.info('clickApplyChanges:returned result',  result);
                this.rowWasDeleted = false;
                this.data.ulRev = result.ulRev;
                this.data.ulConfigMtsn = result.ulConfigMtsn;
                this.data.lowerConfigurationList = result.lowerConfigurationList;
                this.lowerConfigurationList = result.lowerConfigurationList;
                if(isConfigComplete && result.success === 'T'){  //Set flags for completed configuration.
                    this.data.isConfigComplete = true;
                    this.isComplete = true;  //Set completed flag. 
                    this.completable = false;  //Set complete button to disabled.   
                }                
                this.traceConfig.addTcData(this.data);
                // let queryData = {};
                // queryData.businessUnit = baseData.businessUnit;
                // queryData.substWorkOrder = this.substWorkOrder;
                // this.setDataElements(result, queryData);
                this.stopNav = false;
                if(isConfigComplete && result.success === 'T'){
                    angular.element('#DeviceApprovalQuestion').modal('show');
                }
            });
    }
    
    validateChanges(validateAll){
        var deferred = this.$q.defer();  //mob 7/15/16 #32909
 
        let cont = true;
        //check if TraceBy match given info
        cont = this.checkTraceByValues(validateAll);
        if (cont && (validateAll || this.isUlTextRevised || this.isUlAttachmentRevised)){
            cont = this.matchSnPartNumFromLlToUl();
        }
        if (cont){
            let rows = [];
            this.store._array.forEach(function(element) {
                if (element.isInserted || element.isModified || validateAll){
                    rows.push(element);
                }
            }, this);
            //JPC 7/29/16 ID#32909 call server(rows)  validateLowerLevel() Pass down the rows that need to be validated.
            let qryParms = {lowerConfigurationList: rows};
            qryParms = this.mergeWithCommonData(qryParms);
            this.tcDetailService.validateLowerLevel(qryParms).then(result =>{  
                if (result.partNumberValidationResponseDTO && result.partNumberValidationResponseDTO.isValid == false) {
                    cont = false;
                    this.warningMessage = "Please enter a valid Part Number before continuing. Invalid Part Number:" + result.llPartNumber;
                    //$("#gridContainer").dxDataGrid('instance').selectRows(element.id, false);   
                    angular.element('#warningMess').modal('show'); 
                } else {
                    if (result.llCheckRows) {
                        result.llCheckRows.forEach(row =>{
                            cont = this.checkDupCount(row.ulLlDupCheckResponseDTO, row.lowerConfigurationRecord);
                        });                        
                    }
                }

                if (cont && (result.message) && (result.messageType == "ERROR")) {
                    cont = false;
                    this.warningMessage = "Cannot Complete this Configuration: " + result.message;
                    angular.element('#warningMess').modal('show');
                }
                
                deferred.resolve(cont);
            });
        } else {
            deferred.resolve(cont);
        }
        return deferred.promise;
    }

    checkTraceByValues(validateAll){
         $log.info('checkTraceByValues');
        let errorObj = {};
        let cont = true;
        this.store._array.forEach(function(element) {
            if (element.isInserted || element.isModified || validateAll){
                if (cont && element.traceBySerialNumber == 'T' && (element.llSerialNumber === null || element.llSerialNumber.length == 0)){
                    cont = false;
                    this.warningMessage = "When Trace By Serial Number is true, you need to provide a Serial Number.";
                    errorObj = element;
                }
                else if (cont && element.traceByLotCode == 'T' && (element.lotCode === null || element.lotCode.length == 0 )){
                    cont = false;
                    this.warningMessage = "When Trace By Lot Code is true, you need to provide a Lot Code.";
                    errorObj = element;
                }
                else if (cont && element.traceByHeatCode == 'T' && (element.heatCode === null || element.heatCode.length == 0)){
                    cont = false;
                    this.warningMessage = "When Trace By Heat Code is true, you need to provide a Heat Code.";
                    errorObj = element;
                }
            }
        }, this);
        if (!cont){
            gridSelectRows(this.gridContainer, errorObj.id, false);
            // $("#gridContainer").dxDataGrid('instance').selectRows(errorObj.id, false);                
            angular.element('#warningMess').modal('show');
            this.successCheck = "F";                
        }

        return cont;
    }
    
    matchSnPartNumFromLlToUl(){
         $log.info('matchSnPartNumFromLlToUl',  this.store);
         let found = false;
         let itemFound = {};
        this.store._array.forEach(function(element) {
             if (this.serialNumber == element.llSerialNumber && this.partNumber == element.llPartNumber){
                found = true;
                itemFound = element;
             }
        }, this);
        if (found){
            this.warningMessage = "You cannot have the upper level serial number and part number as a lower level serial number and part number.";
            this.successCheck = "F";
            gridSelectRows(this.gridContainer, itemFound.id, false);
            // $("#gridContainer").dxDataGrid('instance').selectRows(itemFound.id, false);                
            angular.element('#warningMess').modal('show');                 
        }
        return !found;
    }
 
    setDropdowns(e){
        $log.info('onEditorPreparing', e);
        if (angular.isObject(e.row.data.serialNumberList)){
            if (e.parentType === 'dataRow' && e.dataField === "llSerialNumber") {
                e.editorElement.dxSelectBox({ 
                    dataSource: e.row.data.serialNumberList, 
                    value: e.value,
                    onValueChanged: function(ea) { e.setValue(ea.value); }
                });
                if (e.row.data.llComponentBomConfigId) {
                    e.cancel = true;                    
                }
                $log.info('onEditorPreparing:Serial', e.row.data.serialNumberList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "lotCode") {
                e.editorElement.dxSelectBox({ 
                    dataSource: e.row.data.lotCodeList, 
                    value: e.value,
                    onValueChanged: function(ea) { e.setValue(ea.value); }
                });
                if(!this.noSerial){
                    if (e.row.data.llComponentBomConfigId) {
                        e.cancel = true;                    
                    }
                }
                
                $log.info('onEditorPreparing:LotCode', e.row.data.lotCodeList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "heatCode") {
                e.editorElement.dxSelectBox({ 
                    dataSource: e.row.data.heatCodeList, 
                    value: e.value,
                    onValueChanged: function(ea) { e.setValue(ea.value); }
                });
                if(!this.noSerial){
                    if (e.row.data.llComponentBomConfigId) {
                        e.cancel = true;                    
                    }
                }
                $log.info('onEditorPreparing:HeatCode', e.row.data.heatCodeList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "llPartNumber") {
                e.editorOptions.placeholder = e.row.data.llPartNumber;
                if (e.row.data.llComponentBomConfigId && e.row.data.llComponentBomConfigId > 0) {
                    e.cancel = true;                    
                }
            }
            if (e.parentType === 'dataRow' && e.dataField === "llRefDesignator") {
                e.editorOptions.placeholder = e.row.data.llRefDesignator;
                if (e.row.data.llComponentBomConfigId && e.row.data.llComponentBomConfigId > 0) {
                    e.cancel = true;                    
                }
            }
        }
        gridSelectRows(this.gridContainer, e.row.key, false);
        // $("#gridContainer").dxDataGrid('instance').selectRows(e.row.key, false);                
    }
    
    setNewRowValues(e){
        $log.info("setNewRowValues");
        e.data = this.tcDetailService.getTcNewDataRowObjDefaults(this.traceConfig.getTcData());
        e.data.id = this.nextId++;
        this.stopNav = true;
    }
    
    checkDoubles(data){
        $log.info("checkDoubles", data);
        let qryParms = {};
        qryParms.ulsn = data.llUlsn,
        qryParms.partNumber = data.llPartNumber,
        qryParms.serialNumber = data.llSerialNumber,
        // spelling issues, 2 different spellings require this 
        qryParms.businessUnit = data.businessUnit || data.businesUnit
        $log.info("checkDoubles:qryParms", qryParms);
        let rtn = this.tcDetailService.checkTcLlDups(qryParms)
            .then( data => {
                return data;
            });
        return rtn;
    }
    
    //Given the server side database query for duplicates results (dupCheckCount) and the current row data, complete the validation of sn/pn duplicates.
    checkDupCount(dupCheckCount, rowdata){
        let cont = true;
        let dups = this.store._array.filter((el) =>{
            return el.llSerialNumber == rowdata.llSerialNumber &&
                    el.llPartNumber == rowdata.llPartNumber;
        });
        
        let maxDups = 1;        
        if (dupCheckCount.allowDupLlForAQty == 'T'){
            maxDups = dupCheckCount.allowDupLlForQty;
        }
        if (dups.length + dupCheckCount.duplicateCount > maxDups){   
            this.dupMessage = '';
            if (dupCheckCount.ulSerialNumber || dupCheckCount.ulPartNumber) {
                this.dupMessage = "This serial number / part number already exists in the configuration identified by: Serial number: ".concat(
                    dupCheckCount.ulSerialNumber).concat(" Part number: ").concat(dupCheckCount.ulPartNumber).concat(" Revision: ").concat(dupCheckCount.ulRev).
                    concat(".  \n");
            }
            this.dupMessage = this.dupMessage.concat("This serial number ").concat(rowdata.llSerialNumber).concat(" / part number ").concat(rowdata.llPartNumber).
                concat(" combination exceeded the maximum allowed of ").concat(maxDups);
            
            angular.element('#validDup').modal('show');
            let grid = getGridInstance(this.gridContainer);
            // let grid = $("#gridContainer").dxDataGrid('instance');
            let key = grid.keyOf(rowdata);            
            this.curEditRow = key;

            cont = false;
        }
        return cont;
    }
    
    rowSelectionChanged(selectedItems){
        $log.info('onSelectionChanged', selectedItems);
        gridSaveEditData(this.gridContainer);
        // $("#gridContainer").dxDataGrid('instance').saveEditData(); 
                       
        var data = selectedItems.selectedRowsData[0];
        if (angular.isObject(data)){
            this.lowerLevelAttachSettings.isViewOnly = false  || this.recordIsViewOnly;
            this.lowerLevelAttachSettings.attachmentGrp = data.attachmentGrp; 
            
            this.lowerLevelCommentsEditable = true;
            if (data.llcustText != null){
                this.lowerLevelMemo = data.llcustText;
            }
            else{
                this.getLevelComments(data.llCustMtsn)
                    .then(results => {
                        this.lowerLevelMemo = results;          
                        data.llcustText = this.lowerLevelMemo;
                    });
            }
            // If they have insert but not delete, they need to be able to delete the rows they inserted.
            if (data.isInserted){
                this.allowDeleteRows = true;
            }
            else {
                this.allowDeleteRows = this.baseAllowDeleteRows;
            }
        }
        else{
            this.lowerLevelCommentsEditable = false;
            this.lowerLevelAttachSettings.isViewOnly = true;                        
        }
        //mob 3/10/16 #31959: Hide the Remove button only if llComponentBomConfigId has a value which means its coming from host system.
        this.showTCRemoveButton = !data || (data && (data.llComponentBomConfigId == null || data.llComponentBomConfigId == 0));
    }
    
    validatePartNumber(partNumber){
        let qryParms = {};
        qryParms.partNumber = partNumber;
        qryParms.businessUnit = this.$stateParams.data.businessUnit;
        qryParms.masterBusinessUnit = this.$stateParams.data.masterBusinessUnit;
        $log.warn('validatePartNumber:qryParms', qryParms);
        let rtn = this.tcDetailService.checkPartNumber(qryParms)
            .then( data => {
               return data;
            });
       return rtn;
    }
    
    rowUpdating(e){
         $log.info('rowUpdating:e', e);
         this.stopNav = true;
         if (e.newData.llSerialNumber || e.newData.llSerialNumber === "" && e.oldData.llSerialNumber !== ""){
             e.newData.llSerialNumber = angular.uppercase(e.newData.llSerialNumber);
             if(!e.oldData.isInserted){
                e.oldData.isModified = true;
            }
         }
         if (e.newData.heatCode || e.newData.heatCode === "" && e.oldData.heatCode !== ""){
             e.newData.heatCode = angular.uppercase(e.newData.heatCode);
             if(!e.oldData.isInserted){
                e.oldData.isModified = true;
            }
         }
         if (e.newData.lotCode || e.newData.lotCode === "" && e.oldData.lotCode !== ""){
             e.newData.lotCode = angular.uppercase(e.newData.lotCode);
             if(!e.oldData.isInserted){
                e.oldData.isModified = true;
            }
         }
         if (e.newData.llPartNumber || e.newData.llPartNumber === "" && e.oldData.llPartNumber !== ""){
             e.newData.llPartNumber = angular.uppercase(e.newData.llPartNumber);
             $log.info('rowUpdating:$stateParams', this.$stateParams);
             if(!e.oldData.isInserted){
                 e.oldData.isModified = true;
             }
             this.validatePartNumber(e.newData.llPartNumber)
                .then(data => {
                    if (data.isValid){
                        e.oldData.traceBySerialNumber = data.traceBySerialNumber;
                        e.oldData.traceByLotCode = data.traceByLotCode;
                        e.oldData.traceByHeatCode = data.traceByHeatCode;
                        e.oldData.partDesc = data.partDesc;
                        this.updateMissingFlag(e);
                    }
                    else {
                        e.cancel = true;
                        this.warningMessage = "Please enter a valid Part Number before continuing. Invalid Part Number:" + e.newData.llPartNumber;
                        this.successCheck = "F";
                        angular.element('#warningMess').modal('show');
                        gridSelectRows(this.gridContainer, e.oldData.id, false);
                        // $("#gridContainer").dxDataGrid('instance').selectRows(e.oldData.id, false);
                        let row = gridGetRowIndexByKey(this.gridContainer, e.oldData.id);
                        // let row = $("#gridContainer").dxDataGrid('instance').getRowIndexByKey(e.oldData.id);
                        gridEditCell(this.gridContainer, row, 'llPartNumber');
                        // $("#gridContainer").dxDataGrid('instance').editCell(row, 'llPartNumber');
                    } 
                    
                });
         }

         this.updateMissingFlag(e);
         if (e.newData.llRefDesignator || e.newData.llRefDesignator === "" && e.oldData.llRefDesignator !== ""){
             e.newData.llRefDesignator = angular.uppercase(e.newData.llRefDesignator);
             if(!e.oldData.isInserted){
                e.oldData.isModified = true;
            }             
         }
    }
    updateMissingFlag(e) {
        if (angular.isDefined(e.newData.llSerialNumber) || angular.isDefined(e.newData.lotCode) || angular.isDefined(e.newData.heatCode)) {
            let serialMissing = (e.oldData.traceBySerialNumber == 'T' && !e.oldData.llSerialNumber);
            let lotCodeMissing = (e.oldData.traceByLotCode == 'T' && !e.oldData.lotCode);
            let heatCodeMissing = (e.oldData.traceByHeatCode == 'T' && !e.oldData.heatCode); 
            if (angular.isDefined(e.newData.llSerialNumber)) {
                serialMissing = (e.oldData.traceBySerialNumber == 'T' && !e.newData.llSerialNumber)
            }
            if (angular.isDefined(e.newData.lotCode)) {
                lotCodeMissing = (e.oldData.traceByLotCode == 'T' && !e.newData.lotCode) 
            }
            if (angular.isDefined(e.newData.heatCode)) {
                heatCodeMissing = (e.oldData.traceByHeatCode == 'T' && !e.newData.heatCode);
            }
            e.oldData.missingCol = serialMissing || lotCodeMissing || heatCodeMissing; 
        }

        // if (e.oldData.missingCol) {
        //     e.oldData.missingCol = (e.oldData.traceBySerialNumber == 'T' && !e.oldData.llSerialNumber) ||
        //                         (e.oldData.traceByLotCode == 'T' && !e.oldData.lotCode) ||
        //                         (e.oldData.traceByHeatCode == 'T' && !e.oldData.heatCode);
        // }
    }
    
    RenderGrid(){
        let result = new GridController().getGridDefaultConfig();
        result['wordWrapEnabled'] = false; 
		result['stateStoring'] = {
			enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'tcdetail');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'tcdetail',e);
                }
		}
        result['bindingOptions'] = {
            // dataSource: 'vm.store',  
            dataSource: 'vm.results',   
            'editing.allowUpdating': '!vm.iscomplete && !vm.recordisviewonly'
        }
        result['columns'] = this.tcDetailService.getTcDetailsColumns();
        result['selection'] = {mode: 'single'}               
        result['paging'] = {pageSize:4}
        result['onInitialized'] = (e) => {
            $log.warn('Setting tc detail gridInstance to ', e.component);
            this.gridInstance = e.component;
        }
        result['headerFilter'] = {
                visible: false
        }
        result['editing'] = {
            mode: 'batch'  //mwi 4/29/2016 #32430 - changed from cell to batch so we don't lose changes when moving between grid pages
        }
        result['onSelectionChanged'] = (e) => {
            this.rowSelectionChanged(e);
        }
        result['onEditorPreparing'] = (e) => {
            this.setDropdowns(e);
        }
        result['onInitNewRow'] = (e) => {
            this.setNewRowValues(e);
        }
        result['onRowUpdating'] = (e) => {
            this.rowUpdating(e);
        }
        result['onRowUpdated'] = (e) => {
            if (!this.skipRowValidation) {
                var rowdata = {};
                gridByKey(this.gridContainer, e.key).then(result => {rowdata = result;
                    console.log("rowData",rowdata);
                    if(rowdata.llSerialNumber){
                    if ((rowdata.llSerialNumber) && (rowdata.llSerialNumber.trim())) {  //JPC 8/2/16 ID#32909
                        this.checkDoubles(rowdata).then(rtn => {
                            this.checkDupCount(rtn, rowdata);
                        });
                    }       
                    }
                });
                // $("#gridContainer").dxDataGrid('instance').byKey(e.key).then(result => {rowdata = result;});
            }
        }
        result['onContentReady'] = () => {
            this.onGridContentReady()
        }
        // let result = {
        //     allowColumnResizing: true,
        //     rowAlternationEnabled:true,
        //     wordWrapEnabled: false,
        //     bindingOptions: {
        //         dataSource: 'vm.store',
        //         'editing.allowUpdating': '!vm.isComplete && !vm.recordIsViewOnly'
        //     },
        //     columns:this.tcDetailService.getTcDetailsColumns(),
        //     selection: {mode: 'single'},
        //     paging:{pageSize:4},
        //     onInitialized: (e) => {
        //         $log.warn('Setting tc detail gridInstance to ', e.component);
        //         this.gridInstance = e.component;
        //     },
        //     editing: {
        //         mode: 'batch'  //mwi 4/29/2016 #32430 - changed from cell to batch so we don't lose changes when moving between grid pages
        //     },
        //     onSelectionChanged: (e) => {
        //         this.rowSelectionChanged(e);
        //     },
        //     onEditorPreparing: (e) => {
        //         this.setDropdowns(e);
        //     },
        //     onInitNewRow: (e) => {
        //         this.setNewRowValues(e);
        //     },
        //     onRowUpdating: (e) =>{
        //         this.rowUpdating(e);
        //     },
        //     onRowUpdated: (e) => {
        //         if (!this.skipRowValidation) {
        //             var rowdata = {};
        //             $("#gridContainer").dxDataGrid('instance').byKey(e.key).then(result => {rowdata = result;});
        //             if (rowdata.llSerialNumber.trim()) {  //JPC 8/2/16 ID#32909
        //                 this.checkDoubles(rowdata).then(rtn =>{
        //                     this.checkDupCount(rtn, rowdata);                    
        //                 });
        //             }
        //         }
        //     }, 
        //     onContentReady: ()=> {
        //         this.onGridContentReady()
        //     }
        // };
        return result;
    }
        
    getLevelComments(mtsnValue) {
        $log.info('getLevelComments', mtsnValue);
        if (angular.isDefined(mtsnValue) && mtsnValue > 0) {
            $log.info('SN memo()', mtsnValue);
            let parms = {
                businessUnit: this.$stateParams.data.businessUnit,
                moduleType: "SN",
                rStatus: "A",
                mtsn: mtsnValue
            };
            return this.tcDetailService.getTcMemo(parms)
                .then(data => {
                    $log.info('getLevelComments:data', data);
                    let comments = data.text;
                    return comments;
                });
        }
        else {
            //Needs to return a promise so it matches the if statement return.
            var d = this.$q.defer();
            d.promise.then((text) => {
                return text;
            });
            d.resolve("");
            return d.promise;
        }
    }

    unLockRecord(sync) {
        let params = {            
            lockSN: this.data.ulsn,
            loginId: this.data.loginId,
            businessUnit: this.$stateParams.data.businessUnit
        };
        return this.tcDetailService.unLockRecord(params, sync);        
    }
    
   activate() {
        super.activate();
        //Do we need to check on three parms for this.
        if (angular.isObject(this.$stateParams.data)) {
            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;
            //these are called in parrallel
            this.tcDetailService.getTcSetup(this.$stateParams.data)
                .then(data => {
                    this.substWorkOrder = data.substWorkOrder;
                    $log.warn('getTcSetup Save Testing this one!', data);
                    let temp = {};
                    temp.substWorkOrder = data.substWorkOrder;
                    temp.allowDeviceApprConfig = data.allowDeviceApprConfig;
                    temp.allowDevhistPriorConfig = data.allowDevhistPriorConfig;
                    temp.allowConfigComplete = data.allowConfigComplete;
                    temp.lockULConfgCmnt = data.lockULConfgCmnt;
                    temp.lowerConfigDel = data.lowerConfigDel;
                    temp.allowChangeNontraceFields = data.allowChangeNontraceFields;
                    temp.allowLowerConfigInsert = data.allowLowerConfigInsert;
                    temp.deviceApprSkillLevel = data.deviceApprSkillLevel;
                    temp.gSkillsToEmpList = data.gSkillsToEmpList; //bk 6/16/2016 
                    temp.useDevHistRecsOnly = data.useDevHistRecsOnly;  //JPC 5/3/16 ID#32538
                    temp.allowDupLl = data.allowDupLl;  //JPC 8/2/16 ID#32909
                    this.traceConfig.addTcData(temp);

                    this.getGridAndData(this.$stateParams.data);   

                    this.vari = REST.get(this).returnLanguage();
                    // console.log(this.vari[0]); 
                });
                
            this.setupAttachBars(this.upperLevelAttachSettings);
            this.setupAttachBars(this.lowerLevelAttachSettings);
        }
    }
    
    getGridAndData(queryData) {
        $log.info('tc details getData()', queryData);

        return this.tcDetailService.getTcDetail(queryData)
            .then(data => {
                if (data.ulsn > 0) {
                    //lockRecord.
                    let params = {            
                        lockSN: data.ulsn,
                        loginId: data.loginId,
                        businessUnit: this.$stateParams.data.businessUnit 
                    };
                    this.tcDetailService.lockRecord(params).then(response =>{
                        this.recordIsViewOnly = !response.success;
                        if (!response.success) {
                            //Show message
                            $log.info(`Record Locked : ${response.message}`);
                            this.warningMessage = response.message;
                            angular.element('#warningMess').modal('show');
                        }
                        return this.setDataElements(data, queryData);                    
                    });
                }
            });
    }
    
    setDataElements(data, queryData){
        this.data = data;
       
        $log.info('tc tcDetailService.getTcDetail', data);
                
        if (angular.isObject(data.lowerConfigurationList)){
            data.lowerConfigurationList.forEach(function(element) {                
                element.id = this.nextId++;
                element.serialNumberList = [element.llSerialNumber || ''];
                element.lotCodeList = [element.lotCode || ''];
                element.heatCodeList = [element.heatCode || ''];
                element.workOrder = queryData.orderNum;
                element.businesUnit = queryData.businessUnit;
                // element.missingCol = (element.traceBySerialNumber == 'T' && element.llSerialNumber === null) ||
                //                     (element.traceByLotCode == "T" && element.lotCode === null ) ||
                //                     (element.traceByHeatCode == 'T' && element.heatCode === null);
                element.missingCol = (element.traceBySerialNumber == 'T' && !element.llSerialNumber) ||
                                    (element.traceByLotCode == 'T' && !element.lotCode) ||
                                    (element.traceByHeatCode == 'T' && !element.heatCode);               
                if (element.llComponentBomConfigId === null){
                    element.llComponentBomConfigId = 0;
                    $log.warn('getTcDropdownListsByRow():no componetBomConfigId');
                }
                else{                         
                    $log.warn('getTcDropdownListsByRow():element', element);
                    this.tcDetailService.getTcDropdownListsByRow(element)
                    .then(rtn => {
                        element.serialNumberList = (angular.isObject(rtn.serialNumberList) && rtn.serialNumberList.length>0) ? rtn.serialNumberList : [element.llSerialNumber || ''];
                        element.lotCodeList = (angular.isObject(rtn.lotCodeList) && rtn.lotCodeList.length>0) ? rtn.lotCodeList : [element.lotCode || ''];
                        element.heatCodeList = (angular.isObject(rtn.heatCodeList) && rtn.heatCodeList.length>0) ? rtn.heatCodeList : [element.heatCode || ''];
                        // $log.warn('getTcDropdownListsByRow():lotCodeList', rtn.lotCodeList);
                        //Add options to blank out cells. 
                        if (angular.isArray(element.serialNumberList)) {
                            element.serialNumberList.push("");
                        }
                        if (angular.isArray(element.lotCodeList)) {
                            element.lotCodeList.push("");                            
                        }
                        if (angular.isArray(element.heatCodeList)) {
                            element.heatCodeList.push("");                            
                        }
                    });
                }
            }, this);/**/

            //add to TcDataObject
            this.data.orderNum = queryData.orderNum; //Make orderNum part of the TC domain. querydata is stateparam.data. 
            this.data.fromIP = this.fromIP;
            this.data.ipStateData = this.ipStateData; 
            this.lotCode = this.data.ulLotCode;
            this.traceConfig.addTcData(this.data);
            var setupData = this.traceConfig.getTcData();
            $log.warn('setupData', setupData);
            this.allowInsertNewRows = (data.isConfigComplete === 'F' && setupData.allowLowerConfigInsert === 'T')
            this.allowDeleteRows = (data.isConfigComplete === 'F' && setupData.lowerConfigDel === 'T')
            this.baseAllowDeleteRows = this.allowDeleteRows;
            this.completable = (data.isConfigComplete === 'F' && setupData.allowConfigComplete === 'T');
            this.approvalAllowed = (setupData.allowDeviceApprConfig === 'T' && (data.isConfigComplete === 'T' || setupData.allowDevhistPriorConfig === 'T'));
            this.allowDupLl = setupData.allowDupLl;  //JPC 8/2/16 ID#32909
            this.serialNumber = data.ulSerialNumber;
            this.operation = data.ulOperation;
            this.partNumber = data.ulPartNumber;
            this.isComplete = data.isConfigComplete === 'T';
            this.isDeviceApproval = data.deviceApproved === 'T';
            this.noSerial = this.serialNumber? false:true;
            let isSerialised = !this.noSerial;
            setupData.ulLotCode = this.lotCode;
            this.lowerConfigurationList = data.lowerConfigurationList;
            $log.info('lowerConfigurationList', this.lowerConfigurationList);

            this.store = new DevExpress.data.ArrayStore({
                data: this.lowerConfigurationList,
                key: "id"
            });
            //This is a hack.
            gridOption(this.gridContainer, 'dataSource', this.store)
            // $('#gridContainer').dxDataGrid('instance').option('dataSource', this.store);

            //$log.warn('data', data);
            this.getLevelComments(data.ulConfigMtsn) 
                .then(results => {
                    this.upperLevelComments = results;
                });
                
           this.upperLevelAttachSettings.attachmentGrp = this.data.attachmentGrp;
           this.upperLevelAttachSettings.isViewOnly = this.recordIsViewOnly;

        }
        return this.gridConfiguration;
    }
}

export default TcDetailController;
