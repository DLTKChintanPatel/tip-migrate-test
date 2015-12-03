import angular from 'angular';
import './ipinspection/ipinspection.component';
import NcListing from './nclisting/nclisting';
import NcShowHeader from './ncshowheader/ncshowheader';
import NcSerialNumbers from './ncserialnumbers/ncserialnumbers';
import NcReAssign from './ncreassign/ncreassign';
import NcCreate from './nccreate/nccreate';
import NcSerialCreate from './ncserialcreate/ncserialcreate';
import NcTaskPlan from './nctaskplan/nctaskplan';
import NcSelectLogin from './ncselectlogin/ncselectlogin';
import NcCreateSerialNumbers from './nccreatesn/nccreatesn';
import NcClosure from './ncclosure/ncclosure';
import nonconformance from './nonconformance/nonconformance';
import traceableconfiguration from './traceableconfiguration/traceableconfiguration';
import TcOperationConfig from './tcoperationconfig/tcoperationconfig';
import TcDeviceApproval from './tcdeviceapproval/tcdeviceapproval';
import WoStatus from './wostatus/wostatus';

export default angular.module('app.components', [
    'app.ipinspection',
    NcListing.name,
    NcShowHeader.name,
    NcSerialNumbers.name,
    NcReAssign.name,
    NcCreate.name,
    NcSerialCreate.name,
    NcTaskPlan.name,
    NcSelectLogin.name,
    NcCreateSerialNumbers.name,
    NcClosure.name,
    traceableconfiguration.name,
    TcOperationConfig.name,
    TcDeviceApproval.name,
    WoStatus.name
]);
