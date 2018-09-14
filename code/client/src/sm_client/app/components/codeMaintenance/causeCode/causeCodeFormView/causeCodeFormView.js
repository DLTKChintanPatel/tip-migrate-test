// LINT_TAG AEFB728A4019A26A1561C14AD7262E190355FE0264CFBCF584E7D7F3189BFD33
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import causeCodeFormViewComponent from './causeCodeFormView.component';
import causeCodeFormViewService from './causeCodeFormView.svc';

let causeCodeFormView = angular.module('causeCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.causecode.causecodeformview', {
                url: '/causecodeformview',
                template: '<causecodeformview></causecodeformview>'
            });
    })
.directive('causecodeformview', causeCodeFormViewComponent)
.factory('causeCodeFormViewService', causeCodeFormViewService.factory);

export default causeCodeFormView;