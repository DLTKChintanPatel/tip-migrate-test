'use strict';
import '/styles/devExTheme.css!';
import template from './ncreassign.html!text';
import controller from './ncreassign.controller';
import './ncreassign.css!';

let ncreassignComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncreassignComponent;
