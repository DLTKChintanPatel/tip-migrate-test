// LINT_TAG F1C422A552F41838C8A296DD850D6B6EF27D81ED94965A0CB80C1890E42B81E7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import workShiftQueryComponent from './workShiftQuery.component';
import workShiftQueryService from './workShiftQuery.svc';

let workShiftQuery = angular.module('workShiftQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workshift.workshiftquery', {
                url: '/workshiftquery',
                template: '<workshiftquery></workshiftquery>'
            });
    })
.directive('workshiftquery', workShiftQueryComponent)
.factory('workShiftQueryService', workShiftQueryService.factory);

export default workShiftQuery;