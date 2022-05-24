// LINT_TAG 440E0CCA390F9D82203EF79ACD86E0F847E81A5C2AB4A3BEC18ABF57D0A32372
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import gtProcessListComponent from './gtProcessList.component';
import gtProcessListService from './gtProcessList.svc';
import queryBuilder from "../../common/queryBuilder/queryBuilder";

let gtProcessList = angular.module('gtprocesslist', [
	'ui.router','dx','ngSanitize','app.common', 'grid', queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesslist', {
                url: '/gtprocesslist',
                template: '<gtprocesslist></gtprocesslist>'
            });
    })
.directive('gtprocesslist', gtProcessListComponent)
.factory('gtProcessListService', gtProcessListService.factory);

export default gtProcessList;