// LINT_TAG 6FE611E3E31EAC2B9AC508B58D3307EC3B3536CC835515FB97AFA0BA4CAED001
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
    .directive('logeventsviewevent', logEventsViewEventComponent)
    .factory('logEventsViewEventService', logEventsViewEventService.factory);

export default logEventsViewEvent;
