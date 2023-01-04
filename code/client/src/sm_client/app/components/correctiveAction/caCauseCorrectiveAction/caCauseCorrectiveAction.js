// LINT_TAG EE31AF24E4A69C7AF9323ACD6FBDE0EFC3D2D038EF38D68A5D4F5FE90BF7B77C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caCauseCorrectiveActionComponent from './caCauseCorrectiveAction.component';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import caCauseCorrectiveActionService from './caCauseCorrectiveAction.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import ca6mPopUp from '../ca6mPopUp/ca6mPopUp';
import caSupplierRecoveryPopUp from '../caSupplierRecoveryPopUp/caSupplierRecoveryPopUp';

let caCauseCorrectiveAction = angular.module('caCauseCorrectiveAction', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform',
    ca6mPopUp.name, caSupplierRecoveryPopUp.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.cacausecorrectiveaction', {
                "url":      '/cacausecorrectiveaction',
                "template": '<cacausecorrectiveaction></cacausecorrectiveaction>',
                "params":   {
                    "caTaskPlanSaved": null
                },
            });
    })
    .directive('cacausecorrectiveaction', caCauseCorrectiveActionComponent)
    .factory('caCauseCorrectiveActionService', caCauseCorrectiveActionService.factory);

export default caCauseCorrectiveAction;