// LINT_TAG 5CB045BE06C16EEBB215CB7927D33CD7A07CCFFDDCEFBCB7FCC71E5E6E58B8BA

'use strict';
import TmCourseTemplateController from '../tmCourseTemplate.controller';

class TmCourseTemplateCourseController extends TmCourseTemplateController {
    constructor ( dataService, tmCourseTemplateDomain, tmCourseTemplateService, tmCourseTemplateCourseService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( 'tmCourseTemplateCourse', dataService, tmCourseTemplateDomain, tmCourseTemplateService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = tmCourseTemplateDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmCourseTemplateCourseService = tmCourseTemplateCourseService;
        this.vari = this.dataService.returnLanguage();

        this.domain.isScreenReadOnly = $stateParams && $stateParams.accessType && $stateParams.accessType == "E";

        $scope.$on( 'tip:logout', () => {
            $log.info( "tmCourseTemplateCourse tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        });

        let self = this;
    }

    dataChanged() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    cancelData() {
        this.domain.currentSelectedRecord = Object.assign(this.domain.currentSelectedRecord, this.domain.originalRecord);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    createNew() {
        this.domain.currentSelectedRecord = {
            tmCourseTemplatesPk: 0,
        };
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
    }
}

export default TmCourseTemplateCourseController;
