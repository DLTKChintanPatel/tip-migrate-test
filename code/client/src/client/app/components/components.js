import angular from 'angular';
import Ipinspection from './ipinspection/ipinspection';
import IpinspectionDetail from './ipinspectiondetail/ipinspectiondetail';
import ShowHeader from './showheader/showheader';
import Traceability from './traceability/traceability';
import NcCriteriaSelect from './nccriteriaselect/nccriteriaselect';
import NcListing from './nclisting/nclisting';

export default angular.module('app.components', [
    Ipinspection.name,
    IpinspectionDetail.name,
    ShowHeader.name,
    Traceability.name,
    NcCriteriaSelect.name,
    NcListing.name
]);

