// LINT_TAG 1262F1B93681F50A37783D8D45BBB10F7CA51AE1A04F5874D6DC553B16784ED2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import titleOccupationQueryComponent from './titleOccupationQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import titleOccupationQueryService from './titleOccupationQuery.svc'

let titleOccupationQuery = angular.module('titleoccupationquery', [
    'ui.router','dx','ngSanitize','ui.sortable'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.titleoccupation.titleoccupationquery', {
            url: '/titleoccupationquery',
            template: '<titleoccupationquery></titleoccupationquery>'
        });
})
.directive('titleoccupationquery', titleOccupationQueryComponent)
.factory('titleOccupationQueryService', titleOccupationQueryService.factory);

export default titleOccupationQuery;
