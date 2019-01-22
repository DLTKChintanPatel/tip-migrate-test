// LINT_TAG F5A1A4CCD722AA0C52F4E34F8D3E431FA8862F4B2A0A0B123F787BB0D8FA68BA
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