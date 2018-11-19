// LINT_TAG DB4F7AFD7E24950645DA8A12C532C00B0E2D7FE9D6A5607EC71E9577D3854AEB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commentsComponent from './comments.component';
import commentsService from './comments.svc';
import zoomMemoForm from '../../../../common/zoomMemoForm/zoomMemoForm';

let RiParamsComments = angular.module('riParametersComments', [
	'ui.router', 'dx', 'ngSanitize', 'app.common', zoomMemoForm.name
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