// LINT_TAG 4EBCE831E79080D7BC0A4B4B34D8516F92F89EF39CFF3416EBA3971FF54F2882
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commentsComponent from './comments.component';
import commentsService from './comments.svc';

let RiParamsComments = angular.module('riParametersComments', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.comments', {
                url: '/comments',
                template: '<riparameterscomments></riparameterscomments>'
            });
    })
.directive('riparameterscomments', commentsComponent)
.factory('commentsService', commentsService.factory);

export default RiParamsComments;