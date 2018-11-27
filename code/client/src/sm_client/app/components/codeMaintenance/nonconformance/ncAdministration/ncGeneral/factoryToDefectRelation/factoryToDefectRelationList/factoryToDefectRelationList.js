// LINT_TAG EE33064062DCB16223FBF94CA1A9CAD9F635F046FDB9FE895765B64AA301BE43
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryToDefectRelationListComponent from './factoryToDefectRelationList.component';
import factoryToDefectRelationListService from './factoryToDefectRelationList.svc';

let factorytodefectrelationlist = angular.module( 'factorytodefectrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.factorytodefectrelation.factorytodefectrelationlist', {
                //"abstract": true,
                "url":      '/factorytodefectrelationlist',
                "template": '<factorytodefectrelationlist></factorytodefectrelationlist>'
            } );
    } )
    .directive( 'factorytodefectrelationlist', factoryToDefectRelationListComponent )
    .factory( 'factoryToDefectRelationListService', factoryToDefectRelationListService.factory );
export default factorytodefectrelationlist;