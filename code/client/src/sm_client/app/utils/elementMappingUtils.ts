import { ModelTypes, ObjectKeyOfElement } from "../types/tipBasicTypes";

export function getElementToCmTypeFlowOverMap(): ObjectKeyOfElement {
    return {
        supplier: "flowOverSupplier",
        partNumber: "flowOverPartNumber",
        contract: "flowOverContract",
        project: "flowOverProject",
        poNumber: "flowOverPoNumber",
        productGroup: "flowOverProductGroup",
        programCode: "flowOverProgramCode",
        planner: "flowOverPlanner",
        customer: "flowOverCustomer",
        productSubGroup: "flowOverProductSubGroup",
        manufacturerPartNumber: "flowOverManufacturerPartNumber",
        partCriticality: "flowOverPartCriticality",
        salesOrderNumber: "flowOverSalesOrderNumber",
        salesOrderLineNumber: "flowOverSalesOrderLineNumber",
        siteCode: "flowOverSiteCode",
        buyer: "flowOverBuyer",
        priorityRating: "flowOverPriority",
        releaseNumber: "flowOverReleaseNumber",
        partRevision: "flowOverPartRevision",
        commodityCode: "flowOverCommodityCode",
        summary: "flowOverSummary",
        endUsePartModelNumber: "flowOverEndUsePartModelNumber",
        partDescription: "flowOverPartDescription",
        poLineNumber: "flowOverPoLineNumber",
        changeDescription: "flowOverChangeDescription"
    }
}

export function getElementToExtendedCmRecordMap(): ObjectKeyOfElement {
    return {
        supplier: "cmSupplier",
        partNumber: "cmPn",
        contract: "cmContract",
        project: "cmProject",
        poNumber: "cmPo",
        productGroup: "productGroup",
        programCode: "cmProgramcode",
        planner: "planner",
        customer: "customerNumber",
        productSubGroup: "productSubgroup",
        manufacturerPartNumber: "mfgPartNumber",
        partCriticality: "cmPartCriticality",
        salesOrderNumber: "salesOrderNumber",
        salesOrderLineNumber: "salesOrderLineNumber",
        siteCode: "siteCode",
        buyer: "cmBuyer",
        priorityRating: "cmPriority",
        releaseNumber: "releaseNum",
        partRevision: "cmPnRev",
        commodityCode: "cmCommodity",
        summary: "cmSummary",
        endUsePartModelNumber: "cmModelNumber",
        partDescription: "partDescription",
        poLineNumber: "cmLn",
        changeDescription: "changeDescMtsn"
    }
}

export function getElementToExtendedCaRecordMap(): ObjectKeyOfElement {
    return {
        supplier: "caSupplier",
        partNumber: "caPn",
        contract: "caContract",
        project: "caProject",
        poNumber: "caPo",
        productGroup: "productGroup",
        programCode: "caProgramcode",
        planner: "planner",
        customer: "customerNumber",
        productSubGroup: "productSubgroup",
        manufacturerPartNumber: "mfgPartNumber",
        partCriticality: "caPartCriticality",
        salesOrderNumber: "salesOrderNumber",
        salesOrderLineNumber: "salesOrderLineNumber",
        siteCode: "siteCode",
        buyer: "caBuyer",
        priorityRating: "caPriority",
        releaseNumber: "releaseNum",
        partRevision: "caPnRev",
        commodityCode: "caCommodity",
        summary: "caSummary",
        endUsePartModelNumber: "caModelNumber",
        partDescription: "partDescription",
        poLineNumber: "caLn"
    }
}

export function getElementToObjectMapping(type: ModelTypes): ObjectKeyOfElement {
    switch(type) {
        case(ModelTypes.CmType):
            return getElementToCmTypeFlowOverMap();
        case(ModelTypes.ExtendedCmRecord):
            return getElementToExtendedCmRecordMap();
        case(ModelTypes.ExtendedCaRecord):
            return getElementToExtendedCaRecordMap();
        default:
            return {};
    }
}