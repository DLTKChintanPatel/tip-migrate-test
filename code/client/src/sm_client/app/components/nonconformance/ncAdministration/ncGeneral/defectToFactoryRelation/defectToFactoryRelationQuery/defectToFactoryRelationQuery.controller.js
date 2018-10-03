// LINT_TAG 4A04B73686116113D0678011267B25B1D8CBE622ADCBC8BDD6EF1708322A01BC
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
            businessUnit: this.userData.businessUnit,
            defectCode: this.queryData.defectCode ? this.queryData.defectCode.toUpperCase() : "",
            defLongDesc: this.queryData.defLongDesc ? this.queryData.defLongDesc : "",
        }
        this.dataService.getDefectList(params)
            .then(data => {
                $log.info('DefectList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalDefectWarningModal').modal('show');
                }
                else {
                    this.domain.defectList = data.data.defectList;
                    this.domain.selectedDefect = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab(){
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

    clearDefect(){
        this.queryData = [];
    }
}

export default defectToFactoryRelationQueryController;