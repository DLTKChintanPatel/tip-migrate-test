'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';

class TcDetailController extends TraceableConfigurationController {
    constructor(tcDetailService, dataService, $state, $stateParams, $q, traceConfig) {
        super('tcDetail', dataService, $state, $stateParams, $q, traceConfig);
        // 31166: Traceable Configuration screen – HTML

        this.$state = $state;
        $log.info("TcDetailController!");
        this.tcDetailService = tcDetailService;

        this.serialNumber = "";
        this.operation = "";
        this.partNumber = "";
        this.isComplete = true;
        this.isDeviceApproval = true;
        this.upperLevelComments = "";
        this.componentPartNumberFilter = "";
        this.lowerLevelMemo = "";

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
        this.clickDrillUp = () => {
            $log.info("clickDrillUp");
        };
        this.clickDrillDown = () => {
            $log.info("clickDrillDown");
        };
        this.clickApplyChanges = () => {
            $log.info("clickApplyChanges");
        };
        this.clickComponentMinus = () => {
            $log.info("clickComponentMinus");
        };
        this.clickComponentX = () => {
            $log.info("clickComponentX");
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
    
    clickComponentPlus(){
            $log.info("clickComponentPlus");
                var dataGrid = $('#gridContainer').dxDataGrid('instance');
                let defData = this.tcDetailService.getTcNewDataRowObjDefaults();
             //   dataGrid.insertRow();
    };
    traceToggle(e){
            $log.info("traceToggle Filter:e", e);
            if (e == 'Missing'){
              $("#gridContainer").dxDataGrid('instance').filter(["Missing", "=", true]);
            }
            else{
              $("#gridContainer").dxDataGrid('instance').filter(["Part Number", "startswith", this.componentPartNumberFilter]);                
            }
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

     RenderGrid(){
         
            let result = {
                columns:this.tcDetailService.getTcDetailsColumns(),
                dataSource: this.lowerConfigurationList,
                editing: {
                    editMode: 'cell',
                    editEnabled: true
                },
                selection: {mode: 'single'},
                onSelectionChanged: (selectedItems) => {
                    $log.info('onSelectionChanged');
                    var data = selectedItems.selectedRowsData[0];
                    this.lowerLevelMemo = this.getLevelComments(data.llCustMtsn);
                },
                onEditorPreparing: function(e) { 
                    $log.info('onEditorPreparing');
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
                },
                paging:{pageSize:4},
                rowAlternationEnabled:true,
                wordWrapEnabled:true
            };
            return result;
        }
        
   activate() {
        //Do we need to check on three parms for this.
        if (angular.isObject(this.$stateParams.data)) {
            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;
            //these are called in parrallel
            this.getGridAndData(this.$stateParams.data);
        }
    }
    
    getLevelComments(mtsnValue) {
        $log.info('getLevelComments');
        $log.info(angular.toJson(mtsnValue));

        if (angular.isDefined(mtsnValue) && mtsnValue > 0) {
            $log.info('ip memo()');

            let parms = {
                moduleType: "SN",
                rStatus: "A",
                mtsn: mtsnValue
            };

            return this.tcDetailService.getTcMemo(parms)
                .then(data => {
                   let comments = data.text;
                    return comments;
                });
        }
        else {
            return "";
        }
    }
    
      getGridAndData(queryData) {
        $log.info('tc details getData()', queryData);

        return this.tcDetailService.getTcDetail(queryData)
            .then(data => {

                this.data = data;
                
                data.lowerConfigurationList.forEach(function(element) {
                     element.serialNumberList = [element.llSerialNumber || ''];
                     element.lotCodeList = [element.lotCode || ''];
                     element.heatCodeList = [element.heatCode || ''];
                     element.workOrder = queryData.orderNum;
                     element.businesUnit = queryData.businessUnit;
                     element.missingCol = (element.traceBySerialNumber == 'T' && element.llSerialNumber === null) ||
                                            ((element.traceByLotCode === "T") && element.lotCode === null ) ||
                                            (element.traceByHeatCode == 'T' && element.heatCode === null);
                                     
                     if (!angular.isObject(element.llComponentBomConfigID)){
                         element.llComponentBomConfigID = 0;
                     }
                     else{                         
                        this.tcDetailService.getTcDropdownListsByRow(element)
                        .then(rtn => {
                            element.serialNumberList = (angular.isObject(rtn.serialNumberList) && rtn.serialNumberList.length>0) ? rtn.serialNumberList : [element.llSerialNumber || ''];
                            element.lotCodeList = (angular.isObject(rtn.lotCodeList) && rtn.lotCodeList.length>0) ? rtn.lotCodeList : [element.lotCode || ''];
                            element.heatCodeList = (angular.isObject(rtn.heatCodeList) && rtn.heatCodeList.length>0) ? rtn.heatCodeList : [element.heatCode || ''];
                            $log.warn('getTcDropdownListsByRow():serialNumberList', rtn.serialNumberList);
                            $log.warn('getTcDropdownListsByRow():lotCodeList', rtn.lotCodeList);
                            $log.warn('getTcDropdownListsByRow():heatCodeList', rtn.heatCodeList);
                        });
                    }
                }, this);/**/

                //add to ipDataObject
                this.traceConfig.addTcData(this.data);
                
                this.serialNumber = data.ulSerialNumber;
                this.operation = data.ulOperation;
                this.partNumber = data.ulPartNumber;
                this.isComplete = data.isConfigComplete;
                this.isDeviceApproval = data.deviceApproved;

                //Set the Defect Code dropdown items list
       //         this.defectCode = data.defectCodeList;
                

                this.lowerConfigurationList = data.lowerConfigurationList;
                $log.info('lowerConfigurationList', this.lowerConfigurationList);

                //load grid
                this.gridConfiguration = this.RenderGrid();
                this.upperLevelComments = this.getLevelComments(data.ulConfigMTSN);
                
                return this.gridConfiguration;
            });
    }
}

export default TcDetailController;
