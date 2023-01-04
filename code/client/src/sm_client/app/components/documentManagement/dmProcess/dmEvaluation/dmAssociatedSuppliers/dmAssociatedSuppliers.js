// LINT_TAG 451C99368FC9033DEBB9076C4DF0C87937CF4DF31EEB988F5C1259EF497C3E7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import dmAssociatedSuppliersComponent from './dmAssociatedSuppliers.component';
import dmAssociatedSuppliersService from './dmAssociatedSuppliers.svc';
// import categoryCodeFindFormModule from '../../../../common/categoryCodeFindForm/categoryCodeFindForm';
import supplierFindFormModule from '../../../../common/supplierFindForm/supplierFindForm';
let dmAssociatedSuppliers = angular.module('dmAssociatedSuppliers', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // categoryCodeFindFormModule.name,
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
