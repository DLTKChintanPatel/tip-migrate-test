// LINT_TAG FFE6E44454CBF0B37008B734A01C4EAE4513D8F26B26DECFF58EC2A193BFE5E1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmAssociatedSuppliersComponent from './dmAssociatedSuppliers.component';
import dmAssociatedSuppliersService from './dmAssociatedSuppliers.svc';
// import caCategoryFindFormModule from '../../../../common/caCategoryFindForm/caCategoryFindForm';
import supplierFindFormModule from '../../../../common/supplierFindForm/supplierFindForm';
let dmAssociatedSuppliers = angular.module('dmAssociatedSuppliers', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // caCategoryFindFormModule.name,
    supplierFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmevaluation.dmassociatedsuppliers', {
                "url":      '/dmassociatedsuppliers',
                "template": '<dmassociatedsuppliers></dmassociatedsuppliers>'
            });
    })
    .directive('dmassociatedsuppliers', dmAssociatedSuppliersComponent)
    .factory('dmAssociatedSuppliersService', dmAssociatedSuppliersService.factory);

export default dmAssociatedSuppliers;
