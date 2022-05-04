// LINT_TAG DBDB584E88845849F608ADFA3D25A5EB65FB50CBFBFAC2671C83207B1B5455E2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import countryCodeListComponent from './countryCodeList.component';
import countryCodeListService from './countryCodeList.svc';

let countryCodeList = angular.module('countryCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.countrycode.countrycodelist', {
                url: '/countrycodelist',
                template: '<countrycodelist></countrycodelist>'
            });
    })
.directive('countrycodelist', countryCodeListComponent)
.factory('countryCodeListService', countryCodeListService.factory);

export default countryCodeList;