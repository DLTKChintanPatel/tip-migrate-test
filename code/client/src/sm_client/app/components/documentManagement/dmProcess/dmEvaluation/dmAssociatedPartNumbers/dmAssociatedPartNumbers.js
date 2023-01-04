// LINT_TAG 83135914263B16AB9B0EAFCECA1108683AF4BE63B0F0F0460DD5D9FFC39A9FD7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
