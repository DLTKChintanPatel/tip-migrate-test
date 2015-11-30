'use strict';
import '/styles/devExTheme.css!';
import template from './nctaskplan.html!text';
import controller from './nctaskplan.controller';
import './nctaskplan.css!';

let nctaskplanComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default nctaskplanComponent;
