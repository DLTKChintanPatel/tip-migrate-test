// LINT_TAG 44C6E0BC9E3219CE4D0BD46DA7E7B673C033496362DF4F20FAA20003E6E9F26F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import planningTypeListComponent from './planningTypeList.component';
import planningTypeListService from './planningTypeList.svc';

let planningTypeList = angular.module('planningTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.planningtype.planningtypelist', {
                url: '/planningtypelist',
                template: '<planningtypelist></planningtypelist>'
            });
    })
.directive('planningtypelist', planningTypeListComponent)
.factory('planningTypeListService', planningTypeListService.factory);

export default planningTypeList;
