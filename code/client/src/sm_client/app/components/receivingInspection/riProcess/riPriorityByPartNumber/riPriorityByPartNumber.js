// LINT_TAG 8FC6B50ABD7A2B1D034A4D7D061BAC4CCF373AA10CD3FF2C2EB2393BFF41D916
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPriorityByPartNumberComponent from './riPriorityByPartNumber.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByPartNumberQuery from './riPriorityByPartNumberQuery/riPriorityByPartNumberQuery';
import riPriorityByPartNumberList from './riPriorityByPartNumberList/riPriorityByPartNumberList';
import riPriorityByPartNumberFormView from './riPriorityByPartNumberFormView/riPriorityByPartNumberFormView';
import riPriorityByPartNumberService from './riPriorityByPartNumber.svc';
import riPriorityByPartNumberDomain from './riPriorityByPartNumber.domain';

import 'angular-ui-sortable';

let riPriorityByPartNumber = angular.module('app.riPriorityByPartNumber', [
    'ui.router',
    'ui.bootstrap',
    riPriorityByPartNumberQuery.name,
    riPriorityByPartNumberList.name,
    riPriorityByPartNumberFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypartnumber', {
                abstract: true,
                url: '/riprioritybypartnumber',
                template: '<riprioritybypartnumber></riprioritybypartnumber>'
            });
    })
.directive('riprioritybypartnumber', riPriorityByPartNumberComponent)
.factory('riPriorityByPartNumberDomain', riPriorityByPartNumberDomain.factory)
.factory('riPriorityByPartNumberService', riPriorityByPartNumberService.factory)
export default riPriorityByPartNumber;