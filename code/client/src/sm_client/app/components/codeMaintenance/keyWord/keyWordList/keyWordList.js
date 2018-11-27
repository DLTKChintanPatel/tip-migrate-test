// LINT_TAG 8322ADEDEA14A90515FFBEFC2CEE7496C28A3FF359D9DCC33927B26E1E60EC84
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