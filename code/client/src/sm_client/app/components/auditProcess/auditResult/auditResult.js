// LINT_TAG 962FB40AE01976537CA53CC05CC19E7F12393EC769D99561AA12CDBC8EE7071C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditResultComponent from './auditResult.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import auditResultService from './auditResult.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import StandardTextFindForm from '../../common/standardTextFindForm/standardTextFindForm';
import CommonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';

let auditResult = angular.module('auditResult', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', 'adminuidrawer', 'datasegmentfindform', 'tipqauicomponent', 'zoommemoform', 'infodrilldownform',
    MemoTextFindForm.name,
    StandardTextFindForm.name,
    'commoncriteriafindform'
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
