// LINT_TAG AAEFEBEB265C90BB47FA4768429CCA5499968D26879C8FBB10CF8CBD31E752B
'use strict';
import TmCourseTemplateController from './tmCourseTemplate.controller';

class TmCourseTemplateStateController extends TmCourseTemplateController {
    constructor ( tmCourseTemplateService, dataService, $state, tmCourseTemplateDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'tmCourseTemplate', dataService, tmCourseTemplateDomain, tmCourseTemplateService, $state, $stateParams, $q, $scope, messageDialogBoxService );
        this.scope = $scope;
        this.timeout = $timeout;
        this.location = $location;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default TmCourseTemplateStateController;