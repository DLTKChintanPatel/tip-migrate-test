// LINT_TAG 474AF61AFB972C882F7EDC1493C08D74AEE319C24845D6843AC41B675B5B30CA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmTrainingMethodComponent from './tmTrainingMethod.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmTrainingMethodService from './tmTrainingMethod.svc';
import tmTrainingMethodQuery from './tmTrainingMethodQuery/tmTrainingMethodQuery';
import tmTrainingMethodList from './tmTrainingMethodList/tmTrainingMethodList';
import tmTrainingMethodFormView from './tmTrainingMethodFormView/tmTrainingMethodFormView';
import tmTrainingMethodDomain from './tmTrainingMethod.domain';

import 'angular-ui-sortable';

let tmTrainingMethod = angular.module('tmtrainingmethod', [
    'ui.router',
    'ui.bootstrap',
    tmTrainingMethodQuery.name,
    tmTrainingMethodList.name,
    tmTrainingMethodFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmtrainingmethod', {
                abstract: false,
                url: '/tmtrainingmethod',
                params: {
                    accessType: null,
                },
                template: '<tmtrainingmethod></tmtrainingmethod>'
            });
    })
.directive('tmtrainingmethod', tmTrainingMethodComponent)
.factory('tmtrainingmethoddomain', tmTrainingMethodDomain.factory)
.factory('tmtrainingmethodservice', tmTrainingMethodService.factory)
export default tmTrainingMethod;