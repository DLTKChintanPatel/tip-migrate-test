'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sfeInstructionsComponent from './sfeInstructions.component';
import sfeInstructionsService from './sfeInstructions.svc';
import zoomImage from '../../common/zoomImage/zoomImage'

let sfeInstructions = angular.module('sfeInstructions', [
	'ui.router','dx','ngSanitize','app.common', zoomImage.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeinstructions', {
                url: '/sfeinstructions',
                template: '<sfeinstructions></sfeinstructions>'
            });
    })
.directive('sfeinstructions', sfeInstructionsComponent)
.factory('sfeInstructionsService', sfeInstructionsService.factory);

export default sfeInstructions;