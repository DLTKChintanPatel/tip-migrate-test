'use strict';
import '/styles/devExTheme.css!';
import template from './ncserialcreate.html!text';
import controller from './ncserialcreate.controller';
import './ncserialcreate.css!';

let ncserialcreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncserialcreateComponent;
