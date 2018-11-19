// LINT_TAG A00CF5EF086F0AE2CF610CED1EE2D9CC4B198CC2C4B613D3B7CA819F922A606E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetCriticalitycodeComponent from './assetCriticalitycode.component';
import 'angular-sanitize';
import assetCriticalitycodeService from './assetCriticalitycode.svc';
import assetCriticalitycodeQuery from './assetCriticalitycodeQuery/assetCriticalitycodeQuery';
import assetCriticalitycodeList from './assetCriticalitycodeList/assetCriticalitycodeList';
import assetCriticalitycodeFormView from './assetCriticalitycodeFormView/assetCriticalitycodeFormView';
import assetCriticalitycodeDomain from './assetCriticalitycode.domain';
import 'angular-ui-sortable';

let assetCriticalitycode = angular.module('assetcriticalitycode', [
    'ui.router',
    'ui.bootstrap',
    assetCriticalitycodeQuery.name,
    assetCriticalitycodeList.name,
    assetCriticalitycodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.assetcriticalitycode', {
                abstract: false,
                url: '/assetcriticalitycode',
                params: {
                    accessType: null,
                },
                template: '<assetcriticalitycode></assetcriticalitycode>'
            });
    })
.directive('assetcriticalitycode', assetCriticalitycodeComponent)
.factory('assetcriticalitycodedomain', assetCriticalitycodeDomain.factory)
.factory('assetcriticalitycodeservice', assetCriticalitycodeService.factory);
export default assetCriticalitycode;