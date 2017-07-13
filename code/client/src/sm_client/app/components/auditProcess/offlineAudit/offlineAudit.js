'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import offlineAuditComponent from './offlineAudit.component';
import offlineAuditService from './offlineAudit.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';



let offlineAudit = angular.module('offlineAudit', [
	'ui.router', 'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider,)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.offlineaudit', {
                url: '/offlineaudit',
                views:{
                    '@app':{
                        //templateUrl:'app/components/auditProcess/offlineAudit/offlineAudit.html',
                        //controller:'app/components/auditProcess/offlineAudit/offlineAudit.controller',
                        //controllerAs: 'vm'
                        template:'<offlineaudit></offlineaudit>'
                        
                    },
                    
                
                }  
                
                
               
            });
            
    })

    .run( ($state,$rootScope, $templateCache) => {
        "use strict";
        let deRegistrationCallback = $rootScope.$on('$stateChangeError',function(event, toState, toParams, fromState, fromParams, error) {
            event.preventDefault();
            //$state.get('error').error = error;
            //if(error === "NoPostMessageData"){
              //  $log.info("Post Message not loaded yet. moving to a waiting state.");
             //   $state.go('waiting');   //go to a waiting state, blank page like app.html 
           // } else {   
            //    $state.go('error', {data: error});
            //}
            console.log(toState.name);
            if(toState.name == "app.auditprocess.offlineaudit"){
                window.location.href = "app/components/auditProcess/offlineAudit/offlineAuditFallBack.html";
            }
            
        });
    })
    
.directive('offlineaudit', offlineAuditComponent)
.factory('offlineAuditService',offlineAuditService.factory);


export default offlineAudit;