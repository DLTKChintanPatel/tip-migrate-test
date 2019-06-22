// LINT_TAG FB54D2A505ED918826F3DFB311D7D3E7077C06EFA2E95A69BF1B2C55CBA95E4B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import contractToProgramRelationProgramCodeComponent from './contractToProgramRelationProgramCode.component';
import contractToProgramRelationProgramCodeService from './contractToProgramRelationProgramCode.svc';
import ProgramFindForm from '../../../../../common/programFindForm/programFindForm';

let contracttoprogramrelationprogramcode = angular.module( 'contracttoprogramrelationprogramcode', [
    'ui.router',
    'ui.bootstrap',
    ProgramFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.contracttoprogramrelation.contracttoprogramrelationprogramcode', {
                //"abstract": true,
                "url":      '/contracttoprogramrelationprogramcode',
                "template": '<contracttoprogramrelationprogramcode></contracttoprogramrelationprogramcode>'
            } );
    } )
    .directive( 'contracttoprogramrelationprogramcode', contractToProgramRelationProgramCodeComponent )
    .factory( 'contractToProgramRelationProgramCodeService', contractToProgramRelationProgramCodeService.factory );
export default contracttoprogramrelationprogramcode;