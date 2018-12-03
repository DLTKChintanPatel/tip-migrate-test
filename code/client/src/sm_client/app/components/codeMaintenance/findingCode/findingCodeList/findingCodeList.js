// LINT_TAG C863126EADD53C29267F09AA0113E6661A555466361C3DC6899A0059B565F0EA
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
            .state('app.codemaintenance.findingcode.findingcodelist', {
                url: '/findingcodelist',
                template: '<findingcodelist></findingcodelist>'
            });
    })
.directive('findingcodelist', findingCodeListComponent)
.factory('findingCodeListService', findingCodeListService.factory);

export default findingCodeList;
