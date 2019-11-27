// LINT_TAG 76BA1D640AB1C4A2B177DD9A85BBBB7BBC87C98AD2CFC8C48F859F7EC22B5CEF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import outToSupplierComponent from './outToSupplier.component';
import outToSupplierService from './outToSupplier.svc';
import supplierFindForm from '../../../../../common/supplierFindForm/supplierFindForm';
import poNumberFindForm from '../../../../../common/poNumberFindForm/poNumberFindForm';
import infoDrilldownForm from '../../../../../common/infoDrilldownForm/infoDrilldownForm';

let outToSupplier = angular.module('outtosupplier', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    supplierFindForm.name,
    poNumberFindForm.name,
    'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtcheckouttransaction.outtosupplier', {
                "url":      '/outtosupplier',
                "template": '<outtosupplier></outtosupplier>'
            });
    })
    .directive('outtosupplier', outToSupplierComponent)
    .factory('gtOutToSupplierService', outToSupplierService.factory);

export default outToSupplier;
