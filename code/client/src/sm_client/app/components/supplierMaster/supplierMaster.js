'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import supplierMasterComponent from './supplierMaster.component';
import supplierMasterDomain from './supplierMaster.domain';
import supplierQuery from './supplierQuery/supplierQuery';
import supplierRecovery from './supplierRecovery/supplierRecovery';

let supplierMaster = angular.module('app.suppliermaster', [
    'ui.router',
    'ui.bootstrap',
    supplierQuery.name,
    supplierRecovery.name

])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster', {
                abstract: true,
                url: '/suppliermaster',
                template: '<suppliermaster></suppliermaster>'
            });
    })
.directive('suppliermaster', supplierMasterComponent)
.factory('suppliermasterdomain', supplierMasterDomain.factory);
export default supplierMaster;
