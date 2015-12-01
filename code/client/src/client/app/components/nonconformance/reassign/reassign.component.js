'use strict';
import '/styles/devExTheme.css!';
import template from './reassign.html!text';
import controller from './reassign.controller';
import './reassign.css!';

let reassignComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default reassignComponent;
