// LINT_TAG 94469443ED7D7B4A12771D43087D185878252DCEF1C535FF922286C438C50624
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
        this.domain.queryData = {
            includeChild: false,
            active: true
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            project: this.domain.queryData.project,
            priority: this.domain.queryData.priority,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.queryData.includeChild
        };
        this.riPriorityByProjectQueryService.getRiPriorityByProjectList( params )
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
