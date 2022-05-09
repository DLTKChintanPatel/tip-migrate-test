// LINT_TAG 18974E460FBFA7C08490149AAA0259134EDBA4EDEF4A85110B932CACDCDA56CE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmTrainingMethodComponent from './tmTrainingMethod.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import tmTrainingMethodService from './tmTrainingMethod.svc';
import tmTrainingMethodQuery from './tmTrainingMethodQuery/tmTrainingMethodQuery';
import tmTrainingMethodList from './tmTrainingMethodList/tmTrainingMethodList';
import tmTrainingMethodFormView from './tmTrainingMethodFormView/tmTrainingMethodFormView';
import tmTrainingMethodDomain from './tmTrainingMethod.domain';

import 'angular-ui-sortable';

let tmTrainingMethod = angular.module('tmtrainingmethod', [
    'ui.router',
    'ui.bootstrap',
    tmTrainingMethodQuery.name,
    tmTrainingMethodList.name,
    tmTrainingMethodFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmtrainingmethod', {
                abstract: false,
                url: '/tmtrainingmethod',
                params: {
                    accessType: null,
                },
                template: '<tmtrainingmethod></tmtrainingmethod>'
            });
    })
.directive('tmtrainingmethod', tmTrainingMethodComponent)
.factory('tmtrainingmethoddomain', tmTrainingMethodDomain.factory)
.factory('tmtrainingmethodservice', tmTrainingMethodService.factory)
export default tmTrainingMethod;