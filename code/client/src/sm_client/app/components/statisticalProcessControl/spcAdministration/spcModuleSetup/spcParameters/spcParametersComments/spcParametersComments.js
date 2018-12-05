// LINT_TAG 6C61D391979055745A3B9EFAABC0911C5ABC195E5D54FECE3920CD5A17811D4D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcParametersCommentsComponent from './spcParametersComments.component';
import spcParametersCommentsService from './spcParametersComments.svc';

let spcParametersComments = angular.module('app.statisticalprocesscontrol.spcparameters.spcparameterscomments', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcparameters.spcparameterscomments', {
                url: '/spcparameterscomments',
                template: '<spcparameterscomments></spcparameterscomments>'
            });
    })
.directive('spcparameterscomments', spcParametersCommentsComponent)
.factory('spcParametersCommentsService', spcParametersCommentsService.factory);

export default spcParametersComments;
