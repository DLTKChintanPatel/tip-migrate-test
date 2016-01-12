'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';

class TcDetailController extends TraceableConfigurationController {
    constructor(tcDetailService, dataService, $state, $stateParams, $q, traceConfig) {
        super('tcDetail', dataService, $state, $stateParams, $q, traceConfig);
        // 31166: Traceable Configuration screen – HTML
        
        this.$q = $q;
        this.$state = $state;
        $log.info("TcDetailController!");
        this.tcDetailService = tcDetailService;
        
        this.completable = false;
        this.componentPartNumberFilter = "";
        this.curEditRow = {};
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
        this.rowDelta = {};
        this.serialNumber = "";
        this.store = {};
        this.upperLevelComments = "";
        this.warningMessage = "";
        this.successCheck = "F";
        this.lowerLevelCommentsEditable = false;
         
        this.clickViewConfiguration = () => {
            $log.info("clickViewConfiguration");
            $state.go("app.traceableconfiguration.tcdetailconfiguration");
        };
        this.clickSave = () => {
            $log.info("clickSave");
            $state.go("app.traceableconfiguration.tclist");
        };
        this.clickUpperLevelCommentsPaperclip = () => {
            $log.info("clickUpperLevelCommentsPaperclip");
        };
        this.clickUpperLevelCommentsMagnifier = () => {
            $log.info("clickUpperLevelCommentsMagnifier");
        };
        this.clickComplete = () => {
            $log.info("clickComplete");
        };
        this.clickApproval = () => {
            $log.info("clickApproval");
            $state.go("app.traceableconfiguration.tcdeviceapproval");
        };       
        this.clickblankTextAreaPaperClip = () => {
            $log.info("clickblankTextAreaPaperClip");
        };
        this.clickblankTextAreaMagnifier = () => {
            $log.info("clickblankTextAreaMagnifier");
        };
        this.clickDeviceApprovalQuestionCancel = () => {
            $log.info("clickDeviceApprovalQuestionCancel");
            angular.element('#myModal').modal('hide');
        };
        this.clickDeviceApprovalQuestionOk = () => {
            $log.info("clickDeviceApprovalQuestionOk");
            angular.element('#myModal').on('hidden.bs.modal', function (e) {
                $state.go("app.traceableconfiguration.tcdeviceapproval");
            });
            angular.element('#myModal').modal('hide');
        };

        this.activate();
    }
    
    clickDrillUp(){
        $log.info("clickDrillUp",this.$stateParams.data);
        let queryData = {};
      /*  queryData.serialNumber = "MK1001";
        queryData.partNumber = "WEB_TEST_LEVEL_2C";
        queryData.workOrder = "JMW121615-2";
        queryData.businessUnit = "ORA";
        queryData.substWorkOrder = "N/A";*/
        queryData.serialNumber = this.serialNumber;
        queryData.partNumber = this.partNumber;
        queryData.workOrder = this.$stateParams.data.orderNum;
        queryData.businessUnit = this.$stateParams.data.businessUnit;
        queryData.substWorkOrder = this.substWorkOrder;
        queryData.traceBySerialNumber = "F";
        $log.info("clickDrillUp:parms", queryData);

        return this.tcDetailService.getDrillUpDetails(queryData)
            .then(data => {
            $log.info("clickDrillUp:return data", data);
                return this.setDataElements(data, queryData);
            });
    };
    clickDrillDown(){
            $log.info("clickDrillDown");
            let dataGrid = $('#gridContainer').dxDataGrid('instance');
            let queryData = dataGrid.getSelectedRowsData();
            $log.info("clickDrillDown:queryData", queryData);
             queryData.ulSerialNumber = queryData.llSerialNumber;
             queryData.ulPartNumber = queryData.llPartNumber;
             queryData.orderNum = queryData.workOrder;
            this.getGridAndData(queryData);
    };
        
