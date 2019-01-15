// LINT_TAG D4685677C514E7755025C9EAB1788CEA031D13067A416BAD6F92E973D958EBB9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caCategoryQueryComponent from './caCategoryQuery.component';
import caCategoryQueryService from './caCategoryQuery.svc';

let caCategoryQuery = angular.module('caCategoryQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cacategory.cacategoryquery', {
                url: '/cacategoryquery',
                template: '<cacategoryquery></cacategoryquery>'
            });
    })
.directive('cacategoryquery', caCategoryQueryComponent)
.factory('caCategoryQueryService', caCategoryQueryService.factory);

export default caCategoryQuery;