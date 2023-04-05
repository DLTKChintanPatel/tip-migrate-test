// LINT_TAG 51C431A267C3D551E7BD6369C4E95C2F88B57CD457B103FE77C8E07CAF02E0B2
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import apqLoginIdRelationComponent from './apqLoginIdRelation.component';
import apqLoginIdRelationService from './apqLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let apqLoginIdRelation = angular.module('apqLoginIdRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform', infoDrilldownForm.name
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