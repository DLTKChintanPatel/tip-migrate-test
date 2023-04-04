// LINT_TAG F4F0E95358347B0197B2608BA4305B959EB02E83B885CC6421F5C66F2A297405
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import sfeLoginIdRelationComponent from './sfeLoginIdRelation.component';
import sfeLoginIdRelationService from './sfeLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let sfeLoginIdRelation = angular.module('sfeLoginIdRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform', infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.sfeloginidrelation', {
                "url":      '/sfeloginidrelation',
                "template": '<sfeloginidrelation></sfeloginidrelation>'
            });
    })
    .directive('sfeloginidrelation', sfeLoginIdRelationComponent)
    .factory('sfeLoginIdRelationService', sfeLoginIdRelationService.factory);

export default sfeLoginIdRelation;