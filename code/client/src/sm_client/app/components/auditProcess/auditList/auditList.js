'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
// import GridController from '../../grid/grid.controller';
import auditListComponent from './auditList.component';
import auditListService from './auditList.svc';

let auditListModule = angular.module('auditList', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.auditlist', {
                url: '/auditlist',
                params: { data: null },
                template: '<auditlist></auditlist>'
            });
    })
.directive('auditlist', auditListComponent)
.factory('auditListService', auditListService.factory);

export default auditListModule;
