'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import tmSetupCommentsComponent from './tmSetupComments.component';
import tmSetupCommentsService from './tmSetupComments.svc';

let tmSetupComments = angular.module('tmSetupComments', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmsetup.tmsetupcomments', {
                url: '/tmsetupcomments',
                template: '<tmsetupcomments></tmsetupcomments>'
            });
    })
.directive('tmsetupcomments', tmSetupCommentsComponent)
.factory('tmSetupCommentsService', tmSetupCommentsService.factory);

export default tmSetupComments;