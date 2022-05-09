// LINT_TAG CB8B5A6C8000A36B43980A4F5594E54FC7E34C379B788749199652F3B2AB50CE
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import sampleMethodToSampleSizeQueryComponent from './sampleMethodToSampleSizeQuery.component';
import sampleMethodToSampleSizeQueryService from './sampleMethodToSampleSizeQuery.svc';

let SampleMethodToSampleSizeQuery = angular.module( 'sampleMethodToSampleSizeQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
        .state('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizequery', {
            url: '/samplemethodtosamplesizequery',
            template: '<samplemethodtosamplesizequery></samplemethodtosamplesizequery>',
            params: {
                accessType : null, 
            },
        });
    } )
    .directive('samplemethodtosamplesizequery', sampleMethodToSampleSizeQueryComponent)
    .factory('sampleMethodToSampleSizeQueryService', sampleMethodToSampleSizeQueryService.factory);

export default SampleMethodToSampleSizeQuery;
