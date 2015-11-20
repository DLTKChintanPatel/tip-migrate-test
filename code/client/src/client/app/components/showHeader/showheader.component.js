'use strict';
import '/styles/devExTheme.css!';

import template from './showheader.html!text';
import controller from './showheader.controller';
import './showheader.css!';

let showheaderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default showheaderComponent;
