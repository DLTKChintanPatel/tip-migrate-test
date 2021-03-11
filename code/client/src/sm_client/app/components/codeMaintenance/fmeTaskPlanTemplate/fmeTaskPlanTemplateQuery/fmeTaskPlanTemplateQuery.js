// LINT_TAG 864EE64279DAB907FA8B1765E3BE461DA3DC06227045BB238B8782AC470C69AA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeTaskPlanTemplateQueryComponent from './fmeTaskPlanTemplateQuery.component';
import fmeTaskPlanTemplateQueryService from './fmeTaskPlanTemplateQuery.svc';

let fmetaskplantemplatequery = angular.module( 'fmetaskplantemplatequery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmetaskplantemplate.fmetaskplantemplatequery', {
                //"abstract": true,
                "url":      '/fmetaskplantemplatequery',
                "template": '<fmetaskplantemplatequery></fmetaskplantemplatequery>'
            } );
    } )
    .directive( 'fmetaskplantemplatequery', fmeTaskPlanTemplateQueryComponent )
    .factory( 'fmeTaskPlanTemplateQueryService', fmeTaskPlanTemplateQueryService.factory );
export default fmetaskplantemplatequery;