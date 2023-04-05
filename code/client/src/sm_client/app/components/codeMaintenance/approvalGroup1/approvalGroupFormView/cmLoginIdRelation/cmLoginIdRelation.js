// LINT_TAG B5F4428652F11499CAE4795E92D0C8AF8D5736823BDD3B33281D0839E40B6CE
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import cmLoginIdRelationComponent from './cmLoginIdRelation.component';
import cmLoginIdRelationService from './cmLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let cmLoginIdRelation = angular.module('cmLoginIdRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform', infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.approvalgroup.approvalgroupformview.cmloginidrelation', {
                "url":      '/cmloginidrelation',
                "template": '<cmloginidrelation></cmloginidrelation>'
            });
    })
    .directive('cmloginidrelation', cmLoginIdRelationComponent)
    .factory('cmLoginIdRelationService', cmLoginIdRelationService.factory);

export default cmLoginIdRelation;