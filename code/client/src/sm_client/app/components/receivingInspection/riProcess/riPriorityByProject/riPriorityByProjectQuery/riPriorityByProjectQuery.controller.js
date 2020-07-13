// LINT_TAG C74C883B3C0F539DF101B30976D278CB9F31B9E19B2F015121DDD155F8C3B2E0
'use strict';
import $log from 'hlog';
import RiPriorityByProjectController from '../riPriorityByProject.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';

class RiPriorityByProjectQueryController extends RiPriorityByProjectController {
    constructor(riPriorityByProjectQueryService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByProjectService, messageDialogBoxService) {
        super("riPriorityByProjectQuery", riPriorityByProjectService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByProjectQueryService = riPriorityByProjectQueryService;
        this.parentScope = $scope.$parent.$parent;
        this.projectMRUValues = this.dataService.getMRUList('projectMRU');
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {};
    }

    query() {
        $log.info( 'query' );
        let params = {
            "project":         this.domain.query.project,
            "inspPriority":    this.domain.query.inspPriority,
            "businessUnit":    this.userData.businessUnit,
            "onlyWithProject": true
        };
        this.updateMRUs();
        this.riPriorityByProjectQueryService.getRiPriorityList( params )
            .then( data => {
                $log.info( 'riPriorityList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riPriorityList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.riprioritybyproject.riprioritybyprojectlist');
                }
            } );
    }

    updateMRUs () {
        if (this.domain.query.project) {
            this.dataService.addMRUEntry('projectMRU', this.domain.query.project);
        }
    }

    openProjectFindForm() {
        this.findFormLoaded.project = true;
        setTimeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.query.project = selectedRows[0].project;
            this.domain.query.contract = selectedRows[0].contract;
            this.domain.query.priority = selectedRows[0].priorityRating;
        }
        angular.element('#projectQuery').modal('hide');
    }
}

export default RiPriorityByProjectQueryController;
