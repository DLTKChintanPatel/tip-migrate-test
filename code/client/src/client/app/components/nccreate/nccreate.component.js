'use strict';
import '/styles/devExTheme.css!';
import template from './nccreate.html!text';
import controller from './nccreate.controller';
import './nccreate.css!';

let nccreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default nccreateComponent;
