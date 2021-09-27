// LINT_TAG 482F9FAAE28381AA8A6C842D40265DB5A63FA3CE5A312238EE21BD9798F78D0E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import dataSegmentFindForm from '../../common/dataSegmentFindForm/dataSegmentFindForm';
import logEventsFormViewComponent from './logEventsFormView.component';
import logEventsFormViewService from './logEventsFormView.svc';

let logEventsFormView = angular.module('logEventsFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', dataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventsformview', {
                "url":      '/logEventsformview',
                "template": '<logEventsformview></logEventsformview>'
            });
    })
    .directive('logEventsformview', logEventsFormViewComponent)
    .factory('logEventsFormViewService', logEventsFormViewService.factory);

export default logEventsFormView;