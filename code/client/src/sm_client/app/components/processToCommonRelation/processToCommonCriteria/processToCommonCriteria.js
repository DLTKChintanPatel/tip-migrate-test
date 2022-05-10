'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import processToCommonCriteriaComponent from './processToCommonCriteria.component';
import processToCommonCriteriaService from './processToCommonCriteria.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';

let processToCommonCriteria = angular.module( 'processtocommoncriteria', [
    'ui.router', 'tipqauicomponent', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', 'commoncriteriafindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.processtocommonrelation.processtocommoncriteria', {
                "url":      '/processtocommoncriteria',
                "template": '<processtocommoncriteria></processtocommoncriteria>'
            } );
    } )
    .directive( 'processtocommoncriteria', processToCommonCriteriaComponent )
    .factory( 'processToCommonCriteriaService', processToCommonCriteriaService.factory );

export default processToCommonCriteria;