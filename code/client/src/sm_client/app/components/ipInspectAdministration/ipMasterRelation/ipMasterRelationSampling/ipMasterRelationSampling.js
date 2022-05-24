// LINT_TAG 1F3F8E4C68C83783953B93459929F59C64023A737F87614CC6B778054AE57719
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipMasterRelationSamplingComponent from './ipMasterRelationSampling.component';
import ipMasterRelationSamplingService from './ipMasterRelationSampling.svc';

let ipMasterRelationSampling = angular.module('ipMasterRelationSampling', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipmasterrelation.ipmasterrelationsampling', {
                url: '/ipmasterrelationsampling',
                template: '<ipmasterrelationsampling></ipmasterrelationsampling>',
            });
    })
.directive('ipmasterrelationsampling', ipMasterRelationSamplingComponent)
.factory('ipMasterRelationSamplingService', ipMasterRelationSamplingService.factory);

export default ipMasterRelationSampling;