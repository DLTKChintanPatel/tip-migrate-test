import angular from 'angular';
import Ipinspection from './ipinspection/ipinspection';
import IpinspectionDetail from './ipinspectiondetail/ipinspectiondetail';
<<<<<<< HEAD
import ShowHeader from './showheader/showheader';
import Traceability from './traceability/traceability';
import NcCriteriaSelect from './nccriteriaselect/nccriteriaselect';
import NcListing from './nclisting/nclisting';
=======
import IpshowHeader from './ipshowheader/ipshowheader';
import Iptraceability from './iptraceability/iptraceability';
import IpncCriteriaSelect from './ipnccriteriaselect/ipnccriteriaselect';
>>>>>>> e3ecb670ecade95941df1530ef298b719991d54e

export default angular.module('app.components', [
    Ipinspection.name,
    IpinspectionDetail.name,
<<<<<<< HEAD
    ShowHeader.name,
    Traceability.name,
    NcCriteriaSelect.name,
    NcListing.name
=======
    IpshowHeader.name,
    Iptraceability.name,
    IpncCriteriaSelect.name
>>>>>>> e3ecb670ecade95941df1530ef298b719991d54e
]);
