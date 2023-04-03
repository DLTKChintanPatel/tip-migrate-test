import { Ng2StateDeclaration } from "@uirouter/angular";
import { DeviceApproval } from "../../../traceableConfigurationAngular/deviceApproval/deviceApproval.component";

export const sfeTcDeviceApprovalState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval',
  url:  '/sfedeviceapproval',
  component: DeviceApproval,
};