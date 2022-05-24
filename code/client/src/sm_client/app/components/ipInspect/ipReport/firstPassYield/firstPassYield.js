// LINT_TAG 43F3EB2EEFB47362FCFB83D360F373CBF2BD59C692A9375656771956596B67AE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';

import FirstPassYieldComponent from './firstPassYield.component';
import FirstPassYieldService from './firstPassYield.svc';
import FirstPassYieldDomain from './firstPassYield.domain';

import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import messageDialogboxService from '../../../messageDialogBox/messageDialogBox';

let firstPassYield = angular.module('app.firstpassyield', [
    'ui.router', 'ngSanitize', 'app.common', 'dx', 'grid', 'workorderfindform', 'partnumberfindform', messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.firstpassyield', {
                "abstract": false,
                "url":      '/firstpassyield',
                "template": '<firstpassyield></firstpassyield>'
            });
    })
    .directive('firstpassyield', FirstPassYieldComponent)
    .factory('firstPassYieldDomain', FirstPassYieldDomain.factory)
    .factory('firstPassYieldService', FirstPassYieldService.factory);

export default firstPassYield;