// LINT_TAG 3A9FE1331D091164296744E7FD10A11DFF6BAA7054DADA51CC0B71EB6B948A86
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import CorrectiveActionFindForm from '../../common/correctiveActionFindForm/correctiveActionFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import chEvaluationService from './chEvaluation.svc';
import chEvaluationComponent from './chEvaluation.component';
import StandardTextFindForm from '../../common/standardTextFindForm/standardTextFindForm';

let chEvaluation = angular.module('chEvaluation', [
	'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'zoommemoform', 'correctiveactionfindform', 'infodrilldownform', 'workorderfindform', 'partnumberfindform', 'locationfindform', 'contractfindform', 'projectfindform', 'alternatepartfindform', 'programfindform', 'standardtextfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chevaluation', {
                url: '/chevaluation',
                template: '<chevaluation></chevaluation>'
            });
    })
.directive('chevaluation', chEvaluationComponent)
.factory('chEvaluationService', chEvaluationService.factory);

export default chEvaluation;