'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smSupplierRecoveryComponent from './smSupplierRecovery.component';
import smSupplierRecoveryService from './smSupplierRecovery.svc';

let smSupplierRecovery = angular.module('smSupplierRecovery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smsupplierrecovery', {
                url: '/smsupplierrecovery',
                template: '<smsupplierrecovery></smsupplierrecovery>'
            });
    })
.directive('smsupplierrecovery', smSupplierRecoveryComponent)
.factory('smSupplierRecoveryService', smSupplierRecoveryService.factory);

export default smSupplierRecovery;