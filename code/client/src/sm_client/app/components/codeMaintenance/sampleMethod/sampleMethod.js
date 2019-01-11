// LINT_TAG DFF5E2D4BF23BCF0CAD88D1D350002A38EE509D9346E07473560836012B70074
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
