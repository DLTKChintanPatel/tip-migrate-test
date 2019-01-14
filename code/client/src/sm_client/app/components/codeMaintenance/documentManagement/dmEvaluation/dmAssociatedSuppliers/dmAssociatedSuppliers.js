// LINT_TAG 7678803BFF4C3E821B33073B8BB9DABC0BEEACDA09EF1C5B60746DC6557B8400
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmAssociatedSuppliersComponent from './dmAssociatedSuppliers.component';
import dmAssociatedSuppliersService from './dmAssociatedSuppliers.svc';
import caCategoryFindFormModule from '../../../../common/caCategoryFindForm/caCategoryFindForm';
import supplierFindFormModule from '../../../../common/supplierFindForm/supplierFindForm';
let dmAssociatedSuppliers = angular.module('dmAssociatedSuppliers', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        caCategoryFindFormModule.name,supplierFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmevaluation.dmassociatedsuppliers', {
                url: '/dmassociatedsuppliers',
                template: '<dmassociatedsuppliers></dmassociatedsuppliers>'
            });
    })
    .directive('dmassociatedsuppliers', dmAssociatedSuppliersComponent)
    .factory('dmAssociatedSuppliersService', dmAssociatedSuppliersService.factory);

export default dmAssociatedSuppliers;
