'use strict';
import '/styles/devExTheme.css!';
import template from './closure.html!text';
import controller from './closure.controller';
import './closure.css!';

let closureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default closureComponent;
