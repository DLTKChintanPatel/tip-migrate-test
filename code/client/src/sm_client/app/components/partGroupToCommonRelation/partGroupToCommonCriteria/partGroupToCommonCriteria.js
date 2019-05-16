// LINT_TAG 2923C414CEFBFD9E1C3CB9EA546DEDF0E824993C9FE837823CF75D1EB88EC900
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupToCommonCriteriaComponent from './partGroupToCommonCriteria.component';
import partGroupToCommonCriteriaService from './partGroupToCommonCriteria.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import operationFindForm from '../../common/operationFindForm/operationFindForm';

let partGroupToCommonCriteria = angular.module( 'partgrouptocommoncriteria', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', 'commoncriteriafindform', operationFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.partgrouptocommonrelation.partgrouptocommoncriteria', {
                "url":      '/partgrouptocommoncriteria',
                "template": '<partgrouptocommoncriteria></partgrouptocommoncriteria>'
            } );
    } )
    .directive( 'partgrouptocommoncriteria', partGroupToCommonCriteriaComponent )
    .factory( 'partGroupToCommonCriteriaService', partGroupToCommonCriteriaService.factory );

export default partGroupToCommonCriteria;