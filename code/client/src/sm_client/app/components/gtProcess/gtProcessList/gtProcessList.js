// LINT_TAG CBB6C7AD02D534D27823098B5C717D3DDA87B36814ECF4B39100615158CF9783
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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