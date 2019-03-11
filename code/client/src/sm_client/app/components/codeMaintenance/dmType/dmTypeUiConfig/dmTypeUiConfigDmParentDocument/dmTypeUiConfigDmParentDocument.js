// LINT_TAG 404DBA86CAA0AE392199083D47D927619A9D163D0ED4565E7756B225162DCB8A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmParentDocumentService from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.svc';
import controller from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.controller';
import template from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.html!text';

let dmTypeUiConfigParentDocumentComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let dmtypeuiconfigparentdocument = angular.module( 'dmtypeuiconfigparentdocument', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypeuiconfig.parentdocument', {
                //"abstract": true,
                "url":      '/parentdocument',
                "template": '<dmtypeuiconfigparentdocument></dmtypeuiconfigparentdocument>'
            } );
    } )
    .directive( 'dmtypeuiconfigparentdocument', dmTypeUiConfigParentDocumentComponent )
    .factory( 'dmParentDocumentService', dmParentDocumentService.factory );
export default dmtypeuiconfigparentdocument;