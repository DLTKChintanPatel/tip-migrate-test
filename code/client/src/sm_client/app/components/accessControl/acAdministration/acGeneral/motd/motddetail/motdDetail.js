// LINT_TAG 8EF05541E1EC8C6D36A33A158330463D6188F92CDDF1061D16FEE5E018A762AB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import motdDetailComponent from './motdDetail.component';
import motdDetailService from './motdDetail.svc';
import motdPopUp from '../motdPopUp/motdPopUp';

let motdDetail = angular.module('motdDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid', motdPopUp.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.motd.motddetail', {
                "url":      '/motddetail',
                "template": '<motddetail></motddetail>'
            });
    })
.directive('motddetail', motdDetailComponent)
.factory('motdDetailService', motdDetailService.factory);

export default motdDetail;