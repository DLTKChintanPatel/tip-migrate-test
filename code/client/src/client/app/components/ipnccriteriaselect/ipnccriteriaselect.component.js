'use strict';
import '/styles/devExTheme.css!';

import template from './ipnccriteriaselect.html!text';
import controller from './ipnccriteriaselect.controller';
import './ipnccriteriaselect.css!';

let ipnccriteriaselectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipnccriteriaselectComponent;
