// LINT_TAG 3989253278728F08E96A1F2319ACC6A36D412AAFED130413AFF58F471696FE01
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import {
    openZoomMemoForm
} from '../../../../common/zoomMemoForm/zoomMemoForm.controller';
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

        this.textarea = [
            {
                "id": "textarea1",
                "elementType": "textarea",
                "dataSourceName": "domain.currentSelectedRevision",
                "maxlength": 255,
                "bindValue": "unknown",
            }
        ];
        this.assignUILayoutDataSources(this.textarea);
        this.getAttachmentSettings();
    }

    getAttachmentSettings() {
        this.commentsAttachSettings = {
            "isViewOnly": false,
            "moduleType": "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    openZoomMemoForm(){
        this.zoomElement = this.textarea[0];
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

}

export default CommentsController;
