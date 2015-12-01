'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import securityGroupLoginIdComponent from './securityGroupLoginId.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let securityGroupLoginIdModule = angular.module('securityGroupLoginId', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.securitygrouploginid', {
                url: '/securitygrouploginid',
                template: '<securitygrouploginid></securitygrouploginid>'
            });
    })
.directive('securitygrouploginid', securityGroupLoginIdComponent);

export default securityGroupLoginIdModule;
