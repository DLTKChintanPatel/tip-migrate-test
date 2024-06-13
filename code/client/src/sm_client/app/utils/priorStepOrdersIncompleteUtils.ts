import { ShopFloorWorkOrderStep } from "../components/shopFloorExecution/shopFloorExecution.types";
import { isNullOrEmpty, isNullOrUndefined } from "./objectUtils";
import { buildfailedOpCode } from "./tipUtils";

export function priorStepOrdersIncomplete (row: ShopFloorWorkOrderStep, gridData: ShopFloorWorkOrderStep[], failedOpCodeList: any[]) {
    let response = null;
    failedOpCodeList = [];
    if (row && gridData && gridData.length > 1 && row.preventIfPriorIncomplete == "T") {
        let selectedRowIndex: number = gridData.findIndex(gWoOperationStep => gWoOperationStep.gworkOrderOperStepsPk === row.gworkOrderOperStepsPk);
        for (let i = 0;i < selectedRowIndex;i++) {
            if (isIncompletePriorStepOrder(gridData[i], gridData)
            && !(row.alternateGrp && row.alternateGrp === gridData[i].alternateGrp && row.stepOrder != gridData[i].stepOrder)) {
                response = gridData[i].operationCode;
                failedOpCodeList.push(buildfailedOpCode(gridData[i]));
            }
        }
    }
    return response;
}

export function isIncompletePriorStepOrder(operationStep: ShopFloorWorkOrderStep, operationStepList: ShopFloorWorkOrderStep[]): boolean {
    return (!isAlternateGroupComplete(operationStep, operationStepList) && (operationStep.operationStatus != "C"
            && operationStep.launchExternalType != "P") && !(operationStep.altOperation == 'Y' && isNullOrEmpty(operationStep.alternateGrp)));
}

export function isAlternateGroupComplete(operationStep: ShopFloorWorkOrderStep, operationStepList: ShopFloorWorkOrderStep[]): boolean {
    let alternateGrp: number = operationStep.alternateGrp;
    if (isNullOrUndefined(alternateGrp)) {
        return false;
    }
    let completedAlternateOperation = operationStepList.find(operation => operation.alternateGrp === alternateGrp && operation.stepOrder != operationStep.stepOrder  && operation.operationStatus === "C");
    return !!completedAlternateOperation;
}