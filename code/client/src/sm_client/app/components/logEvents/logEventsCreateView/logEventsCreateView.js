// LINT_TAG 89CCBB87746D6944EE49D594C1C843B3826B9831A5D2771EAEDD6D5D07A9C176
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import dataSegmentFindForm from '../../common/dataSegmentFindForm/dataSegmentFindForm';
import logEventsCreateViewComponent from './logEventsCreateView.component';
import logEventsCreateViewService from './logEventsCreateView.svc';

let logEventsCreateView = angular.module('logEventsCreateView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', dataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventscreateview', {
                "url":      '/logeventscreateview',
                "template": '<logeventscreateview></logeventscreateview>'
            });
    })
    .directive('logEventscreateview', logEventsCreateViewComponent)
    .factory('logEventsCreateViewService', logEventsCreateViewService.factory);

export default logEventsCreateView;