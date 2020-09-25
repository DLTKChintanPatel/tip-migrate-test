// LINT_TAG BE5685118ECAD23A30C428D243BDF9D456A54BC73230793C5D4F3073507497C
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