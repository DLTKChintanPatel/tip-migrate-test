// LINT_TAG 39BADF99D4159D828DFE04968E0A57CEB428350A5D6EBAFC055C4C277C03B405
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmEvaluationComponent from './dmEvaluation.component';
import dmEvaluationService from './dmEvaluation.svc';
// import dmAssociatedChildDocument from './dmAssociatedChildDocument/dmAssociatedChildDocument';
// import dmAssociatedCustomers from './dmAssociatedCustomers/dmAssociatedCustomers';
// import dmAssociatedPartNumbers from './dmAssociatedPartNumbers/dmAssociatedPartNumbers';
// import dmAssociatedSuppliers from './dmAssociatedSuppliers/dmAssociatedSuppliers';
// import dmParentDocument from './dmParentDocument/dmParentDocument';
// import dmSecondaryDocument from './dmSecondaryDocument/dmSecondaryDocument';

let dmEvaluation = angular.module('dmevaluation', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        // dmAssociatedChildDocument.name,
        // dmAssociatedCustomers.name,
        // dmAssociatedPartNumbers.name,
        // dmAssociatedSuppliers.name,
        // dmParentDocument.name,
        // dmSecondaryDocument.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmevaluation', {
                abstract: true,
                url: '/dmevaluation',
                template: '<dmevaluation></dmevaluation>'
            });
    })
    .directive('dmevaluation', dmEvaluationComponent)
    .factory('dmEvaluationService', dmEvaluationService.factory);

export default dmEvaluation;