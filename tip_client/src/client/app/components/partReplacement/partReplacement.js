'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partReplacementComponent from './partReplacement.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import PartReplacementService from './partReplacement.svc';
import Grid from '../grid/grid';
// import domain from './partReplacement.domain';

let partReplacementModule = angular.module('partReplacement', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.partreplacement', {
                url: '/partreplacement',
                template: '<partreplacement></partreplacement>'
            });
    })
    .directive('partreplacement', partReplacementComponent)
    .factory('PartReplacementService', PartReplacementService.factory);

export default partReplacementModule;
