// LINT_TAG 29519F6E1C1601DF9636E53E6128DFD5552CF7344E444FD94C9E8C0E6718E75A
'use strict';
import TmCourseTemplateController from './tmCourseTemplate.controller';

class TmCourseTemplateStateController extends TmCourseTemplateController {
	constructor ( tmCourseTemplateService, dataService, $state, tmCourseTemplateDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'tmCourseTemplate', dataService, tmCourseTemplateDomain, tmCourseTemplateService, $state, $stateParams, $q, $scope, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}


export default TmCourseTemplateStateController;