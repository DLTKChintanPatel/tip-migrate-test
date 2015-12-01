'use strict';
import '/styles/devExTheme.css!';
import template from './tcoperationconfig.html!text';
import controller from './tcoperationconfig.controller';
import './tcoperationconfig.css!';

let tcoperationconfigComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tcoperationconfigComponent;
