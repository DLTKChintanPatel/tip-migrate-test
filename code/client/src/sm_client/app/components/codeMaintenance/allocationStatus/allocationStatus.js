// LINT_TAG B8029BDCFB70B0532D5CB9B3CD2804775BC7E44081C9042DCCF02FC77CE2B39A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import allocationStatusComponent from './allocationStatus.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import allocationStatusList from './allocationStatusList/allocationStatusList';
import allocationStatusFormView from './allocationStatusFormView/allocationStatusFormView';
import allocationStatusService from './allocationStatus.svc';
import allocationStatusDomain from './allocationStatus.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox'
import 'angular-ui-sortable';

let allocationStatus = angular.module('allocationStatus', [
    'ui.router',
    'ui.bootstrap',
    //countryCodeQuery.name,
    allocationStatusList.name,
    allocationStatusFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.allocationstatus', {
                abstract: true,
                url: '/allocationstatus',
                template: '<allocationstatus></allocationstatus>'
            });
    })
    .directive('allocationstatus', allocationStatusComponent)
    .factory('allocationStatusDomain', allocationStatusDomain.factory)
    .factory('allocationStatusService', allocationStatusService.factory)

export default allocationStatus;
