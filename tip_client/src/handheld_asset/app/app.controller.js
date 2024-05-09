'use strict';
import $log from 'src/client/hiram-logger.js';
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
        
        this.$scope = $scope;
        this.userService = userService;
        this.loginId;
        this.message;
        this.error;
        this.vari=[{}];

        var self = this;
        $timeout(function(){self.setInitialData();},5000);

        this.setInitialData = () =>{
            //this.MRUData = this.dataService.getMRU().workorder;
            $log.info("Checking for language after timeout trigger.");
            this.vari = this.dataService.returnLanguage(); 
        }

        //this.loginId = super.getUser().getUserData().loginId;  uncomment when log in done
        //this.BU = super.getUser().getUserData().businessUnit;  uncomment when log in done
        
        // let userObj = dataService.getUserFromServer();
        // dataService.setUser(userObj);
        // console.log("User obj" + userObj);


        $(document).on('WARN_USER', (e) => {

                $('#warnEmptySerials').modal('show');
        });


    }

    activate(){
        $log.info("Activate");
    }
}

export default AppController;
