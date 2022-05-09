// LINT_TAG 2EE3BA643D46DB4204E4E939C87F8C936A91750E87334B54DE86AC731AA978CA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import titleOccupationQueryComponent from './titleOccupationQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
