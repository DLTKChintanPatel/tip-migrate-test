// LINT_TAG F35AE9ED9798A7AB7DFA36F860E978D54AF6733C76DCA418D483504BA8B3829D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import taskCodeFormViewComponent from './taskCodeFormView.component';
import taskCodeFormViewService from './taskCodeFormView.svc';

let taskCodeFormView = angular.module('taskCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.taskcode.taskcodeformview', {
                url: '/taskcodeformview',
                template: '<taskcodeformview></taskcodeformview>'
            });
    })
.directive('taskcodeformview', taskCodeFormViewComponent)
.factory('taskCodeFormViewService', taskCodeFormViewService.factory);

export default taskCodeFormView;