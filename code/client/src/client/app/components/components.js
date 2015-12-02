import angular from 'angular';
import Ipinspection from './ipinspection/ipinspection';
import IpinspectionDetail from './ipinspectiondetail/ipinspectiondetail';
import IpshowHeader from './ipshowheader/ipshowheader';
import Iptraceability from './iptraceability/iptraceability';
import IpncCriteriaSelect from './ipnccriteriaselect/ipnccriteriaselect';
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
import TcOperationConfig from './tcoperationconfig/tcoperationconfig';
import TcDeviceApproval from './tcdeviceapproval/tcdeviceapproval';
import WoStatus from './wostatus/wostatus';

export default angular.module('app.components', [
    Ipinspection.name,
    IpinspectionDetail.name,
    IpshowHeader.name,
    Iptraceability.name,
    IpncCriteriaSelect.name,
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
    TcOperationConfig.name,
    TcDeviceApproval.name,
    WoStatus.name
]);
