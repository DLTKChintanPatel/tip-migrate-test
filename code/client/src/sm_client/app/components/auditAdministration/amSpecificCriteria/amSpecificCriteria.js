// LINT_TAG 221643D22055730B8ECE6583B4421D7414CB39A1563F758B16F9E96B9202C4E5
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import amSpecificCriteriaComponent from './amSpecificCriteria.component';
import amSpecificCriteriaService from './amSpecificCriteria.svc';
import amSpecificCriteriaDomain from './amSpecificCriteria.domain';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import amSpecificCriteriaQuery from './amSpecificCriteriaQuery/amSpecificCriteriaQuery';
import amSpecificCriteriaList from './amSpecificCriteriaList/amSpecificCriteriaList';
import amSpecificCriteriaDetail from './amSpecificCriteriaDetail/amSpecificCriteriaDetail';

let AmSpecificCriteria = angular.module( 'app.amspecificcriteria', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    amSpecificCriteriaQuery.name,
    amSpecificCriteriaList.name,
    amSpecificCriteriaDetail.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amspecificcriteria', {
                "abstract": true,
                "url":      '/amspecificcriteria',
                "template": '<amspecificcriteria></amspecificcriteria>'
            } );
    } )
    .directive( 'amspecificcriteria', amSpecificCriteriaComponent )
    .factory( 'amspecificcriteriadomain', amSpecificCriteriaDomain.factory )
    .factory( 'amSpecificCriteriaService', amSpecificCriteriaService.factory );

export default AmSpecificCriteria;