    clickComponentPlus(){
            $log.info("clickComponentPlus");
            $('#gridContainer').dxDataGrid('instance').insertRow();
            this.lowerLevelMemo = "";
            this.jumpToPage = true;
    };
    clickComponentMinus(){
            $log.info("clickComponentMinus");
            let dataGrid = $('#gridContainer').dxDataGrid('instance');
            let indices = dataGrid.getSelectedRowKeys().map(function(key){
                return dataGrid.getRowIndexByKey(key);
            });
            
            key.isDeleted = true;
            angular.merge(this.rowDelta, key);
            dataGrid.deleteRow(indices[0]);
     };
     onGridContentReady(){
        $log.info("onGridContentReady");
        if (this.jumpToPage) {
            let dataGrid = $('#gridContainer').dxDataGrid('instance');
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
              $("#gridContainer").dxDataGrid('instance').filter(["Missing", "=", true]);
            }
            else{
              $("#gridContainer").dxDataGrid('instance').filter(["Part Number", "startswith", this.componentPartNumberFilter]);                
            }
    }
    onUlCommentsChange(){
        //Set the isTextReviced = true;
        this.isUlTextRevised = true;
    }
    onLlCommentsChange(){
        $log.info("onLlCommentsChange");
         var data = $("#gridContainer").dxDataGrid('instance').getSelectedRowsData()[0];
        //TODO finish!
        $log.info("onLlCommentsChange:data", data);
        data.llcustText = this.lowerLevelMemo;
        data.isTextRevised = true;
        // and set the value for the row.
    }    
    onChange(){
            $log.info("onChange Filter");
              $("#gridContainer").dxDataGrid('instance').filter(["Part Number", "startswith", this.componentPartNumberFilter]);
    }
    clickFirst(){
            $log.info("clickFirst");
            let data = this.traceConfig.getTcData().tclist;
            let curIndex = data.map(function(x) {return x.ulSerialNumber; }).indexOf(this.serialNumber);
            if (curIndex != 0){
                this.getGridAndData(data[0]); 
            }
    };
    clickPrevious(){
            $log.info("clickPrevious");
            let data = this.traceConfig.getTcData().tclist;
            let curIndex = data.map(function(x) {return x.ulSerialNumber; }).indexOf(this.serialNumber);
            let newIndex = curIndex-1;
            if (newIndex >= 0){
                this.getGridAndData(data[newIndex]); 
            }
    };
    clickNext(){
            $log.info("clickNext");
            let data = this.traceConfig.getTcData().tclist;
            let curIndex = data.map(function(x) {return x.ulSerialNumber; }).indexOf(this.serialNumber);
            let newIndex = curIndex+1;
            if (newIndex < data.length){
                this.getGridAndData(data[newIndex]); 
            }
    };
    clickLast(){
            $log.info("clickLast");
            let data = this.traceConfig.getTcData().tclist;
            let curIndex = data.map(function(x) {return x.ulSerialNumber; }).indexOf(this.serialNumber);
            if (curIndex != data.length-1){
                this.getGridAndData(data[data.length-1]); 
            }
    };
    clickValidDup(){
        $log.info('clickValidDup');
        angular.element('#validDup').modal('hide');  
        
        this.curEditRow.isModified = 'T';
        angular.merge(this.rowDelta, this.curEditRow);
     
    }
    clickNotValidDup(){
        $log.info('clickNotValidDup');
        angular.element('#validDup').modal('hide');
        
        $("#gridContainer").dxDataGrid('instance').selectRows(this.curEditRow, false);                
    }
    clickHideWarning(){
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
    }

    clickApplyChanges(){
        $log.info("clickApplyChanges");
       this.validateAndSave();
    };
    
