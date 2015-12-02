'use strict';
import '/styles/devExTheme.css!';
import template from './tcDetailConfiguration.html!text';
import controller from './tcDetailConfiguration.controller';
import './tcDetailConfiguration.css!';

let tcDetailConfigurationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tcDetailConfigurationComponent;
