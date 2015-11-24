import angular from 'angular';
import Ipinspection from './ipinspection/ipinspection';
import IpinspectionDetail from './ipinspectiondetail/ipinspectiondetail';
import IpshowHeader from './ipshowheader/ipshowheader';
import Iptraceability from './iptraceability/iptraceability';
import IpncCriteriaSelect from './ipnccriteriaselect/ipnccriteriaselect';
import NcWorkFlow from './ncworkflow/ncworkflow';

export default angular.module('app.components', [
    Ipinspection.name,
    IpinspectionDetail.name,
    IpshowHeader.name,
    Iptraceability.name,
    IpncCriteriaSelect.name,
    NcWorkFlow.name
]);
