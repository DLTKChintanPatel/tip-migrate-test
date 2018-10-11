// LINT_TAG 1A74D7065ADB263C4BFCE8BB7FCF9919AC8784251925C0B43EB9EE3284FDB8FE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterGeneralComponent from './customerMasterGeneral.component';
import customerMasterGeneralService from './customerMasterGeneral.svc';

let customerMasterGeneral = angular.module('customerMasterGeneral', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermastergeneral', {
                url: '/customermastergeneral',
                template: '<customermastergeneral></customermastergeneral>'
            });
    })
.directive('customermastergeneral', customerMasterGeneralComponent)
.factory('customerMasterGeneralService', customerMasterGeneralService.factory);

export default customerMasterGeneral;