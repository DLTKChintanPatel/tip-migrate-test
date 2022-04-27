// LINT_TAG AF62772A1C453948345326C73BE661E1E5BC4C2AC0CE619345E95CCB121FC233
'use strict';
import $log from 'hlog';
import MassDocReassignmentController from '../massDocReassignment.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class MassDocReassignmentQueryController extends MassDocReassignmentController {
    constructor(massDocReassignmentQueryService, dataService, $state, massdocreassignmentdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('massDocReassignmentQuery', dataService, massdocreassignmentdomain, massDocReassignmentQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = massdocreassignmentdomain;
        this.massDocReassignmentQueryService = massDocReassignmentQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("massDocReassignmentQuery tip:logout");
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

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        this.domain.setCurrentGridResults(this.domain.massDocReassignmentGridData);

        this.moduleListForAssignedTo = [
            { "value": 'AM', "text": this.vari[0].AM_MULTI_SELECT },
            { "value": 'CA', "text": this.vari[0].CA_MULTI_SELECT },
            { "value": 'CH', "text": this.vari[0].CH_MULTI_SELECT },
            { "value": 'DM', "text": this.vari[0].DM_MULTI_SELECT },
            { "value": 'NC', "text": this.vari[0].NC_MULTI_SELECT },
            { "value": 'SPR', "text": this.vari[0].SPR_MULTI_SELECT }
        ];
        this.moduleListForAuthor = [
            { "value": 'CA', "text": this.vari[0].CA_MULTI_SELECT },
            { "value": 'CH', "text": this.vari[0].CH_MULTI_SELECT },
            { "value": 'DM', "text": this.vari[0].DM_MULTI_SELECT },
            { "value": 'NC', "text": this.vari[0].NC_MULTI_SELECT },
            { "value": 'SPR', "text": this.vari[0].SPR_MULTI_SELECT }
        ];

        if (!this.$state.previousState.name.includes('massdocreassignment')) {
            this.initializeVariables();
        }
    }

    initializeVariables() {
        this.domain.queryObject.selectionLabel = this.vari[0].CLEAR;
        this.domain.queryObject.queryBy = "ASSIGNED";
        this.domain.queryObject.seqNumber = null;
        this.domain.queryObject.assignedTo = "";
        this.domain.queryObject.author = "";
        this.domain.queryObject.moduleListLocal = angular.copy(this.moduleListForAssignedTo);
        this.domain.queryObject.moduleList = angular.copy(this.moduleListForAssignedTo);
        this.domain.usingChildren = false;
    }

    queryByChanged() {
        if (this.domain.queryObject.queryBy == "ASSIGNED") {
            this.domain.queryObject.moduleListLocal = angular.copy(this.moduleListForAssignedTo);
            this.domain.queryObject.moduleList = angular.copy(this.moduleListForAssignedTo);
            this.domain.newAuthor = "";
        } else {
            this.domain.queryObject.moduleListLocal = angular.copy(this.moduleListForAuthor);
            this.domain.queryObject.moduleList = angular.copy(this.moduleListForAuthor);
            this.domain.newAssignedTo = "";
        }
    }

    selectionButtonClick() {
        if (this.domain.queryObject.selectionLabel == this.vari[0].CLEAR) {
            this.domain.queryObject.selectionLabel = this.vari[0].ALL_OPEN;
            this.domain.queryObject.moduleList = [];
        } else {
            this.domain.queryObject.selectionLabel = this.vari[0].CLEAR;
            this.domain.queryObject.moduleList = angular.copy(this.domain.queryObject.moduleListLocal );
        }
    }

    performQuery() {
        if (this.domain.queryObject.moduleList && this.domain.queryObject.moduleList.length > 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "seqNumber":    this.domain.queryObject.seqNumber,
                "assignedTo":   this.domain.queryObject.assignedTo,
                "author":       this.domain.queryObject.author,
                "moduleList":   this.domain.queryObject.moduleList.map(element => element.value),
                "queryLbu":     this.domain.usingChildren
            };
            this.massDocReassignmentQueryService.getMassDocReassignmentQueryList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#massDocReassignmentQueryWarningModal").modal("show");
                } else {
                    this.domain.clear();
                    // this.domain.headerFlagsReset();
                    this.domain.massDocReassignmentGridData = data.docList;
                    //this.domain.newQueryExecuted = true;
                    this.domain.newAssignedTo = "";
                    this.domain.newAuthor = "";
                    this.$state.go( 'app.massdocreassignment.massdocreassignmentlist' );
                }
            });
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEASE_ONE_MODULE;
            angular.element("#massDocReassignmentQueryWarningModal").modal("show");
        }
    }

    clearScreen() {
        this.initializeVariables();
    }

    openLoginIdFindFormModal() {
        if (this.domain.queryObject.queryBy == 'AUTHOR') {
            angular.element("#loginIdQuery").modal("show");
            openLoginIdFindForm(this, false);
        }
    }

    loginIdFindFormGridClickOK(selectedRowData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowData && selectedRowData[0].loginId) {
            this.domain.queryObject.author = selectedRowData[0].loginId;
        }
    }

    openAssignedToFindForm() {
        if (this.domain.queryObject.queryBy == 'ASSIGNED') {
            openPersonApprovalGroupModal(this, "MASS_DOC_REASSIGNMENT", false, false);
        }
    }

    approvalGroupFindFormGridClickOK(assignedToValue) {
        if (assignedToValue) {
            this.domain.queryObject.assignedTo = assignedToValue;
        }
    }
}

export default MassDocReassignmentQueryController;
