// LINT_TAG DC565C699DB91EB9C3A2FE71C635E3D22B22A45F27491B35D499518B072301F9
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