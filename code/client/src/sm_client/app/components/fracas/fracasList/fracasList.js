// LINT_TAG C09AFCC0B678009BD7F103866A975D483F92378E071F6D381831399A9BBE4CAE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let fracasList = angular.module('fracaslist', [
	'ui.router','dx','ngSanitize','app.common', 'grid', queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fracas.fracaslist', {
                url: '/fracaslist',
                template: '<fracaslist></fracaslist>'
            });
    })
.directive('fracaslist', fracasListComponent)
.factory('fracasListService', fracasListService.factory);

export default fracasList;