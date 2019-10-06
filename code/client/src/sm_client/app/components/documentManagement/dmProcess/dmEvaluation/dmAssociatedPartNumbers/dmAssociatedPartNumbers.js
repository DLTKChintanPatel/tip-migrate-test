// LINT_TAG E92B2E19685A8538CC55B5DA5C3FDB9C9C1D4E3332CDB6CF6196B2A5F6078DDA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmAssociatedPartNumbersComponent from './dmAssociatedPartNumbers.component';
import dmAssociatedPartNumbersService from './dmAssociatedPartNumbers.svc';
// import causeCodeFindFormModule from '../../../../common/causeCodeFindForm/causeCodeFindForm';
import partNumberFindFormModule from '../../../../common/partNumberFindForm/partNumberFindForm';

let dmAssociatedPartNumbers = angular.module('dmAssociatedPartNumbers', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // causeCodeFindFormModule.name,
    partNumberFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmevaluation.dmassociatedpartnumbers', {
                "url":      '/dmassociatedpartnumbers',
                "template": '<dmassociatedpartnumbers></dmassociatedpartnumbers>'
            });
    })
    .directive('dmassociatedpartnumbers', dmAssociatedPartNumbersComponent)
    .factory('dmAssociatedPartNumbersService', dmAssociatedPartNumbersService.factory);

export default dmAssociatedPartNumbers;
