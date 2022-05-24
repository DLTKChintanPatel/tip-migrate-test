// LINT_TAG 9F6F0273632053CBED111A612AC9DBE35DDFBBD5FAA6132980186E61FD8BEC7A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sampleMethodToSampleSizeComponent from './sampleMethodToSampleSize.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sampleMethodToSampleSizeQuery from './sampleMethodToSampleSizeQuery/sampleMethodToSampleSizeQuery';
import sampleMethodToSampleSizeList from './sampleMethodToSampleSizeList/sampleMethodToSampleSizeList';
import sampleMethodToSampleSizeFormView from './sampleMethodToSampleSizeFormView/sampleMethodToSampleSizeFormView';
import sampleMethodToSampleSizeService from './sampleMethodToSampleSize.svc';
import sampleMethodToSampleSizeDomain from './sampleMethodToSampleSize.domain';

import 'angular-ui-sortable';
let sampleMethodToSampleSize = angular.module('sampleMethodToSampleSize', [
        'ui.router',
        'ui.bootstrap',
        sampleMethodToSampleSizeQuery.name,
        sampleMethodToSampleSizeList.name,
        sampleMethodToSampleSizeFormView.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.samplemethodtosamplesize', {
                abstract: true,
                url: '/samplemethodtosamplesize',
                template: '<samplemethodtosamplesize></samplemethodtosamplesize>'
            });
    })
    .directive('samplemethodtosamplesize', sampleMethodToSampleSizeComponent)
    .factory('sampleMethodToSampleSizeDomain', sampleMethodToSampleSizeDomain.factory)
    .factory('sampleMethodToSampleSizeService', sampleMethodToSampleSizeService.factory)
export default sampleMethodToSampleSize;
