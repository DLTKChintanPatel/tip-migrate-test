// LINT_TAG 54E29FC0BDD89197ACE0774DB747AD6585E6F4E44B7CF35C85295850B2CA0B26
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commentsComponent from './comments.component';

let Comments = angular.module('imsetupComments', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.imsetup.comments', {
                url: '/comments',
                template: '<imsetupcomments></imsetupcomments>'
            });
    })
.directive('imsetupcomments', commentsComponent);

export default Comments;