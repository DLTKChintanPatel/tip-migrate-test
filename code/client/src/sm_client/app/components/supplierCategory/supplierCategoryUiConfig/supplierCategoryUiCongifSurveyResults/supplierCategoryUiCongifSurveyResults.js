// LINT_TAG 54414951ED049B0864E1998E7D6F7141A2D116D2E7F20A607A743ABE002D6735
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import smSurveyResultsService from '../../../supplierMaster/smSurveyResults/smSurveyResults.svc';
import controller from '../../../supplierMaster/smSurveyResults/smSurveyResults.controller';
import template from '../../../supplierMaster/smSurveyResults/smSurveyResults.html-modified.js';

let supplierCategoryUiConfigSurveyResultsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let suppliercategoryuiconfigsurveyresults = angular.module( 'suppliercategoryuiconfigsurveyresults', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.suppliercategory.suppliercategoryuiconfig.surveyresults', {
                "url":      '/surveyresults',
                "template": '<suppliercategoryuiconfigsurveyresults></suppliercategoryuiconfigsurveyresults>'
            } );
    } )
    .directive( 'suppliercategoryuiconfigsurveyresults', supplierCategoryUiConfigSurveyResultsComponent )
    .factory( 'smSurveyResultsService', smSurveyResultsService.factory );
export default suppliercategoryuiconfigsurveyresults;