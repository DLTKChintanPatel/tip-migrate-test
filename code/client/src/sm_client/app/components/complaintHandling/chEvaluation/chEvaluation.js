// LINT_TAG F74A2FD9B087DD9E21A62E6B5F3F24C626602A7F6E486C92EA7BD70391B78309
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import chEvaluationService from './chEvaluation.svc';
import chEvaluationComponent from './chEvaluation.component';
// import StandardTextFindForm from '../../common/standardTextFindForm/standardTextFindForm';
import DefectCodeFindForm from '../../common/defectCodeFindForm/defectCodeFindForm';

let chEvaluation = angular.module('chEvaluation', [
    // 'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'zoommemoform', 'correctiveactionfindform', 'infodrilldownform', 'workorderfindform', 'partnumberfindform', 'locationfindform', 'contractfindform', 'projectfindform', 'alternatepartfindform', 'programfindform', 'standardtextfindform'
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform', DefectCodeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chevaluation', {
                "url":      '/chevaluation',
                "template": '<chevaluation></chevaluation>'
            });
    })
    .directive('chevaluation', chEvaluationComponent)
    .factory('chEvaluationService', chEvaluationService.factory);

export default chEvaluation;