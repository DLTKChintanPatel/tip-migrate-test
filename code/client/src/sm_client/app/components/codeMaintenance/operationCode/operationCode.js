// LINT_TAG 818C8430E1F3F53FDA44DC8005A8902601097E2D594BE0C253D7C736E57ACE35
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeComponent from './operationCode.component';
import operationCodeDomain from './operationCode.domain';
import operationCodeService from './operationCode.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';
import operationCodeQuery from './operationCodeQuery/operationCodeQuery';
import operationCodeList from './operationCodeList/operationCodeList';
import operationCodeDetails from './operationCodeDetails/operationCodeDetails';
import operationCustomDataCapture from './operationCustomDataCapture/operationCustomDataCapture';
import operationCodeSkillLevelRelation from './operationCodeSkillLevelRelation/operationCodeSkillLevelRelation';
import operationCodeDefectRelation from './operationCodeDefectRelation/operationCodeDefectRelation';
import dataSegment from './../../../components/codeMaintenance/dataSegment/dataSegment';

let operationCode = angular.module('app.operationcode', [
    'ui.router',
    'ui.bootstrap',
    operationCodeList.name,
    operationCodeQuery.name,
    operationCodeList.name,
    operationCodeDetails.name,
    operationCustomDataCapture.name,
    operationCodeSkillLevelRelation.name,
    operationCodeDefectRelation.name,
    dataSegment.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationcode', {
                "url":      '/operationcode',
                "abstract": true,
                "template": '<operationcode></operationcode>'
            });
    })
    .directive('operationcode', operationCodeComponent)
    .factory('operationcodeservice', operationCodeService.factory)
    .factory('operationcodedomain', operationCodeDomain.factory);

export default operationCode;
