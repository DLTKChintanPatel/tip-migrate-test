// LINT_TAG 6FA7CCE63D3C5334C15593FB455490BEA0C6B2435A5EC7858829CFE298F0E198
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import advProductQualityComponent from './advProductQuality.component';
import 'angular-sanitize';
import advProductQualityService from './advProductQuality.svc';
import apqList from './apqList/apqList';
import advProductQualityDomain from './advProductQuality.domain';
import 'angular-ui-sortable';
import messageDialogBox from '../messageDialogBox/messageDialogBox';

let advProductQuality = angular.module('app.advproductquality', [
    'ui.router',
    'ui.bootstrap',
    apqList.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality', {
                "abstract": true,
                "url":      '/advproductquality',
                "template": '<advproductquality></advproductquality>'
            });
    })
    .directive('advproductquality', advProductQualityComponent)
    .factory('advProductQualityDomain', advProductQualityDomain.factory)
    .factory('advProductQualityService', advProductQualityService.factory);
export default advProductQuality;