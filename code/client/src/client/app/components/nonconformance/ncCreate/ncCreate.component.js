'use strict';
import '/styles/devExTheme.css!';
import template from './ncCreate.html!text';
import controller from './ncCreate.controller';
import './ncCreate.css!';

let ncCreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncCreateComponent;
