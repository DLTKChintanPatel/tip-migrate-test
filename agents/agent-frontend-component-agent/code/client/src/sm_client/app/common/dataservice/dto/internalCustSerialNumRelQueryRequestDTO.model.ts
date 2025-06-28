import {BaseRequestDTO} from "./baseRequestDTO.model";


export interface InternalCustSerialNumRelQueryRequestDTO extends BaseRequestDTO {
      operator ?: string;
      internalSerialNumber ?: string;
      assignRevision ?: string;
      partNumber ?: string;
      endUsePartModelNumber ?: string;
      workOrder ?: string;
      customerSerialNumber ?: string;
      salesOrderNumber ?: string;
      dateOfOperationFrom ?: Date;
      dateOfOperationTo ?: Date;
      assetIdentifier ?: string;
      assetNumber ?: string;
      project ?: string;
      contract ?: string;
      contractLine ?: string;
      customer ?: string;
      lastOperation ?: string;
      locationCode ?: string;
      stepOrder ?: number;
      subStepOrder ?: number;
      itemTypeE ?: string;
      itemTypeM ?: string;
      itemTypeP ?: string;
}
