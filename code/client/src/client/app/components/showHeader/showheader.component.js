'use strict';
import template from './showHeader.html!text';
import controller from './showHeader.controller';
import './showHeader.css!';


let showHeaderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default showHeaderComponent;
