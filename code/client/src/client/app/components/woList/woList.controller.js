'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridOption } from '../grid/grid.controller';
import controller from '../../app.controller';
import lodash from 'lodash';
const REST = new WeakMap();

class WoListController extends ComponentController {
    constructor (dataService, WoListService, $state, $stateParams, $q,$scope, $localStorage, domain, $sessionStorage, $element){
        super('woList', dataService, $state, $q, $scope);

        this.woListService = WoListService;
        
        this.domain = domain;
        this.result={};
        this.dataService = dataService;
        REST.set(this, dataService);   
        $log.info('I AM HERE IN woList !!');
        this.queryData = {};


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
            // this.domain.setCleanStorage();
            //$scope.dataObj.workOrderData="HELLOP";
            // console.log($scope.dataObj);
            // super.changes("dfsfsdf");
           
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
            
            self.result = [];
            self.fillData(self.result);
            self.domain.setCleanStorage();

        });

         this.wostatus = [
            {type : "Ford Mustang"},
            {type : "Fiat 500"},
            {type : "Volvo XC90"}
         ];

        var simpleProducts = [
            "HD Video Player",
            "SuperHD Video Player",
            "SuperPlasma 50",
            "SuperLED 50",
            "SuperLED 42",
            "SuperLCD 55",
            "SuperLCD 42",
            "SuperPlasma 65",
            "SuperLCD 70",
            "Projector Plus",
            "Projector PlusHT",
            "ExcelRemote IR",
            "ExcelRemote BT",
            "ExcelRemote IP"
        ];

        this.selectBox = {
                simple: {
                        items: simpleProducts,
                        acceptCustomValue: true
                    }
        };
        //this.workordermruvalue = []   list of mruValues for the view. 
        //this.workordermru = dataservice.getMRU().workOrder;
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
       $scope.test = function(info){
        //   alert("DD");
       }
      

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
                    workOrderStatus: this.workOrderStatusData? this.workOrderStatusData.toUpperCase() : this.workOrderStatusData
                };

            console.log("search called");
            // //this.dataService.storeWorkOrder(searchData.workOrder);
            let tempService= this.dataService;
            this.woListService.getData(searchData).then(data =>{
                this.result = data.workListResults;

                if(Object.keys(this.result).length > 0){}
                searchData.resultData = data.workListResults;
                this.domain.setStoreData(searchData);
                console.log("DATA...............",data.workListResults);
                if(this.workOrder == undefined || this.workOrder == ""){}else{tempService.setMRU('workorder', 12345);}
                let b = tempService.getMRU().workorder;
                console.log("NEW MRU", b);
                this.fillData(this.result);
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
            columns: [{
                dataField: "workOrder",
                caption: "Work Order"
            },
            {
                dataField: "partNumber",
                caption: "Part Number"
            },
            {
                dataField: "workOrderStatus",
                caption: "Work Order Status"
            },
            {
                dataField: "partHeld",
                caption: "Part Held"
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
                            caption: "Operation Code"
                        },
                        {
                            dataField: "stepOrder",
                            caption: "Step Order"
                        },
                        {
                            dataField: "stepOrderSub",
                            caption: "Step Order Sub"
                        },
                        {
                            dataField: "operationStatus",
                            caption: "Operation Status"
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

    fillData(datas){

        
        $("#gridContainer").dxDataGrid({
            dataSource: {
                store: {
                    
                    data: datas
                }
            }});
    }
       
}
export default WoListController;
