// LINT_TAG 775821F9DC7F8785D25B5C2D85C931C184EAF10278C6E08F5974C87C5F11FE14
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncListService from './ncList.svc';
import ncListComponent from './ncList.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import copyMultiNcForm from '../../common/copyMultiNcForm/copyMultiNcForm';
import queryBuilder from './../../common/queryBuilder/queryBuilder';

let ncList = angular.module('ncList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'infodrilldownform', 'copymultincform', queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nclist', {
                url: '/nclist',
                template: '<nclist></nclist>',
                params: {data: null}
            });
    })
.directive('nclist', ncListComponent)
.factory('ncListService', ['$compile', ncListService.factory]);

export default ncList;
