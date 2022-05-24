// LINT_TAG E58EDD3DDF1736FCDB2FECD033F0101944A07C8402B8EF17210616283CF08CAA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupToCommonCriteriaComponent from './partGroupToCommonCriteria.component';
import partGroupToCommonCriteriaService from './partGroupToCommonCriteria.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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