// LINT_TAG 473E55E03DDB970D0AFA87D9838650D541CE498EF388119D60B5401617474738
'use strict';
import $log from 'hlog';
import defectLocationToDefectRelationController from '../defectLocationToDefectRelation.controller';
import { openDefectLocationFindForm } from '../../../../../common/defectLocationFindForm/defectLocationFindForm.controller';

class defectLocationToDefectRelationQueryController extends defectLocationToDefectRelationController {
    constructor(defectLocationToDefectRelationQueryService, dataService, $state, defectlocationtodefectrelationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('defectLocationToDefectRelationQuery', dataService, defectlocationtodefectrelationdomain, defectLocationToDefectRelationQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = defectlocationtodefectrelationdomain;
        this.defectLocationToDefectRelationQueryService = defectLocationToDefectRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];
        this.queryData.defectLocation = "";
        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("defectLocationToDefectRelationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    queryDefectLocation() {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "defectLocation": this.queryData.defectLocation ? this.queryData.defectLocation.toUpperCase() : "",
            "defectLocDesc":  this.queryData.defectLocDesc ? this.queryData.defectLocDesc : "",
            "queryLbu":       this.domain.usingChildren
        };
        this.dataService.getNcdefectLocationList(params)
            .then(data => {
                $log.info('DefectLocationList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalDefectLocationWarningModal').modal('show');
                } else {
                    this.domain.defectLocationList = data.data.defectLocationList;
                    this.domain.selectedDefectLocation = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.defectlocationtodefectrelation.defectlocationtodefectrelationlist');
    }

    //Find Form Start

    openDefectLocationFindForm () {
        angular.element( '#defectLocationQuery' ).modal( 'show' );
        let moduleType = "NC";
        openDefectLocationFindForm( this, moduleType, false );
    }

    defectLocationFindFormGridClickOK ( selectedRow ) {
        angular.element( '#defectLocationQuery' ).modal( 'hide' );
        this.queryData.defectLocation = selectedRow.defectLocation;
        this.queryData.defectLocDesc = selectedRow.defectLocDesc;
    }

    //Find Form End

    clearDefectLocation() {
        this.queryData = [];
        this.domain.usingChildren = false;
    }
}

export default defectLocationToDefectRelationQueryController;