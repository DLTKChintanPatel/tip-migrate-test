// LINT_TAG C862C9DB0BE0637D21842C51C2C0EEAB530AEF5D7D0211DD605B8735EAC7CBD5
'use strict';
var selfScope = {};
var parentScope = {};
import GridController from '../../grid/grid.controller';
import ComponentController from '../../components.controller';

class NcWorkflowHoldStatusPromptController extends ComponentController {
    constructor ( $state, $q, $scope, dataService, messageDialogBoxService ) {
        super('ncWorkflowHoldStatusPrompt', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.ncWorkflowHoldStatusGridContainer = this.enums.NC_WORKFLOW_HOLD_STATUS_GRID_CONTAINER;
        this.ncWorkflowHoldStatusGridGenericName = this.enums.NC_WORKFLOW_HOLD_STATUS_GRID_GENERIC_NAME;
        selfScope = this;
    }

    configure() {
        this.ncWorkflowHoldStatusGridData = [];
        this.ncWorkflowHoldStatusGridConfig = this.getNcWorkflowHoldStatusGridConfig();
        this.loadNcWorkflowHoldStatusList();
    }

    loadNcWorkflowHoldStatusList() {
        this.dataService.checkSerialsForNcHoldStatusWorkflow(selfScope.parentInfo).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                selfScope.deferred.reject();
            } else if (data.data.serialList && data.data.serialList.length > 0) {
                let showPrompt = true;
                if (selfScope.parentInfo.moduleType == "SFE" || selfScope.parentInfo.moduleType == "IP") {
                    let index = data.data.serialList.findIndex(row => row.hold == true);
                    if (index < 0) {
                        showPrompt = false;
                    }
                }
                if (showPrompt) {
                    this.ncWorkflowHoldStatusGridData = data.data.serialList;
                    let warningMessage = selfScope.parentInfo.moduleType == "NC" ?
                        this.getVariMessage("ONE_OR_MORE_SERIAL_UNDER_NC_WORKFLOW_AND_CANT_BE_ADDED_TO_SECOND_NC")
                        : this.getVariMessage("ONE_OR_MORE_SERIAL_UNDER_NC_WORKFLOW_AND_CANT_BE_TRANSACTED") ;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        angular.element('#ncWorkFlowHoldStatusPrompt').modal('show');
                    });
                    selfScope.deferred.reject();
                } else {
                    selfScope.deferred.resolve();
                }
            } else {
                selfScope.deferred.resolve();
            }
        });
    }

    getNcWorkflowHoldStatusGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getNcWorkflowHoldStatusGridColumns(this.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 550;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };

        return gridConfig;
    }

    getNcWorkflowHoldStatusGridColumns ( lang ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "caption":      lang.SERIAL_NUMBER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.serialNumber;
                    if (options.data.hold) {
                        container.css('background-color', '#FABEBE');
                    }
                },
            },
            {
                "alignment":    'center',
                "dataField":    'hold',
                "dataType":     'boolean',
                "caption":      lang.HOLD,
                "cellTemplate": function (container, options) {
                    $("<div>").dxCheckBox({
                        "value":    options.data.hold,
                        "readOnly": true
                    }).appendTo(container);
                    if (options.data.hold) {
                        container.css('background-color', '#FABEBE');
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ncNumber',
                "caption":   lang.NCNUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.NC_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'foundStepOrder',
                "dataType":  'number',
                "caption":   lang.FOUND_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'foundStepOrderSub',
                "dataType":  'number',
                "caption":   lang.FOUND_SUB_STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'holdStepOrder',
                "dataType":     'number',
                "caption":      lang.HOLD_STEP_ORDER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.holdStepOrder;
                    if (options.data.holdFailed) {
                        container.css('background-color', '#FABEBE');
                    }
                },
            },
            {
                "alignment":    'center',
                "dataField":    'holdStepOrderSub',
                "dataType":     'number',
                "caption":      lang.HOLD_SUB_STEP_ORDER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.holdStepOrderSub;
                    if (options.data.holdFailed) {
                        container.css('background-color', '#FABEBE');
                    }
                },
            },
            {
                "alignment":    'center',
                "dataField":    'reworkStepOrder',
                "dataType":     'number',
                "caption":      lang.REWORK_REPAIR_BEFORE_STEP_ORDER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.reworkStepOrder;
                    if (options.data.reworkFailed) {
                        container.css('background-color', '#FABEBE');
                    }
                },
            },
            {
                "alignment":    'center',
                "dataField":    'reworkStepOrderSub',
                "dataType":     'number',
                "caption":      lang.REWORK_REPAIR_BEFORE_SUB_STEP_ORDER,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.reworkStepOrderSub;
                    if (options.data.reworkFailed) {
                        container.css('background-color', '#FABEBE');
                    }
                },
            }
        ];
        return columns;
    }

    ncWorkFlowHoldStatusPromptOkClicked() {
        if (parentScope.ncWorkFlowHoldStatusPromptOkClicked) {
            parentScope.ncWorkFlowHoldStatusPromptOkClicked();
        }
    }
}

export function openNcWorkflowHoldStatusPrompt (scope, params, deferred) {
    selfScope.parentInfo = params;
    selfScope.deferred = deferred;
    parentScope = scope;
    selfScope.configure();
}

export default NcWorkflowHoldStatusPromptController;
