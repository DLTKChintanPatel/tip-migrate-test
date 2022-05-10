// LINT_TAG C46D9D6759A14550DAF87692E6413D2B647337DEAC5C01A9636963F9ABEB4D6A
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
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';
import operationCodeQuery from './operationCodeQuery/operationCodeQuery';
import operationCodeList from './operationCodeList/operationCodeList';
import operationCodeDetails from './operationCodeDetails/operationCodeDetails';
import operationCustomDataCapture from './operationCustomDataCapture/operationCustomDataCapture';
import operationCodeSkillLevelRelation from './operationCodeSkillLevelRelation/operationCodeSkillLevelRelation';
import operationCodeDefectRelation from './operationCodeDefectRelation/operationCodeDefectRelation';
import dataSegment from '../dataSegment/dataSegment';
import operationCodeApprovals from './operationCodeApprovals/operationCodeApprovals';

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
    operationCodeApprovals.name,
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
