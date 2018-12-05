// LINT_TAG FCF1EEF580564B12023DC912339B5AFECCA34FACCB6A4A5AC4E8EFC4032A900B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcParametersCommentsComponent from './spcParametersComments.component';
import spcParametersCommentsService from './spcParametersComments.svc';

let spcParametersComments = angular.module('spcParametersComments', [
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
