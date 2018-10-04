// LINT_TAG ADB4087FBE4D3CE636C500A29F45A52DC9A6E7DB1A2C156E71DC9DD6B26338D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import titleOccupationDetailsComponent from './titleOccupationDetails.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import titleOccupationDetailsService from './titleOccupationDetails.svc'

let titleOccupationDetails = angular.module('titleoccupationdetails', [
    'ui.router','dx','ngSanitize','ui.sortable'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.titleoccupation.titleoccupationdetails', {
            url: '/titleoccupationdetails',
            template: '<titleoccupationdetails></titleoccupationdetails>'
        });
})
.directive('titleoccupationdetails', titleOccupationDetailsComponent)
.factory('titleOccupationDetailsService', titleOccupationDetailsService.factory);

export default titleOccupationDetails;
