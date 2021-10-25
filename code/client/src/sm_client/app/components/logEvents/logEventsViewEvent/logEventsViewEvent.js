// LINT_TAG C01535804110210E7BB618AC578A7F7C4484CB6963E93BA1043AD1BA702F7AB4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import dataSegmentFindForm from '../../common/dataSegmentFindForm/dataSegmentFindForm';
import partNumberFindForm from  '../../common/partNumberFindForm/partNumberFindForm';
import logEventsViewEventComponent from './logEventsViewEvent.component';
import logEventsViewEventService from './logEventsViewEvent.svc';

let logEventsViewEvent = angular.module('logEventsViewEvent', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', dataSegmentFindForm.name, partNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventsviewevent', {
                "url":      '/logeventsviewevent',
                "template": '<logeventsviewevent></logeventsviewevent>'
            });
    })
    .directive('logEventsviewevent', logEventsViewEventComponent)
    .factory('logEventsViewEventService', logEventsViewEventService.factory);

export default logEventsViewEvent;