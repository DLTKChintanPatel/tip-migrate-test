'use strict';
import '/styles/devExTheme.css!';
import template from './ncselectlogin.html!text';
import controller from './ncselectlogin.controller';
import './ncselectlogin.css!';

let ncselectloginComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncselectloginComponent;
