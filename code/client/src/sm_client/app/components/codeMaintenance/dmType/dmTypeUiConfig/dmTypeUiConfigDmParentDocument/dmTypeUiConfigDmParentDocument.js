// LINT_TAG E360BA21515B25B9D8789E5FBB3B80C017467029C8E1C9DC66777B64D062E6E0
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