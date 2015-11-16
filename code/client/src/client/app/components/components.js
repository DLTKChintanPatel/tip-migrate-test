import angular from 'angular';
import Home from './home/home';
import About from './about/about';
import IpInspection from './ipInspection/ipInspection';

let componentModule = angular.module('app.components', [
	Home.name,
	About.name,
    IpInspection.name,
]);

export default componentModule;
