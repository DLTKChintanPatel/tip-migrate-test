// LINT_TAG 91171D4EC8B99FD1EB95386C12229F69DBEE5A2EADF5FFBA62E637153C763511
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import motdDetailComponent from './motdDetail.component';
import motdDetailService from './motdDetail.svc';
import motdPopUp from '../motdPopUp/motdPopUp';

let motdDetail = angular.module('motdDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', motdPopUp.name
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