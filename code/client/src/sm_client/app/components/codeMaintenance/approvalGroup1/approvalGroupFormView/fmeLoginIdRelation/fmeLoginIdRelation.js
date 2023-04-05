// LINT_TAG 4B8061B5BB6DA6439720B9E194F4B69E7772E76667B881D22A45128C9ED60567
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import fmeLoginIdRelationComponent from './fmeLoginIdRelation.component';
import fmeLoginIdRelationService from './fmeLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let fmeLoginIdRelation = angular.module('fmeLoginIdRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform', infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.fmeloginidrelation', {
                "url":      '/fmeloginidrelation',
                "template": '<fmeloginidrelation></fmeloginidrelation>'
            });
    })
    .directive('fmeloginidrelation', fmeLoginIdRelationComponent)
    .factory('fmeLoginIdRelationService', fmeLoginIdRelationService.factory);

export default fmeLoginIdRelation;