import angular from 'angular';
import 'angular-ui-router';
import 'gsklee/ngStorage';

import Common from './common/common';
import Components from './components/components';
import AppComponent from './app.component';
import lodash from 'lodash';
import $log from 'hlog';
import Grid from './components/grid/grid';
import domain from './components/transfer/transfer.domain';
import OperationFindForm from './components/common/operationFindForm/operationFindForm';

let appModule = angular.module('app', [
	'ui.router','ngStorage','ui.bootstrap','grid','operationfindform',
	Common.name,
	Components.name
]).factory('domain', domain.factory)
// .config(function($urlRouterProvider){
//     // when there is an empty route, redirect to /app/wolist   
//     $urlRouterProvider.when('/', '/app/wolist');
// })
    .config(($stateProvider, $localStorageProvider)=>{

        /*
        Because we are using components , ui-router cannot inject the values into constructors
        because the constructors are created outside the routers scope. We have to stash the resolved value
        back into the service because the service will be injectiable via $inject
         */
        $stateProvider
            .state('app', {
                abstract:true,
                url: '/app',
                template: '<ui-view/>',
                resolve: {
                    dataService: 'dataService',
                    userService: 'userService',
                    user: function(userService, dataService, $localStorage){
                        "use strict";
                        // let nonconformancePostMessage = {
                        //     atRework: "N",
                        //     orderNum: "JMW090616-1",
                        //     businessUnit: "ORA",	
                        //     stepOrder: 10,
                        //     operation: "ASSY",
                        //     subStepOrder: "1",	
                        //     serials:["JMW1001","JMW1002","JMW1003","JMW1004","JMW1005","JMW1006","JMW1007","JMW1008","1234"],
                        //     lotQty: 1,
                        //     buyer: null,
                        //     commodity: null,
                        //     contract: null,
                        //     customerNum: null,
                        //     drawingNum: null,
                        //     drawingRev: null,
                        //     inspectionQty: null,
                        //     loginID: "admin",
                        //     ncQty: null,
                        //     ncType: "PD",
                        //     ipType: "DEFAULT",
                        //     inspectionType: "L",
                        //     partCost: null,
                        //     partNum: null,
                        //     partRev: null,
                        //     planner: null,
                        //     priority: null,
                        //     project: null,
                        //     summary: null,
                        //     supplierPart: null,
                        //     location: "TEST",
                        //     factory: "MAIN",
                        //     workCenter: "27760",
                        //     programCode: "PROGRAM"		
                        // };
                        // localStorage.setItem('ngStorage-initialData', JSON.stringify(nonconformancePostMessage));
                        // $log.info("in /app resolve, valdiating user");
                        // $localStorage.$sync();
                        // var aUser = userService.validateUser($localStorage.initialData);
                        // var userObj = dataService.getUserFromServer();
                        var userObj = dataService.getUserFromServer().then(data => { 
                                console.log("User Data: ",data.data);
                                let myuser = userService.validateUser(data.data);
                                console.log("User Data let: ",myuser);
                                return myuser;
                            });
                        // var aUser = userService.validateUser(userObj);
                        return userObj;
                    }
                }
            });

    })
    .config(($logProvider) => {
        "use strict";
        $logProvider.debuEnabled=true;
    })
    .config((restServiceProvider) => {
		/**
		 * For GE, remove the base URL and leave it blank
		 */
        restServiceProvider.setBaseUrl('http://localhost:8080'); 
        restServiceProvider.setApiPath('/TipQAWeb/');
    })
    .config(['$httpProvider', ConfigureHttpProvider])
    .directive('app', AppComponent)
    .directive('ngEnter', function () {
        return function (scope, element, attrs) {
            element.bind("keydown keypress", function (event) {
                if(event.which === 13) {
                    scope.$apply(function (){
                        scope.$eval(attrs.ngEnter);
                    });
    
                    event.preventDefault();
                }
            });
        };
    })
    .run(
        ['PrintToConsole', function(PrintToConsole) {
        PrintToConsole.active = true;
    }])

    .run( ($state,$rootScope, $templateCache) => {
        "use strict";
        let deRegistrationCallback = $rootScope.$on('$stateChangeError',function(event, toState, toParams, fromState, fromParams, error) {
            event.preventDefault();
            //offlineaudit no connection to server
            if(toState.name == "app.auditprocess.offlineaudit"){
                    window.location.href = "app/components/auditProcess/offlineAudit/offlineAuditFallBack.html";                
            }
            //$state.get('error').error = error;
            if(error === "NoPostMessageData"){
                $log.info("Post Message not loaded yet. moving to a waiting state.");
                $state.go('waiting');   //go to a waiting state, blank page like app.html 
            } else {   
                $state.go('error', {data: error});
            }
        });

        $rootScope.$on('$stateChangeSuccess',function(event, toState, toParams, fromState, fromParams, error) {
            event.preventDefault();
            $state.previousState = fromState;
            $log.info('Calling LAYOUT set link');
            Layout.setAngularJsSidebarMenuActiveLink('match', null, $state); // activate selected link in the sidebar menu
            //scroll to top.
        });
        $rootScope.$on('$destroy',deRegistrationCallback);
        
        //Trying to resolve the problem of Chrome caching html.
        // //http://opensourcesoftwareandme.blogspot.com/2014/02/safely-prevent-template-caching-in-angularjs.html
        //Causes problems with ncReassign. 
        // $rootScope.$on('$viewContentLoaded', function() {
        //     $templateCache.removeAll();
        // });       
    })
    .filter('startFrom', function () {
        return function (input, start) {
            start = +start; //parse to int
            if(typeof input != "undefined"){
                return input.slice(start);
            }
        };
    });

function ConfigureHttpProvider ($httpProvider) {
    $log.info('Configuring httpProvider');
    $httpProvider.defaults.useXDomain = true;
    $httpProvider.defaults.withCredentials = true;
    delete $httpProvider.defaults.headers.common['X-Requested-With'];
    $httpProvider.defaults.headers.common['Accept'] = 'application/json';
    $httpProvider.defaults.headers.common['Content-Type'] = 'application/json';
}

export default appModule;
