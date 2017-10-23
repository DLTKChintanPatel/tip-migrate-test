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
        this.$localStorage = $localStorage;
        this.result=[];
        this.dataService = dataService;
        REST.set(this, dataService);   
        $log.info('I AM HERE IN woList !!');
        this.queryData = {};
        this.workordermru;
        this.vari;
        var chartDataSource = [{
            country: "USA",
            medals: 110
        }, {
            country: "China",
            medals: 100
        }, {
            country: "Russia",
            medals: 72
        }, {
            country: "Britain",
            medals: 47
        }, {
            country: "Australia",
            medals: 46
        }, {
            country: "Germany",
            medals: 41
        }, {
            country: "France",
            medals: 40
        }, {
            country: "South Korea",
            medals: 31
        }, {
            country: "Japan",
            medals: 25
        }, {
            country: "Italy",
            medals: 27
        }, {
            country: "Ukraine",
            medals: 27
        }, {
            country: "Japan ",
            medals: 25
        }, {
            country: "Cuba ",
            medals: 24
        }];
        this.chartOptions = { palette: "bright",
        dataSource: chartDataSource,
        title: "NON-CONFORMANCE BY COMMODITY CODE",
        margin: {
            bottom: 20
        },
        legend: {
            visible: true
        },
        animation: {
            enabled: true
        },
        "export": {
            enabled: false
        },
        series: [{
            argumentField: "country",
            valueField: "medals",
            label: {
                visible: true,
                customizeText: function(arg) {
                    $log.info(arg);
                    return arg.argumentField + " ( " + arg.valueField + ")";
                }
            }
        }]
        };

        var barDataSource = [{
            state: "Illinois",
            year1998: 423.721,
            year2001: 476.851,
            year2004: 528.904
        }, {
            state: "Indiana",
            year1998: 178.719,
            year2001: 195.769,
            year2004: 227.271
        }, {
            state: "Michigan",
            year1998: 308.845,
            year2001: 335.793,
            year2004: 372.576
        }, {
            state: "Ohio",
            year1998: 348.555,
            year2001: 374.771,
            year2004: 418.258
        }, {
            state: "Wisconsin",
            year1998: 160.274,
            year2001: 182.373,
            year2004: 211.727
        }];

        this.barChartOptions = {dataSource: barDataSource,
            commonSeriesSettings: {
                argumentField: "state",
                type: "bar",
                hoverMode: "allArgumentPoints",
                selectionMode: "allArgumentPoints",
                label: {
                    visible: true,
                    format: {
                        type: "fixedPoint",
                        precision: 0
                    }
                }
            },
            series: [
                { valueField: "year2004", name: "2004" },
                { valueField: "year2001", name: "2001" },
                { valueField: "year1998", name: "1998" }
            ],
            title: "DELIVERY PERFORMANCE",
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center"
            },
            "export": {
                enabled: false
            },
            onPointClick: function (e) {
                e.target.select();
            }
        };       

        this.flag = false;
        this.noWOWithSorW = false;
        this.childRowIndex=0;
        this.doNotUseDomainResultFlag = false;
        this.rowKey;
        this.rowKeyToCollapse = -1;
        this.pageIndex=0;
		this.dataService.returnLanguage();
        super.activate();
        $("#woList").addClass("active");
        $('#woStatus,#nonconformance,#tc,#ipInspection').removeClass("active");
        // this.frcPasswordChange = this.dataService.getUser().getUserData().lastPasswordChangeDate;
        let lastPasswordChangeDate = this.dataService.getUser().getUserData().lastPasswordChangeDate;
        let frcPasswordChg = 0;
        frcPasswordChg = this.dataService.getUser().getUserData().setupObj.frcPasswordChg;
        this.checkPasswordExp(lastPasswordChangeDate, frcPasswordChg, $element);
        //  $(document).on('UPDATE_HEADER_AND_FOOTER_LANGUAGE', (e) => {
        //         console.log("UPDATE_HEADER_AND_FOOTER_LANGUAGE");
        //         self.setLanguage();
        // });
        /** $timeout(function(){
            $element.trigger('UPDATE_HEADER_AND_FOOTER_LANGUAGE', {});
            self.setLanguage();
        },1500); */
        console.log("LogedIn UserId",this.dataService.getUser().getUserData().loginId);
        let hasLangObj = this.dataService.getUser().getUserData().hasLangObj;
        if(!hasLangObj){
            let loginIdObj ={loginId:this.dataService.getUser().getUserData().loginId};
            REST.get(this).getLanguagePreferanceFromDB(loginIdObj).then(result =>{
                console.log("PREFERED LANGUAGE",result.data);
                    // console.log("LDATA",JSON.parse(resultLang.data.ldata));
                    // let tempLData = JSON.parse(result.data.ldata);
                    let tempLData = null;
                    let langObj = {}
                    let mruObj = {}
                    if(tempLData == null){
                        mruObj = {
                            workorder: [], 
                        }
                        langObj = {
                        language: 'en_US'
                        }
                        tempLData = {workorder: [],language: 'en_US'}
                    }else{
                        langObj = {
                            language: tempLData.language
                        }
                    }
                    REST.get(this).getLanguage(langObj).then(resultLang => {
                        this.language = resultLang.data;
                        REST.get(this).setLanguage(this.language);
                        //alert("usersvc",this.language);
                        console.log("usersvc",this.language);
                        this.dataService.getUser().getUserData().hasLangObj = true;
                        this.setLanguage();
                        $element.trigger('UPDATE_HEADER_AND_FOOTER_LANGUAGE', {});
                    });
                    console.log("tempLData",tempLData);
                    REST.get(this).setMRUToDataService(tempLData);   
            });
        }else{
            this.setLanguage();
        }      

        this.clearFields = () => {
            this.partNumberData = "";
            this.workCenterData = "";
            this.workOrderData= "";
            this.factoryCodeData= "";
            this.currentOperationData= "";
            this.warehouseData= "";
            this.lastOperationData= "";
            this.serialNumberData= "";
            this.dateReleaseData= "";
            this.workOrderStatusData= this.wostatus[4];           
		}

        var self = this;
        $(document).on('LOAD_WOLIST', (event, args) => {
            this.rowKeyToCollapse = -1;            
                let searchData = {
                    partNumber: "",
                    workOrder: "",
                    workCenter: "",
                    currentOperation: "",                   
                    lastOperation:  "",                   
                    dateRelease: "",                   
                    factoryCode: "",
                    warehouse: "",
                    serialNumber: "",
                    workOrderStatus:"",
                    projectAccess: self.dataService.getUser().getUserData().projectAccess,
                    activateProjAccs: self.dataService.getUser().getUserData().businessUnitObj.activateProjAccs,
                    sigNumOfPrjCh: self.dataService.getUser().getUserData().businessUnitObj.sigNumOfPrjCh,
                    inclNullProjects: self.dataService.getUser().getUserData().businessUnitObj.inclNullProjects,
                    loginId: self.dataService.getUser().getUserData().loginId,
                    resultData: args
                };
            self.result = args;
            // let i;
            // for(i=0;i<self.result.length;i++){
            //     if(self.result[i].workOrderStatus == "WIP"){
            //         alert("asdas");
            //         self.waitingRowKey = self.result[i].workOrder;
            //         break;
            //     }
            // }
            self.flag = false;
            self.doNotUseDomainResultFlag = true;
            self.findPageIndex(self.result);
            self.domain.setStoreData(searchData);
            self.result = self.domain.queryData["resultData"];
            console.log("IN THE BEROADCAST ",self.result);
            self.fillData(self.result);
        });
        

        $scope.$on('CLEANGRID', function(event, args){
            self.domain.setCleanStorage();
            self.result = [];
            self.fillData(self.result);
        });

        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
            self.wostatus = [
                {status: "", code: ""},
                {status: self.vari[0].REL, code: "REL"},
                {status: self.vari[0].WIP, code: "WIP"},
                {status: self.vari[0].CLS, code: "CLS"},
                {status: self.vari[0].REL_AND_WIP, code: "Both"}
            ];
        });
        
         $(document).delegate('#workListQuery', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 13) {
                e.preventDefault();
                angular.element("#workListQuery").modal('hide');
                //  $("#workListQuery").removeClass("in");
                // $('.modal-backdrop').remove();
                $('#search').click();
            }
         });
         
         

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
            if(!(this.result == undefined)){   
                console.log("DOMAIN DATA.........",this.result);
                this.rowKey = this.dataService.getSelectedRowKey();
                this.rowKeyToCollapse = this.rowKey;
                this.pageIndex = this.dataService.getSelectedPageIndex();
            }

        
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
                this.warehouseData =  temp["warehouse"];
                this.lastOperationData =  temp["lastOperation"];
                this.serialNumberData = temp["serialNumber"];
                let date = temp["dateRelease"];
                this.dateReleaseData =  date;
                switch (temp["workOrderStatus"]) {
                    case "REL":
                        temp["workOrderStatus"] = 1;
                        break;
                    case "WIP":
                        temp["workOrderStatus"] = 2;
                        break;
                    case "CLS":
                        temp["workOrderStatus"] = 3;
                        break;
                    case "Both":
                        temp["workOrderStatus"] = 4;
                        break;
                    case "":
                        temp["workOrderStatus"] = 0;
                }
                this.workOrderStatusData =  temp["workOrderStatus"]? this.wostatus[temp["workOrderStatus"]] : this.wostatus[4];
				this.domain.setFlag;                this.workordermru = this.dataService.getMRU().workorder; 
                console.log(this.workordermru);      
        }


        this.search = () => {
                $('#woStatus,#tc,#nonconformance,#ipInspection').addClass('disabled');
                super.hasSelectedSerials = false;
                console.log("this.dateRelease",$('#dateRelease').val(),this.dateReleaseData,new Date($('#dateRelease').val()),new Date(this.dateReleaseData),(new Date($('#dateRelease').val())).getTime(),(new Date(this.dateReleaseData)).getTime())
                // this.rowKeyToCollapse = -1;
                let searchData = {
                    partNumber: this.partNumberData? this.partNumberData.toUpperCase() : this.partNumberData,
                    workOrder: this.workOrderData? this.workOrderData.toUpperCase() : this.workOrderData,
                    workCenter: this.workCenterData? this.workCenterData.toUpperCase() : this.workCenterData,
                    currentOperation: this.currentOperationData? this.currentOperationData.toUpperCase() : this.currentOperationData,                   
                    lastOperation:  this.lastOperationData? this.lastOperationData.toUpperCase() : this.lastOperationData,       
                    factoryCode: this.factoryCodeData? this.factoryCodeData.toUpperCase() : this.factoryCodeData,
                    warehouse: this.warehouseData? this.warehouseData.toUpperCase() : this.warehouseData,
                    serialNumber: this.serialNumberData? this.serialNumberData.toUpperCase() : this.serialNumberData,
                    workOrderStatus: this.workOrderStatusData.code,
                    projectAccess: this.dataService.getUser().getUserData().projectAccess,
                    activateProjAccs: this.dataService.getUser().getUserData().businessUnitObj.activateProjAccs,
                    sigNumOfPrjCh: this.dataService.getUser().getUserData().businessUnitObj.sigNumOfPrjCh,
                    inclNullProjects: this.dataService.getUser().getUserData().businessUnitObj.inclNullProjects,
                    loginId: this.dataService.getUser().getUserData().loginId
                };
            
                if(this.dateReleaseData){
                    let date = new Date(this.dateReleaseData);
                    let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear()
                    searchData.dateRelease = frmtDate; //(new Date(this.dateReleaseData)).getTime();
                }
                else{
                    searchData.dateRelease = $('#dateRelease').val()? $('#dateRelease').val() : "";
                }
            console.log("search called",searchData);
            // //this.dataService.storeWorkOrder(searchData.workOrder);
            var tempService= this.dataService;
            this.woListService.getData(searchData).then(data =>{
                this.result = data.workListResults;
                
                
                if(data.messageType == "INFO" && data.message == "So many records"){
                    angular.element('#warnWorkOrderRecords').modal('show');
                }
    
                if (this.result && this.result.length > 0){
                    
                    this.findPageIndex(this.result);
                    searchData.resultData = this.result;
                    searchData.workOrderStatus = this.workOrderStatusData.index;
                    searchData.dateRelease = this.dateReleaseData;
                    console.log("DATA...............",this.result);
                    tempService.setMRU('workorder', searchData.workOrder);
                    this.workordermru = tempService.getMRU().workorder;
                    console.log("NEW MRU", this.workordermru);
                    REST.get(this).setMRUToDb().then(mruData1 => {
                            let asd = mruData1.data;
                    });
               }
               this.domain.setStoreData(searchData);
               this.fillData(this.result);
            }); 
            
        }

        Globalize.addCultureInfo("en", {
            messages: {
                "dxList-selectAll": "Select all",
                "dxDataGrid-headerFilterOK": "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText": "No data"
            }
        });
        var gridConfig = new GridController().getGridDefaultConfig();
        var rowClickFlag = false;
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
                console.log("selectionChnaged",info);
            },
            onInitialized: (info) =>{
                // alert("IOnitialized")
                info.component.state(this.dataService.getWoListState());
            },
            onContentReady: (info) =>{
                rowClickFlag = false;
                if(!(this.flag)){
                    info.component.pageIndex(this.pageIndex);
                    info.component.selectRowsByIndexes(info.component.getRowIndexByKey(this.rowKey));
                    info.component.expandRow(this.rowKey);
                    console.log("contentReady FLAG ",this.flag);
                    
                }
                console.log("contentReady", this.flag);
            },
            // selectedRowKeys: [],
            onRowClick: (info) =>{
                this.flag = true;
                console.log("onRowClick",info);
                if(!rowClickFlag){
                    let childRowIndex =0 ;
                    self.dataService.setChildIndex(0);
                    $("#txtWorkOrderHeader").val(info.data.workOrder);
                    $("#txtPartNumberHeader").val(info.data.partNumber);
                    $("#txtOrderQtyHeader").val(info.data.orderQty);
                    $("#txtOperationHeader").val(info.data.workListRouting[childRowIndex].operationCode);
                    $("#txtStepHeader").val(info.data.workListRouting[childRowIndex].stepOrder);
                    $("#txtSubStepHeader").val(info.data.workListRouting[childRowIndex].stepOrderSub);
                }
                // info.component.collapseAll(-1);
                // this.rowKey = info.key;
                // info.component.expandRow(info.key);
                console.log("rowKeyToCollapse",this.rowKeyToCollapse);
                console.log("rowKeyToCollapse",info.key);
                if(this.rowKeyToCollapse != -1 && this.rowKeyToCollapse != info.key){
                    info.component.collapseRow(this.rowKeyToCollapse);
                    info.component.selectRows([info.key], false);
                }
                this.dataService.setSelectedRowKey(info.key);
                this.dataService.setSelectedPageIndex(info.component.pageIndex());
                this.rowKeyToCollapse = info.key;
            },
            onDisposing: (info) =>{
                console.log("Grid State ",info.component.state());
                this.dataService.setWoListState(info.component.state());
            },
            columns: [{
                dataField: "workOrder",
                caption: "Work Order",
                sortOrder: 'asc'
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
                         onSelectionChanged: (info) =>{
                            $("#txtWorkOrderHeader").val(info.selectedRowsData[0].workOrder);
                            $("#txtPartNumberHeader").val(info.selectedRowsData[0].partNumber);
                            $("#txtOrderQtyHeader").val(info.selectedRowsData[0].orderQty);
                            $("#txtOperationHeader").val(info.selectedRowsData[0].operationCode);
                            $("#txtStepHeader").val(info.selectedRowsData[0].stepOrder);
                            $("#txtSubStepHeader").val(info.selectedRowsData[0].stepOrderSub);
                            let user = super.getUser().getUserData();
                            user.orderNum = info.selectedRowsData[0].workOrder;
                            user.operation = info.selectedRowsData[0].operationCode;
                            user.partNum = info.selectedRowsData[0].partNumber;
                            user.stepOrder = info.selectedRowsData[0].stepOrder;
                            user.subStepOrder = info.selectedRowsData[0].stepOrderSub;
                            user.orderQty = info.selectedRowsData[0].orderQty;
                            user.lotQty = info.selectedRowsData[0].orderQty;
                            user.launchExternalType = info.selectedRowsData[0].launchExternalType;
                            user.opControlInspection = info.selectedRowsData[0].opControlInspection;
                            console.log(super.getUser().getUserData());
                            console.log(info);
                            
                        },
                        onContentReady: (info) =>{
                            info.component.selectRowsByIndexes(self.dataService.getChildIndex());
                            // alert("updated");
                            self.updateFlag();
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
                            rowClickFlag = true;
                            self.dataService.setChildIndex(info.rowIndex);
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
                            console.log('onRowClick Child',info);
                            let searchData = {
                                workOrder: user.orderNum,
                                businessUnit: user.businessUnit,
                                masterBusinessUnit: user.masterBusinessUnit,
                                partNum: user.partNum
                            };
                            WoListService.getSerials(searchData).then(data => { 
                                console.log("WO Serials: "+JSON.stringify(data));
                                user.workOrderSerials = data.serialnum;
                                user.serials = data.serialnum;
                                user.selectedSerialNums = lodash.map(user.workOrderSerials, function(serialNumber) {
                                    return { SerialNumber: serialNumber, Selected: false };
                                });
                                // $("selectSerials").modal('show');
                                if(data.traceBySerialStatus == "T" && data.serialnum.length == 0){
                                    $element.trigger('WARN_USER', {});
                                }else if(data.traceBySerialStatus == "F" && data.serialnum.length == 0){
                                    $element.trigger('DISABLE_TABS', {});
                                    $state.go('app.wostatus');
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
                            
                        }, 
                        {
                            dataField: "launchExternalType",
                            caption: "Operation Method"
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

    updateFlag(){
        this.flag = true;
    }

    findPageIndex(paramsData){


            console.log("asdasdasdad",paramsData);
            let i;
            Loop1:
            for(i=0;i<paramsData.length;i++){
                for(let j=0;j<paramsData[i].workListRouting.length;j++){
                    if(paramsData[i].workListRouting[j].operationStatus == "W" || paramsData[i].workListRouting[j].operationStatus == "S"){
                        if(i>0 && i<=10){
                            this.pageIndex = 0;
                        }
                        else{
                            let temp = i%10;
                            this.pageIndex = (i-temp)/10;
                            
                        }
                        this.rowKey = paramsData[i].workOrder;
                        // this.childRowIndex = j;
                        this.dataService.setChildIndex(j);
                        console.log(i);
                        console.log("Key "+this.rowKey+" Index "+this.pageIndex+" Child Index "+this.childRowIndex)
                        break Loop1;
                    }
                    // else{
                    //     this.rowKey = paramsData[0].workOrder
                    // }
                }
            }
            if(this.rowKeyToCollapse != this.rowKey){  
                this.rowKeyToCollapse = this.rowKey;
            }

            this.dataService.setSelectedRowKey(this.rowKey);
            this.dataService.setSelectedPageIndex(this.pageIndex);
            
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

    setLanguage() {
            this.vari = this.dataService.returnLanguage();
            this.wostatus = [
            {status: "", code: "", index:"0"},    
            {status: this.vari[0].REL, code: "REL", index:"1"},
            {status: this.vari[0].WIP, code: "WIP", index:"2"},
            {status: this.vari[0].CLS, code: "CLS", index:"3"},
            {status: this.vari[0].REL_AND_WIP, code: "Both",index:"4"}
         ];
        }   

    fillData(datas){ 
       
        $("#gridContainer").dxDataGrid({
            dataSource: {
                store: {
                    data: datas
                }
            }
        });
        this.flag = datas.length == 0? true: false;
        
    }     
}
export default WoListController;
