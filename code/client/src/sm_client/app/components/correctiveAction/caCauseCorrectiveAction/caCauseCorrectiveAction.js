// LINT_TAG 738708C38D3EC0A541E3CACCDACC52347506562570E727894A2B325456BA4A95
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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