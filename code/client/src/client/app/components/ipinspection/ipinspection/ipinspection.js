'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

import ipinspectionComponent from './ipinspection.component';

let ipinspectionModule = angular.module('ipinspection', [
	'ui.router','dx','ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspection', {
                url: '/ipinspection',
                template: '<ipinspection></ipinspection>'
            });
    })
.directive('ipinspection', ipinspectionComponent);

export default ipinspectionModule;
