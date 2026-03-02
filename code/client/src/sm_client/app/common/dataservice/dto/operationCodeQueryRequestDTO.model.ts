import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface OperationCodeQueryRequestDTO extends BaseRequestDTO{
      GOperationPk?: number;
      operationCode?: string;
      operationDesc?: string;
      rStatus?: string;
      defectPopupSn?: number;
      appliesToIp?: string;
      appliesToRouting?: string;
      appliesToNc?: string;
      appliesToSpc?: string;
      appliesToTc?: string;
      appliesToMfg?: string;
      businessUnit?: string;
      useAsDevhistRec?: string;
      routeCode?: string;
      launchExternalType?: string;
      opControlFromHost?: string;
      opControlInspection?: string;
      opControlManufacturing?: string;
      opControlOsp?: string;
      reworkStep?: string;
      useForFaiProcessing?: string;
      useFactoryToOperation?: string;
      factory?: string;
    //optional query parameter
      allowQueryLbuCodeMaint?: string;
    //extension table
      reqSfeWitness?: string;
      customDataCaptureEnabled?: string;
      segmentType?: string;
      segmentName?: string;
      defaultSegmentLabel?: string;
      planNumber?: number;
      planRevision?: number;
      commonOperation?: string;
      cloneAssociatedSpecInst?: string;
      approvalGroup?: string;
      inspectApprovalGrp?: string;
      alwProcOpenActionItem?: string;

      opCodeList?: string[];
      filterOpcodeFindForm?: string;
      allowProcessPreReleaseTcm?: string;
      allowGrpOpCompletion?: string;
    //filter based on sfe params
     launchExternalTypeList?: string[];
     queryLbu:boolean;
}
