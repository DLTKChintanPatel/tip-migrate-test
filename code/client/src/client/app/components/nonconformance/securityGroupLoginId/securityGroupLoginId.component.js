'use strict';
import '/styles/devExTheme.css!';
import template from './securityGroupLoginId.html!text';
import controller from './securityGroupLoginId.controller';
import './securityGroupLoginId.css!';

let securityGroupLoginIdComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default securityGroupLoginIdComponent;
