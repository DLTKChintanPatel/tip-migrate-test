// LINT_TAG 21574D7DE845EB84E7B81B9753562EEA75308403EA803746AE68DEF779747B2D
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import amSpecificCriteriaComponent from './amSpecificCriteria.component';
import amSpecificCriteriaService from './amSpecificCriteria.svc';
import amSpecificCriteriaDomain from './amSpecificCriteria.domain';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import amSpecificCriteriaQuery from './amSpecificCriteriaQuery/amSpecificCriteriaQuery';
import amSpecificCriteriaList from './amSpecificCriteriaList/amSpecificCriteriaList';
import amSpecificCriteriaDetail from './amSpecificCriteriaDetail/amSpecificCriteriaDetail';

// Find forms
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import locationFindForm from '../../common/locationFindForm/locationFindForm';
import auditTypeFindForm from '../../common/auditTypeFindForm/auditTypeFindForm';
import supplierFindForm from '../../common/supplierFindForm/supplierFindForm';

let AmSpecificCriteria = angular.module( 'app.amspecificcriteria', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    amSpecificCriteriaQuery.name,
    amSpecificCriteriaList.name,
    amSpecificCriteriaDetail.name,
    partNumberFindForm.name,
    locationFindForm.name,
    auditTypeFindForm.name,
    supplierFindForm.name,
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