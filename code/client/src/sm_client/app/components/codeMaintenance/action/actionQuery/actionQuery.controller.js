// LINT_TAG 52637714551918F05B194B46B2610E1FB657F8B7464DEF122CC0017E93027EDF
'use strict';
import $log from 'hlog';
import ActionController from '../action.controller';

class ActionQueryController extends ActionController {
    constructor(actionQueryService, dataService, $state, actionDomain, $stateParams, $q, $scope, $location, $timeout, actionService, messageDialogBoxService) {
        super("actionQuery", actionService, dataService, $state, actionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.actionQueryService = actionQueryService;
        this.parentScope = $scope.$parent.$parent;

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
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {
            "active":        true,
            "usingChildren": false
        };
    }

    query() {
        $log.info( 'query' );
        let params = {
            "actionCode":          this.domain.query.actionCode,
            "actionCodeDesc":      this.domain.query.actionCodeDesc,
            "isReplacementAction": this.domain.query.isReplacementAction === true ? 'T' : this.domain.query.isReplacementAction === false ? 'F' : null,
            "RStatus":             this.domain.query.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.query.usingChildren
        };
        this.actionQueryService.listActionCodes( params )
            .then( data => {
                $log.info( 'actionList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.actionCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.action.actionlist');
                }
            } );
    }
}

export default ActionQueryController;
