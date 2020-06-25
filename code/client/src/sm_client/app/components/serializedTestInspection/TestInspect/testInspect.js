// LINT_TAG 46EB10E2D056B56784F6CA3A498D92CA041BE56E3AF79BF03AD25BE77CE80932
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import TestInspectComponent from './testInspect.component';
import testInspectCreate from './testInspectCreate/testInspectCreate';
import testInspectNcCreate from './testInspectNcCreate/testInspectNcCreate';
import testInpectDomain from './testInspect.domain';

let testInspectModule = angular.module('testinspect', [
    'attachmentBar',
    'ui.router',
    'ui.bootstrap',
    testInspectCreate.name,
    testInspectNcCreate.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.testinspect', {
                "abstract": true,
                "url":      '/testinspect',
                "template": '<testinspect></testinspect>'
            });
    })
    .directive('testinspect', TestInspectComponent)
    .factory('testinpectdomain', testInpectDomain.factory);

export default testInspectModule;
