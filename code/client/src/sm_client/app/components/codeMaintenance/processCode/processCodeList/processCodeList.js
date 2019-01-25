// LINT_TAG AA8464B08706ECA71593BB4DE5C1FE17AB2B49E57301A02B0A33272DCF9F5787
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import processCodeListComponent from './processCodeList.component';
import processCodeListService from './processCodeList.svc';

let processCodeList = angular.module('processCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.processcode.processcodelist', {
                url: '/processcodelist',
                template: '<processcodelist></processcodelist>'
            });
    })
.directive('processcodelist', processCodeListComponent)
.factory('processCodeListService', processCodeListService.factory);

export default processCodeList;