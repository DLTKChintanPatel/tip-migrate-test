'use strict';
import '/styles/devExTheme.css!';
import template from './tcList.html!text';
import controller from './tcList.controller';
import './tcList.css!';

let tcListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tcListComponent;
