'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import masterDataComponent from './masterData.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import masterDataService from './masterData.svc';
//import mdWorkOrder from './mdWorkOrder/mdWorkOrder';
import masterDataDomain from './masterData.domain';

import 'angular-ui-sortable';

let masterData = angular.module('app.masterdata', [
    'ui.router',
    'ui.bootstrap',
     //mdWorkOrder.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata', {
                //abstract: true,
                url: '/masterdata',
                template: '<masterdata></masterdata>'
            });
    })
.directive('masterdata', masterDataComponent)
.factory('masterdatadomain', masterDataDomain.factory)
.factory('masterdataservice', masterDataService.factory);
export default masterData;