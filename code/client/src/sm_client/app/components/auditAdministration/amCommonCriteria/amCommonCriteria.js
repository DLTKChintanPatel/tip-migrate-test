// LINT_TAG 29CFC22AFC5EC324591BA1155848C26AFAC2CCD0E05B772DE5B78D0B8D70821A
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import amCommonCriteriaComponent from './amCommonCriteria.component';
import amCommonCriteriaService from './amCommonCriteria.svc';
import amCommonCriteriaDomain from './amCommonCriteria.domain';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import amCommonCriteriaQuery from './amCommonCriteriaQuery/amCommonCriteriaQuery';
import amCommonCriteriaList from './amCommonCriteriaList/amCommonCriteriaList';
import amCommonCriteriaDetail from './amCommonCriteriaDetail/amCommonCriteriaDetail';

let AmCommonCriteria = angular.module( 'app.amcommoncriteria', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    amCommonCriteriaQuery.name,
    amCommonCriteriaList.name,
    amCommonCriteriaDetail.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amcommoncriteria', {
                "abstract": true,
                "url":      '/amcommoncriteria',
                "template": '<amcommoncriteria></amcommoncriteria>'
            } );
    } )
    .directive( 'amcommoncriteria', amCommonCriteriaComponent )
    .factory( 'amcommoncriteriadomain', amCommonCriteriaDomain.factory )
    .factory( 'amCommonCriteriaService', amCommonCriteriaService.factory );

export default AmCommonCriteria;