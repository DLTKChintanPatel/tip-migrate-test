// LINT_TAG 4E8EF7AA664127F5154EAA71C79AD421053D40144D13B9268B43C9F432FA9496
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import amCommonCriteriaComponent from './amCommonCriteria.component';
import amCommonCriteriaService from './amCommonCriteria.svc';
import amCommonCriteriaDomain from './amCommonCriteria.domain';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import amCommonCriteriaQuery from './amCommonCriteriaQuery/amCommonCriteriaQuery';
import amCommonCriteriaList from './amCommonCriteriaList/amCommonCriteriaList';
import amCommonCriteriaDetail from './amCommonCriteriaDetail/amCommonCriteriaDetail';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let AmCommonCriteria = angular.module( 'app.amcommoncriteria', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    amCommonCriteriaQuery.name,
    amCommonCriteriaList.name,
    amCommonCriteriaDetail.name,
    messageDialogBox.name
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