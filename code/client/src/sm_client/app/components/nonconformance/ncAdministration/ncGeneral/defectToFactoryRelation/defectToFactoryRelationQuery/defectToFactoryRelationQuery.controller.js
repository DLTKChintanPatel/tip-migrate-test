// LINT_TAG 85421A422B3FA5E410099367F0580246E7402944F68646631C86131B5862F1D1
'use strict';
import $log from 'hlog';
import defectToFactoryRelationController from '../defectToFactoryRelation.controller';
import { openDefectCodeFindForm } from '../../../../../common/defectCodeFindForm/defectCodeFindForm.controller';

class defectToFactoryRelationQueryController extends defectToFactoryRelationController {
    constructor(defectToFactoryRelationQueryService, dataService, $state, defecttofactoryrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('defectToFactoryRelationQuery', dataService, defecttofactoryrelationdomain, defectToFactoryRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = defecttofactoryrelationdomain;
        this.defectToFactoryRelationQueryService = defectToFactoryRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("defectToFactoryRelationQuery tip:logout");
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

    queryDefect() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "defectCode":   this.queryData.defectCode ? this.queryData.defectCode.toUpperCase() : "",
            "defLongDesc":  this.queryData.defLongDesc ? this.queryData.defLongDesc : "",
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getDefectList(params)
            .then(data => {
                $log.info('DefectList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalDefectWarningModal').modal('show');
                } else {
                    this.domain.originalGridData = data.data.defectList;
                    this.domain.selectedDefectIndex = -1;
                    this.domain.selectedDefect = null;
                    this.domain.gridSettings = {};
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.defecttofactoryrelation.defecttofactoryrelationlist');
    }

    //Find Form Start

    openDefectCodeFindForm () {
        angular.element( '#defectCodeFindForm' ).modal( 'show' );
        openDefectCodeFindForm( this );
    }

    defectCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#defectCodeFindForm' ).modal( 'hide' );
        this.queryData.defectCode = selectedRow[0].defectCode;
        this.queryData.defLongDesc = selectedRow[0].defLongDesc;
    }

    //Find Form End

    clearDefect() {
        this.queryData = [];
        this.domain.usingChildren = false;
    }
}

export default defectToFactoryRelationQueryController;