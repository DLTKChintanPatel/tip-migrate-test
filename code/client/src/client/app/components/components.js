import angular from 'angular';
import Ipinspection from './ipinspection/ipinspection';
import ShowHeader from './showheader/showheader';
import Traceability from './traceability/traceability';
import NcCriteriaSelect from './nccriteriaselect/nccriteriaselect';

let componentModule = angular.module('app.components', [
    Ipinspection.name, 
    ShowHeader.name,
    Traceability.name,
    NcCriteriaSelect.name
]);  

export default componentModule;
