'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ipCommonCriteriaComponent from './ipCommonCriteria.component';
import ipCommonCriteriaService from './ipCommonCriteria.svc';
import ipCommonCriteriaDomain from './ipCommonCriteria.domain';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import ipCommonCriteriaQuery from './ipCommonCriteriaQuery/ipCommonCriteriaQuery';
import ipCommonCriteriaList from './ipCommonCriteriaList/ipCommonCriteriaList';
import ipCommonCriteriaCommonCriteria from './ipCommonCriteriaCommonCriteria/ipCommonCriteriaCommonCriteria';
import ipCommonCriteriaReviewApproval from './ipCommonCriteriaReviewApproval/ipCommonCriteriaReviewApproval';

let IpCommonCriteria = angular.module( 'ipcommoncriteria', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    ipCommonCriteriaQuery.name,
    ipCommonCriteriaList.name,
    ipCommonCriteriaCommonCriteria.name,
    ipCommonCriteriaReviewApproval.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipinspect.ipcommoncriteria', {
                "abstract": true,
                "url":      '/ipcommoncriteria',
                "template": '<ipcommoncriteria></ipcommoncriteria>'
            } );
    } )
    .directive( 'ipcommoncriteria', ipCommonCriteriaComponent )
    .factory( 'ipcommoncriteriadomain', ipCommonCriteriaDomain.factory )
    .factory( 'ipCommonCriteriaService', ipCommonCriteriaService.factory );

export default IpCommonCriteria;