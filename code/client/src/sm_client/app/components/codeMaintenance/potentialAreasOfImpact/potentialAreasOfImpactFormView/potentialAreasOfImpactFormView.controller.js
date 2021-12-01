// LINT_TAG BA2DD5463C886E38A59963E2DE515079688D10ACEC972116AB11E63461095227
'use strict';

import $log from 'hlog';
import PotentialAreasOfImpactController from './../potentialAreasOfImpact.controller';

class PotentialAreasOfImpactFormViewController extends PotentialAreasOfImpactController {
    constructor(potentialAreasOfImpactFormViewService, dataService, $state, potentialAreasOfImpactDomain, $stateParams, $q, $scope, $timeout, potentialAreasOfImpactService, messageDialogBoxService) {
        super('potentialAreasOfImpactFormView', dataService, potentialAreasOfImpactDomain, potentialAreasOfImpactService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.potentialAreasOfImpactFormViewService = potentialAreasOfImpactFormViewService;

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on('LANGUAGE_READY', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('RECORD_CHANGED', function(event, arg) {
            self.loadData();
            self.setUserAccess();
        });

        $scope.$on('SAVE_DATA', function(event, arg) {
            if (!self.segmentRecord.potAreaOfImpactName || self.segmentRecord.potAreaOfImpactName === '') {
                self.messageDialogBoxService.show(self.getVariMessage("PLEASE_ENTER_POTENTIAL_AREA_OF_IMPACT"), self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.saveFormData();
            }
        });

        $scope.$on('CANCEL_DATA', function(event, arg) {
            self.cancelChanges();
        });

        $scope.$on('CREATE_RECORD', function(event, arg) {
            self.initNew();
        });

        this.loadData();
        this.setUserAccess();

        if (this.domain.isNew) {
            this.initNew();
        }
    }

    setUserAccess() {
        this.viewOnly = false;
        if (this.segmentRecord && !this.isNullOrUndefined(this.segmentRecord.potAreaOfImpactName)) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.domain.screenIsViewOnly ? true : false;
            this.viewOnly = ((this.segmentRecord.RStatus == 'I') || (this.domain.screenIsViewOnly));
        } else {
            this.domain.deleteDisable = true;
            if (this.domain.isNew) {
                this.domain.createNewDisable = true;
            } else {
                this.domain.createNewDisable = this.domain.active && !this.domain.screenIsViewOnly ? false : true;
                this.viewOnly = true;
            }
        }
        this.domain.screenIsViewOnly =  this.viewOnly;
    }

    loadData() {
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = null;
        }
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
    }

    initNew() {
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.segmentRecord = {};
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.RStatus = "A";
        this.segmentRecord.revisedBy = this.userData.loginId;
        this.segmentRecord.potAreaOfImpactName = "";
        this.domain.isNew = true;
        this.domain.saveDataDisable = false;
    }

    saveFormData() {
        if (this.isNullOrEmpty(this.segmentRecord.potAreaOfImpactName)) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_POTENTIAL_AREA_OF_IMPACT"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.segmentRecord.dateRevised = this.dateToFrmtDateDetailedWithoutAmPm(this.segmentRecord.dateRevised);
            this.updateRecord(this.segmentRecord, "A");
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
    }

    cancelChanges() {
        if (this.domain.isNew) {
            this.domain.isNew = false;
        }
        this.loadData();
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
    }

    cleanup(eventType, event) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( !this.domain.saveDataDisable ) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default PotentialAreasOfImpactFormViewController;
