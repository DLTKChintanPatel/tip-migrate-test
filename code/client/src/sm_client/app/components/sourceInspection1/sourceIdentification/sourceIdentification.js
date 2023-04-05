'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import sourceIdentificationComponent from './sourceIdentification.component';
import sourceIdentificationService from './sourceIdentification.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let sourceIdentification = angular.module('sourceIdentification', [
	'ui.router','dx','ngSanitize','app.common', 'grid', infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.sourceinspection.sourceidentification', {
                url: '/sourceidentification',
                template: '<sourceidentification></sourceidentification>'
            });
    })
.directive('sourceidentification', sourceIdentificationComponent)
.factory('sourceIdentificationService', sourceIdentificationService.factory);

export default sourceIdentification;