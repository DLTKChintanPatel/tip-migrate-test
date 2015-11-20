'use strict';
import '/styles/devExTheme.css!';

import template from './nccriteriaselect.html!text';
import controller from './nccriteriaselect.controller';
import './nccriteriaselect.css!';

let nccriteriaselectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default nccriteriaselectComponent;
