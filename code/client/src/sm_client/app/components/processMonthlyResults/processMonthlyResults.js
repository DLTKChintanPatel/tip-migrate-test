'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import processMonthlyResultsComponent from './processMonthlyResults.component';
import porcessMonthlyResultsService from './processMonthlyResults.svc'
import processMonthlyResultsDomain from './processMonthlyResults.domain';
import receivingDelivery from './receivingDelivery/receivingDelivery';
import receivingQuality from './receivingQuality/receivingQuality'
import poDelivery from './poDelivery/poDelivery'
import pmrCorrectiveAction from './pmrCorrectiveAction/pmrCorrectiveAction'
import pmrNonconformance from './pmrNonconformance/pmrNonconformance'
import qualitative from './qualitative/qualitative'
import oneMonth from './oneMonth/oneMonth'
import threeMonth from './threeMonth/threeMonth'
import sixMonth from './sixMonth/sixMonth'
import twelveMonth from './twelveMonth/twelveMonth'
import SupplierFindForm from '../common/supplierFindForm/supplierFindForm';
import 'angular-ui-sortable';

let processMonthlyResults = angular.module('app.processmonthlyresults', [
    'ui.router',
    'ui.bootstrap',
     receivingDelivery.name,
     receivingQuality.name,
     poDelivery.name,
     pmrCorrectiveAction.name,
     pmrNonconformance.name,
     qualitative.name,
     oneMonth.name,
     threeMonth.name,
     sixMonth.name,
     twelveMonth.name, 
     'supplierfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults', {
                abstract: true,
                url: '/processmonthlyresults',
                template: '<processmonthlyresults></processmonthlyresults>'
            });
    })
.directive('processmonthlyresults', processMonthlyResultsComponent)
.factory('processmonthlyresultsdomain', processMonthlyResultsDomain.factory)
.factory('processmonthlyresultsservice', porcessMonthlyResultsService.factory);
export default processMonthlyResults;