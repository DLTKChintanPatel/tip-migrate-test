// LINT_TAG 254F53E57B95229546790AF64CA08C839062E9D072DFA5551B7B19D5FF0CD247
'use strict';
import $log from 'hlog';
import ExportClassificationController from '../exportClassification.controller';

class ExportClassificationQueryController extends ExportClassificationController {
    constructor(exportClassificationQueryService, dataService, $state, exportClassificationDomain, $stateParams, $q, $scope, $location, $timeout, exportClassificationService, messageDialogBoxService) {
        super("exportClassificationQuery", exportClassificationQueryService, dataService, $state, exportClassificationDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.exportClassificationQueryService = exportClassificationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportClassificationService = exportClassificationService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.exportclassification")) {
            this.domain.clear();
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "exportClassification":     this.domain.queryData.exportClassification,
            "exportClassificationDesc": this.domain.queryData.exportClassificationDesc,
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "includeChild":             this.domain.includeChild
        };
        this.exportClassificationQueryService.getExportClassificationList(params)
            .then(data => {
                $log.info('exportClassificationList: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.exportClassificationList;
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.exportclassification.exportclassificationlist');
                }
            });
    }
}

export default ExportClassificationQueryController;
