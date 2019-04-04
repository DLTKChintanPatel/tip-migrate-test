// LINT_TAG C5F9E2737DF3DFB2FB3624DB07F05C32FD058755B53B39E13AE348713132E97E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRAnalysisComponent from './gageRRAnalysis.component.js';
import gageRRAnalysisDomain from './gageRRAnalysis.domain.js';
import gageRRAnalysisService from './gageRRAnalysis.svc.js';
import 'angular-ui-sortable';
import gageRRAnalysisQuery from './gageRRAnalysisQuery/gageRRAnalysisQuery.js';
import gageRRAnalysisList from './gageRRAnalysisList/gageRRAnalysisList.js';
// import gageRRAnalysisBody from './gageRRAnalysisBody/gageRRAnalysisBody.js';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import customerFindForm  from '../../../common/customerFindForm/customerFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import assetFamilyFindForm from '../../../common/assetFamilyFindForm/assetFamilyFindForm';


let gageRRAnalysis = angular.module( 'app.gagerranalysis', [
    'ui.router',
    'ui.bootstrap',
    gageRRAnalysisQuery.name,
    gageRRAnalysisList.name,
    'partnumberfindform', 'customerfindform','assetnumberfindform',
    'assetfamilyfindform'
    // gageRRAnalysisBody.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gagerranalysis', {
                "abstract": true,
                "url":      '/gagerranalysis',
                "template": '<gagerranalysis></gagerranalysis>'
            } );
    } )
    .directive( 'gagerranalysis', gageRRAnalysisComponent )
    .factory( 'gagerranalysisdomain', gageRRAnalysisDomain.factory )
    .factory( 'gagerranalysisservice', gageRRAnalysisService.factory );
export default gageRRAnalysis;
