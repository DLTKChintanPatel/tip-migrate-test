// LINT_TAG D8142C5C49EBD6F1B7EF76F0D1C24EAFFD2746011C863A0472DFEEF07763A1A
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
                "template": '<cacausecorrectiveaction></cacausecorrectiveaction>'
            });
    })
    .directive('cacausecorrectiveaction', caCauseCorrectiveActionComponent)
    .factory('caCauseCorrectiveActionService', caCauseCorrectiveActionService.factory);

export default caCauseCorrectiveAction;