// LINT_TAG 14D7814C9DBDCB88ADF276A862422E2BF6F78017C07655F51E1954030C081761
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