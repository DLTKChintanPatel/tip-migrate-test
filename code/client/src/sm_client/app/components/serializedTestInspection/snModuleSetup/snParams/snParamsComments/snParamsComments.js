// LINT_TAG D5366164691385DF997F9EBF1037EB2092CA86950D5E64E179C6670A465D7225
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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