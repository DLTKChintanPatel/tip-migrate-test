// LINT_TAG 64FDF396A423C116BA78B8C7D06F7CFFBCA44F98CE3852C488007DFBA6908963
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import sfeLoginIdRelationComponent from './sfeLoginIdRelation.component';
import sfeLoginIdRelationService from './sfeLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let sfeLoginIdRelation = angular.module('sfeLoginIdRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform', 'infodrilldownform'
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