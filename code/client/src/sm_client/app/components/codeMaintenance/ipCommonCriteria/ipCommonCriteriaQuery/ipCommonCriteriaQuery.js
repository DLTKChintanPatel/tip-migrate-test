// LINT_TAG 12CC9D3ECC1A98E425C93BB1529CD909B29F6841955D8F8B5939F88598463D71
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipCommonCriteriaQueryComponent from './ipCommonCriteriaQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import defectLocationFindFormModule from '../../../common/defectLocationFindForm/defectLocationFindForm';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import CommonCriteriaFindForm from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import criteriaClassCodeFindForm from '../../../common/criteriaClassCodeFindForm/criteriaClassCodeFindForm';

let IpCommonCriteriaQuery = angular.module( 'ipcommoncriteriaquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    defectLocationFindFormModule.name,
    'loginidfindform',
    'skilllevelfindform',
    'commoncriteriafindform',
    criteriaClassCodeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipcommoncriteria.ipcommoncriteriaquery', {
                "url":      '/ipcommoncriteriaquery',
                "template": '<ipcommoncriteriaquery></ipcommoncriteriaquery>',
                "params":   {
                    "accessType": null,
                },
            } );
    } )
    .directive('ipcommoncriteriaquery', ipCommonCriteriaQueryComponent);

export default IpCommonCriteriaQuery;