// LINT_TAG 10B90F6A2899911B8D9FF2C4F4DADC8D601DA030092F71732D2148599FB2255C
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