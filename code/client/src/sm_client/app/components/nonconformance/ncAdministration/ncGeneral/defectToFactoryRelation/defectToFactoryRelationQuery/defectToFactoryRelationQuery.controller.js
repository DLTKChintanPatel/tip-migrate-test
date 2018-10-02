// LINT_TAG E4EB68ADE6ED112E01E1E6E017E752D5072DCA0801CB267AF3DB6EA90582BD80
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
    }

    //Find Form End

    clearDefect(){
        this.queryData = [];
    }
}

export default defectToFactoryRelationQueryController;