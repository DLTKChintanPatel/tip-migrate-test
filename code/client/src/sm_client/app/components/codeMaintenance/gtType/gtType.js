// LINT_TAG 9F848CFD6A6995D129A585155107638B2AD1AC4285A14AE8B6AAB2EB4E775FB5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import gttypeComponent from './gtType.component.js';
import gttypeDomain from './gtType.domain';
import gttypeService from './gtType.svc';
import gtTypeActivation from './gtTypeActivation/gtTypeActivation';
import gtTypeIntegration from './gtTypeIntegration/gtTypeIntegration';
import gtTypeCalibration from './gtTypeCalibration/gtTypeCalibration';
import gtTypeList from './gtTypeList/gtTypeList';
import gtTypeComments from './gtTypeComments/gtTypeComments';
import gtTypeEscalation from './gtTypeEscalation/gtTypeEscalation';
import gtTypeHistory from './gtTypeHistory/gtTypeHistory';
import gtTypeValidation from './gtTypeValidation/gtTypeValidation';
import gttypecalibration from './gtTypeCalibration/gtTypeCalibration';
import gttypeUiConfig from './gtTypeUiConfig/gtTypeUiConfig';

let gttype = angular.module( 'app.gttype', [
    'ui.router',
    'ui.bootstrap',
    gtTypeList.name,
    gtTypeActivation.name,
    gtTypeComments.name,
    gtTypeEscalation.name,
    gtTypeHistory.name,
    gtTypeIntegration.name,
    gtTypeValidation.name ,
    gttypecalibration.name,
    gttypeUiConfig.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.gttype', {
                "url":      '/gttype',
                "template": '<gttype></gttype>'
            } );
    } )
    .directive( 'gttype', gttypeComponent )
    .factory( 'gttypedomain', gttypeDomain.factory )
    .factory( 'gttypeservice', gttypeService.factory );
export default gttype;