// LINT_TAG DE7E116F5FEA659314A934AD6D2F6ACF5A366B37B32443D03CAAD652BAEDFD2A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import snParamsCommentsComponent from './snParamsComments.component';
import snParamsCommentsService from './snParamsComments.svc';

let snParamsComments = angular.module('snParamsComments', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamscomments', {
                url: '/snparamscomments',
                template: '<snparamscomments></snparamscomments>',
            });
    })
.directive('snparamscomments', snParamsCommentsComponent)
.factory('snParamsCommentsService', snParamsCommentsService.factory);

export default snParamsComments;