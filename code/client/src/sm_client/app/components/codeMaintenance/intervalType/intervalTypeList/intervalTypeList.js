// LINT_TAG 921EFE0A8EA2D832944ABA7D225F8147935ADA06D5112F136AA6F3182FAC4154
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
