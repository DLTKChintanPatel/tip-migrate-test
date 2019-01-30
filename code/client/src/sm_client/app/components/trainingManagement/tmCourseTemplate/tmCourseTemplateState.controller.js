// LINT_TAG E8644374A1E3BE71385801E9F1832B50D22EE430026DD4AE6C8697D4B14D0BCD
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