// LINT_TAG 2A6B56DF47E5475A122447B064A57F79498907E12BC83966CD270833A5871B48
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commentsComponent from './comments.component';
import commentsService from './comments.svc';

let RiParamsComments = angular.module('riParametersComments', [
	'ui.router', 'dx', 'ngSanitize', 'app.common'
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