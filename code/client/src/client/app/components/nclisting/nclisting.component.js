'use strict';
import template from './nclisting.html!text';
import controller from './nclisting.controller';
import './nclisting.css!';

let nclistingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default nclistingComponent;
