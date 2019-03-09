// LINT_TAG CB64F9CCA519D158B8E334B508B253418784802C465511D31DEBAC230C6C86DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';;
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