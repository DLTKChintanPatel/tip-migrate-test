'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridOption } from '../grid/grid.controller';
import controller from '../../app.controller';
import lodash from 'lodash';
const REST = new WeakMap();

class WoListController extends ComponentController {
    constructor (dataService, WoListService, $state, $stateParams, $q,$scope, $localStorage, domain, $sessionStorage,$timeout,$element){
        super('woList', dataService, $state, $q, $scope);

        this.woListService = WoListService;
        
        this.domain = domain;
        this.result={};
        this.dataService = dataService;
        REST.set(this, dataService);   
        $log.info('I AM HERE IN woList !!');
        this.queryData = {};
        this.workordermru;
        this.vari;
		this.dataService.returnLanguage();
        $("#woList").addClass("active");
        $('#woStatus,#nonconformance,#tc,#ipInspection').removeClass("active");
        // this.frcPasswordChange = this.dataService.getUser().getUserData().lastPasswordChangeDate;
        let lastPasswordChangeDate = this.dataService.getUser().getUserData().lastPasswordChangeDate;
        let frcPasswordChg = 0;
        frcPasswordChg = this.dataService.getUser().getUserData().setupObj.frcPasswordChg;
        this.checkPasswordExp(lastPasswordChangeDate, frcPasswordChg, $element);
        $timeout(function(){self.setLanguage();},600);
        this.setLanguage = () =>{
            this.vari = this.dataService.returnLanguage();
        }        

        this.clearFields = () => {
            this.partNumberData = "";
            this.workCenterData = "";
            this.workOrderData= "";
            this.factoryCodeData= "";
            this.currentOperationData= "";
            this.warehouserData= "";
            this.lastOperationData= "";
            this.serialNumberData= "";
            this.dateReleaseData= "";
            this.workOrderStatusData= "";           
		}

        var self = this;
        $scope.$on('CHANGE', function(event, args){
                
             let searchData = {
                    partNumber: "",
                    workOrder: "",
                    workCenter: "",
                    currentOperation: "",                   
                    lastOperation:  "",                   
                    dateRelease: "",                   
                    factoryCode: "",
                    warehouser: "",
                    serialNumber: "",
                    workOrderStatus:"",
                    resultData: args
                };
            self.result = args;
            self.fillData(self.result);
            self.domain.setStoreData(searchData);

        });

        $scope.$on('CLEANGRID', function(event, args){
            self.domain.setCleanStorage();
            self.result = [];
            self.fillData(self.result);
        });

        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });

         this.wostatus = [
            "REL Released",
            "WIP Work In Progress",
            "CLS Closed",
            "REl/WIP Open"
         ];

         

        //this.workordermruvalue = []   list of mruValues for the view. 
        //this.workordermru = this.dataService.getMRU().workOrder;
        //Add to mru list.
        //this.workordermru = dataserivce.addToMRUList('workorder', aWorkOrder);
                // ensures there is only 8 items in the list for this mruKind.
                // stores the new work order in the master mru list in dataservice. 
                // return the updated list of mru values for that kind. i.e. work order list.  mru.workorder             
        //SAVE on logout MRU method:
        //1)
            //dataservice.saveMRU();
                //call server to save the mru data in database.
       

      // this.detailGrid = {
      //   bindingOptions: {dataSource :'employee.workListRouting'},
      //   				columnAutoWidth: true,
      //           columns: ['operationCode']                
      //   			};
        this.result = this.domain.queryData["resultData"];
        // if(!(this.domain.queryData["resultData"] == undefined)){
        //     alert("Empty");
        //     console.log(this.domain.queryData["resultData"]);
        //      $timeout(function(){self.fillData(self.domain.queryData["resultData"]);},700);
            
            
        // }
        console.log("RESULT",this.result);

        this.loadData = () => {         
                console.log("loading.............");
                let temp = this.domain.queryData;
                console.log(temp);
                this.partNumberData = temp["partNumber"];
                this.workCenterData =  temp["workCenter"];
                this.workOrderData =  temp["workOrder"];
                this.factoryCodeData =  temp["factoryCode"];
                this.currentOperationData =  temp["currentOperation"];
                this.warehouserData =  temp["warehouser"];
                this.lastOperationData =  temp["lastOperation"];
                this.serialNumberData = temp["serialNumber"];
                this.dateReleaseData =  temp["dateRelease"];
                this.workOrderStatusData =  temp["workOrderStatus"];
                this.domain.setFlag;  
                this.workordermru = this.dataService.getMRU().workorder; 
                console.log(this.workordermru);       
        }


        this.search = () => {
           
                let searchData = {
                    partNumber: this.partNumberData? this.partNumberData.toUpperCase() : this.partNumberData,
                    workOrder: this.workOrderData? this.workOrderData.toUpperCase() : this.workOrderData,
                    workCenter: this.workCenterData? this.workCenterData.toUpperCase() : this.workCenterData,
                    currentOperation: this.currentOperationData? this.currentOperationData.toUpperCase() : this.currentOperationData,                   
                    lastOperation:  this.lastOperationData? this.lastOperationData.toUpperCase() : this.lastOperationData,                   
                    dateRelease: this.dateReleaseData,                   
                    factoryCode: this.factoryCodeData? this.factoryCodeData.toUpperCase() : this.factoryCodeData,
                    warehouser: this.warehouserData? this.warehouserData.toUpperCase() : this.warehouserData,
                    serialNumber: this.serialNumberData? this.serialNumberData.toUpperCase() : this.serialNumberData,
                    workOrderStatus: this.workOrderStatusData.toUpperCase()
                    // workOrderStatus: this.workOrderStatusData? this.workOrderStatusData.toUpperCase() : this.workOrderStatusData
                };

            console.log("search called");
            // //this.dataService.storeWorkOrder(searchData.workOrder);
            var tempService= this.dataService;
            this.woListService.getData(searchData).then(data =>{
                this.result = data.workListResults;

                if(this.result.length > 0){
                    searchData.resultData = this.result.workListResults;
                    this.domain.setStoreData(searchData);
                    console.log("DATA...............",this.result);
                    tempService.setMRU('workorder', searchData.workOrder);
                    this.workordermru = tempService.getMRU().workorder;
                    console.log("NEW MRU", this.workordermru);
                    this.fillData(this.result);
                }
            }); 
            
        }


        var gridConfig = new GridController().getGridDefaultConfig();
        var customGridConfig = {
            dataSource: {
                store: {
                    type: "array",
                    key: "workOrder",
                    data: this.result
                }
            },
            columnAutoWidth: false,
            wordWrapEnabled: false,
            onSelectionChanged: (info) =>{
                info.component.collapseAll(-1);
                console.log(info.currentSelectedRowKeys[0]);
                info.component.expandRow(info.currentSelectedRowKeys[0]);
                let user1 = super.getUser().getUserData();
                user1.orderNum = info.selectedRowsData[0].workOrder;
                console.log("selectionChnaged",info);
            },
            onContentReady: (info) =>{
                let selectedKey = this.dataService.getSelectedRowKey();
                if(selectedKey == 0){
                    info.component.selectRowsByIndexes(0);
                    // info.component.expandRow(info.component.getKeyByRowIndex(selectedKey));
                }
                else{
                    info.component.expandRow(selectedKey);
                }
                
                //console.log(info.component.selectRowsByIndexes(0));
                console.log("contentReady");
            },
            // selectedRowKeys: [],
            onRowClick: (info) =>{
                console.log("onRowClick",info);
                info.component.collapseAll(-1);
                this.dataService.setSelectedRowKey(info.key);
            },
            columns: [{
                dataField: "workOrder",
                caption: "Work Order",
                sortOrder: 'asc'
            },
            {
                dataField: "partNumber",
                caption: "Part Number",
                sortOrder: 'asc'
            },
            {
                dataField: "workOrderStatus",
                caption: "Work Order Status",
                sortOrder: 'asc'
            },
            {
                dataField: "partHeld",
                caption: "Part Held",
                sortOrder: 'asc'
            }, 
            {
                dataField: "openNc",
                caption: "Open NC"
            }, 
            {
                dataField: "partRevision",
                caption: "Part Revision"
            },
            {
                dataField: "project",
                caption: "Project"
            }, 
            {
                dataField: "orderQty",
                caption: "Order Qty"
            }, 
            {
                dataField: "dateCompletionScheduled",
                caption: "Date Completion Scheduled"
            }, 

        ],
        masterDetail: {
            enabled: true,
            template: function(container, options) { 
                var currentEmployeeData = options.data;
                container.addClass("internal-grid-container");
                         
                $("<div>")
                    .addClass("internal-grid")
                    .dxDataGrid({
                        allowColumnReordering: true,
                        //allowColumnResizing: true,
                        headerFilter: {
                            visible: true
                        },
                        rowAlternationEnabled: true,           
                        selection: { 
                            mode: 'single' 
                        },
                        wordWrapEnabled: false,                        
                        columnAutoWidth: true,
                         onSelectionChanged: (info) =>{
                            $("#txtWorkOrderHeader").val(info.selectedRowsData[0].workOrder);
                            $("#txtPartNumberHeader").val(info.selectedRowsData[0].partNumber);
                            $("#txtOrderQtyHeader").val(info.selectedRowsData[0].orderQty);
                            $("#txtOperationHeader").val(info.selectedRowsData[0].operationCode);
                            $("#txtStepHeader").val(info.selectedRowsData[0].stepOrder);
                            $("#txtSubStepHeader").val(info.selectedRowsData[0].stepOrderSub);
                            let user = super.getUser().getUserData();
                            user.orderNum = info.selectedRowsData[0].workOrder;
                            user.orderNum = info.selectedRowsData[0].workOrder;
                            user.operation = info.selectedRowsData[0].operationCode;
                            user.partNum = info.selectedRowsData[0].partNumber;
                            user.stepOrder = info.selectedRowsData[0].stepOrder;
                            user.subStepOrder = info.selectedRowsData[0].stepOrderSub;
                            user.orderQty = info.selectedRowsData[0].orderQty;
                            user.launchExternalType = info.selectedRowsData[0].launchExternalType;
                            user.opControlInspection = info.selectedRowsData[0].opControlInspection;
                            console.log(super.getUser().getUserData());
                            console.log(info);
                            
                        },
                        onContentReady: (info) =>{
                            info.component.selectRowsByIndexes(0);
                            //console.log(info.component.selectRowsByIndexes(0));
                            //info.jQueryEvent.stopPropagation();
                        },
                        onRowClick: (info) => {
                            $("#txtWorkOrderHeader").val(info.data.workOrder);
                            $("#txtPartNumberHeader").val(info.data.partNumber);
                            $("#txtOrderQtyHeader").val(info.data.orderQty);
                            $("#txtOperationHeader").val(info.data.operationCode);
                            $("#txtStepHeader").val(info.data.stepOrder);
                            $("#txtSubStepHeader").val(info.data.stepOrderSub);
                            console.log("Calling Service...............",);
                            //angular.merge(super.getUser().getUserData(), info.data);
                            let user = super.getUser().getUserData();
                            user.orderNum = info.data.workOrder;
                            user.operation = info.data.operationCode;
                            user.partNum = info.data.partNumber;
                            user.stepOrder = info.data.stepOrder;
                            user.subStepOrder = info.data.stepOrderSub;
                            user.orderQty = info.data.orderQty;
                            user.launchExternalType = info.data.launchExternalType;
                            user.opControlInspection = info.data.opControlInspection;
                            console.log('onRowClick');
                            let searchData = {
                                workOrder: user.orderNum,
                                businessUnit: user.businessUnit,
                                masterBusinessUnit: user.masterBusinessUnit,
                                partNum: user.partNum
                            };
                            WoListService.getSerials(searchData).then(data => { 
                                console.log("WO Serials: "+JSON.stringify(data));
                                user.workOrderSerials = data.serialnum;
                                user.selectedSerialNums = lodash.map(user.workOrderSerials, function(serialNumber) {
                                    return { SerialNumber: serialNumber, Selected: false };
                                });
                                // $("selectSerials").modal('show');
                                if(data.traceBySerialStatus == "T" && data.serialnum.length == 0){
                                    $element.trigger('WARN_USER', {});
                                }else{
                                    $element.trigger('SELECTSERIAL', {});
                                }
                            }); 
                        },
                        columns: [{
                            dataField: "operationCode",
                            caption: "Operation Code",
                            sortOrder: 'asc'
                        },
                        {
                            dataField: "stepOrder",
                            caption: "Step Order",
                            sortOrder: 'asc'
                        },
                        {
                            dataField: "stepOrderSub",
                            caption: "Step Order Sub",
                            sortOrder: 'asc'
                        },
                        {
                            dataField: "operationStatus",
                            caption: "Operation Status",
                            sortOrder: 'asc'
                        }, 
                        {
                            dataField: "launchExternalType",
                            caption: "Launch External Type"
                        }, 
                        {
                            dataField: "workCenter",
                            caption: "Work Center"
                        },
                        {
                            dataField: "revisedBy",
                            caption: "Revised By"
                        }, 
                        {
                            dataField: "dateRevised",
                            caption: "Date Revised"
                        }, 
                        {
                            dataField: "opControlInspection",
                            caption: "Op Control Inspection"
                        },
                        {
                            dataField: "opControlManufacturing",
                            caption: "Op Control Manufacturing"
                        }, 
                        {
                            dataField: "opControlOsp",
                            caption: "Op Control Osp"
                        }],   
                        dataSource: currentEmployeeData.workListRouting
                    }).appendTo(container);
                }
            }
        };
        this.myConfig = angular.merge({}, gridConfig, customGridConfig);
        $("#gridContainer").dxDataGrid(this.myConfig);
                    
        

    //  this.mruData = this.dataService.getMRU().workorder
    //     console.log("WOLIST CONTROLELR.............",this.mruData);
    
    }

    checkPasswordExp(lastPasswordChangeDate, frcPasswordChg, $element){
        var oneDay = 24*60*60*1000; // hours*minutes*seconds*milliseconds
        var today = new Date();
        var pwdChangeDate = new Date(lastPasswordChangeDate);
        console.log("today: ",today);
        console.log("pwdChangeDate: ",pwdChangeDate);
        var diffDays = Math.round(Math.abs((today.getTime() - pwdChangeDate.getTime())/(oneDay)));
        console.log("diffDays: ",diffDays);
        console.log("frcPasswordChg: ",frcPasswordChg);
        if(frcPasswordChg > 0 && diffDays > frcPasswordChg){
            $element.trigger('FORCE_PASSWORD_CHANGE', {});
        }
    }

    fillData(datas){ 
        alert("fill data")
        $("#gridContainer").dxDataGrid({
            dataSource: {
                store: {
                    data: datas
                }
            },
            // onSelectionChanged: (info) =>{
            //     info.component.collapseRow(info.currentDeselectedRowKeys[0]);
            //     console.log(info.currentSelectedRowKeys[0]);
            //     info.component.expandRow(info.currentSelectedRowKeys[0]);
            //     let user1 = super.getUser().getUserData();
            //     user1.orderNum = info.selectedRowsData[0].workOrder;
            //     console.log(info);
            // },
            onContentReady: (info) =>{
                let selectedKey = this.dataService.getSelectedRowKey();
                if(selectedKey == 0){
                    info.component.selectRowsByIndexes(0);
                    // info.component.expandRow(info.component.getKeyByRowIndex(selectedKey));
                }
                else{
                    info.component.expandRow(selectedKey);
                }
                //console.log(info.component.selectRowsByIndexes(0));
                console.log("contentReady");
            },
            
            onRowClick: (info) =>{
                console.log("onRowClick",info);
                this.dataService.setSelectedRowKey(info.key);
            } 
    });
    }     
}
export default WoListController;
