'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeOperationNotesController extends ShopFloorExecutionController {
    constructor(sfeOperationNotesService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeOperationNotes', dataService, shopfloorexecutiondomain, sfeOperationNotesService, $state, $stateParams, $q, $scope, $timeout, $location);
        
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "OPERATION_NOTES",  
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "",
                bindValue: "",
                ngChangeEventName: "",
                attachmentSettingsName: "",
                attachmentSaveEventName: ""
            },
        ]
    }
    

}

export default SfeOperationNotesController;
