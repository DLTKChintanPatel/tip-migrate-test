'use strict';
import template from './iplisting.html!text';
import controller from './iplisting.controller';
import './iplisting.css!';

let iplistingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default iplistingComponent;
