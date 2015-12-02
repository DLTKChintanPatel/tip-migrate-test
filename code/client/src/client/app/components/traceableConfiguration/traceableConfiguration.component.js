'use strict';
import '/styles/devExTheme.css!';
import template from './traceableConfiguration.html!text';
import controller from './traceableConfiguration.controller';
import './traceableConfiguration.css!';

let traceableConfigurationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default traceableConfigurationComponent;
