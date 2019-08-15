// LINT_TAG E347DB001C5935D9396581CC9346EB8EBA29EC9B673607AFDE16D4D82D22F973
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caCauseCorrectiveActionComponent from './caCauseCorrectiveAction.component';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import caCauseCorrectiveActionService from './caCauseCorrectiveAction.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import ca6mPopUp from '../ca6mPopUp/ca6mPopUp';

let caCauseCorrectiveAction = angular.module('caCauseCorrectiveAction', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform', ca6mPopUp.name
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