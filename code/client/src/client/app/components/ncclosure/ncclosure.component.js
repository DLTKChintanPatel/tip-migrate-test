'use strict';
import '/styles/devExTheme.css!';
import template from './ncclosure.html!text';
import controller from './ncclosure.controller';
import './ncclosure.css!';

let ncclosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncclosureComponent;
