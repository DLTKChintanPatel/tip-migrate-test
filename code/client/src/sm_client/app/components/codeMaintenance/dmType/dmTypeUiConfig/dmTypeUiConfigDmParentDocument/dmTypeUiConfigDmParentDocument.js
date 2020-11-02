// LINT_TAG 711401E94BEB5E7A0A8726ACE69C019C02A5ED8EA7ADC8342A0411CA4BF5B87B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmParentDocumentService from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.svc';
import controller from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.controller';
import template from '../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.html!text';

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