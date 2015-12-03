import angular from 'angular';
import './ipinspection/ipinspection.component';
import './traceableconfiguration/traceableconfiguration';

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
//<<<<<<< HEAD

//import traceableconfiguration from './traceableconfiguration/traceableconfiguration';
//=======
//import nonconformance from './nonconformance/nonconformance';

import WoStatus from './wostatus/wostatus';
//>>>>>>> develop

export default angular.module('app.components', [
    'app.ipinspection',
    'app.traceableConfiguration',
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
    WoStatus.name
]);
