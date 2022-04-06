// LINT_TAG 93B633D9D29C9E1D0D85110C92E6D908C67405F0D27A3E0AC96D4B37A232BE86
'use strict';
import $log from 'hlog';
import TitleOccupationController from '../titleOccupation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';

class TitleOccupationQueryController extends TitleOccupationController {
    constructor(titleOccupationQueryService, dataService, $state, titleOccupationDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('titleoccupationquery', dataService, titleOccupationDomain, titleOccupationQueryService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        super.activate();
        this.titleOccupationQueryService = titleOccupationQueryService;
        this.dataService = dataService;
        this.domain = titleOccupationDomain;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.domain.isCreatingNewTitleOccupation = false;
        this.vari = this.dataService.returnLanguage();

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "titleOccupationList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        if (!this.$state.previousState.name.includes("app.codemaintenance.titleoccupation")) {
            this.domain.clearDomain();
        }
        this.initializeVariables();
    }

    initializeVariables() {
        this.titleOccupationQuery = {
            "activeRecords":  true,
            "includeChildBU": false
        };
    }

    clear() {
        this.initializeVariables();
    }

    performQuery() {
        let params = {
            "personnelTitle":     this.titleOccupationQuery.personnelTitle,
            "personnelTitleDesc": this.titleOccupationQuery.personnelTitleDesc,
            "rStatus":            this.titleOccupationQuery.activeRecords == true
                ? "A"
                : (this.titleOccupationQuery.activeRecords == false ? "I" : this.titleOccupationQuery.activeRecords),
            "includeChildBU": this.titleOccupationQuery.includeChildBU
        };

        this.titleOccupationQueryService.getTitleOccupationQueryResult(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.personnelTitleList) {
                    this.domain.titleOccupationGridData = data.personnelTitleList;
                } else {
                    this.domain.titleOccupationGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.gridSettings = {};
                if (this.domain.titleOccupationGridData.length == 1 && !this.titleOccupationQuery.activeRecords) {
                    this.domain.currentSelectedTitleOccupationRecord = this.domain.titleOccupationGridData[0];
                    this.$state.go("app.codemaintenance.titleoccupation.titleoccupationdetails");
                } else {
                    this.domain.currentSelectedTitleOccupationRecord = {};
                    this.$state.go("app.codemaintenance.titleoccupation.titleoccupationlist");
                }
            }
        });
    }
}

export default TitleOccupationQueryController;
