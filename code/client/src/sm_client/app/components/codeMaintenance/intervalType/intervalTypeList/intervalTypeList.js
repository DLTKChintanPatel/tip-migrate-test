// LINT_TAG EC66C609965BDE09B56940887FF66495978D9BBA06E603B869BBA2D21AC69BED
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import intervalTypeListComponent from './intervalTypeList.component';
import intervalTypeListService from './intervalTypeList.svc';

let intervalTypeList = angular.module('intervalTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.intervaltype.intervaltypelist', {
                url: '/intervaltypelist',
                template: '<intervaltypelist></intervaltypelist>'
            });
    })
.directive('intervaltypelist', intervalTypeListComponent)
.factory('intervalTypeListService', intervalTypeListService.factory);

export default intervalTypeList;
