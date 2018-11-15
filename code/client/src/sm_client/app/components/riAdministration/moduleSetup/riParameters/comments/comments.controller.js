// LINT_TAG 8D2F24F3220B0778D42CA2E63CEB780203D3ED1B4FBF1CE2DAB2E0C7438849B4
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class CommentsController extends RiParametersController {
    constructor(commentsService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("comments", commentsService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.commentsService = commentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
    }

}

export default CommentsController;
