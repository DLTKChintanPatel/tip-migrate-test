// LINT_TAG 1F3F8E4C68C83783953B93459929F59C64023A737F87614CC6B778054AE57719
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riMasterRelationSamplingComponent from './riMasterRelationSampling.component';
import riMasterRelationSamplingService from './riMasterRelationSampling.svc';

let riMasterRelationSampling = angular.module('riMasterRelationSampling', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation.rimasterrelationsampling', {
                url: '/rimasterrelationsampling',
                template: '<rimasterrelationsampling></rimasterrelationsampling>',
            });
    })
.directive('rimasterrelationsampling', riMasterRelationSamplingComponent)
.factory('riMasterRelationSamplingService', riMasterRelationSamplingService.factory);

export default riMasterRelationSampling;