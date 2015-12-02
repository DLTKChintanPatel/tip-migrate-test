'use strict';
import '/styles/devExTheme.css!';
import template from './tcDetail.html!text';
import controller from './tcDetail.controller';
import './tcDetail.css!';

let tcDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tcDetailComponent;
