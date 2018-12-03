// LINT_TAG C476CBCC143DD5BD2775FDB64A70B1F35F611B9F5FFAD3795C532770B06E1C10
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import findingCodeListComponent from './findingCodeList.component';
import findingCodeListService from './findingCodeList.svc';

let findingCodeList = angular.module('findingCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.findingcode.findingcodelist', {
                url: '/findingcodelist',
                template: '<findingcodelist></findingcodelist>'
            });
    })
.directive('findingcodelist', findingCodeListComponent)
.factory('findingCodeListService', findingCodeListService.factory);

export default findingCodeList;