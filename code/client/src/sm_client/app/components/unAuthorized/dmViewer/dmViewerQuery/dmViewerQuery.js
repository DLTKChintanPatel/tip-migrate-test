// LINT_TAG 654EE66AF8085AEE32D34A132607572ABB5B0A9E575617E72CF62C692920A168
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';

import documentViewerQueryComponent from '../../../documentViewer/documentViewerQuery/documentViewerQuery.component';
import documentViewerQueryService from '../../../documentViewer/documentViewerQuery/documentViewerQuery.svc';
import DMCategoryFindForm from "../../../common/dmCategoryFindForm/dmCategoryFindForm";
import DmTypeFindForm from "../../../common/dmTypeFindForm/dmTypeFindForm";
import openkeywordFindForm from "../../../common/keywordFindForm/keywordFindForm";

let dmViewerQuery = angular.module('unauthorizeddocumentviewerquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'partnumberfindform', 'customerfindform', 'supplierfindform', 'projectfindform', 'contractfindform', 'programfindform',
    'locationfindform', 'factoryfindform', 'departmentfindform', 'loginidfindform', DMCategoryFindForm.name, DmTypeFindForm.name, openkeywordFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.unauthorizeddocumentviewer.unauthorizeddocumentviewerquery', {
                "url":      '/unauthorizeddocumentviewerquery',
                "template": '<unauthorizeddocumentviewerquery></unauthorizeddocumentviewerquery>'
            });
    })
    .directive('unauthorizeddocumentviewerquery', documentViewerQueryComponent)
    .factory('documentViewerQueryService', documentViewerQueryService.factory);

export default dmViewerQuery;
