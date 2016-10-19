'use strict';
import $log from 'hlog';
import ComponentController from './components/components.controller';
import GridController from './components/grid/grid.controller';
import { gridOption } from './components/grid/grid.controller';
import lodash from 'lodash';
const REST = new WeakMap();
//we may still need this stuff in order to handle the close message/etc.


class AppController extends ComponentController {

    constructor($scope,$state,userService,dataService,$stateParams,$q,domain) {

        super('', dataService, $state, $q, $scope)
        REST.set(this, dataService);
        this.dataService = dataService;
        //alert(dataService.returnLanguage());
        this.domain=domain;
        this.newBU;
        console.log("sdfsdfsadfasdfas");
        this.setURL =function(path){
            console.log("set_url=",path);
            this.$state.go(path);  //'app.woList'
        }
        
        this.$scope = $scope;
        this.userService = userService;
        this.loginId;
        this.password;
        this.newpassword;
        this.confirmpassword;
        this.message;
        this.error;

        this.hasSerials = false;
        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;
        this.allowSubmit = false;
        this.vari;
        this.numberOfPagesSN;
        this.selectedSerialNumbers = [];
        //this.loginId = super.getUser().getUserData().loginId;  uncomment when log in done
        //this.BU = super.getUser().getUserData().businessUnit;  uncomment when log in done
        
        // let userObj = dataService.getUserFromServer();
        // dataService.setUser(userObj);
        // console.log("User obj" + userObj);

         $(document).delegate('#txtworkOrder', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault();
                // alert("tabed");
                this.getWorkOrderList();
            }
         });

         $(document).on('SELECTSERIAL', (e) => {
                // $('#selectSerials').modal('show');
                this.openSelectSerials();
        });
         $(document).on('WARN_USER', (e) => {
                this.hasSerials = true;
                $('#warnEmptySerials').modal('show');
        });
        //  var simpleProducts = [
        //     "HD Video Player",
        //     "SuperHD Video Player",
        //     "SuperPlasma 50",
        //     "SuperLED 50",
        //     "SuperLED 42",
        //     "SuperLCD 55",
        //     "SuperLCD 42",
        //     "SuperPlasma 65",
        //     "SuperLCD 70",
        //     "Projector Plus",
        //     "Projector PlusHT",
        //     "ExcelRemote IR",
        //     "ExcelRemote BT",
        //     "ExcelRemote IP"
        // ];

        // this.selectBox = {
        //         simple: {
        //                 items: simpleProducts,
        //                 acceptCustomValue: true,
        //                 readOnly: false
        //             }
        // };
        var self = this;
        this.newBUSubmit = () =>{
            super.updateUserData(this.newBU);
            angular.element("#selectBU").modal("hide");      
        }


        this.changeBU = () =>{
                angular.element("#selectBU").modal('show');
                var gridConfig = new GridController().getGridDefaultConfig();
                var customGridConfig = {
                dataSource: {
                    store: {
                        type: "array",
                        key: "businessUnit",
                        data: []
                    }
                },
                columnAutoWidth: false,
                wordWrapEnabled: false,
                columns: [{
                    dataField: "businessUnit",
                    caption: "Business Unit"
                }
                ],
                masterDetail: {
                enabled: true,
                template: function(container, options) { 
                    var ChildData = options.data;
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
                                self.updateBU(info.data.childBU);        
                            },
                            columns: [{
                                dataField: "childBU",
                                caption: "Child BU"
                            }],   
                            dataSource: ChildData.childBU
                        }).appendTo(container);
                    }
                }
                };
                this.myConfig = angular.merge({}, gridConfig, customGridConfig);
                $("#gridContainerBU").dxDataGrid(this.myConfig);


                this.dataService.getBUList({"loginId":"admin"}).then(data =>{
                    console.log("GOT BULIST",data.data.masterBUList);
                    $("#gridContainerBU").dxDataGrid({
                            dataSource: {
                            store: {
                                data: data.data.masterBUList
                            }
                        }
                    });

                });
        }

         this.getWorkOrderList = () =>{

             let woNumber = {
                    workOrder : this.workOrderData? this.workOrderData.toUpperCase() : this.workOrderData,
                    partNumber: "",
                    workCenter: "",
                    currentOperation: "",                   
                    lastOperation:  "",                   
                    dateRelease: "",                   
                    factoryCode: "",
                    warehouser: "",
                    serialNumber: "",
                    workOrderStatus: ""
             };
             console.log(woNumber);
             this.dataService.woListGet(woNumber).then(data => {
                                    
                if(data.data.workListResults.length <= 0){
                    $("#txtworkOrder").css("border-color","red");
                    
                }
                else{
                     $("#txtworkOrder").css("border-color","rgb(102,175,233)");
                }
                super.changes(data.data.workListResults);
                console.log("DATA...............",data.data.workListResults);
                this.$state.go("app.wolist"); 
            }); 
         }

         this.successOK =() =>{
             angular.element('#successUpdatePWD').modal('hide');
             angular.element('#changePassword').modal('hide');
         }

         this.warningYes =() =>{
             angular.element('#warnEmptySerials').modal('hide');
             dataService.getUser().getUserData().serials = [];
             this.$state.go('app.wostatus');
         }

         this.warningNo =() =>{
             angular.element('#warnEmptySerials').modal('hide');
         }

         this.cleanData = () =>{
                
                angular.element('#successUpdatePWD').modal('hide');
                angular.element('#changePassword').modal('hide');
                angular.element('#changePassword').modal('show');
         }


         this.cancelPSW = () => {
             this.loginId ="";
                this.password = "";
                this.newpassword="";
                this.confirmpassword="";
                this.error ="";
             angular.element('#changePassword').modal('hide');
             
         }
         
         this.changePSW = () => {
             console.log("changePSW");
             let userInfo = {
                 loginId : "admin",//this.loginId,
                 password : this.password,
                 newpassword: this.newpassword,
                 confirmpassword : this.confirmpassword
             }
             console.log(userInfo);
             
             this.dataService.changePassword(userInfo).then(data =>{
                 let message = data.data.message;
                 console.log(this.message);
                 if(this.message == "success"){
                     angular.element('#changePassword').modal('hide');
                     angular.element('#successUpdatePWD').modal('show');
                     this.loginId ="";
                     this.password = "";
                     this.newpassword="";
                     this.confirmpassword="";
                 }
                 else{
                     if(message == "1"){
                         //get the error message from the lang file
                         //does not match
                         this.error = "Invalid LoginId and Password";//"Password is empty";
                     }
                     else if (message == "2"){
                         this.error = "Invalid LoginId and Password";//"Passwords does not match";
                     }
                     else if (message == "3"){
                         this.error = "Invalid LoginId and Password";//"Password is same as current one";
                     }
                    else if (message == "4"){
                         this.error = "Invalid LoginId and Password";//"Less than required length";
                     }
                    else if (message == "5"){
                         this.error = "Invalid LoginId and Password";//"Same as Alias";
                     }
                    else if (message == "6"){
                         this.error = "Invalid LoginId and Password";//"One of the old passwords";
                     }
                    else if(message == "7"){
                          this.error = "Invalid LoginId and Password";//"Constrains does not satisfy";
                    }
                    else{
                        this.error = message;
                    }

                 }
             });

         }

        this.openSelectSerials = () =>{ 
                // this.openSelectSerialNumbers();
                console.log("select serials cliked");
                
                this.selectedSerialNumbers = dataService.getUser().getUserData().workOrderSerials;
                
                console.log("Serials from db:" + dataService.getUser().getUserData().selectedSerialNums);
                if(typeof dataService.getUser().getUserData().selectedSerialNums == "undefined"){
                    this.serialNumberList = lodash.map(this.selectedSerialNumbers, function(serialNumber) {
                        return { SerialNumber: serialNumber, Selected: false };
                    });
                }else{
                    this.serialNumberList = dataService.getUser().getUserData().selectedSerialNums;
                }
                
                this.numberOfPagesSN = Math.ceil(this.serialNumberList.length / this.pageSize);
              
                if (this.selectedSerialNumbers && angular.isArray(this.selectedSerialNumbers) && this.selectedSerialNumbers.length == 1) {
                    this.onclickAllSerialNumbersSN();
                    this.clickSubmitSN();    
                } 
                if(this.selectedSerialNumbers.length > 0){
                    this.hasSerials = true;
                } else{
                    this.hasSerials = false;
                } 
                this.vari = REST.get(this).returnLanguage();
                console.log("serialNumbers :" + this.selectedSerialNumbers);
                angular.element('#successUpdatePWD').modal('hide');
                angular.element('#changePassword').modal('hide');
                angular.element('#selectSerials').modal('show');
         }
        this.onclickAllSerialNumbersSN = () =>{
            $log.info('Select All Numbers Onclick');
            var toggle = !this.allSelected;
            this.allSelected = toggle;
            this.allowSubmit = toggle;
            this.serialNumberList.forEach(function(element) {
                element.Selected = toggle;
            }, this);
        }
        this.clickCancelSN = () =>{
            $log.info('selectSerials Cancel Onclick');
            angular.element('#selectSerials').modal('hide');
        }
        this.clickSubmitSN= () =>{
            $log.info('selectSerials Submit Onclick');
            if (this.allowSubmit) {  //mob 4/1/16 #32255: Create NC only if SN selected
                let selectedSerials = [];
                const selectedSerialNumbers = lodash.filter(
                    this.serialNumberList,
                    function (serialNumber) { return serialNumber.Selected });
                for (var x in selectedSerialNumbers) {
                    selectedSerials.push(selectedSerialNumbers[x].SerialNumber);
                    
                }
                console.log("selectedserial :" + JSON.stringify(this.serialNumberList));
                console.log("selectedSerials :" + selectedSerials);
                dataService.getUser().getUserData().serials = selectedSerials;
                dataService.getUser().getUserData().selectedSerialNums = this.serialNumberList;
                this.$state.go('app.wostatus',{}, { reload: 'app.wostatus' });
                angular.element('#selectSerials').modal('hide');  
            }
        }
        this.clickSNSelectedSN = () =>{ 
            console.log("clickSNSelectedSN invoked")
            this.allowSubmit = this.serialNumberList.some(element => element.Selected);
        }
        //this.workOrderData = this.dataService.returnWorkOrder();

        this.logout = () =>{
            dataService.springLogout().then(result => { 
                console.log('Loging out',result.data);
                window.location.replace("login.html");
            });     
        }

        // this.BUImage;
        // dataService.getUser().getUserData().then(result => {
        //     this.a = result.data;
        //     this.BUImage = this.a.businessUnitObj.reportHeaderImage;
        //     alert("app ctrl",this.language);
        //     console.log(this.BUImage);
        // });                
        /*
        //bind the service to the incoming message
        this.$scope.$root.$on('$messageIncoming', (event, data) => {
            $log.info('got ', angular.fromJson(data));

            this.userService.messagePostData = data;

            if (!this.userService.isValid()) {
                $log.info('');
                location.url = '#/';
            }else{
                this.activate();
            }
        });
        */
    }

    updateBU(BU){
        this.newBU = BU;
    }

    activate(){
        $log.info("Activate");
    }
}

export default AppController;
