'use strict';
import '/styles/devExTheme.css!';
import template from './ncClosure.html!text';
import controller from './ncClosure.controller';
import './ncClosure.css!';

let ncClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncClosureComponent;
