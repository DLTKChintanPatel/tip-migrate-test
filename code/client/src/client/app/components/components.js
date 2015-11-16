import angular from 'angular';
import Ipinspection from './ipinspection/ipinspection';

let componentModule = angular.module('app.components', [
    Ipinspection.name,
]);

export default componentModule;
