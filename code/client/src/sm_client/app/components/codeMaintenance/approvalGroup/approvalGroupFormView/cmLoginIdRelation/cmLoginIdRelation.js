// LINT_TAG 978BD86A4EECBBF9DE55AB63E3D9B8683A95E15BE25B2FA3A037CB975EDFBE8
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import cmLoginIdRelationComponent from './cmLoginIdRelation.component';
import cmLoginIdRelationService from './cmLoginIdRelation.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../common/infoDrilldownForm/infoDrilldownForm';

let cmLoginIdRelation = angular.module('cmLoginIdRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'loginidfindform', 'infodrilldownform'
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