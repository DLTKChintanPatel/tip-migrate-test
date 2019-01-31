// LINT_TAG F8502E361AF1C7ADC244CF35ECDE027D4179B5FBEBACA45FF0936B30C82CE51B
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