    validateAndSave(){
         let cont = true;
        if (this.isUlTextRevised || this.isUlAttachmentRevised){
            cont = this.matchSnPartNumFromLlToUl();
        }
        if (cont){
            let e = {};
            let cont = true;
            let dup = null;
            this.store._array.forEach(function(element) {
                e.key = element.id;
                if (cont){
                    cont = this.checkDoubles(e);                    
                    if (!cont)
                    {
                        dup = element;
                    }
                }
            }, this);
            
            if (!angular.isObject(dup)){
                let baseData = this.traceConfig.getTcData();
                var saveObj = {};
                saveObj.message = null;
                saveObj.ulSerialNumber = baseData.ulSerialNumber;//"MK-UP-0119";
                saveObj.ulPartNumber = baseData.ulPartNumber;//"MK-UPPER-1";
                saveObj.ulOperation = baseData.ulOperation;//"ASBLT";
                saveObj.ulsn = baseData.ulsn;//286;
                saveObj.ulRev = baseData.ulRev;//3.003;
                saveObj.whoModified = baseData.loginId;//"jmw";
                saveObj.ulConfigMTSN =  baseData.ulConfigMTSN;//0;
                saveObj.configText =  this.upperLevelComments = "";
                saveObj.isTextRevised = this.isUlTextRevised;
                saveObj.attachmentGrp = baseData.attachmentGrp;// 0;
                saveObj.isAttachmentRevised =  this.isUlAttachmentRevised ? "T" : "F";
                saveObj.businessUnit = baseData.businessUnit;//"ORA";
                saveObj.completingConfig =  false;
                saveObj.loginId = baseData.loginId;//"jmw";
                saveObj.lowerConfigurationList = this.store._array;
                $log.info('clickApplyChanges:Save Parms',  saveObj);
                this.tcDetailService.applyChangesToTcConfiguration(saveObj)
                    .then(result => { 
                        $log.info('clickApplyChanges:returned result',  result);
                        let queryData = {};
                        queryData.businessUnit = this.$stateParams.data.businessUnit;
                        queryData.substWorkOrder = this.substWorkOrder;
                        this.setDataElements(result, queryData);
                        });
            }           
        }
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
            //TODO Highlight which one matches?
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
                e.cancel = true;
                $log.info('onEditorPreparing:Serial', e.row.data.serialNumberList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "lotCode") {
                e.editorElement.dxSelectBox({ 
                    dataSource: e.row.data.lotCodeList, 
                    value: e.value,
                    onValueChanged: function(ea) { e.setValue(ea.value); }
                });
                e.cancel = true;
                $log.info('onEditorPreparing:LotCode', e.row.data.lotCodeList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "heatCode") {
                e.editorElement.dxSelectBox({ 
                    dataSource: e.row.data.heatCodeList, 
                    value: e.value,
                    onValueChanged: function(ea) { e.setValue(ea.value); }
                });
                e.cancel = true;
                $log.info('onEditorPreparing:HeatCode', e.row.data.heatCodeList);
            }
            if (e.parentType === 'dataRow' && e.dataField === "llPartNumber") {
                e.editorOptions.placeholder = e.row.data.llPartNumber;
                e.cancel = true;
            }
        }
        $("#gridContainer").dxDataGrid('instance').selectRows(e.row.key, false);                
    }
    setNewRowValues(e){
        $log.info("setNewRowValues");
        e.data = this.tcDetailService.getTcNewDataRowObjDefaults(this.traceConfig.getTcData());
        e.data.id = this.nextId++;
    }
    checkDoubles(e){
        $log.info("checkDoubles", e);
        var data = {};
        $("#gridContainer").dxDataGrid('instance').byKey(e.key).then(result => {data = result;});
        let qryParms = {};
        qryParms.ulsn = data.llUlsn,
        qryParms.partNumber = data.llPartNumber,
        qryParms.serialNumber = data.llSerialNumber,
        // spelling issues, 2 different spellings require this 
        qryParms.businessUnit = data.businessUnit || data.businesUnit
        $log.info("checkDoubles:qryParms", qryParms);
        let rtn = this.tcDetailService.checkTcLlDups(qryParms)
            .then( data => {
                if (data.result)
                {
                    this.dupMessage = "This serial number / part number already exists in the configuration identified by: <br>Serial number: " +
                    e.key.llSerialNumber + "<br>Part number: " + e.key.llPartNumber + "<br>Revision: " + data.ulRev  +"<br><br> Do you wish to continue?";
                    
                    this.curEditRow = e.key;
                    angular.element('#validDup').modal('show');
                } 
                return !data.result;
            });
         return rtn;
    }
    
