// LINT_TAG 36F82B70C4A61D5FA3E4F671FF6DFAE3F3EA0AF750ED4F0C79BBC41B12CCDEE6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';

import * as dx from 'devextreme/dist/js/dx.all';

import testInspectNcCreateComponent from './testInspectNcCreate.component';
// import sfeTestInspectNcCreateService from '../../../shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.svc';

let testInspectNcCreateModule = angular.module('testinspectnccreate', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.testinspect.testinspectnccreate', {
                "url":      '/testinspectnccreate',
                "params":   { "data": null },
                "template": '<testinspectnccreate></testinspectnccreate>'
            });
    })
    .directive('testinspectnccreate', testInspectNcCreateComponent);
    // .factory('sfeTestInspectNcCreateService', sfeTestInspectNcCreateService.factory);

export default testInspectNcCreateModule;
