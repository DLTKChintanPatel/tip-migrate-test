/**
 * Created by cmorton on 12/2/15.
 */
import angular from 'angular';

import Ipinspection from './ipinspection/ipinspection';
import IpinspectionDetail from './ipinspectiondetail/ipinspectiondetail';
import IpshowHeader from './ipshowheader/ipshowheader';
import Iptraceability from './iptraceability/iptraceability';
import IpncCriteriaSelect from './ipnccriteriaselect/ipnccriteriaselect';
import IpInspectionService from './ipinspection/ipinspection.svc';
import IpDetailService from './ipinspectiondetail/ipinspectiondetail.svc';


export default angular.module('app.ipinspection', [
    Ipinspection.name,
    IpinspectionDetail.name,
    IpshowHeader.name,
    Iptraceability.name,
    IpncCriteriaSelect.name,
    IpInspectionService.name,
    IpDetailService.name
]);
