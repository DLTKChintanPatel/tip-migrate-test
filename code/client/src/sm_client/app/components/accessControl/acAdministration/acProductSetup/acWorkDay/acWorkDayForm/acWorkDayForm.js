// LINT_TAG 48C488067EBA76A4038BFB0574C74F79E69E63191FB0DA6B8D72D32130BED5EC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import acWorkDayFormComponent from './acWorkDayForm.component';
import acWorkDayFormService from './acWorkDayForm.svc';

let acWorkDayForm = angular.module('acworkdayform', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.acworkday.acworkdayform', {
                url: '/acworkdayform',
                template: '<acworkdayform></acworkdayform>'
            });
    })
.directive('acworkdayform', acWorkDayFormComponent)
.factory('acWorkDayFormService', acWorkDayFormService.factory);

export default acWorkDayForm;