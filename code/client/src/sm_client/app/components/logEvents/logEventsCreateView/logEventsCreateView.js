// LINT_TAG 641DB2F6E196A52602C39E280C39C7A22005B3E2540D5A5489A03DA739467787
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