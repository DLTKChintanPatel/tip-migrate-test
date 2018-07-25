'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import woOpStepRelComponent from './woOpStepRel.component';
import woOpStepRelService from './woOpStepRel.svc';

let woOpStepRel = angular.module('woOpStepRel', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.woopsteprel', {
                url: '/woopsteprel',
                template: '<woopsteprel></woopsteprel>'
            });
    })
.directive('woopsteprel', woOpStepRelComponent)
.factory('woOpStepRelService', woOpStepRelService.factory);

export default woOpStepRel;