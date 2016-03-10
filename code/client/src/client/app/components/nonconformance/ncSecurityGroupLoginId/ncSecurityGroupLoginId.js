'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncSecurityGroupLoginIdComponent from './ncSecurityGroupLoginId.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import NCSecurityGroupLoginIdService from './ncSecurityGroupLoginId.svc'
let ncSecurityGroupLoginIdModule = angular.module('ncSecurityGroupLoginId', [
	'ui.router', 'ui.bootstrap', NCSecurityGroupLoginIdService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncsecuritygrouploginid', {
                url: '/ncsecuritygrouploginid',
                template: '<ncsecuritygrouploginid></ncsecuritygrouploginid>',
                params:{
                    ncData: null,
                    navToIP: false,
                    navToWOStatus: false,  //JPC 3/10/16 ID#31994 
                    ipStateData: null
                }
            });
    })
.directive('ncsecuritygrouploginid', ncSecurityGroupLoginIdComponent);

export default ncSecurityGroupLoginIdModule;

