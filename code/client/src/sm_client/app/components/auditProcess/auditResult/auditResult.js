// LINT_TAG 3AD3D820614AB0A8D17747F1F25029443EAC346B68F2ED09E236C7DB0FEBDDDF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditResultComponent from './auditResult.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import auditResultService from './auditResult.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';

let auditResult = angular.module('auditResult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', 'adminuidrawer', 'datasegmentfindform', 'tipqauicomponent', 'zoommemoform', 'infodrilldownform', MemoTextFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.auditresult', {
                "url":    '/auditresult',
                "params": {
                    "amIdentificationParams": null,
                    "caParams":               null
                },
                "template": '<auditresult></auditresult>'
            });
    })
    .directive('auditresult', auditResultComponent)
    .factory('auditResultService', auditResultService.factory);

export default auditResult;
