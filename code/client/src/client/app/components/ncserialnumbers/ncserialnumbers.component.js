'use strict';
import '/styles/devExTheme.css!';
import template from './ncserialnumbers.html!text';
import controller from './ncserialnumbers.controller';
import './ncserialnumbers.css!';

let ncserialnumbersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncserialnumbersComponent;
