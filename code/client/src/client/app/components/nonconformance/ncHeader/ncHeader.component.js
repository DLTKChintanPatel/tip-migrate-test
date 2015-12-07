'use strict';
import '/styles/devExTheme.css!';
import template from './ncHeader.html!text';
import controller from './ncHeader.controller';
import './ncHeader.css!';

let ncHeaderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncHeaderComponent;
