// LINT_TAG 7E404D8E62D05191D30AB41C0AC32A9CC6769476C90E97875DFCA618C5C8C390

'use strict';
import ComponentController from './../../components.controller';
import Enums from './../../common/enums';

class TmCourseTemplateController extends ComponentController {
    constructor ( name, dataService, tmCourseTemplateDomain, tmCourseTemplateService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope );
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = tmCourseTemplateDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmCourseTemplateService = tmCourseTemplateService;
        this.enums = new Enums();
        this.vari = this.dataService.returnLanguage();

        this.domain.isScreenReadOnly = $stateParams && $stateParams.accessType && $stateParams.accessType == "E";

        $scope.$on( 'tip:logout', () => {
            $log.info( "tmCourseTemplate tip:logout" );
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

    saveData() {
        const params = {
            tmCourseTemplate: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }

        return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
            $log.info( 'tmjobCode: ', data );
            if ( data.message ) {
                this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.currentSelectedRecord = data.tmCourseTemplate;
                if ( this.domain.newRecord == true ) {
                    this.domain.originalGridData.push( data.tmCourseTemplate );
                    this.domain.tmCourseTemplateListData = angular.copy(this.domain.originalGridData);
                    this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                } else {
                    this.domain.originalGridData[this.domain.currentRecordIndex] = data.tmCourseTemplate;
                }
                this.domain.saveCancel();
            }
        })
    }

    deleteData() {
        const params = {
            tmCourseTemplate: {...this.domain.originalRecord, rstatus: "I"},
            businessUnit: this.userData.businessUnit
        }

        return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tmCourseTemplateListData.splice(
                    this.domain.tmCourseTemplateListData.indexOf(this.domain.currentSelectedRecord),
                    1
                );
                this.domain.saveCancel();
            }
        })
    }

    reactivateData() {
        const params = {
            tmCourseTemplate: {...this.domain.originalRecord, rstatus: "A"},
            businessUnit: this.userData.businessUnit
        }

        return this.tmCourseTemplateService.saveUpdateTmCourseTemplate(params).then(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(this.vari[0][data.message] || data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tmCourseTemplateListData.splice(
                    this.domain.tmCourseTemplateListData.indexOf(this.domain.currentSelectedRecord),
                    1
                );
                this.domain.saveCancel();
            }
        })
    }
}

export default TmCourseTemplateController;
