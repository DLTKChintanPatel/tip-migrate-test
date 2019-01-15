// LINT_TAG C0A61EE9E8F5EA1B196562EB002D575CCE8FD95DA2AB7DAF10379AB302AC42E8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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