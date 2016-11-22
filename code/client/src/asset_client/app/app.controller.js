'use strict';
import $log from 'hlog';
import ComponentController from './components/components.controller';
import GridController from './components/grid/grid.controller';
import { gridOption } from './components/grid/grid.controller';
import lodash from 'lodash';
const REST = new WeakMap();
//we may still need this stuff in order to handle the close message/etc.


class AppController extends ComponentController {

    constructor($scope,$state,userService,dataService,$stateParams,$q,$timeout) {

        super('', dataService, $state, $q, $scope)
        REST.set(this, dataService);
        this.dataService = dataService;
        //alert(dataService.returnLanguage());
        this.newBU;
        this.frcPasswordChange = false;
        this.setURL = function(path){
            console.log("set_url=",path);
            this.$state.go(path);
        }
        
        this.$scope = $scope;
        this.userService = userService;
        this.loginId;
        this.password;
        this.newpassword;
        this.confirmpassword;
        this.message;
        this.error;

        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;
        this.allowSubmit = false;
        this.vari;

        this.selectedLang;
        this.MRUData;
        this.vari=[{}];
        this.languageArray = [];
        this.languageCodeArray =[];
  
        this.vari[0].SELECT_LANGUAGE =  "Select Language";
        this.vari[0].SELECT_BUSINESS_UNIT =  "Select Business Unit";
        this.vari[0].CHANGE_PASSWORD =  "Change Password";
        this.vari[0].LOGOUT = "Logout";

        this.headerBusinessUnitImage;
        this.userObj={};

        var self = this;
        $timeout(function(){self.setInitialData();self.setHeaderFooterInfo();},5000);

        this.setInitialData = () =>{
            //this.MRUData = this.dataService.getMRU().workorder;
            this.vari = this.dataService.returnLanguage();
            $("#refreshImage").removeClass("inactiveLink");   
        }

        this.setHeaderFooterInfo = () =>{
            this.headerBusinessUnitImage = this.dataService.getUser().getUserData().businessUnitObj.reportHeaderImage? "data:image/jpg;base64,"+this.dataService.getUser().getUserData().businessUnitObj.reportHeaderImage : "images/default.png";
            this.userObj.loginId = this.dataService.getUser().getUserData().loginId;
            this.userObj.businessUnit = this.dataService.getUser().getUserData().businessUnitObj.businessUnit;
            this.userObj.businessUnitDesc = this.dataService.getUser().getUserData().businessUnitObj.businessUnitDesc;
        }

        //this.loginId = super.getUser().getUserData().loginId;  uncomment when log in done
        //this.BU = super.getUser().getUserData().businessUnit;  uncomment when log in done
        
        // let userObj = dataService.getUserFromServer();
        // dataService.setUser(userObj);
        // console.log("User obj" + userObj);
        
        $(document).on('FORCE_PASSWORD_CHANGE', (e) => {
                this.frcPasswordChange = true;
                this.cleanData();
        });

        $(document).on('WARN_USER', (e) => {
                this.hasSerials = true;
                $('#warnEmptySerials').modal('show');
        });


        this.changeLANG =() =>{
            this.dataService.getLanguageListFromServer().then(result =>{
                this.languageListResponseDTO = result.data.langList;
                for(var i=0;i<result.data.langList.length;i++){
                    this.languageArray.push(result.data.langList[i].language);
                    this.languageCodeArray.push(result.data.langList[i].langLocale);
                }
                // console.log("this.languageArray",this.languageArray);
                this.languages = this.languageArray;

                // console.log("LANGUAGWE LIST",this.languages);
                this.selectedLang = this.languageArray[this.languageCodeArray.indexOf(this.dataService.getMRU().language)];
                // alert(this.selectedLang);
                console.log(this.selectedLang);
                angular.element("#selectLang").modal("show");
            })  
        }

        this.submitLANG = () => {
            if(!(typeof (this.selectedLang) == undefined)){
                let languageLocaleCodeIndex = this.languageArray.indexOf(this.selectedLang);
                this.languageLocaleCode = this.languageListResponseDTO[languageLocaleCodeIndex].langLocale;
                this.ext = this.languageLocaleCode;
                let languageObj = {
                    "language":this.languageLocaleCode
                };
                console.log("languageObj",languageObj);
                this.dataService.getLanguage(languageObj).then(result => {
                    console.log(result.data[0].LANGUAGE_SELECTED);
                    if(result.data[0].LANGUAGE_SELECTED == "English")
                    {
                        this.languageLocaleCode = "en_US";
                    }
                    this.dataService.setLanguage(result.data);
                    this.dataService.updateLanguagePreferenceToDB(this.languageLocaleCode);
                    this.setInitialData();
                    super.updateLang();
                });
            }
        }

        this.cancelLANG = () =>{
            angular.element("#selectLang").modal("hide");
        }

        this.newBUSubmit = () =>{
            // $state.go('app.wolist');
            let buObj ={"businessUnit":this.newBU};
            this.dataService.getBUObject(buObj).then(result => {
                console.log("NEW BU OBJ",result.data);
                self.dataService.getUser().getUserData().businessUnitObj = result.data;
                console.log(self.dataService.getUser().getUserData());
                self.setHeaderFooterInfo();
                super.updateUserData(this.newBU);
                $state.go("app.assetmanagement.assethome");
                $('#updateLocation, #checkOut, #checkIn, #toolUsageWorkOrder, #toolUsageWorkOrder').removeClass('active');
            });
            $('#txtWorkOrderHeader,#txtPartNumberHeader,#txtOrderQtyHeader,#txtOperationHeader,#txtStepHeader,#txtSubStepHeader,#txtworkOrder').val("");
            $('#woList').addClass('active');
            // $('#woStatus,#tc,#nonconformance,#ipInspection').removeClass('active');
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
                onRowClick: (info) => {
                    self.updateBU(info.data.businessUnit);
                    $('#submitBU,#defaultBUBtn').removeClass("disabled");
                },
                columns: [{
                    dataField: "businessUnit",
                    caption: "Business Unit"
                },
                {
                    dataField: "parentBu",
                    caption: "Parent Business Unit"
                },
                {
                    dataField: "businessUnitDesc",
                    caption: "Business Unit Description"
                },
                {
                    dataField: "buIsMasterBu",
                    caption: "Master Business Unit?"
                },
                {
                    dataField: "defaultBU",
                    caption: "Default BU ?"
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
                                $('#submitBU,#defaultBUBtn').removeClass("disabled");
                                info.jQueryEvent.stopPropagation();
                            },
                            columns: [{
                                dataField: "childBU",
                                caption: "Business Unit"
                                },
                                {
                                    dataField: "parentBu",
                                    caption: "Parent Business Unit"
                                },
                                {
                                    dataField: "businessUnitDesc",
                                    caption: "Business Unit Description"
                                },
                                {
                                    dataField: "buIsMasterBu",
                                    caption: "Master Business Unit?"
                                },
                                {
                                    dataField: "defaultBU",
                                    caption: "Default BU?"
                                }
                            ],   
                            dataSource: ChildData.childBU
                        }).appendTo(container);
                    }
                }
                };
                this.myConfig = angular.merge({}, gridConfig, customGridConfig);
                $("#gridContainerBU").dxDataGrid(this.myConfig);

                this.dataService.getBUList({loginId:this.userObj.loginId}).then(result =>{
                    
                    if(result.data.masterBUList.length > 1){
                        let userObject = self.dataService.getUser().getUserData();
                        let defaultBU = userObject.defaultBU;
                        console.log(typeof(defaultBU));
                        let resultData =[];
                        var temp = result.data.masterBUList;
                    
                        for(var i=0;i<temp.length;i++){
                            if(temp[i].businessUnit == temp[i].parentBu || temp[i].parentBu == null){
                                resultData.push(temp[i]);
                            }
                        }

                        temp = resultData 
                    
                        for(var i=0;i<temp.length;i++){
                            
                                if(temp[i].businessUnit == defaultBU/* DEFAULT BU*/){
                                    console.log(temp[i].businessUnit);
                                    temp[i].defaultBU ="Yes"
                                }
                                else{
                                    for(var j=0;j<temp[i].childBU.length;j++){
                                    if(temp[i].childBU[j].childBU == defaultBU){
                                        temp[i].childBU[j].defaultBU ="Yes";
                                    }
                                }
                            }
                        }
                    }
                    else{
                        temp =[];
                    }
                    console.log("GOT BULIST",temp);
                    $("#gridContainerBU").dxDataGrid({
                            dataSource: {
                            store: {
                                data: temp
                            }
                        }
                    }); 
            });
        }

        this.cancelBUModal = () =>{
            this.newBU ="";
            $('#submitBU,#defaultBUBtn').addClass("disabled");
        }

        this.setDefaultBU = () =>{
            let loginId = this.userObj.loginId;
            let defaultBU = this.newBU;
            console.log("SET DEFAULTdata",defaultBU);
            let obj ={
                "loginId" : loginId,
                "defaultBU" : defaultBU
            }
            this.dataService.setDefaultBusinessUnit(obj).then(result =>{
                console.log("SET DEFAULT",result.data);
                if(result.data.message == "Success"){
                    let userObj = self.dataService.getUser().getUserData();
                    userObj.defaultBU = defaultBU;
                    console.log(self.dataService.getUser().getUserData());
                    angular.element('#successUpdate').modal('show');
                }
            });
        }

         this.successOK =() =>{
             angular.element('#successUpdate').modal('hide');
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
                
                angular.element('#successUpdate').modal('hide');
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
                 loginId : this.userObj.loginId,//this.loginId,
                 password : this.password,
                 newpassword: this.newpassword,
                 confirmpassword : this.confirmpassword
             }
             console.log(userInfo);
             
             this.dataService.changePassword(userInfo).then(result =>{
                 let message = result.data.message;
                 console.log(this.message);
                 if(this.message == "success"){
                     this.frcPasswordChange = false;
                     angular.element('#changePassword').modal('hide');
                     angular.element('#successUpdate').modal('show');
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
    }

    updateBU(BU){
        this.newBU = BU;
        console.log(this.newBU);
    }

    activate(){
        $log.info("Activate");
    }
}

export default AppController;
