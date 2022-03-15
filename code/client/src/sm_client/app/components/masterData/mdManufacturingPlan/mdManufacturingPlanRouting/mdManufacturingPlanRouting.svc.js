// LINT_TAG 1C720744DDE8F9ADDB9710123BAB012433B6F95178402AD986CD7A1EAF12D37B
'use strict';
import lodash from 'lodash';
class MdManufacturingPlanRoutingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    static factory ( dataService ) {
        return new MdManufacturingPlanRoutingService( dataService );
    }
}

MdManufacturingPlanRoutingService.factory.$inject = [ 'dataService' ];
export default MdManufacturingPlanRoutingService;

export function getUserDecisionOnFromHostValue(scope, operationStepsToBeCopiedFrom, existingOperationSteps, messageDialogBoxService) {
    let deferred = scope.$q.defer();

    let copyStepsAsHostObj = getDefaultCopySetpsAsHostObj();

    if (lodash.isEmpty(operationStepsToBeCopiedFrom) || !messageDialogBoxService) {
        deferred.resolve(copyStepsAsHostObj);
        return deferred.promise;
    }

    let nonMatchingStepsFromHost = hasAnyNonMatchingStepsFromHostToBeCopied(operationStepsToBeCopiedFrom, existingOperationSteps);

    copyStepsAsHostObj.nonMatchingStepsFromHost = nonMatchingStepsFromHost;

    if (!lodash.isEmpty(nonMatchingStepsFromHost)) {
        messageDialogBoxService.show(scope.getVariMessage("YOU_HAVE_SELECTED_HOST_STEP_RECORDS_TO_COPY_DO_YOU_WANT_TO_COPY_THEM_AS_HOST_RECORDS"), scope.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == scope.enums.MESSAGE_DIALOG_BOX.YES) {
                copyStepsAsHostObj.copyAsHostForNonMatchingStepsFromHost = "T";
                deferred.resolve(copyStepsAsHostObj);
            } else {
                deferred.resolve(copyStepsAsHostObj);
            }
        });
    } else {
        deferred.resolve(copyStepsAsHostObj);
    }

    return deferred.promise;
}

function hasAnyNonMatchingStepsFromHostToBeCopied(operationStepsToBeCopiedFrom, existingOperationSteps) {
    if (lodash.isEmpty(existingOperationSteps)) {
        return operationStepsToBeCopiedFrom.filter(operationStep => operationStep.fromHost == "T");
    }

    let nonMatchingStepsFromHost = [];
    operationStepsToBeCopiedFrom.forEach(operationStep => {
        if (!existingOperationSteps.some(step => step.stepOrder == operationStep.stepOrder && step.stepOrderSub == operationStep.stepOrderSub)
            && operationStep.fromHost == "T") {
            nonMatchingStepsFromHost.push(operationStep);
        }
    });
    return nonMatchingStepsFromHost;
}

function getDefaultCopySetpsAsHostObj() {
    return {
        "nonMatchingStepsFromHost":              [],
        "copyAsHostForNonMatchingStepsFromHost": "F"
    };
}