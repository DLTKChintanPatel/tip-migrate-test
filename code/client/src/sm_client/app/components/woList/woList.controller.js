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

        //var zoomDataSource = [{"Date":"04/23/2013","Open":808.11,"High":818,"Low":808,"Close":813.45,"Volume":1829151,"Name":"Google"},{"Date":"04/22/2013","Open":801,"High":815.5,"Low":800.36,"Close":807.9,"Volume":2299900,"Name":"Google"},{"Date":"04/21/2013","Open":800.6,"High":803.96,"Low":775,"Close":800.11,"Volume":2883407,"Name":"Google"},{"Date":"04/18/2013","Open":769.16,"High":803.44,"Low":766.26,"Close":799.87,"Volume":5804316,"Name":"Google"},{"Date":"04/17/2013","Open":785.35,"High":785.8,"Low":761.26,"Close":765.91,"Volume":3328777,"Name":"Google"},{"Date":"04/16/2013","Open":786.75,"High":790.84,"Low":778.1,"Close":782.56,"Volume":2037355,"Name":"Google"},{"Date":"04/15/2013","Open":786.59,"High":796,"Low":783.92,"Close":793.37,"Volume":1742374,"Name":"Google"},{"Date":"04/14/2013","Open":785.95,"High":797,"Low":777.02,"Close":781.93,"Volume":2454767,"Name":"Google"},{"Date":"04/11/2013","Open":791.99,"High":792.1,"Low":782.93,"Close":790.05,"Volume":1636829,"Name":"Google"},{"Date":"04/10/2013","Open":792.88,"High":793.1,"Low":784.06,"Close":790.39,"Volume":2028766,"Name":"Google"},{"Date":"04/09/2013","Open":782.92,"High":792.35,"Low":776,"Close":790.18,"Volume":1978862,"Name":"Google"},{"Date":"04/08/2013","Open":775.5,"High":783.75,"Low":773.11,"Close":777.65,"Volume":2157928,"Name":"Google"},{"Date":"04/07/2013","Open":778.75,"High":779.55,"Low":768.4,"Close":774.85,"Volume":2832718,"Name":"Google"},{"Date":"04/04/2013","Open":786.06,"High":786.99,"Low":776.4,"Close":783.05,"Volume":3433994,"Name":"Google"},{"Date":"04/03/2013","Open":804.25,"High":805.75,"Low":791.3,"Close":795.07,"Volume":2448102,"Name":"Google"},{"Date":"04/02/2013","Open":813.46,"High":814.2,"Low":800.67,"Close":806.2,"Volume":1738753,"Name":"Google"},{"Date":"04/01/2013","Open":804.54,"High":814.83,"Low":804,"Close":813.04,"Volume":2041713,"Name":"Google"},{"Date":"03/31/2013","Open":795.01,"High":802.25,"Low":793.25,"Close":801.19,"Volume":1807580,"Name":"Google"},{"Date":"03/27/2013","Open":803.99,"High":805.37,"Low":793.3,"Close":794.19,"Volume":2287712,"Name":"Google"},{"Date":"03/26/2013","Open":806.68,"High":807,"Low":801.33,"Close":802.66,"Volume":2163295,"Name":"Google"},{"Date":"03/25/2013","Open":813.5,"High":814,"Low":807.79,"Close":812.42,"Volume":1191912,"Name":"Google"},{"Date":"03/24/2013","Open":812.41,"High":819.23,"Low":806.82,"Close":809.64,"Volume":1712684,"Name":"Google"},{"Date":"03/21/2013","Open":814.74,"High":815.24,"Low":809.64,"Close":810.31,"Volume":1491678,"Name":"Google"},{"Date":"03/20/2013","Open":811.29,"High":816.92,"Low":809.85,"Close":811.26,"Volume":1477590,"Name":"Google"},{"Date":"03/19/2013","Open":816.83,"High":817.51,"Low":811.44,"Close":814.71,"Volume":1464122,"Name":"Google"},{"Date":"03/18/2013","Open":811.24,"High":819.25,"Low":806.45,"Close":811.32,"Volume":2098176,"Name":"Google"},{"Date":"03/17/2013","Open":805,"High":812.76,"Low":801.47,"Close":807.79,"Volume":1838552,"Name":"Google"},{"Date":"03/14/2013","Open":818.5,"High":820.3,"Low":813.34,"Close":814.3,"Volume":3099791,"Name":"Google"},{"Date":"03/13/2013","Open":826.99,"High":826.99,"Low":817.39,"Close":821.54,"Volume":1651111,"Name":"Google"},{"Date":"03/12/2013","Open":827.9,"High":830.69,"Low":822.31,"Close":825.31,"Volume":1641413,"Name":"Google"},{"Date":"03/11/2013","Open":830.71,"High":831.89,"Low":823.67,"Close":827.61,"Volume":2008979,"Name":"Google"},{"Date":"03/10/2013","Open":831.69,"High":839.7,"Low":831.5,"Close":834.82,"Volume":1595678,"Name":"Google"},{"Date":"03/07/2013","Open":834.5,"High":834.92,"Low":825.05,"Close":831.52,"Volume":2912283,"Name":"Google"},{"Date":"03/06/2013","Open":834.06,"High":836.62,"Low":829.58,"Close":832.6,"Volume":2054238,"Name":"Google"},{"Date":"03/05/2013","Open":841.02,"High":844,"Low":828.81,"Close":831.38,"Volume":2873998,"Name":"Google"},{"Date":"03/04/2013","Open":828.93,"High":840.15,"Low":828.9,"Close":838.6,"Volume":4045034,"Name":"Google"},{"Date":"03/03/2013","Open":805.3,"High":822.84,"Low":805,"Close":821.5,"Volume":2776185,"Name":"Google"},{"Date":"02/28/2013","Open":797.8,"High":807.14,"Low":796.15,"Close":806.19,"Volume":2175425,"Name":"Google"},{"Date":"02/27/2013","Open":801.1,"High":806.99,"Low":801.03,"Close":801.2,"Volume":2265874,"Name":"Google"},{"Date":"02/26/2013","Open":794.8,"High":804.75,"Low":791.11,"Close":799.78,"Volume":2028515,"Name":"Google"},{"Date":"02/25/2013","Open":795,"High":795.95,"Low":784.4,"Close":790.13,"Volume":2205059,"Name":"Google"},{"Date":"02/24/2013","Open":802.3,"High":808.41,"Low":790.49,"Close":790.77,"Volume":2307008,"Name":"Google"},{"Date":"02/21/2013","Open":799.26,"High":801.25,"Low":793.8,"Close":799.71,"Volume":2054050,"Name":"Google"},{"Date":"02/20/2013","Open":798,"High":805.45,"Low":791.22,"Close":795.53,"Volume":3511036,"Name":"Google"},{"Date":"02/19/2013","Open":805.3,"High":808.97,"Low":791.79,"Close":792.46,"Volume":2765029,"Name":"Google"},{"Date":"02/18/2013","Open":795.99,"High":807,"Low":795.28,"Close":806.85,"Volume":2932924,"Name":"Google"},{"Date":"02/14/2013","Open":787.4,"High":793.26,"Low":787.07,"Close":792.89,"Volume":2729917,"Name":"Google"},{"Date":"02/13/2013","Open":779.73,"High":788.74,"Low":777.77,"Close":787.82,"Volume":1735219,"Name":"Google"},{"Date":"02/12/2013","Open":780.13,"High":785.35,"Low":779.97,"Close":782.86,"Volume":1198170,"Name":"Google"},{"Date":"02/11/2013","Open":781.75,"High":787.9,"Low":779.37,"Close":780.7,"Volume":1858945,"Name":"Google"},{"Date":"02/10/2013","Open":778.4,"High":783,"Low":773.75,"Close":782.42,"Volume":2167656,"Name":"Google"},{"Date":"02/07/2013","Open":780.13,"High":786.67,"Low":779.56,"Close":785.37,"Volume":3024853,"Name":"Google"},{"Date":"02/06/2013","Open":769.7,"High":778.81,"Low":765.5,"Close":773.95,"Volume":2840506,"Name":"Google"},{"Date":"02/05/2013","Open":759.07,"High":772.96,"Low":758.5,"Close":770.17,"Volume":2079687,"Name":"Google"},{"Date":"02/04/2013","Open":761.13,"High":771.11,"Low":759.46,"Close":765.74,"Volume":1870716,"Name":"Google"},{"Date":"02/03/2013","Open":767.69,"High":770.47,"Low":758.27,"Close":759.02,"Volume":3041242,"Name":"Google"},{"Date":"01/31/2013","Open":758.2,"High":776.6,"Low":758.1,"Close":775.6,"Volume":3746165,"Name":"Google"},{"Date":"01/30/2013","Open":750.51,"High":757.62,"Low":750.25,"Close":755.69,"Volume":1634556,"Name":"Google"},{"Date":"01/29/2013","Open":753.74,"High":760.95,"Low":752.91,"Close":753.83,"Volume":1732972,"Name":"Google"},{"Date":"01/28/2013","Open":746.75,"High":756.95,"Low":746.54,"Close":753.68,"Volume":1747734,"Name":"Google"},{"Date":"01/27/2013","Open":751.76,"High":755.6,"Low":747.89,"Close":750.73,"Volume":1627833,"Name":"Google"},{"Date":"01/24/2013","Open":750.77,"High":758.48,"Low":750.25,"Close":753.67,"Volume":2225811,"Name":"Google"},{"Date":"01/23/2013","Open":741.24,"High":756.83,"Low":740.51,"Close":753.83,"Volume":3383596,"Name":"Google"},{"Date":"01/22/2013","Open":735.99,"High":749,"Low":735.79,"Close":741.5,"Volume":5911865,"Name":"Google"},{"Date":"01/21/2013","Open":704.66,"High":705.34,"Low":695.52,"Close":702.87,"Volume":3792336,"Name":"Google"},{"Date":"01/17/2013","Open":710.36,"High":712.77,"Low":701.33,"Close":704.51,"Volume":3226898,"Name":"Google"},{"Date":"01/16/2013","Open":717.71,"High":719.64,"Low":711.02,"Close":711.32,"Volume":2212357,"Name":"Google"},{"Date":"01/15/2013","Open":722.4,"High":724.34,"Low":713.67,"Close":715.19,"Volume":2024991,"Name":"Google"},{"Date":"01/14/2013","Open":719.33,"High":735,"Low":712.1,"Close":724.93,"Volume":3927990,"Name":"Google"},{"Date":"01/13/2013","Open":737,"High":742.2,"Low":722.35,"Close":723.25,"Volume":2864106,"Name":"Google"},{"Date":"01/10/2013","Open":742,"High":742.43,"Low":736.3,"Close":739.99,"Volume":1285125,"Name":"Google"},{"Date":"01/09/2013","Open":742.83,"High":745,"Low":733.5,"Close":741.48,"Volume":1835780,"Name":"Google"},{"Date":"01/08/2013","Open":732.27,"High":738.35,"Low":728.6,"Close":738.12,"Volume":2025751,"Name":"Google"},{"Date":"01/07/2013","Open":735.54,"High":736.3,"Low":724.43,"Close":733.3,"Volume":1676740,"Name":"Google"},{"Date":"01/06/2013","Open":735.45,"High":739.38,"Low":730.58,"Close":734.75,"Volume":1655967,"Name":"Google"},{"Date":"01/03/2013","Open":729.34,"High":741.47,"Low":727.68,"Close":737.97,"Volume":2763552,"Name":"Google"},{"Date":"01/02/2013","Open":724.93,"High":731.93,"Low":720.72,"Close":723.67,"Volume":2318140,"Name":"Google"},{"Date":"01/01/2013","Open":719.42,"High":727,"Low":716.55,"Close":723.25,"Volume":2542268,"Name":"Google"},{"Date":"12/30/2012","Open":700,"High":710.57,"Low":696,"Close":707.38,"Volume":1997733,"Name":"Google"},{"Date":"12/27/2012","Open":701.69,"High":706.91,"Low":700.01,"Close":700.01,"Volume":1403926,"Name":"Google"},{"Date":"12/26/2012","Open":707.14,"High":708.84,"Low":698.61,"Close":706.29,"Volume":1647392,"Name":"Google"},{"Date":"12/25/2012","Open":708.07,"High":712.88,"Low":702.41,"Close":708.87,"Volume":1182572,"Name":"Google"},{"Date":"12/23/2012","Open":714.51,"High":715.18,"Low":707.47,"Close":709.5,"Volume":841931,"Name":"Google"},{"Date":"12/20/2012","Open":713.97,"High":718.82,"Low":710.52,"Close":715.63,"Volume":3527849,"Name":"Google"},{"Date":"12/19/2012","Open":723.26,"High":724.65,"Low":716.97,"Close":722.36,"Volume":1657153,"Name":"Google"},{"Date":"12/18/2012","Open":720.71,"High":723,"Low":716.68,"Close":720.11,"Volume":1919799,"Name":"Google"},{"Date":"12/17/2012","Open":716.6,"High":729.1,"Low":715.05,"Close":721.07,"Volume":3005138,"Name":"Google"},{"Date":"12/16/2012","Open":705.5,"High":738.28,"Low":704.02,"Close":720.78,"Volume":3036763,"Name":"Google"},{"Date":"12/13/2012","Open":699.17,"High":707.82,"Low":698.43,"Close":701.96,"Volume":2130595,"Name":"Google"},{"Date":"12/12/2012","Open":715.92,"High":716.48,"Low":699.55,"Close":702.7,"Volume":3446306,"Name":"Google"},{"Date":"12/11/2012","Open":699.23,"High":703.51,"Low":693.48,"Close":697.56,"Volume":2426299,"Name":"Google"}];
        this.flag = false;
        this.noWOWithSorW = false;
        this.childRowIndex=0;
        this.doNotUseDomainResultFlag = false;
        this.rowKey;
        this.rowKeyToCollapse = -1;
        this.pageIndex=0;
        super.activate();
        $("#woList").addClass("active");
        $('#woStatus,#nonconformance,#tc,#ipInspection').removeClass("active");
        // this.frcPasswordChange = this.dataService.getUser().getUserData().lastPasswordChangeDate;
        this.userData = this.dataService.getUser().getUserData();
        let lastPasswordChangeDate = this.userData.lastPasswordChangeDate;
        let frcPasswordChg = 0;
        frcPasswordChg = this.userData.setupObj.frcPasswordChg;
        this.checkPasswordExp(lastPasswordChangeDate, frcPasswordChg, $element);

        console.log("LogedIn UserId",this.userData.loginId);
        let hasLangObj = this.userData.hasLangObj;
        if(!hasLangObj){
            let loginIdObj ={loginId:this.userData.loginId};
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
                        this.userData.hasLangObj = true;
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
                    projectAccess: self.userData.projectAccess,
                    activateProjAccs: self.userData.businessUnitObj.activateProjAccs,
                    sigNumOfPrjCh: self.userData.businessUnitObj.sigNumOfPrjCh,
                    inclNullProjects: self.userData.businessUnitObj.inclNullProjects,
                    loginId: self.userData.loginId,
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

        $scope.$on('tip:logout', (event) => {
            $log.info("woList tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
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
                    projectAccess: this.userData.projectAccess,
                    activateProjAccs: this.userData.businessUnitObj.activateProjAccs,
                    sigNumOfPrjCh: this.userData.businessUnitObj.sigNumOfPrjCh,
                    inclNullProjects: this.userData.businessUnitObj.inclNullProjects,
                    loginId: this.userData.loginId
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
        this.addChart = {};
        this.addChartTypes = [
            {
                label: 'Pie Chart',
                value: 'pie'
            },
            {
                label: 'Bar Chart',
                value: 'bar'
            },
            {
                label: 'Candle Chart',
                value: 'candle'
            },
            {
                label: 'Bubble Chart',
                value: 'bubble'
            }
        ];

        this.userTypes = [
            {
                label: 'Supplier',
                value: 'SUPPLIER'
            },
            {
                label: 'Internal',
                value: 'INTERNAL'
            }
        ];

        this.currentUserType = 'INTERNAL';
        
        this.fetchDashboardPreferences();
        this.listOfDashboardQueries = this.normalizeSQMDashboardQueries(this.userData.sqmdashboardQueries);

        $scope.$on('DASHBOARD_MENU_ITEM.OPEN_ADD_CHART_MODAL', this.openAddChartModal.bind(this));
    }

    onChangeOfUserType() {
        var self = this;
        var currentDashboardLayout = this.allAvailableDashboardLayouts.filter(item => {
            return item.userType === self.currentUserType;
        })[0];
        this.dashboardLayout = currentDashboardLayout.prefDetails;
    }

    openAddChartModal(event, query) {
        if (this.isChartAlreadyAddedToDashboard(query)) {
            angular.element('#DuplicateChartModal').modal('show');
            return;
        }
        this.addChart = {
            title: query.title,
            description: query.description,
            id: query.id,
            chartType: query.recommendedChartType
        };
        angular.element('#AddChartModal').modal('show');
    }

    isChartAlreadyAddedToDashboard(query) {
        var isItemPresent = this.dashboardLayout.filter(item => {
            return item.queryId === query.id
        });
        return isItemPresent && isItemPresent.length ? true : false;
    }

    addNewChart() {
        this.dashboardLayout.push({
            queryId: this.addChart.id,
            // order: this.dashboardLayout.length + 1,
            title: this.addChart.title,
            chartType: this.addChart.chartType
        });
        this.saveNewLayoutPreference();
        this.queryDataForChart();
        // This timeout is added so that with the change in Angular model - this.dashboardLayout, 
        // the view needs to update, which happens after the current function execution finishes. 
        // hence, we need a timeout, so that the new chart is added to the view and only then we can scroll to it. 
        setTimeout(this.scrollToChart.bind(this), 10);
    }

    saveNewLayoutPreference() {
        if (!this.isUserAllowedToUpdateDashboardPrefs()) {
            return;
        }
        var dashboardLayout = this.dashboardLayout.map(item => {
            return {
                chartType: item.chartType,
                queryId: item.queryId,
                title: item.title
            };
        });
        var params = {
            userType: this.getCurrentView(),
            prefDetails: JSON.stringify(dashboardLayout)
        };
        // TODO: save dashboard pref
        this
            .woListService
            .updateDashboardPrefs(params)
            .then(data => {
                $log.info('Dashboard pref saved successfully');
            });
    }

    isUserAllowedToUpdateDashboardPrefs() {
        return this.userData.isWebAdmin ? true : false;
    }

    queryDataForChart() {
    }

    scrollToChart() {
        var $ele = $('.dashboard-chart-' + this.dashboardLayout.length);
        var $sourceEl = $('.inner-scroll.target-scroll');
        $sourceEl.animate({
             scrollTop: $ele.offset().top + $sourceEl.scrollTop()
        }, 400);
    }

    isAddChartModalSubmitBtnDisabled() {
        return !!this.addChart.title && !!this.addChart.chartType ? false : true;
    }

    normalizeSQMDashboardQueries(sqmdashboardQueries) {
        var dashboardQueries = [];
        try {
            if (sqmdashboardQueries && sqmdashboardQueries.length) {
                dashboardQueries = sqmdashboardQueries.map(item => {
                    return JSON.parse(item.queryDetails);
                });
            }
        } catch (e) {
            // do nothing.. this is added because JSON.parse() can throw exception if the data is inappropriate
        }
        return dashboardQueries;
    }
    

    fetchDashboardPreferences() {
        var userType = this.userData.restrictSupplier === null ? "INTERNAL" : "SUPPLIER";

        if (this.userData.isWebAdmin) {
            userType = "WEB_ADMIN";
        }

        this
            .woListService
            .getDashboardPreferences({
                userType: userType
            })
            .then(this.initDashboardView.bind(this));
    }

    initDashboardView(dashboardPrefs) {
        this.assignDashboardPrefs(dashboardPrefs);
        this.renderDashboard();
    }

    assignDashboardPrefs(dashboardPrefs) {
        try {
            this.allAvailableDashboardLayouts = dashboardPrefs.map(thizPref => {
                var pref = {};
                pref.userType = thizPref.userType;
                pref.prefDetails = JSON.parse(thizPref.prefDetails);
                return pref;
            });
        } catch (e) {
            // do nothing. catching JSON parse error.
        }

        var currentDashboardLayout = this.allAvailableDashboardLayouts[0];
        // For a user who is a web admin, there will be 2 records, 1 referring to the INTERNAL user and other for SUPPLIER.
        // Currently, the logic to filter that is based on the VERSION property, which is 1 for INTERNAL & 2 for SUPPLIER. 
        if (this.allAvailableDashboardLayouts.length > 1) {
            var currentView = this.getCurrentView();
            currentDashboardLayout = this.allAvailableDashboardLayouts.filter(item => {
                return item.userType === currentView;
            })[0];
        }
        
        this.dashboardLayout = currentDashboardLayout.prefDetails;
    }

    getCurrentView() {
        return this.currentUserType;
    }

    renderDashboard() {
        var self = this;
        // /sqm/getQueryDataForDashboardQuery
        this.dashboardLayout.forEach(item => {
            if (item.queryId === "TON") {
                self.getDataForDashboardQuery(item);
            }
        });
    }

    getDataForDashboardQuery(queryDetails) {
        var params = {
            queryId: queryDetails.queryId
        };
        // This method can be used later on to fetch data for chart loaded up in the dashboard.
        // But for the demo during the conference, we are going to work with hard coded data.
        return;
        this
            .woListService
            .getDataForDashboardQuery(params)
            .then(this.refreshChart.bind(this, queryDetails));
    }

    refreshChart(queryDetails, data) {
    }

    openRemoveChartModal(index) {
        this.currChartToBeRemoved = index;
        angular.element('#DeleteChartFromDashboardModal').modal('show');
    }

    removeChartFromDashboard() {
        if (!this.canRemoveChart()) {
            return;
        }
        this.dashboardLayout.splice(this.currChartToBeRemoved, 1);
        this.currChartToBeRemoved = null;
        this.saveNewLayoutPreference();
    }

    canRemoveChart() {
        return this.dashboardLayout.length > 1 ? true : false;
    }

    getBarChartOptions(chartDetails) {
        var barDataSource = [
            {
                state: "ACME",
                year2017: 529,
                year2016: 477,
                year2015: 424
            }, {
                state: "JOES METALS",
                year2017: 227,
                year2016: 196,
                year2015: 179
            }, {
                state: "CASTAWAY",
                year2017: 372,
                year2016: 336,
                year2015: 309
            }, {
                state: "BR IND.",
                year2017: 418,
                year2016: 375,
                year2015: 349
            }, {
                state: "WISCO INC.",
                year2017: 212,
                year2016: 182,
                year2015: 160
            }
        ];

        var barChartOptions = {
            dataSource: barDataSource,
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
                { valueField: "year2017", name: "2017" },
                { valueField: "year2016", name: "2016" },
                { valueField: "year2015", name: "2015" }
            ],
            title: chartDetails.title || "DELIVERY PERFORMACE CASTINGS",
            palette: ["#00ced1", "#008000", "#ffd700", "#ff7f50"],
            legend: {
                verticalAlignment: "bottom",
                horizontalAlignment: "center"
            },
            export: {
                enabled: false
            },
            onPointClick: function (e) {
                e.target.select();
            }
        };

        return barChartOptions;
    }
    
    getCandleChartOptions(chartDetails) {
        
        //var zoomDataSource = [{"Date":"04/23/2013","Open":808.11,"High":818,"Low":808,"Close":813.45,"Volume":1829151,"Name":"Google"},{"Date":"04/22/2013","Open":801,"High":815.5,"Low":800.36,"Close":807.9,"Volume":2299900,"Name":"Google"},{"Date":"04/21/2013","Open":800.6,"High":803.96,"Low":775,"Close":800.11,"Volume":2883407,"Name":"Google"},{"Date":"04/18/2013","Open":769.16,"High":803.44,"Low":766.26,"Close":799.87,"Volume":5804316,"Name":"Google"},{"Date":"04/17/2013","Open":785.35,"High":785.8,"Low":761.26,"Close":765.91,"Volume":3328777,"Name":"Google"},{"Date":"04/16/2013","Open":786.75,"High":790.84,"Low":778.1,"Close":782.56,"Volume":2037355,"Name":"Google"},{"Date":"04/15/2013","Open":786.59,"High":796,"Low":783.92,"Close":793.37,"Volume":1742374,"Name":"Google"},{"Date":"04/14/2013","Open":785.95,"High":797,"Low":777.02,"Close":781.93,"Volume":2454767,"Name":"Google"},{"Date":"04/11/2013","Open":791.99,"High":792.1,"Low":782.93,"Close":790.05,"Volume":1636829,"Name":"Google"},{"Date":"04/10/2013","Open":792.88,"High":793.1,"Low":784.06,"Close":790.39,"Volume":2028766,"Name":"Google"},{"Date":"04/09/2013","Open":782.92,"High":792.35,"Low":776,"Close":790.18,"Volume":1978862,"Name":"Google"},{"Date":"04/08/2013","Open":775.5,"High":783.75,"Low":773.11,"Close":777.65,"Volume":2157928,"Name":"Google"},{"Date":"04/07/2013","Open":778.75,"High":779.55,"Low":768.4,"Close":774.85,"Volume":2832718,"Name":"Google"},{"Date":"04/04/2013","Open":786.06,"High":786.99,"Low":776.4,"Close":783.05,"Volume":3433994,"Name":"Google"},{"Date":"04/03/2013","Open":804.25,"High":805.75,"Low":791.3,"Close":795.07,"Volume":2448102,"Name":"Google"},{"Date":"04/02/2013","Open":813.46,"High":814.2,"Low":800.67,"Close":806.2,"Volume":1738753,"Name":"Google"},{"Date":"04/01/2013","Open":804.54,"High":814.83,"Low":804,"Close":813.04,"Volume":2041713,"Name":"Google"},{"Date":"03/31/2013","Open":795.01,"High":802.25,"Low":793.25,"Close":801.19,"Volume":1807580,"Name":"Google"},{"Date":"03/27/2013","Open":803.99,"High":805.37,"Low":793.3,"Close":794.19,"Volume":2287712,"Name":"Google"},{"Date":"03/26/2013","Open":806.68,"High":807,"Low":801.33,"Close":802.66,"Volume":2163295,"Name":"Google"},{"Date":"03/25/2013","Open":813.5,"High":814,"Low":807.79,"Close":812.42,"Volume":1191912,"Name":"Google"},{"Date":"03/24/2013","Open":812.41,"High":819.23,"Low":806.82,"Close":809.64,"Volume":1712684,"Name":"Google"},{"Date":"03/21/2013","Open":814.74,"High":815.24,"Low":809.64,"Close":810.31,"Volume":1491678,"Name":"Google"},{"Date":"03/20/2013","Open":811.29,"High":816.92,"Low":809.85,"Close":811.26,"Volume":1477590,"Name":"Google"},{"Date":"03/19/2013","Open":816.83,"High":817.51,"Low":811.44,"Close":814.71,"Volume":1464122,"Name":"Google"},{"Date":"03/18/2013","Open":811.24,"High":819.25,"Low":806.45,"Close":811.32,"Volume":2098176,"Name":"Google"},{"Date":"03/17/2013","Open":805,"High":812.76,"Low":801.47,"Close":807.79,"Volume":1838552,"Name":"Google"},{"Date":"03/14/2013","Open":818.5,"High":820.3,"Low":813.34,"Close":814.3,"Volume":3099791,"Name":"Google"},{"Date":"03/13/2013","Open":826.99,"High":826.99,"Low":817.39,"Close":821.54,"Volume":1651111,"Name":"Google"},{"Date":"03/12/2013","Open":827.9,"High":830.69,"Low":822.31,"Close":825.31,"Volume":1641413,"Name":"Google"},{"Date":"03/11/2013","Open":830.71,"High":831.89,"Low":823.67,"Close":827.61,"Volume":2008979,"Name":"Google"},{"Date":"03/10/2013","Open":831.69,"High":839.7,"Low":831.5,"Close":834.82,"Volume":1595678,"Name":"Google"},{"Date":"03/07/2013","Open":834.5,"High":834.92,"Low":825.05,"Close":831.52,"Volume":2912283,"Name":"Google"},{"Date":"03/06/2013","Open":834.06,"High":836.62,"Low":829.58,"Close":832.6,"Volume":2054238,"Name":"Google"},{"Date":"03/05/2013","Open":841.02,"High":844,"Low":828.81,"Close":831.38,"Volume":2873998,"Name":"Google"},{"Date":"03/04/2013","Open":828.93,"High":840.15,"Low":828.9,"Close":838.6,"Volume":4045034,"Name":"Google"},{"Date":"03/03/2013","Open":805.3,"High":822.84,"Low":805,"Close":821.5,"Volume":2776185,"Name":"Google"},{"Date":"02/28/2013","Open":797.8,"High":807.14,"Low":796.15,"Close":806.19,"Volume":2175425,"Name":"Google"},{"Date":"02/27/2013","Open":801.1,"High":806.99,"Low":801.03,"Close":801.2,"Volume":2265874,"Name":"Google"},{"Date":"02/26/2013","Open":794.8,"High":804.75,"Low":791.11,"Close":799.78,"Volume":2028515,"Name":"Google"},{"Date":"02/25/2013","Open":795,"High":795.95,"Low":784.4,"Close":790.13,"Volume":2205059,"Name":"Google"},{"Date":"02/24/2013","Open":802.3,"High":808.41,"Low":790.49,"Close":790.77,"Volume":2307008,"Name":"Google"},{"Date":"02/21/2013","Open":799.26,"High":801.25,"Low":793.8,"Close":799.71,"Volume":2054050,"Name":"Google"},{"Date":"02/20/2013","Open":798,"High":805.45,"Low":791.22,"Close":795.53,"Volume":3511036,"Name":"Google"},{"Date":"02/19/2013","Open":805.3,"High":808.97,"Low":791.79,"Close":792.46,"Volume":2765029,"Name":"Google"},{"Date":"02/18/2013","Open":795.99,"High":807,"Low":795.28,"Close":806.85,"Volume":2932924,"Name":"Google"},{"Date":"02/14/2013","Open":787.4,"High":793.26,"Low":787.07,"Close":792.89,"Volume":2729917,"Name":"Google"},{"Date":"02/13/2013","Open":779.73,"High":788.74,"Low":777.77,"Close":787.82,"Volume":1735219,"Name":"Google"},{"Date":"02/12/2013","Open":780.13,"High":785.35,"Low":779.97,"Close":782.86,"Volume":1198170,"Name":"Google"},{"Date":"02/11/2013","Open":781.75,"High":787.9,"Low":779.37,"Close":780.7,"Volume":1858945,"Name":"Google"},{"Date":"02/10/2013","Open":778.4,"High":783,"Low":773.75,"Close":782.42,"Volume":2167656,"Name":"Google"},{"Date":"02/07/2013","Open":780.13,"High":786.67,"Low":779.56,"Close":785.37,"Volume":3024853,"Name":"Google"},{"Date":"02/06/2013","Open":769.7,"High":778.81,"Low":765.5,"Close":773.95,"Volume":2840506,"Name":"Google"},{"Date":"02/05/2013","Open":759.07,"High":772.96,"Low":758.5,"Close":770.17,"Volume":2079687,"Name":"Google"},{"Date":"02/04/2013","Open":761.13,"High":771.11,"Low":759.46,"Close":765.74,"Volume":1870716,"Name":"Google"},{"Date":"02/03/2013","Open":767.69,"High":770.47,"Low":758.27,"Close":759.02,"Volume":3041242,"Name":"Google"},{"Date":"01/31/2013","Open":758.2,"High":776.6,"Low":758.1,"Close":775.6,"Volume":3746165,"Name":"Google"},{"Date":"01/30/2013","Open":750.51,"High":757.62,"Low":750.25,"Close":755.69,"Volume":1634556,"Name":"Google"},{"Date":"01/29/2013","Open":753.74,"High":760.95,"Low":752.91,"Close":753.83,"Volume":1732972,"Name":"Google"},{"Date":"01/28/2013","Open":746.75,"High":756.95,"Low":746.54,"Close":753.68,"Volume":1747734,"Name":"Google"},{"Date":"01/27/2013","Open":751.76,"High":755.6,"Low":747.89,"Close":750.73,"Volume":1627833,"Name":"Google"},{"Date":"01/24/2013","Open":750.77,"High":758.48,"Low":750.25,"Close":753.67,"Volume":2225811,"Name":"Google"},{"Date":"01/23/2013","Open":741.24,"High":756.83,"Low":740.51,"Close":753.83,"Volume":3383596,"Name":"Google"},{"Date":"01/22/2013","Open":735.99,"High":749,"Low":735.79,"Close":741.5,"Volume":5911865,"Name":"Google"},{"Date":"01/21/2013","Open":704.66,"High":705.34,"Low":695.52,"Close":702.87,"Volume":3792336,"Name":"Google"},{"Date":"01/17/2013","Open":710.36,"High":712.77,"Low":701.33,"Close":704.51,"Volume":3226898,"Name":"Google"},{"Date":"01/16/2013","Open":717.71,"High":719.64,"Low":711.02,"Close":711.32,"Volume":2212357,"Name":"Google"},{"Date":"01/15/2013","Open":722.4,"High":724.34,"Low":713.67,"Close":715.19,"Volume":2024991,"Name":"Google"},{"Date":"01/14/2013","Open":719.33,"High":735,"Low":712.1,"Close":724.93,"Volume":3927990,"Name":"Google"},{"Date":"01/13/2013","Open":737,"High":742.2,"Low":722.35,"Close":723.25,"Volume":2864106,"Name":"Google"},{"Date":"01/10/2013","Open":742,"High":742.43,"Low":736.3,"Close":739.99,"Volume":1285125,"Name":"Google"},{"Date":"01/09/2013","Open":742.83,"High":745,"Low":733.5,"Close":741.48,"Volume":1835780,"Name":"Google"},{"Date":"01/08/2013","Open":732.27,"High":738.35,"Low":728.6,"Close":738.12,"Volume":2025751,"Name":"Google"},{"Date":"01/07/2013","Open":735.54,"High":736.3,"Low":724.43,"Close":733.3,"Volume":1676740,"Name":"Google"},{"Date":"01/06/2013","Open":735.45,"High":739.38,"Low":730.58,"Close":734.75,"Volume":1655967,"Name":"Google"},{"Date":"01/03/2013","Open":729.34,"High":741.47,"Low":727.68,"Close":737.97,"Volume":2763552,"Name":"Google"},{"Date":"01/02/2013","Open":724.93,"High":731.93,"Low":720.72,"Close":723.67,"Volume":2318140,"Name":"Google"},{"Date":"01/01/2013","Open":719.42,"High":727,"Low":716.55,"Close":723.25,"Volume":2542268,"Name":"Google"},{"Date":"12/30/2012","Open":700,"High":710.57,"Low":696,"Close":707.38,"Volume":1997733,"Name":"Google"},{"Date":"12/27/2012","Open":701.69,"High":706.91,"Low":700.01,"Close":700.01,"Volume":1403926,"Name":"Google"},{"Date":"12/26/2012","Open":707.14,"High":708.84,"Low":698.61,"Close":706.29,"Volume":1647392,"Name":"Google"},{"Date":"12/25/2012","Open":708.07,"High":712.88,"Low":702.41,"Close":708.87,"Volume":1182572,"Name":"Google"},{"Date":"12/23/2012","Open":714.51,"High":715.18,"Low":707.47,"Close":709.5,"Volume":841931,"Name":"Google"},{"Date":"12/20/2012","Open":713.97,"High":718.82,"Low":710.52,"Close":715.63,"Volume":3527849,"Name":"Google"},{"Date":"12/19/2012","Open":723.26,"High":724.65,"Low":716.97,"Close":722.36,"Volume":1657153,"Name":"Google"},{"Date":"12/18/2012","Open":720.71,"High":723,"Low":716.68,"Close":720.11,"Volume":1919799,"Name":"Google"},{"Date":"12/17/2012","Open":716.6,"High":729.1,"Low":715.05,"Close":721.07,"Volume":3005138,"Name":"Google"},{"Date":"12/16/2012","Open":705.5,"High":738.28,"Low":704.02,"Close":720.78,"Volume":3036763,"Name":"Google"},{"Date":"12/13/2012","Open":699.17,"High":707.82,"Low":698.43,"Close":701.96,"Volume":2130595,"Name":"Google"},{"Date":"12/12/2012","Open":715.92,"High":716.48,"Low":699.55,"Close":702.7,"Volume":3446306,"Name":"Google"},{"Date":"12/11/2012","Open":699.23,"High":703.51,"Low":693.48,"Close":697.56,"Volume":2426299,"Name":"Google"}];
        var zoomDataSource = [{"Close":66.5,"Open":64,"High":69,"Low":64,"Volume":1829151,"Name":"Google","Date":"04/23/2013"},{"Close":63.5,"Open":60.5,"High":67.5,"Low":60,"Volume":2299900,"Name":"Google","Date":"04/22/2013"},{"Close":60,"Open":60,"High":61.5,"Low":47.5,"Volume":2883407,"Name":"Google","Date":"04/21/2013"},{"Close":59.5,"Open":44.5,"High":61.5,"Low":43,"Volume":5804316,"Name":"Google","Date":"04/18/2013"},{"Close":42.5,"Open":52.5,"High":52.5,"Low":40.5,"Volume":3328777,"Name":"Google","Date":"04/17/2013"},{"Close":51,"Open":53,"High":55,"Low":49,"Volume":2037355,"Name":"Google","Date":"04/16/2013"},{"Close":56.5,"Open":53,"High":58,"Low":51.5,"Volume":1742374,"Name":"Google","Date":"04/15/2013"},{"Close":50.5,"Open":52.5,"High":58.5,"Low":48.5,"Volume":2454767,"Name":"Google","Date":"04/14/2013"},{"Close":55,"Open":55.5,"High":56,"Low":51,"Volume":1636829,"Name":"Google","Date":"04/11/2013"},{"Close":55,"Open":56,"High":56.5,"Low":52,"Volume":2028766,"Name":"Google","Date":"04/10/2013"},{"Close":55,"Open":51,"High":56,"Low":48,"Volume":1978862,"Name":"Google","Date":"04/09/2013"},{"Close":48.5,"Open":47.5,"High":51.5,"Low":46.5,"Volume":2157928,"Name":"Google","Date":"04/08/2013"},{"Close":47,"Open":49,"High":49.5,"Low":44,"Volume":2832718,"Name":"Google","Date":"04/07/2013"},{"Close":51.5,"Open":53,"High":53,"Low":48,"Volume":3433994,"Name":"Google","Date":"04/04/2013"},{"Close":57.5,"Open":62,"High":62.5,"Low":55.5,"Volume":2448102,"Name":"Google","Date":"04/03/2013"},{"Close":63,"Open":66.5,"High":67,"Low":60,"Volume":1738753,"Name":"Google","Date":"04/02/2013"},{"Close":66.5,"Open":62,"High":67,"Low":62,"Volume":2041713,"Name":"Google","Date":"04/01/2013"},{"Close":60.5,"Open":57.5,"High":61,"Low":56.5,"Volume":1807580,"Name":"Google","Date":"03/31/2013"},{"Close":57,"Open":61.5,"High":62.5,"Low":56.5,"Volume":2287712,"Name":"Google","Date":"03/27/2013"},{"Close":61,"Open":63,"High":63.5,"Low":60.5,"Volume":2163295,"Name":"Google","Date":"03/26/2013"},{"Close":66,"Open":66.5,"High":67,"Low":63.5,"Volume":1191912,"Name":"Google","Date":"03/25/2013"},{"Close":64.5,"Open":66,"High":69.5,"Low":63,"Volume":1712684,"Name":"Google","Date":"03/24/2013"},{"Close":65,"Open":67,"High":67.5,"Low":64.5,"Volume":1491678,"Name":"Google","Date":"03/21/2013"},{"Close":65.5,"Open":65.5,"High":68,"Low":64.5,"Volume":1477590,"Name":"Google","Date":"03/20/2013"},{"Close":67,"Open":68,"High":68.5,"Low":65.5,"Volume":1464122,"Name":"Google","Date":"03/19/2013"},{"Close":65.5,"Open":65.5,"High":69.5,"Low":63,"Volume":2098176,"Name":"Google","Date":"03/18/2013"},{"Close":63.5,"Open":62.5,"High":66,"Low":60.5,"Volume":1838552,"Name":"Google","Date":"03/17/2013"},{"Close":67,"Open":69,"High":70,"Low":66.5,"Volume":3099791,"Name":"Google","Date":"03/14/2013"},{"Close":70.5,"Open":73,"High":73,"Low":68.5,"Volume":1651111,"Name":"Google","Date":"03/13/2013"},{"Close":72.5,"Open":73.5,"High":75,"Low":71,"Volume":1641413,"Name":"Google","Date":"03/12/2013"},{"Close":73.5,"Open":75,"High":75.5,"Low":71.5,"Volume":2008979,"Name":"Google","Date":"03/11/2013"},{"Close":77,"Open":75.5,"High":79.5,"Low":75.5,"Volume":1595678,"Name":"Google","Date":"03/10/2013"},{"Close":75.5,"Open":77,"High":77,"Low":72.5,"Volume":2912283,"Name":"Google","Date":"03/07/2013"},{"Close":76,"Open":77,"High":78,"Low":74.5,"Volume":2054238,"Name":"Google","Date":"03/06/2013"},{"Close":75.5,"Open":80.5,"High":82,"Low":74,"Volume":2873998,"Name":"Google","Date":"03/05/2013"},{"Close":79,"Open":74,"High":80,"Low":74,"Volume":4045034,"Name":"Google","Date":"03/04/2013"},{"Close":70.5,"Open":62.5,"High":71,"Low":62.5,"Volume":2776185,"Name":"Google","Date":"03/03/2013"},{"Close":63,"Open":58.5,"High":63.5,"Low":58,"Volume":2175425,"Name":"Google","Date":"02/28/2013"},{"Close":60.5,"Open":60.5,"High":63,"Low":60.5,"Volume":2265874,"Name":"Google","Date":"02/27/2013"},{"Close":59.5,"Open":57,"High":62,"Low":55.5,"Volume":2028515,"Name":"Google","Date":"02/26/2013"},{"Close":55,"Open":57.5,"High":57.5,"Low":52,"Volume":2205059,"Name":"Google","Date":"02/25/2013"},{"Close":55,"Open":61,"High":64,"Low":55,"Volume":2307008,"Name":"Google","Date":"02/24/2013"},{"Close":59.5,"Open":59.5,"High":60.5,"Low":56.5,"Volume":2054050,"Name":"Google","Date":"02/21/2013"},{"Close":57.5,"Open":59,"High":62.5,"Low":55.5,"Volume":3511036,"Name":"Google","Date":"02/20/2013"},{"Close":56,"Open":62.5,"High":64,"Low":55.5,"Volume":2765029,"Name":"Google","Date":"02/19/2013"},{"Close":63,"Open":57.5,"High":63.5,"Low":57.5,"Volume":2932924,"Name":"Google","Date":"02/18/2013"},{"Close":56,"Open":53.5,"High":56.5,"Low":53.5,"Volume":2729917,"Name":"Google","Date":"02/14/2013"},{"Close":53.5,"Open":49.5,"High":54,"Low":48.5,"Volume":1735219,"Name":"Google","Date":"02/13/2013"},{"Close":51,"Open":50,"High":52.5,"Low":49.5,"Volume":1198170,"Name":"Google","Date":"02/12/2013"},{"Close":50,"Open":50.5,"High":53.5,"Low":49.5,"Volume":1858945,"Name":"Google","Date":"02/11/2013"},{"Close":51,"Open":49,"High":51.5,"Low":46.5,"Volume":2167656,"Name":"Google","Date":"02/10/2013"},{"Close":52.5,"Open":50,"High":53,"Low":49.5,"Volume":3024853,"Name":"Google","Date":"02/07/2013"},{"Close":46.5,"Open":44.5,"High":49,"Low":42.5,"Volume":2840506,"Name":"Google","Date":"02/06/2013"},{"Close":45,"Open":39.5,"High":46,"Low":39,"Volume":2079687,"Name":"Google","Date":"02/05/2013"},{"Close":42.5,"Open":40.5,"High":45.5,"Low":39.5,"Volume":1870716,"Name":"Google","Date":"02/04/2013"},{"Close":39.5,"Open":43.5,"High":45,"Low":39,"Volume":3041242,"Name":"Google","Date":"02/03/2013"},{"Close":47.5,"Open":39,"High":48,"Low":39,"Volume":3746165,"Name":"Google","Date":"01/31/2013"},{"Close":37.5,"Open":35,"High":38.5,"Low":35,"Volume":1634556,"Name":"Google","Date":"01/30/2013"},{"Close":36.5,"Open":36.5,"High":40,"Low":36,"Volume":1732972,"Name":"Google","Date":"01/29/2013"},{"Close":36.5,"Open":33,"High":38,"Low":33,"Volume":1747734,"Name":"Google","Date":"01/28/2013"},{"Close":35,"Open":35.5,"High":37.5,"Low":33.5,"Volume":1627833,"Name":"Google","Date":"01/27/2013"},{"Close":36.5,"Open":35,"High":39,"Low":35,"Volume":2225811,"Name":"Google","Date":"01/24/2013"},{"Close":36.5,"Open":30.5,"High":38,"Low":30,"Volume":3383596,"Name":"Google","Date":"01/23/2013"},{"Close":30.5,"Open":27.5,"High":34.5,"Low":27.5,"Volume":5911865,"Name":"Google","Date":"01/22/2013"},{"Close":11,"Open":12,"High":12.5,"Low":7.5,"Volume":3792336,"Name":"Google","Date":"01/21/2013"},{"Close":12,"Open":15,"High":16,"Low":10.5,"Volume":3226898,"Name":"Google","Date":"01/17/2013"},{"Close":15.5,"Open":18.5,"High":19.5,"Low":15.5,"Volume":2212357,"Name":"Google","Date":"01/16/2013"},{"Close":17.5,"Open":21,"High":22,"Low":16.5,"Volume":2024991,"Name":"Google","Date":"01/15/2013"},{"Close":22,"Open":19.5,"High":27.5,"Low":16,"Volume":3927990,"Name":"Google","Date":"01/14/2013"},{"Close":21.5,"Open":28.5,"High":31,"Low":21,"Volume":2864106,"Name":"Google","Date":"01/13/2013"},{"Close":29.5,"Open":31,"High":31,"Low":28,"Volume":1285125,"Name":"Google","Date":"01/10/2013"},{"Close":30.5,"Open":31,"High":32.5,"Low":26.5,"Volume":1835780,"Name":"Google","Date":"01/09/2013"},{"Close":29,"Open":26,"High":29,"Low":24,"Volume":2025751,"Name":"Google","Date":"01/08/2013"},{"Close":26.5,"Open":27.5,"High":28,"Low":22,"Volume":1676740,"Name":"Google","Date":"01/07/2013"},{"Close":27,"Open":27.5,"High":29.5,"Low":25,"Volume":1655967,"Name":"Google","Date":"01/06/2013"},{"Close":28.5,"Open":24.5,"High":30.5,"Low":23.5,"Volume":2763552,"Name":"Google","Date":"01/03/2013"},{"Close":21.5,"Open":22,"High":25.5,"Low":20,"Volume":2318140,"Name":"Google","Date":"01/02/2013"},{"Close":21.5,"Open":19.5,"High":23.5,"Low":18,"Volume":2542268,"Name":"Google","Date":"01/01/2013"},{"Close":13.5,"Open":10,"High":15,"Low":8,"Volume":1997733,"Name":"Google","Date":"12/30/2012"},{"Close":10,"Open":10.5,"High":13,"Low":10,"Volume":1403926,"Name":"Google","Date":"12/27/2012"},{"Close":13,"Open":13.5,"High":14,"Low":9,"Volume":1647392,"Name":"Google","Date":"12/26/2012"},{"Close":14,"Open":14,"High":16,"Low":11,"Volume":1182572,"Name":"Google","Date":"12/25/2012"},{"Close":14.5,"Open":17,"High":17.5,"Low":13.5,"Volume":841931,"Name":"Google","Date":"12/23/2012"},{"Close":17.5,"Open":16.5,"High":19,"Low":15,"Volume":3527849,"Name":"Google","Date":"12/20/2012"},{"Close":21,"Open":21.5,"High":22,"Low":18,"Volume":1657153,"Name":"Google","Date":"12/19/2012"},{"Close":20,"Open":20,"High":21.5,"Low":18,"Volume":1919799,"Name":"Google","Date":"12/18/2012"},{"Close":20.5,"Open":18,"High":24.5,"Low":17.5,"Volume":3005138,"Name":"Google","Date":"12/17/2012"},{"Close":20,"Open":12.5,"High":29,"Low":12,"Volume":3036763,"Name":"Google","Date":"12/16/2012"},{"Close":10.5,"Open":9.5,"High":13.5,"Low":9,"Volume":2130595,"Name":"Google","Date":"12/13/2012"},{"Close":11,"Open":17.5,"High":18,"Low":9.5,"Volume":3446306,"Name":"Google","Date":"12/12/2012"},{"Close":8.5,"Open":9.5,"High":11.5,"Low":6.5,"Volume":2426299,"Name":"Google","Date":"12/11/2012"}];
        this.candleChartRangeOptions = {
            size: {
                height: 80
            },
            dataSource: zoomDataSource,
            chart: {
                useAggregation: true,
                valueAxis: { valueType: "numeric" },
                series: {
                    type: "line",
                    valueField: "Open",
                    argumentField: "Date"
                }
            },
            scale: {
                minorTickInterval: "day",
                tickInterval: "month",
                valueType: "datetime",
                placeholderHeight: 20
            },
            behavior: {
                callValueChanged: "onMoving",
                snapToTicks: false
            },
            onValueChanged: function (e) {
                console.log("in value changeed");
                var zoomedChart = $("#zoomedChart").dxChart("instance");
                    zoomedChart.zoomArgument(new Date(e.value[0]), new Date(e.value[1]));
            }
        };
        
        var zoomChartOptions = {
            title: chartDetails.title || "RI QUALITY",
            dataSource: zoomDataSource,
            commonSeriesSettings: {
                type: "candleStick"
            },
            valueAxis: {
                valueType: "numeric"
            },
            argumentAxis: {
                valueMarginsEnabled: false,
                grid: {
                    visible: true
                },
                label: {
                    visible: false
                },
                argumentType: "datetime"
            },
            tooltip: {
                enabled: true
            },
            legend: {
                visible: false
            },
            useAggregation: true,
            series: [{
                openValueField: "Open",
                highValueField: "High",
                lowValueField: "Low",
                closeValueField: "Close",
                argumentField: "Date"
            }]
        };

        return zoomChartOptions;
    }

    getBubbleChartOptions(chartDetails) {
        var bubbleDataSource = [
            {
                total1: 9.5,
                total2: 168.8,
                total3: 127.2,
                older1: 2.4,
                older2: 8.8,
                older3: 40.1,
                perc1: 25.4,
                perc2: 5.3,
                perc3: 31.6,
                tag1: 'Sweden',
                tag2: 'Nigeria',
                tag3: 'Japan'
            }, {
                total1: 82.8,
                total2: 91.7,
                total3: 90.8,
                older1: 21.9,
                older2: 4.6,
                older3: 8.0,
                perc1: 26.7,
                perc2: 5.4,
                perc3: 8.9,
                tag1: 'Germany',
                tag2: 'Ethiopia',
                tag3: 'Viet Nam'
            }, {
                total1: 16.7,
                total2: 80.7,
                total3: 21.1,
                older1: 3.8,
                older2: 7.0,
                older3: 2.7,
                perc1: 22.8,
                perc2: 8.4,
                perc3: 12.9,
                tag1: 'Netherlands',
                tag2: 'Egypt',
                tag3: 'Sri Lanka'
            }, {
                total1: 62.8,
                total2: 52.4,
                total3: 96.7,
                older1: 14.4,
                older2: 4.0,
                older3: 5.9,
                perc1: 23.0,
                perc2: 7.8,
                perc3: 6.1,
                tag1: 'United Kingdom',
                tag2: 'South Africa',
                tag3: 'Philippines'
            }, {
                total1: 38.2,
                total2: 43.2,
                total3: 66.8,
                older1: 7.8,
                older2: 1.8,
                older3: 9.6,
                perc1: 20.4,
                perc2: 4.3,
                perc3: 13.7,
                tag1: 'Poland',
                tag2: 'Kenya',
                tag3: 'Thailand'
            }, {
                total1: 45.5,
                total3: 154.7,
                total4: 34.8,
                older1: 9.5,
                older3: 10.3,
                older4: 7.2,
                perc1: 21.1,
                perc3: 6.8,
                perc4: 20.8,
                tag1: 'Ukraine',
                tag3: 'Bangladesh',
                tag4: 'Canada'
            }, {
                total1: 143.2,
                total4: 120.8,
                older1: 26.5,
                older4: 11.0,
                perc1: 18.6,
                perc4: 9.5,
                tag1: 'Russian Federation',
                tag4: 'Mexico'
            }
        ];

        var bubbleChartOptions = {
            dataSource: bubbleDataSource,
            commonSeriesSettings: {
                type: 'bubble'
            },
            title: chartDetails.title || 'BLENDED RATINGS',
            tooltip: {
                enabled: true,
                location: "edge",
                customizeTooltip: function (arg) {
                    return {
                        text: arg.point.tag + '<br/>Total Population: ' + arg.argumentText + 'M <br/>Population with Age over 60: ' + arg.valueText + 'M (' + arg.size + '%)'
                    };
                }
            },
            argumentAxis: {
                label: {
                    customizeText: function () {
                        return this.value + 'M';
                    }
                },
                title: ''
            },
            valueAxis: {
                label: {
                    customizeText: function () {
                        return this.value + 'M';
                    }
                },
                title: ''
            },
            legend: {
                position: 'inside',
                horizontalAlignment: 'left',
                border: {
                    visible: true
                }
            },
            palette: ["#00ced1", "#008000", "#ffd700", "#ff7f50"],
            onSeriesClick: function(e) {
                var series = e.target;
                if (series.isVisible()) {
                    series.hide();
                } else {
                    series.show();
                }
            },
            export: {
                enabled: false
            },
            series: [
                {
                    name: 'ELECTRONICS',
                    argumentField: 'total1',
                    valueField: 'older1',
                    sizeField: 'perc1',
                    tagField:'tag1'
                }, {
                    name: 'CASTINGS',
                    argumentField: 'total2',
                    valueField: 'older2',
                    sizeField: 'perc2',
                    tagField: 'tag2'
                }, {
                    name: 'ADDITIVE MFG',
                    argumentField: 'total3',
                    valueField: 'older3',
                    sizeField: 'perc3',
                    tagField: 'tag3'
                }, {
                    name: 'HARDWARE',
                    argumentField: 'total4',
                    valueField: 'older4',
                    sizeField: 'perc4',
                    tagField: 'tag4'
                }
            ]
        };

        return bubbleChartOptions;
    }

    getPieChartOptions(chartDetails) {
        var chartDataSource = [
            {
                country: "BROKEN",
                medals: 110
            }, {
                country: "MISSING",
                medals: 100
            }, {
                country: "BENT",
                medals: 72
            }, {
                country: "SCRATCHED",
                medals: 47
            }, {
                country: "OTHER",
                medals: 46
            }, {
                country: "TEST FAIL",
                medals: 41
            }, {
                country: "PAPERWORK",
                medals: 40
            }, {
                country: "CERTS",
                medals: 31
            }, {
                country: "SOLDER",
                medals: 25
            }, {
                country: "DISCOLORATION",
                medals: 27
            }, {
                country: "FIT/TRIM",
                medals: 27
            }, {
                country: "DIMENSIONAL ",
                medals: 25
            }, {
                country: "WIRING ",
                medals: 24
            }
        ];

        var chartOptions = {
            palette: "bright",
            dataSource: chartDataSource,
            title: chartDetails.title || "NON-CONFORMANCE BY DEFECT",
            margin: {
                bottom: 20
            },
            legend: {
                visible: true,
                // position: 'inside',
                // horizontalAlignment: 'right'
            },
            animation: {
                enabled: true
            },
            export: {
                enabled: false
            },
            series: [{
                argumentField: "country",
                valueField: "medals",
                label: {
                    visible: true/* ,
                    customizeText: function(arg) {
                        //$log.info(arg);
                        return arg.argumentField + " ( " + arg.valueField + ")";
                    } */
                }
            }]
        };

        return chartOptions;
    }

    getCandleChartRangeOptions() {
        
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
