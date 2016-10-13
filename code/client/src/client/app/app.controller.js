'use strict';
import $log from 'hlog';
import ComponentController from './components/components.controller';

//we may still need this stuff in order to handle the close message/etc.


class AppController extends ComponentController {

    constructor($scope,$state,userService,dataService,$stateParams,$q) {

        super('', dataService, $state, $q, $scope)
        this.dataService = dataService;
        //alert(dataService.returnLanguage());
        
       console.log("sdfsdfsadfasdfas");
       this.setURL =function(path){
           console.log("set_url=",path);
           this.$state.go(path);  //'app.woList'
       }
        
        this.$scope = $scope;
        this.userService = userService;

         $(document).delegate('#txtworkOrder', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault();
                alert("tabed");
                this.getWorkOrderList();
            }
         });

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
                        acceptCustomValue: true,
                        readOnly: false
                    }
        };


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
        //this.workOrderData = this.dataService.returnWorkOrder();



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

    activate(){
        $log.info("Activate");
    }
}

export default AppController;
