// LINT_TAG 3A3381061FFE9C1760C26EC45D47FDE4F6C5E764C1E305E408CC3804E8E9F13A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import titleOccupationDetailsComponent from './titleOccupationDetails.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
