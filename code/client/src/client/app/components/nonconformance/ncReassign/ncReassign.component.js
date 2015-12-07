'use strict';
import '/styles/devExTheme.css!';
import template from './ncReassign.html!text';
import controller from './ncReassign.controller';
import './ncReassign.css!';

let ncReassignComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncReassignComponent;
