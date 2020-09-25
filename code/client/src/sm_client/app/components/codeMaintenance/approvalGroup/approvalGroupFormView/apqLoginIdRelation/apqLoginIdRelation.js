// LINT_TAG 36A2C086808CA3ECD9A6DCAC7F9D2250789BC53FAFA6CA769833BEE96E41B97B
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import apqLoginIdRelationComponent from './apqLoginIdRelation.component';
import apqLoginIdRelationService from './apqLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let apqLoginIdRelation = angular.module('apqLoginIdRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.apqloginidrelation', {
                "url":      '/apqloginidrelation',
                "template": '<apqloginidrelation></apqloginidrelation>'
            });
    })
    .directive('apqloginidrelation', apqLoginIdRelationComponent)
    .factory('apqLoginIdRelationService', apqLoginIdRelationService.factory);

export default apqLoginIdRelation;