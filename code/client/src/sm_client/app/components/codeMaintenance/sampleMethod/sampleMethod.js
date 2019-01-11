// LINT_TAG B9AE8501AACD8869FB60517C5278714266BDBF85B9AB6B3942F96524C3CF8D3F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sampleMethodComponent from './sampleMethod.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sampleMethodList from './sampleMethodList/sampleMethodList';
import sampleMethodFormView from './sampleMethodFormView/sampleMethodFormView';
import sampleMethodService from './sampleMethod.svc';
import sampleMethodDomain from './sampleMethod.domain';

import 'angular-ui-sortable';
let sampleMethod = angular.module('sampleMethod', [
        'ui.router',
        'ui.bootstrap',
        sampleMethodList.name,
        sampleMethodFormView.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.samplemethod', {
                abstract: true,
                url: '/samplemethod',
                template: '<samplemethod></samplemethod>'
            });
    })
    .directive('samplemethod', sampleMethodComponent)
    .factory('sampleMethodDomain', sampleMethodDomain.factory)
    .factory('sampleMethodService', sampleMethodService.factory)
export default sampleMethod;
