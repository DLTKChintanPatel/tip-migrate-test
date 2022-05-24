// LINT_TAG 3CD26B18A8AD77DC1284786319CFE17296B44F005F840F421FFE67D81D494C4D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sfeInstructionsComponent from './sfeInstructions.component';
import sfeInstructionsService from './sfeInstructions.svc';
import zoomZoomImage from '../../common/zoomZoomImage/zoomZoomImage';

let sfeInstructions = angular.module('sfeInstructions', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', zoomZoomImage.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeinstructions', {
                "url":      '/sfeinstructions',
                "template": '<sfeinstructions></sfeinstructions>'
            });
    })
    .directive('sfeinstructions', sfeInstructionsComponent)
    .factory('sfeInstructionsService', sfeInstructionsService.factory);

export default sfeInstructions;