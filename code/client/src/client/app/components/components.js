import angular from 'angular';
import Home from './home/home';
import About from './about/about';
import IpListing from './iplisting/iplisting';

let componentModule = angular.module('app.components', [
	Home.name,
	About.name,
    IpListing.name,
]);

export default componentModule;
