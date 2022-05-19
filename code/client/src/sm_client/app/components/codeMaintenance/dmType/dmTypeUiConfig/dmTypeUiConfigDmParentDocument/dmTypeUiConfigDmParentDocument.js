// LINT_TAG 6262B233C54721291B5687A23F69189E54596676E114D39727A175B2BA60380B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmParentDocumentService from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.svc';
import controller from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.controller';
import template from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.html-modified.js';

let dmTypeUiConfigParentDocumentComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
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