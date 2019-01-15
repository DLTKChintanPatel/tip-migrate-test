// LINT_TAG FAD0250F6387EE0FC78F92DF1C767B6445C5FB0F0CBD09B9AD7763BA035A8A0A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmAssociatedPartNumbersComponent from './dmAssociatedPartNumbers.component';
import dmAssociatedPartNumbersService from './dmAssociatedPartNumbers.svc';
import causeCodeFindFormModule from '../../../../common/causeCodeFindForm/causeCodeFindForm';
import partNumberFindFormModule from '../../../../common/partNumberFindForm/partNumberFindForm';

let dmAssociatedPartNumbers = angular.module('dmAssociatedPartNumbers', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        causeCodeFindFormModule.name,partNumberFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmevaluation.dmassociatedpartnumbers', {
                url: '/dmassociatedpartnumbers',
                template: '<dmassociatedpartnumbers></dmassociatedpartnumbers>'
            });
    })
    .directive('dmassociatedpartnumbers', dmAssociatedPartNumbersComponent)
    .factory('dmAssociatedPartNumbersService', dmAssociatedPartNumbersService.factory);

export default dmAssociatedPartNumbers;