     RenderGrid(){
         
         this.store = new DevExpress.data.ArrayStore({
                        data:this.lowerConfigurationList,
                        key:"id"
                    });
                    
            let result = {
                onInitialized: (e) => {
                    $log.warn('Setting tc detail gridInstance to ', e.component);
                    this.gridInstance = e.component;
                },
                columns:this.tcDetailService.getTcDetailsColumns(),
              //  bindingOptions: {
                    dataSource:this.store
              ,//  },
                editing: {
                    editMode: 'cell',
                    editEnabled: true
                },
                selection: {mode: 'single'},
                onSelectionChanged: (selectedItems) => {
                    $log.info('onSelectionChanged', selectedItems);
                    var data = selectedItems.selectedRowsData[0];
                    if (angular.isObject(data)){
                        this.lowerLevelCommentsEditable = true;
                         $log.info('onSelectionChanged:data', data);
                        if (data.llcustText != null){
                            this.lowerLevelMemo = data.llcustText;
                            $log.info('onSelectionChanged:Already retrieved', data.llcustText);
                        }
                        else{
                            $log.info('onSelectionChanged:getLevelComments');
                            this.getLevelComments(data.llCustMtsn)
                                .then(results => {
                                    this.lowerLevelMemo = results;          
                                    data.llcustText = this.lowerLevelMemo;
                                });
                        }
                    }
                    else{
                        this.lowerLevelCommentsEditable = false;                        
                    }
                },
                onEditorPreparing: (e) => {
                    this.setDropdowns(e);
                },
                onInitNewRow: (e) => {
                    this.setNewRowValues(e);
                },
                paging:{pageSize:4},
                rowAlternationEnabled:true,
                wordWrapEnabled:true,
                onRowUpdated: (e) => {
                    this.checkDoubles(e);
                }, 
                onContentReady: ()=> {
                     this.onGridContentReady()
                }
            };
            return result;
        }
        
   activate() {
        //Do we need to check on three parms for this.
        if (angular.isObject(this.$stateParams.data)) {
            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;
            //these are called in parrallel
            this.tcDetailService.getTcSetup(this.$stateParams.data)
                .then(data => {
                    this.substWorkOrder = data.substWorkOrder;
                    $log.warn('getTcSetup Save Testing this one!', data);
                    this.traceConfig.addTcData(data.substWorkOrder);
                });
            this.getGridAndData(this.$stateParams.data);            
        }
    }
    
    getLevelComments(mtsnValue) {
        $log.info('getLevelComments', mtsnValue);
        if (angular.isDefined(mtsnValue) && mtsnValue > 0) {
            $log.info('ip memo()', mtsnValue);
            let parms = {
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

    getGridAndData(queryData) {
        $log.info('tc details getData()', queryData);

        return this.tcDetailService.getTcDetail(queryData)
            .then(data => {
                return this.setDataElements(data, queryData);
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
                element.missingCol = (element.traceBySerialNumber == 'T' && element.llSerialNumber === null) ||
                                    (element.traceByLotCode === "T" && element.lotCode === null ) ||
                                    (element.traceByHeatCode == 'T' && element.heatCode === null);
                                
                if (element.llComponentBomConfigId === null){
                    element.llComponentBomConfigId = 0;
                }
                else{                         
                    this.tcDetailService.getTcDropdownListsByRow(element)
                    .then(rtn => {
                        element.serialNumberList = (angular.isObject(rtn.serialNumberList) && rtn.serialNumberList.length>0) ? rtn.serialNumberList : [element.llSerialNumber || ''];
                        element.lotCodeList = (angular.isObject(rtn.lotCodeList) && rtn.lotCodeList.length>0) ? rtn.lotCodeList : [element.lotCode || ''];
                        element.heatCodeList = (angular.isObject(rtn.heatCodeList) && rtn.heatCodeList.length>0) ? rtn.heatCodeList : [element.heatCode || ''];
//                        $log.warn('getTcDropdownListsByRow():lotCodeList', rtn.lotCodeList);
//                        $log.warn('getTcDropdownListsByRow():heatCodeList', rtn.heatCodeList);
                    });
                }
            }, this);/**/

            //add to ipDataObject
            $log.warn('page object save', this.data);
            this.traceConfig.addTcData(this.data);
            
            this.completable = (data.isConfigComplete == 'F' && this.traceConfig.getTcData().allowConfigComplete == 'T');
            this.serialNumber = data.ulSerialNumber;
            this.operation = data.ulOperation;
            this.partNumber = data.ulPartNumber;
            this.isComplete = data.isConfigComplete;
            this.isDeviceApproval = data.deviceApproved;

            this.lowerConfigurationList = data.lowerConfigurationList;
            $log.info('lowerConfigurationList', this.lowerConfigurationList);

            //load grid
            this.gridConfiguration = this.RenderGrid();
            //This is a hack.
            $('#gridContainer').dxDataGrid('instance').option('dataSource', this.store);

            this.getLevelComments(data.ulConfigMTSN) 
                .then(results => {
                    this.upperLevelComments = results;
                });;

        }
        return this.gridConfiguration;
    }
}

export default TcDetailController;
