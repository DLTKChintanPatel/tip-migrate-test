'use strict';
import '/styles/devExTheme.css!';
import template from './ncList.html!text';
import controller from './ncList.controller';
import './ncList.css!';

let ncListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncListComponent;
