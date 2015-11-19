import angular from 'angular';
import Ipinspection from './ipinspection/ipinspection';
import IpinspectionDetail from './ipinspectiondetail/ipinspectiondetail';

let componentModule = angular.module('app.components', [
    Ipinspection.name,
    IpinspectionDetail.name
]);

export default componentModule; 
