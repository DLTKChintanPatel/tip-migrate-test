'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ipinspectiondetailComponent from './ipinspectiondetail.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ipinspectiondetailModule = angular.module('ipinspectiondetail', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspectiondetail', {
//                url: '/ipinspectiondetail',
                url: '/ipinspectiondetail/:serialnum/:steporder/:substeporder',
                template: '<ipinspectiondetail></ipinspectiondetail>'
            });
    })
.directive('ipinspectiondetail', ipinspectiondetailComponent);

export default ipinspectiondetailModule;
