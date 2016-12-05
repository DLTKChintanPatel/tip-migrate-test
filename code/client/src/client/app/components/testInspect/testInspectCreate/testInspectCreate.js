'use strict';
import angular from 'angular';
import 'angular-ui-router';
import testInspectCreateComponent from './testinspectcreate.component';
import testInspectCreateService from './testinspectcreate.svc';
import testInspectDomain from './testInspectCreate.domain';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import attachmentBarModule from '../../attachmentBar/attachmentBar';

let testInspectCreateModule = angular.module('testinspectcreate', [
	'attachmentBar', 
    'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.testinspect.testinspectcreate', {
                url: '/testinspectcreate',
                params: { data: null },
                template: '<testinspectcreate></testinspectcreate>'
                })
    })
    .directive('testinspectcreate', testInspectCreateComponent)
    .factory('testInspectDomain', testInspectDomain.factory)
    .factory('testCreateService',testInspectCreateService.factory);

export default testInspectCreateModule;
