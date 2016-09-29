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
