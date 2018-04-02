'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncClosureComponent from './ncClosure.component';
import ncClosureService from './ncClosure.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';

let ncClosure = angular.module('ncclosure', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncclosure', {
                url: '/ncclosure',
                template: '<ncclosure></ncclosure>'
            });
    })
.directive('ncclosure', ncClosureComponent)
.factory('ncClosureService', ncClosureService.factory);

export default ncClosure;