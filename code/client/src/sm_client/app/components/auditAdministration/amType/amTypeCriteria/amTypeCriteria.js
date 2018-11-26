// LINT_TAG 2751D92C1897FAFE5DE3D9FE913C49746C41CE3F15220AA061041F10C9330B29
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeCriteriaComponent from './amTypeCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let amTypeCriteriaModule = angular.module('app.amtype.amtypecriteria', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypecriteria', {
                url: '/amtypecriteria',
                template: '<amtypecriteria></amtypecriteria>'
            });
    })
.directive('amtypecriteria', amTypeCriteriaComponent);

export default amTypeCriteriaModule;
