// LINT_TAG A94C70D73C58DB6681BEF94048CE52E584A031EBB406E08B78C994B383278BC0
'use strict';

import PotentialAreasOfImpactController from '../potentialAreasOfImpact.controller';

class PotentialAreasOfImpactQueryController extends PotentialAreasOfImpactController {
    constructor(potentialAreasOfImpactQueryService, dataService, $state, potentialAreasOfImpactDomain, $stateParams, $q, $scope, $timeout, potentialAreasOfImpactService, messageDialogBoxService) {
        super('potentialAreasOfImpactQuery', dataService, potentialAreasOfImpactDomain, potentialAreasOfImpactService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.potentialAreasOfImpactQueryService = potentialAreasOfImpactQueryService;
        this.initializeVariables();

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
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables() {
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
        this.setAppliesToCheckBox();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }


    queryData() {
        $log.info( 'queryData' );
        let params = {
            "workCenter":   this.domain.queryData.potentialAreasOfImpact,
            "businessUnit": this.userData.businessUnit,
            "rStatus":      this.domain.active == true ? "A" : "I",
        };
        this.dataService.getPotentialAreasOfImpactList( params )
            .then( data => {
                $log.info( 'getPotentialAreasOfImpactList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.potentialAreasOfImpactList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }

    // performQuery() {
    //     let params = {
    //         "category":     this.domain.queryData.category,
    //         "categoryDesc": this.domain.queryData.categoryDesc,
    //         "businessUnit": this.userData.businessUnit,
    //         "RStatus":      this.domain.active ? "A" : "I",
    //         "appliesToCa":  this.domain.queryData.appliesToCa != null ? (this.domain.queryData.appliesToCa ? "T" : "F") : null,
    //         "appliesToApq": this.domain.queryData.appliesToApq != null ? (this.domain.queryData.appliesToApq ? "T" : "F") : null,
    //         "appliesToFme": this.domain.queryData.appliesToFme != null ? (this.domain.queryData.appliesToFme ? "T" : "F") : null,
    //         "appliesToRsk": this.domain.queryData.appliesToRsk != null ? (this.domain.queryData.appliesToRsk ? "T" : "F") : null
    //     };
    //     this.potentialAreasOfImpactQueryService.getGCategoryList(params).then(data =>{
    //         if (data.message) {
    //             this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             this.domain.potentialAreasOfImpactGridData = data.gCategoryList ? data.gCategoryList : [];
    //             this.domain.firstLoad = true;
    //             this.domain.currentSelectedRecord = null;
    //             this.$state.go("app.codemaintenance.potentialareasofimpact.potentialareasofimpactlist");
    //         }
    //     });
    // }

    // clear() {
    //     this.domain.active = true;
    //     this.domain.clearQueryData();
    //     this.setAppliesToCheckBox();
    // }

    // setAppliesToCheckBox() {
    //     switch (this.domain.module) {
    //         case "CA":
    //             this.domain.queryData.appliesToCa = true;
    //             break;
    //         case "APQ":
    //             this.domain.queryData.appliesToApq = true;
    //             break;
    //     }
    // }
}

export default PotentialAreasOfImpactQueryController;
