// LINT_TAG DE5F61485C8558EE6BE1F35CF4BB70888AE8061E3C9CCFBB409076936372A0FD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import keywordListComponent from './keywordList.component';
import keywordListService from './keywordList.svc';

let keywordList = angular.module('keywordList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.keyword.keywordlist', {
                url: '/keywordlist',
                template: '<keywordlist></keywordlist>'
            });
    })
.directive('keywordlist', keywordListComponent)
.factory('keywordListService', keywordListService.factory);

export default keywordList;