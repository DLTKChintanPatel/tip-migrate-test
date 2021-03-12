// LINT_TAG 83DC6B2751B483494AE80F543EE58252520C8A05241CE1112BE70593FADCFD4
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import fmeProcessingService from './fmeProcessing.svc';
import fmeProcessingComponent from './fmeProcessing.component';

let fmeProcessing = angular.module('fmeProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality.fmeprocessing', {
                "url":      '/fmeprocessing',
                "template": '<fmeprocessing></fmeprocessing>'
            });
    })
    .directive('fmeprocessing', fmeProcessingComponent)
    .factory('fmeProcessingService', fmeProcessingService.factory);

export default fmeProcessing;