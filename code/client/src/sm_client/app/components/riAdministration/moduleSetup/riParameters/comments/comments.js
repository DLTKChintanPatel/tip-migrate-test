// LINT_TAG 10FFFE0AD46A1E246698F5769849B467DED2BBDD8D039CD8C132964A24DAD9AA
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