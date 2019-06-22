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

                        template:'<offlineaudit></offlineaudit>'
                        
                    },
                }    
            });   
    })
    
.directive('offlineaudit', offlineAuditComponent)
.factory('offlineAuditService',offlineAuditService.factory);


export default offlineAudit;