// LINT_TAG BCBF88B8C52F66E3D1175AC26ACEB651B48FFB4F09513C1125ED31A410C0738E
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
