// LINT_TAG 905C4E4CE653BD78AD5E17E91B59F0E028A3FEE4EF3340E20B8B46977767024
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipCommonCriteriaComponent from './ipCommonCriteria.component';
import ipCommonCriteriaService from './ipCommonCriteria.svc';
import ipCommonCriteriaDomain from './ipCommonCriteria.domain';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import ipCommonCriteriaQuery from './ipCommonCriteriaQuery/ipCommonCriteriaQuery';
import ipCommonCriteriaList from './ipCommonCriteriaList/ipCommonCriteriaList';
import ipCommonCriteriaDetail from './ipCommonCriteriaDetail/ipCommonCriteriaDetail';
import ipCommonCriteriaReview from './ipCommonCriteriaReview/ipCommonCriteriaReview';

let IpCommonCriteria = angular.module( 'app.ipcommoncriteria', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    ipCommonCriteriaQuery.name,
    ipCommonCriteriaList.name,
    ipCommonCriteriaDetail.name,
    ipCommonCriteriaReview.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipcommoncriteria', {
                "abstract": true,
                "url":      '/ipcommoncriteria',
                "template": '<ipcommoncriteria></ipcommoncriteria>'
            } );
    } )
    .directive( 'ipcommoncriteria', ipCommonCriteriaComponent )
    .factory( 'ipcommoncriteriadomain', ipCommonCriteriaDomain.factory )
    .factory( 'ipCommonCriteriaService', ipCommonCriteriaService.factory );

export default IpCommonCriteria;