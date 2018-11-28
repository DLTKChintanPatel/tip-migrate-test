// LINT_TAG 3C314FD1279888A0EDE3EC863DDAA69EE46931FC5A974DFB4F96FF815C9EFFCE
'use strict';
import $log from 'hlog';
import RiPriorityByProjectController from '../riPriorityByProject.controller'

class RiPriorityByProjectQueryController extends RiPriorityByProjectController {
    constructor(riPriorityByProjectQueryService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByProjectService, messageDialogBoxService) {
        super("riPriorityByProjectQuery", riPriorityByProjectService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByProjectQueryService = riPriorityByProjectQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.query = {};
    }

    query(){
        $log.info( 'query' );
        let params = {
            project: this.domain.query.project,
            inspPriority: this.domain.query.inspPriority,
            businessUnit: this.userData.businessUnit
        };
        this.riPriorityByProjectQueryService.getRiPriorityList( params )
            .then( data => {
                $log.info( 'riPriorityByProjectList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riPriorityByProjectList.map(row => {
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
  
}

export default RiPriorityByProjectQueryController;
