// LINT_TAG 78DF9B0C450E3C8C09BC0A0E3E870193E3F338BAC764BD43F0D18E858198DB18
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
import apqSubscription from './apqSubscription/apqSubscription';

let advProductQuality = angular.module('app.advproductquality', [
    'ui.router',
    'ui.bootstrap',
    apqList.name,
    messageDialogBox.name,
    'apqsubscription'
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