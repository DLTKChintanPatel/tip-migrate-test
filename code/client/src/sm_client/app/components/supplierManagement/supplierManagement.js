'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import supplierManagementComponent from './supplierManagement.component';
import supplierManagementDomain from './supplierManagement.domain';
import supplierRecovery from './supplierRecovery/supplierRecovery';
import bidCalculator from './bidCalculator/bidCalculator';
import letterDistribution from './letterDistribution/letterDistribution';
import supplierCommAdmin from './supplierCommAdmin/supplierCommAdmin';
import purchasingDetail from './purchasingDetail/purchasingDetail';
import viewMonthlyResults from './viewMonthlyResults/viewMonthlyResults';

let supplierManagement = angular.module('app.suppliermanagement', [
    'ui.router',
    'ui.bootstrap',
    supplierRecovery.name,
    bidCalculator.name,
    letterDistribution.name,
    supplierCommAdmin.name,
    purchasingDetail.name,
    viewMonthlyResults.name

])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement', {
                abstract: true,
                url: '/suppliermanagement',
                template: '<suppliermanagement></suppliermanagement>'
            });
    })
.directive('suppliermanagement', supplierManagementComponent)
.factory('suppliermanagementdomain', supplierManagementDomain.factory);
export default supplierManagement;
